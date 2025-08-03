import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import { CreditCard, Lock, ArrowLeft, Home, Calendar, User, Mail } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

// Initialize Stripe with publishable key (never use secret key here)
// Get this publishable key from your Stripe dashboard
const stripePromise = loadStripe('pk_live_51RqzG73uNIT0LdvV5KCH64FYwkLacT5lfCvlUuEX66w19P9spx8eGxYv5JdQPAyNgUbfsmN2FaU5rQZKMJ6HX6o4008OQpUuzx');

const CheckoutForm = ({ bookingDetails, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { theme } = useTheme();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    nameOnCard: '',
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingZip: '',
    billingCountry: 'US'
  });
  const [validationErrors, setValidationErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      // Limit to 19 characters (16 digits + 3 spaces)
      formattedValue = formattedValue.substring(0, 19);
    }
    
    // Format expiration date (MM/YY)
    if (name === 'cardExpiry') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length > 2) {
        formattedValue = formattedValue.substring(0, 2) + '/' + formattedValue.substring(2, 4);
      }
      // Limit to 5 characters (MM/YY)
      formattedValue = formattedValue.substring(0, 5);
    }
    
    // Limit CVC to 3-4 digits
    if (name === 'cardCvc') {
      formattedValue = value.replace(/\D/g, '').substring(0, 4);
    }
    
    setFormData({ ...formData, [name]: formattedValue });
    
    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors({
        ...validationErrors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    
    // Card number validation (16 digits)
    const cardNumber = formData.cardNumber.replace(/\s/g, '');
    if (!cardNumber || cardNumber.length < 16) {
      errors.cardNumber = 'Please enter a valid 16-digit card number';
    }
    
    // Expiry date validation (MM/YY format)
    const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!expiryRegex.test(formData.cardExpiry)) {
      errors.cardExpiry = 'Please enter a valid expiry date (MM/YY)';
    } else {
      // Check if card is expired
      const [month, year] = formData.cardExpiry.split('/');
      const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
      const currentDate = new Date();
      if (expiryDate < currentDate) {
        errors.cardExpiry = 'Card has expired';
      }
    }
    
    // CVC validation (3-4 digits)
    if (!formData.cardCvc || formData.cardCvc.length < 3) {
      errors.cardCvc = 'Please enter a valid CVC (3-4 digits)';
    }
    
    // Name validation
    if (!formData.nameOnCard.trim()) {
      errors.nameOnCard = 'Please enter the name on card';
    }
    
    // Billing address validation
    if (!formData.billingAddress.trim()) {
      errors.billingAddress = 'Please enter your billing address';
    }
    
    // City validation
    if (!formData.billingCity.trim()) {
      errors.billingCity = 'Please enter your city';
    }
    
    // State validation
    if (!formData.billingState.trim()) {
      errors.billingState = 'Please enter your state/province';
    }
    
    // Zip code validation
    if (!formData.billingZip.trim()) {
      errors.billingZip = 'Please enter your ZIP/postal code';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js hasn't loaded yet. Make sure to disable form submission until Stripe.js has loaded.
      return;
    }

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      // First, create a PaymentMethod using the card information
      const cardElement = elements.getElement(CardElement);
      
      if (!cardElement) {
        setError('Card element not found');
        setIsProcessing(false);
        return;
      }
      
      // Create payment method using card details
      const { error: paymentMethodError, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: formData.nameOnCard,
          address: {
            line1: formData.billingAddress,
            city: formData.billingCity,
            state: formData.billingState,
            postal_code: formData.billingZip,
            country: formData.billingCountry
          }
        }
      });

      if (paymentMethodError) {
        setError(paymentMethodError.message);
        setIsProcessing(false);
        return;
      }

      // Call our backend API to create a payment intent
      const response = await fetch('/api/payment/create-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Math.round(bookingDetails.totalAmount * 100), // Convert to cents
          property_id: bookingDetails.propertyId,
          check_in: bookingDetails.checkIn,
          check_out: bookingDetails.checkOut,
          customer_email: bookingDetails.guestEmail,
          customer_name: formData.nameOnCard
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create payment intent');
      }

      const { clientSecret } = await response.json();

      // Confirm the payment with the client secret
      const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod.id
      });

      if (confirmError) {
        setError(confirmError.message);
      } else if (paymentIntent.status === 'succeeded') {
        // Payment successful!
        onSuccess({
          paymentIntentId: paymentIntent.id,
          paymentMethodId: paymentMethod.id,
          bookingDetails: {
            ...bookingDetails,
            paymentDetails: {
              cardBrand: paymentMethod.card.brand,
              last4: paymentMethod.card.last4,
              billingName: formData.nameOnCard,
              billingAddress: formData.billingAddress,
              billingCity: formData.billingCity,
              billingState: formData.billingState,
              billingZip: formData.billingZip,
              billingCountry: formData.billingCountry
            }
          }
        });
      } else {
        setError(`Payment status: ${paymentIntent.status}. Please try again.`);
      }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
      console.error('Payment error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <CreditCard size={18} className="mr-2" />
          Card Information
        </h3>
        
        {/* Card Number */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Card number *
          </label>
          <input
            type="text"
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            placeholder="1234 5678 9012 3456"
            className={`w-full px-3 py-2 border ${validationErrors.cardNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-opacity-50`}
            style={{ '--tw-ring-color': 'var(--theme-primary)' }}
            maxLength="19"
            required
          />
          {validationErrors.cardNumber && (
            <p className="mt-1 text-sm text-red-600">{validationErrors.cardNumber}</p>
          )}
        </div>
        
        {/* Expiry and CVC */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expiry date *
            </label>
            <input
              type="text"
              name="cardExpiry"
              value={formData.cardExpiry}
              onChange={handleChange}
              placeholder="MM/YY"
              className={`w-full px-3 py-2 border ${validationErrors.cardExpiry ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-opacity-50`}
              style={{ '--tw-ring-color': 'var(--theme-primary)' }}
              maxLength="5"
              required
            />
            {validationErrors.cardExpiry && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.cardExpiry}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CVC/CVV *
            </label>
            <input
              type="text"
              name="cardCvc"
              value={formData.cardCvc}
              onChange={handleChange}
              placeholder="123"
              className={`w-full px-3 py-2 border ${validationErrors.cardCvc ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-opacity-50`}
              style={{ '--tw-ring-color': 'var(--theme-primary)' }}
              maxLength="4"
              required
            />
            {validationErrors.cardCvc && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.cardCvc}</p>
            )}
          </div>
        </div>
        
        {/* Name on Card */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name on card *
          </label>
          <input
            type="text"
            name="nameOnCard"
            value={formData.nameOnCard}
            onChange={handleChange}
            placeholder="John Smith"
            className={`w-full px-3 py-2 border ${validationErrors.nameOnCard ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-opacity-50`}
            style={{ '--tw-ring-color': 'var(--theme-primary)' }}
            required
          />
          {validationErrors.nameOnCard && (
            <p className="mt-1 text-sm text-red-600">{validationErrors.nameOnCard}</p>
          )}
        </div>
      </div>
      
      <div>
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <Home size={18} className="mr-2" />
          Billing Address
        </h3>
        
        {/* Street Address */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Street address *
          </label>
          <input
            type="text"
            name="billingAddress"
            value={formData.billingAddress}
            onChange={handleChange}
            placeholder="123 Main St"
            className={`w-full px-3 py-2 border ${validationErrors.billingAddress ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-opacity-50`}
            style={{ '--tw-ring-color': 'var(--theme-primary)' }}
            required
          />
          {validationErrors.billingAddress && (
            <p className="mt-1 text-sm text-red-600">{validationErrors.billingAddress}</p>
          )}
        </div>
        
        {/* City and State */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City *
            </label>
            <input
              type="text"
              name="billingCity"
              value={formData.billingCity}
              onChange={handleChange}
              placeholder="New York"
              className={`w-full px-3 py-2 border ${validationErrors.billingCity ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-opacity-50`}
              style={{ '--tw-ring-color': 'var(--theme-primary)' }}
              required
            />
            {validationErrors.billingCity && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.billingCity}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              State/Province *
            </label>
            <input
              type="text"
              name="billingState"
              value={formData.billingState}
              onChange={handleChange}
              placeholder="NY"
              className={`w-full px-3 py-2 border ${validationErrors.billingState ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-opacity-50`}
              style={{ '--tw-ring-color': 'var(--theme-primary)' }}
              required
            />
            {validationErrors.billingState && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.billingState}</p>
            )}
          </div>
        </div>
        
        {/* Zip Code and Country */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ZIP/Postal Code *
            </label>
            <input
              type="text"
              name="billingZip"
              value={formData.billingZip}
              onChange={handleChange}
              placeholder="10001"
              className={`w-full px-3 py-2 border ${validationErrors.billingZip ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-opacity-50`}
              style={{ '--tw-ring-color': 'var(--theme-primary)' }}
              required
            />
            {validationErrors.billingZip && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.billingZip}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Country
            </label>
            <select
              name="billingCountry"
              value={formData.billingCountry}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
              style={{ '--tw-ring-color': 'var(--theme-primary)' }}
            >
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="GB">United Kingdom</option>
              <option value="AU">Australia</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
              <option value="JP">Japan</option>
            </select>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isProcessing}
        className="w-full py-3 px-4 rounded-lg text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        style={{ 
          backgroundColor: 'var(--theme-primary)',
          ':hover': { backgroundColor: 'var(--theme-primary-hover)' }
        }}
      >
        {isProcessing ? (
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Processing...
          </div>
        ) : (
          <div className="flex items-center">
            <Lock size={16} className="mr-2" />
            Confirm and pay ${bookingDetails.totalAmount}
          </div>
        )}
      </button>

      <p className="text-xs text-gray-500 text-center">
        Your payment information is secure and encrypted
      </p>
    </form>
  );
};

const BookingPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { theme } = useTheme();
  
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  const { property, checkIn, checkOut, guests } = location.state || {};

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Booking information not found</h1>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3 rounded-lg text-white"
            style={{ backgroundColor: 'var(--theme-primary)' }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
  const subtotal = property.price * nights;
  const serviceFee = 25;
  const totalAmount = subtotal + serviceFee;

  const handlePaymentSuccess = (paymentData) => {
    // In a real app, you'd save the booking to your database here
    navigate('/booking-confirmation', {
      state: {
        property,
        checkIn,
        checkOut,
        guests,
        guestName,
        guestEmail,
        totalAmount,
        paymentMethodId: paymentData.paymentMethodId
      }
    });
  };

  const bookingDetails = {
    property,
    checkIn,
    checkOut,
    guests,
    guestName,
    guestEmail,
    guestPhone,
    specialRequests,
    totalAmount
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-6"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Booking Form */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Confirm and pay</h1>

            {/* Guest Information */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Guest information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full name *
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                    style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email address *
                  </label>
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                    style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                    style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Special requests
                  </label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                    style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                    placeholder="Any special requests or notes for your host..."
                  />
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment</h2>
              <Elements stripe={stripePromise}>
                <CheckoutForm 
                  bookingDetails={bookingDetails} 
                  onSuccess={handlePaymentSuccess}
                />
              </Elements>
            </div>
          </div>

          {/* Right Column - Booking Summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm h-fit">
            <div className="flex items-start space-x-4 mb-6">
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-semibold text-gray-900">{property.title}</h3>
                <p className="text-sm text-gray-600">{property.type}</p>
                <p className="text-sm text-gray-600">{property.location}</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Booking details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-in</span>
                  <span className="text-gray-900">{new Date(checkIn).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-out</span>
                  <span className="text-gray-900">{new Date(checkOut).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Guests</span>
                  <span className="text-gray-900">{guests} guest{guests > 1 ? 's' : ''}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 mt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Price breakdown</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    ${property.price} x {nights} night{nights > 1 ? 's' : ''}
                  </span>
                  <span className="text-gray-900">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service fee</span>
                  <span className="text-gray-900">${serviceFee}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg pt-3 border-t border-gray-200">
                  <span>Total (USD)</span>
                  <span>${totalAmount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

