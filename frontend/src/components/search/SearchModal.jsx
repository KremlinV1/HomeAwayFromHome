import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Search, Calendar, Users, MapPin } from 'lucide-react';

const SearchModal = ({ isOpen, onClose, initialTab = 'location' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState({ adults: 1, children: 0, infants: 0, pets: 0 });
  const navigate = useNavigate();

  // Popular destinations for quick selection
  const popularDestinations = [
    { name: 'New York', country: 'United States' },
    { name: 'Paris', country: 'France' },
    { name: 'Tokyo', country: 'Japan' },
    { name: 'London', country: 'United Kingdom' },
    { name: 'Rome', country: 'Italy' },
    { name: 'Sydney', country: 'Australia' },
  ];

  // Available dates for next 6 months
  const nextSixMonths = [];
  const currentDate = new Date();
  for (let i = 0; i < 6; i++) {
    const month = new Date(currentDate.getFullYear(), currentDate.getMonth() + i, 1);
    nextSixMonths.push(month);
  }

  // Handle modal close with escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scrolling when modal is open
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  // If modal is not open, don't render
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build query parameters for search
    const params = new URLSearchParams();
    if (location) params.append('location', location);
    if (checkIn) params.append('checkIn', checkIn);
    if (checkOut) params.append('checkOut', checkOut);
    
    const totalGuests = Object.values(guests).reduce((sum, num) => sum + num, 0);
    if (totalGuests > 1) params.append('guests', totalGuests);
    
    // Navigate to search results page with filters
    navigate(`/?${params.toString()}`);
    onClose();
  };

  // Update guest count
  const updateGuestCount = (type, increment) => {
    const newCount = guests[type] + increment;
    
    // Validate counts
    if (newCount < 0) return;
    if (type === 'adults' && newCount === 0) return;
    
    // Maximum limits
    const maxCounts = {
      adults: 16,
      children: 8,
      infants: 5,
      pets: 5
    };
    
    if (newCount > maxCounts[type]) return;
    
    setGuests({...guests, [type]: newCount});
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
          
          <div className="flex space-x-6">
            <button 
              className={`py-2 px-4 font-medium text-sm ${activeTab === 'location' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500'}`}
              onClick={() => setActiveTab('location')}
            >
              Where
            </button>
            <button 
              className={`py-2 px-4 font-medium text-sm ${activeTab === 'dates' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500'}`}
              onClick={() => setActiveTab('dates')}
            >
              When
            </button>
            <button 
              className={`py-2 px-4 font-medium text-sm ${activeTab === 'guests' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500'}`}
              onClick={() => setActiveTab('guests')}
            >
              Who
            </button>
          </div>
          
          <div>
            {/* This div is just for alignment */}
            <span className="w-10"></span>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {activeTab === 'location' && (
            <div>
              <div className="flex items-center gap-3 px-4 py-3 border rounded-full mb-6">
                <Search size={16} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search destinations"
                  className="flex-1 border-none focus:outline-none text-gray-900"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              
              <h3 className="text-lg font-semibold mb-4">Popular destinations</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {popularDestinations.map((dest, idx) => (
                  <button
                    key={idx}
                    className="flex items-center gap-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                    onClick={() => {
                      setLocation(dest.name);
                      setActiveTab('dates');
                    }}
                  >
                    <div className="p-2 rounded-lg bg-gray-100">
                      <MapPin size={20} className="text-gray-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-900">{dest.name}</p>
                      <p className="text-sm text-gray-500">{dest.country}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'dates' && (
            <div>
              <div className="flex gap-4 mb-6">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check in</label>
                  <div className="flex items-center gap-2 p-3 border rounded-lg">
                    <Calendar size={16} className="text-gray-400" />
                    <input
                      type="date"
                      className="flex-1 border-none focus:outline-none text-gray-900"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
                
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check out</label>
                  <div className="flex items-center gap-2 p-3 border rounded-lg">
                    <Calendar size={16} className="text-gray-400" />
                    <input
                      type="date"
                      className="flex-1 border-none focus:outline-none text-gray-900"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      min={checkIn || new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button className="px-4 py-2 rounded-full border hover:border-gray-900 transition-colors text-sm">
                  Weekend
                </button>
                <button className="px-4 py-2 rounded-full border hover:border-gray-900 transition-colors text-sm">
                  Week
                </button>
                <button className="px-4 py-2 rounded-full border hover:border-gray-900 transition-colors text-sm">
                  Month
                </button>
                <button className="px-4 py-2 rounded-full border hover:border-gray-900 transition-colors text-sm">
                  Flexible
                </button>
              </div>
              
              <div className="mt-6 flex justify-end">
                <button 
                  className="text-sm font-medium"
                  onClick={() => setActiveTab('guests')}
                >
                  Next: Guests
                </button>
              </div>
            </div>
          )}
          
          {activeTab === 'guests' && (
            <div>
              <div className="space-y-6">
                {[
                  { type: 'adults', label: 'Adults', description: 'Ages 13 or above' },
                  { type: 'children', label: 'Children', description: 'Ages 2-12' },
                  { type: 'infants', label: 'Infants', description: 'Under 2' },
                  { type: 'pets', label: 'Pets', description: 'Service animals welcome' }
                ].map((item) => (
                  <div key={item.type} className="flex justify-between items-center py-3 border-b">
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        className={`w-8 h-8 rounded-full border flex items-center justify-center ${
                          (item.type === 'adults' && guests.adults <= 1) || guests[item.type] <= 0 
                            ? 'border-gray-200 text-gray-200 cursor-not-allowed' 
                            : 'border-gray-400 text-gray-600'
                        }`}
                        onClick={() => updateGuestCount(item.type, -1)}
                      >
                        -
                      </button>
                      <span className="w-4 text-center">{guests[item.type]}</span>
                      <button 
                        className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center text-gray-600"
                        onClick={() => updateGuestCount(item.type, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Footer with search button */}
        <div className="p-4 border-t flex justify-between items-center">
          <button 
            className="text-sm underline font-medium"
            onClick={onClose}
          >
            Cancel
          </button>
          
          <button 
            className="px-6 py-3 bg-theme-primary text-white rounded-lg font-medium flex items-center gap-2 hover:bg-theme-primary-hover transition-colors"
            onClick={handleSubmit}
          >
            <Search size={16} />
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
