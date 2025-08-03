import React from 'react';
import { X, Mail, Phone, Calendar, Clock, Users, DollarSign, Check, AlertTriangle, XCircle, MapPin } from 'lucide-react';

const BookingDetails = ({ booking, onClose, onUpdateStatus }) => {
  if (!booking) return null;

  const formatDate = (dateStr) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (paymentStatus) => {
    switch (paymentStatus) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'refunded':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Booking Details</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="overflow-y-auto p-6 max-h-[calc(90vh-100px)]">
          {/* Booking ID and Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-6 border-b">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Booking #{booking.id}</h3>
              <p className="text-gray-600 text-sm">Created on {new Date(booking.createdAt).toLocaleString()}</p>
            </div>
            <div className="mt-2 sm:mt-0 flex items-center space-x-3">
              <span 
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}
              >
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
              
              <div className="relative inline-block">
                <select 
                  className="appearance-none bg-white border border-gray-300 rounded-md py-1 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={booking.status}
                  onChange={(e) => onUpdateStatus(booking.id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          {/* Property and Guest Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            {/* Property Details */}
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-4">Property Details</h4>
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <img 
                  src={booking.propertyImage} 
                  alt={booking.propertyTitle}
                  className="w-full h-48 object-cover" 
                />
                <div className="p-4">
                  <h5 className="font-semibold text-gray-900">{booking.propertyTitle}</h5>
                  <div className="flex items-center mt-2">
                    <MapPin size={16} className="text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">{booking.location}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Guest Details */}
            <div>
              <h4 className="text-md font-semibold text-gray-900 mb-4">Guest Information</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900">{booking.guestName}</h5>
                
                <div className="mt-3 space-y-3">
                  <div className="flex items-center">
                    <Mail size={16} className="text-gray-500 mr-3" />
                    <span className="text-sm text-gray-600">{booking.guestEmail}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Phone size={16} className="text-gray-500 mr-3" />
                    <span className="text-sm text-gray-600">{booking.guestPhone}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Users size={16} className="text-gray-500 mr-3" />
                    <span className="text-sm text-gray-600">{booking.guests} Guests</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Booking Details */}
          <div className="mb-6">
            <h4 className="text-md font-semibold text-gray-900 mb-4">Booking Details</h4>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center mb-3">
                    <Calendar size={16} className="text-gray-500 mr-3" />
                    <div>
                      <div className="text-xs text-gray-500">Check-in</div>
                      <div className="text-sm font-medium text-gray-900">{formatDate(booking.checkIn)}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-3">
                    <Clock size={16} className="text-gray-500 mr-3" />
                    <div>
                      <div className="text-xs text-gray-500">Duration</div>
                      <div className="text-sm font-medium text-gray-900">{booking.nights} nights</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center mb-3">
                    <Calendar size={16} className="text-gray-500 mr-3" />
                    <div>
                      <div className="text-xs text-gray-500">Check-out</div>
                      <div className="text-sm font-medium text-gray-900">{formatDate(booking.checkOut)}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-3">
                    <DollarSign size={16} className="text-gray-500 mr-3" />
                    <div>
                      <div className="text-xs text-gray-500">Payment Status</div>
                      <span 
                        className={`text-xs px-2 py-0.5 rounded-full ${getPaymentStatusColor(booking.paymentStatus)}`}
                      >
                        {booking.paymentStatus.charAt(0).toUpperCase() + booking.paymentStatus.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {booking.specialRequests && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Special Requests:</h5>
                  <p className="text-sm text-gray-600">{booking.specialRequests}</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Payment Information */}
          <div className="mb-6">
            <h4 className="text-md font-semibold text-gray-900 mb-4">Payment Information</h4>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Base Price</span>
                <span className="text-gray-900 font-medium">${(booking.totalAmount * 0.85).toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Service Fee</span>
                <span className="text-gray-900 font-medium">${(booking.totalAmount * 0.10).toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Cleaning Fee</span>
                <span className="text-gray-900 font-medium">${(booking.totalAmount * 0.05).toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 mt-2">
                <span className="text-gray-900 font-semibold">Total Amount</span>
                <span className="text-gray-900 font-semibold">${booking.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 justify-end mt-8 pt-6 border-t">
            {booking.status === 'pending' && (
              <button 
                onClick={() => onUpdateStatus(booking.id, 'confirmed')}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
              >
                <Check size={16} className="mr-2" />
                Confirm Booking
              </button>
            )}
            
            {(booking.status === 'pending' || booking.status === 'confirmed') && (
              <button 
                onClick={() => onUpdateStatus(booking.id, 'cancelled')}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
              >
                <XCircle size={16} className="mr-2" />
                Cancel Booking
              </button>
            )}
            
            {booking.status === 'confirmed' && (
              <button 
                onClick={() => onUpdateStatus(booking.id, 'completed')}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                <Check size={16} className="mr-2" />
                Mark as Completed
              </button>
            )}
            
            <button 
              onClick={onClose}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;
