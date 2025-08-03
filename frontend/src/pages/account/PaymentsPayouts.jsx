import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Plus, Trash2, AlertCircle, Check, DollarSign, Building } from 'lucide-react';

const PaymentsPayouts = () => {
  // Mock payment methods
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 'card1',
      type: 'credit',
      cardType: 'Visa',
      lastFour: '4242',
      expiryDate: '12/25',
      name: 'Alex Johnson',
      isDefault: true
    },
    {
      id: 'card2',
      type: 'credit',
      cardType: 'Mastercard',
      lastFour: '5555',
      expiryDate: '08/26',
      name: 'Alex Johnson',
      isDefault: false
    }
  ]);

  // Mock payout methods
  const [payoutMethods, setPayoutMethods] = useState([
    {
      id: 'bank1',
      type: 'bank',
      bankName: 'Chase',
      accountType: 'Checking',
      lastFour: '9876',
      name: 'Alex Johnson',
      isDefault: true
    }
  ]);

  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [showAddBankModal, setShowAddBankModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [methodToDelete, setMethodToDelete] = useState(null);
  const [methodType, setMethodType] = useState(null);

  // Set a payment method as default
  const setDefaultPaymentMethod = (id) => {
    setPaymentMethods(paymentMethods.map(method => ({
      ...method,
      isDefault: method.id === id
    })));
  };

  // Set a payout method as default
  const setDefaultPayoutMethod = (id) => {
    setPayoutMethods(payoutMethods.map(method => ({
      ...method,
      isDefault: method.id === id
    })));
  };

  // Open delete modal
  const openDeleteModal = (id, type) => {
    setMethodToDelete(id);
    setMethodType(type);
    setShowDeleteModal(true);
  };

  // Delete payment method
  const deleteMethod = () => {
    if (methodType === 'payment') {
      setPaymentMethods(paymentMethods.filter(method => method.id !== methodToDelete));
    } else if (methodType === 'payout') {
      setPayoutMethods(payoutMethods.filter(method => method.id !== methodToDelete));
    }
    setShowDeleteModal(false);
    setMethodToDelete(null);
    setMethodType(null);
  };

  // Add Card Modal Component
  const AddCardModal = () => {
    const [cardData, setCardData] = useState({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      name: '',
      zipCode: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (field, value) => {
      setCardData({...cardData, [field]: value});
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      
      // Simple validation
      if (!cardData.cardNumber || !cardData.expiryDate || !cardData.cvv || !cardData.name || !cardData.zipCode) {
        setError('All fields are required');
        return;
      }
      
      if (cardData.cardNumber.replace(/\s/g, '').length !== 16) {
        setError('Card number must be 16 digits');
        return;
      }
      
      if (!/^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(cardData.expiryDate)) {
        setError('Invalid expiry date (MM/YY)');
        return;
      }
      
      // Add new card (simulation)
      setError('');
      setSuccess(true);
      setTimeout(() => {
        setShowAddCardModal(false);
        
        // Generate a random card type for demo purposes
        const cardTypes = ['Visa', 'Mastercard', 'Amex', 'Discover'];
        const randomCardType = cardTypes[Math.floor(Math.random() * cardTypes.length)];
        
        // Add the new card to state
        const newCard = {
          id: `card${Date.now()}`,
          type: 'credit',
          cardType: randomCardType,
          lastFour: cardData.cardNumber.slice(-4),
          expiryDate: cardData.expiryDate,
          name: cardData.name,
          isDefault: paymentMethods.length === 0 // Make default if it's the first card
        };
        
        setPaymentMethods([...paymentMethods, newCard]);
      }, 1500);
    };

    const formatCardNumber = (value) => {
      const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      const matches = v.match(/\d{4,16}/g);
      const match = (matches && matches[0]) || '';
      const parts = [];

      for (let i = 0; i < match.length; i += 4) {
        parts.push(match.substring(i, i + 4));
      }

      if (parts.length) {
        return parts.join(' ');
      } else {
        return value;
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <h2 className="text-xl font-semibold mb-4">Add payment method</h2>
          
          {success ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Check size={24} className="text-green-600" />
              </div>
              <p className="text-green-600 font-medium">Card added successfully!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 text-red-700 rounded-md flex items-center">
                  <AlertCircle size={18} className="mr-2 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Card number
                </label>
                <div className="relative">
                  <CreditCard size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                    placeholder="1234 5678 9012 3456"
                    value={cardData.cardNumber}
                    onChange={(e) => handleChange('cardNumber', formatCardNumber(e.target.value))}
                    maxLength={19}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry date
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                    placeholder="MM/YY"
                    value={cardData.expiryDate}
                    onChange={(e) => {
                      let value = e.target.value;
                      // Automatically add slash after month
                      if (value.length === 2 && !value.includes('/')) {
                        value += '/';
                      }
                      // Limit to MM/YY format
                      if (value.length <= 5) {
                        handleChange('expiryDate', value);
                      }
                    }}
                    maxLength={5}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Security code
                  </label>
                  <input
                    type="password"
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                    placeholder="CVV"
                    value={cardData.cvv}
                    onChange={(e) => handleChange('cvv', e.target.value.replace(/[^0-9]/g, ''))}
                    maxLength={4}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name on card
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  placeholder="John Smith"
                  value={cardData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Zip/Postal code
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  placeholder="12345"
                  value={cardData.zipCode}
                  onChange={(e) => handleChange('zipCode', e.target.value)}
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => setShowAddCardModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                >
                  Add card
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  };

  // Add Bank Account Modal Component
  const AddBankModal = () => {
    const [bankData, setbankData] = useState({
      accountType: 'checking',
      routingNumber: '',
      accountNumber: '',
      name: '',
      address: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (field, value) => {
      setbankData({...bankData, [field]: value});
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      
      // Simple validation
      if (!bankData.routingNumber || !bankData.accountNumber || !bankData.name || !bankData.address) {
        setError('All fields are required');
        return;
      }
      
      if (bankData.routingNumber.length !== 9) {
        setError('Routing number must be 9 digits');
        return;
      }
      
      if (bankData.accountNumber.length < 8) {
        setError('Invalid account number');
        return;
      }
      
      // Add new bank account (simulation)
      setError('');
      setSuccess(true);
      setTimeout(() => {
        setShowAddBankModal(false);
        
        // Generate a random bank name for demo purposes
        const bankNames = ['Chase', 'Bank of America', 'Wells Fargo', 'Citibank'];
        const randomBank = bankNames[Math.floor(Math.random() * bankNames.length)];
        
        // Add the new bank account to state
        const newBank = {
          id: `bank${Date.now()}`,
          type: 'bank',
          bankName: randomBank,
          accountType: bankData.accountType,
          lastFour: bankData.accountNumber.slice(-4),
          name: bankData.name,
          isDefault: payoutMethods.length === 0 // Make default if it's the first account
        };
        
        setPayoutMethods([...payoutMethods, newBank]);
      }, 1500);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <h2 className="text-xl font-semibold mb-4">Add bank account</h2>
          
          {success ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Check size={24} className="text-green-600" />
              </div>
              <p className="text-green-600 font-medium">Bank account added successfully!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 text-red-700 rounded-md flex items-center">
                  <AlertCircle size={18} className="mr-2 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Account type
                </label>
                <select
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  value={bankData.accountType}
                  onChange={(e) => handleChange('accountType', e.target.value)}
                >
                  <option value="checking">Checking</option>
                  <option value="savings">Savings</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Routing number
                </label>
                <div className="relative">
                  <Building size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                    placeholder="123456789"
                    value={bankData.routingNumber}
                    onChange={(e) => handleChange('routingNumber', e.target.value.replace(/[^0-9]/g, ''))}
                    maxLength={9}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Account number
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  placeholder="•••• •••• •••• 1234"
                  value={bankData.accountNumber}
                  onChange={(e) => handleChange('accountNumber', e.target.value.replace(/[^0-9]/g, ''))}
                  maxLength={17}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Account holder name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  placeholder="John Smith"
                  value={bankData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Billing address
                </label>
                <textarea
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  rows="3"
                  value={bankData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => setShowAddBankModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                >
                  Add bank account
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  };

  // Delete Method Modal Component
  const DeleteMethodModal = () => {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <h2 className="text-xl font-semibold mb-4">Delete {methodType === 'payment' ? 'payment' : 'payout'} method</h2>
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete this {methodType === 'payment' ? 'payment' : 'payout'} method? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <button
              className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </button>
            <button
              onClick={deleteMethod}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white min-h-[calc(100vh-200px)]">
      {showAddCardModal && <AddCardModal />}
      {showAddBankModal && <AddBankModal />}
      {showDeleteModal && <DeleteMethodModal />}
      
      <div className="mb-8">
        <Link to="/profile" className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors">
          <ArrowLeft size={18} className="mr-2" />
          Back to profile
        </Link>
        <h1 className="mt-4 text-3xl font-semibold">Payments & payouts</h1>
        <p className="text-gray-600 mt-2">
          Manage your payment methods and how you get paid.
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-medium">Payment methods</h2>
          <p className="text-gray-600 mt-1">
            Add and manage payment methods you use on StayHub
          </p>
        </div>
        
        {paymentMethods.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-gray-600">You don't have any payment methods yet.</p>
          </div>
        ) : (
          <div className="divide-y">
            {paymentMethods.map((method) => (
              <div key={method.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between">
                <div className="mb-4 sm:mb-0">
                  <div className="flex items-center">
                    <CreditCard size={24} className="mr-3 text-gray-700" />
                    <div>
                      <p className="font-medium">
                        {method.cardType} •••• {method.lastFour}
                        {method.isDefault && (
                          <span className="ml-2 text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded-full">
                            Default
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-gray-600">Expires {method.expiryDate}</p>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-3">
                  {!method.isDefault && (
                    <button
                      onClick={() => setDefaultPaymentMethod(method.id)}
                      className="px-4 py-2 border text-gray-800 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Set as default
                    </button>
                  )}
                  <button
                    onClick={() => openDeleteModal(method.id, 'payment')}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="p-6 border-t">
          <button
            onClick={() => setShowAddCardModal(true)}
            className="inline-flex items-center px-4 py-2 border border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors"
          >
            <Plus size={18} className="mr-2" />
            Add payment method
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-medium">Payout methods</h2>
          <p className="text-gray-600 mt-1">
            Add and manage how you receive earnings from your reservations
          </p>
        </div>
        
        {payoutMethods.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-gray-600">You don't have any payout methods yet.</p>
          </div>
        ) : (
          <div className="divide-y">
            {payoutMethods.map((method) => (
              <div key={method.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between">
                <div className="mb-4 sm:mb-0">
                  <div className="flex items-center">
                    <Building size={24} className="mr-3 text-gray-700" />
                    <div>
                      <p className="font-medium">
                        {method.bankName} {method.accountType.charAt(0).toUpperCase() + method.accountType.slice(1)} •••• {method.lastFour}
                        {method.isDefault && (
                          <span className="ml-2 text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded-full">
                            Default
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-gray-600">{method.name}</p>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-3">
                  {!method.isDefault && (
                    <button
                      onClick={() => setDefaultPayoutMethod(method.id)}
                      className="px-4 py-2 border text-gray-800 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Set as default
                    </button>
                  )}
                  <button
                    onClick={() => openDeleteModal(method.id, 'payout')}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="p-6 border-t">
          <button
            onClick={() => setShowAddBankModal(true)}
            className="inline-flex items-center px-4 py-2 border border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors"
          >
            <Plus size={18} className="mr-2" />
            Add payout method
          </button>
        </div>
      </div>
      
      <div className="mt-8 p-6 bg-white rounded-lg shadow">
        <div className="flex items-start">
          <div className="mr-4 mt-1">
            <DollarSign size={24} className="text-green-600" />
          </div>
          <div>
            <h3 className="text-lg font-medium">Your payment activity</h3>
            <p className="text-gray-600 mt-1">
              View your payment history, upcoming payouts, and generated income tax forms.
            </p>
            <Link
              to="/account/payment-history"
              className="mt-4 inline-block px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
            >
              View payment history
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentsPayouts;
