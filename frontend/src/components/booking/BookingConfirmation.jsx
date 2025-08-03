import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, Users, CreditCard } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme } = useTheme();

  const {
    property,
    checkIn,
    checkOut,
    guests,
    guestName,
    guestEmail,
    totalAmount,
    paymentMethodId
  } = location.state || {};

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Booking confirmation not found</h1>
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
  const bookingId = `SH${Date.now().toString().slice(-6)}`;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <CheckCircle 
              size={64} 
              className="text-green-500"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Booking confirmed!
          </h1>
          <p className="text-lg text-gray-600">
            Your reservation has been successfully processed
          </p>
        </div>

        {/* Booking Details Card */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Booking Details</h2>
            <span className="text-sm text-gray-500">Booking ID: {bookingId}</span>
          </div>

          {/* Property Info */}
          <div className="flex items-start space-x-4 mb-6 pb-6 border-b border-gray-200">
            <img
              src={property.images[0]}
              alt={property.title}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{property.title}</h3>
              <p className="text-gray-600 mb-1">{property.type}</p>
              <div className="flex items-center text-gray-600">
                <MapPin size={16} className="mr-1" />
                <span>{property.location}</span>
              </div>
            </div>
          </div>

          {/* Booking Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Check-in</p>
                  <p className="font-medium text-gray-900">
                    {new Date(checkIn).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Check-out</p>
                  <p className="font-medium text-gray-900">
                    {new Date(checkOut).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Users size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Guests</p>
                  <p className="font-medium text-gray-900">{guests} guest{guests > 1 ? 's' : ''}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <CreditCard size={20} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Total paid</p>
                  <p className="font-medium text-gray-900">${totalAmount}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Guest Information */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Guest Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-medium text-gray-900">{guestName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium text-gray-900">{guestEmail}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">What's next?</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              You'll receive a confirmation email shortly with all the details
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              Your host will contact you within 24 hours with check-in instructions
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              You can manage your booking in your account dashboard
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Back to Home
          </button>
          <button
            onClick={() => window.print()}
            className="px-8 py-3 rounded-lg text-white transition-colors"
            style={{ 
              backgroundColor: 'var(--theme-primary)',
              ':hover': { backgroundColor: 'var(--theme-primary-hover)' }
            }}
          >
            Print Confirmation
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;

