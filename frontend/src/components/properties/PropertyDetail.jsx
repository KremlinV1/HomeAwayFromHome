import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Heart, Share, MapPin, Wifi, Car, Tv, Coffee, Users, Calendar, ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useProperty } from '../../contexts/PropertyContext';
import ImageGalleryModal from './ImageGalleryModal';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Find the property by ID from PropertyContext
  const { properties } = useProperty();
  const property = properties.find(p => p.id === id);
  
  // Pre-define variables that will be used in conditional rendering
  const safeImages = React.useMemo(() => {
    if (!property || !property.images || !Array.isArray(property.images)) {
      return [];
    }
    
    // Create a safe copy of images that filters out blob URLs which can cause errors
    return property.images.filter(imgUrl => {
      // Filter out invalid URLs or blob URLs that might be expired
      if (!imgUrl || (typeof imgUrl === 'string' && imgUrl.startsWith('blob:'))) {
        console.warn('Filtered out potentially invalid image URL:', imgUrl);
        return false;
      }
      return true;
    });
  }, [property]);
  
  // Use effect for any side-effects after computing safe images
  useEffect(() => {
    if (property && property.images && property.images.length > 0) {
      setIsLoading(true);
      
      // Log filtering results
      if (safeImages.length !== property.images.length) {
        console.log('Some images were filtered out for safety');
      }
      
      setIsLoading(false);
    }
  }, [property, safeImages]);
  
  // Define amenities here so it's not conditionally created
  const amenities = [
    { icon: Wifi, name: 'Wifi' },
    { icon: Car, name: 'Free parking' },
    { icon: Tv, name: 'TV' },
    { icon: Coffee, name: 'Kitchen' },
  ];

  // Return early only after all hooks have been called
  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Property not found</h1>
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

  // Amenities are now defined earlier, before any conditional returns

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates');
      return;
    }
    // Navigate to booking page with property and booking details
    navigate(`/booking/${property.id}`, {
      state: {
        property,
        checkIn,
        checkOut,
        guests
      }
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button 
          onClick={() => navigate('/')}
          className="mb-4 text-gray-600 hover:text-gray-900 transition-colors"
        >
          ← Back to listings
        </button>

        {/* Image Gallery Modal */}
        <ImageGalleryModal
          images={safeImages}
          initialIndex={currentImageIndex}
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
        />
        
        {/* Property Title and Actions */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <Star size={16} className="fill-current text-gray-900" />
                <span className="font-medium">{property.rating}</span>
                <span className="text-gray-600">({property.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin size={16} className="text-gray-600" />
                <span className="text-gray-600">{property.location}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Share size={16} />
              <span>Share</span>
            </button>
            <button 
              onClick={() => setIsFavorited(!isFavorited)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Heart size={16} className={isFavorited ? 'fill-red-500 text-red-500' : ''} />
              <span>Save</span>
            </button>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {/* Main Image */}
          <div className="aspect-square rounded-xl overflow-hidden relative group">
            <img
              src={property.images[currentImageIndex]}
              alt={property.title}
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => setIsGalleryOpen(true)}
            />
            
            {/* Navigation Arrows */}
            {property.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
                  }}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
                  }}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
            
            {/* Image counter */}
            <div className="absolute bottom-3 right-3 bg-black/60 px-2 py-1 rounded-md text-white text-sm">
              {currentImageIndex + 1} / {property.images.length}
            </div>
            
            {/* View all photos button */}
            <button 
              onClick={() => setIsGalleryOpen(true)}
              className="absolute bottom-3 left-3 bg-white/90 hover:bg-white px-3 py-1 rounded-md text-sm font-medium transition-colors shadow-sm"
            >
              View all photos
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {property.images.slice(1, 5).map((image, index) => (
              <div key={index} className="aspect-square rounded-xl overflow-hidden">
                <img
                  src={image}
                  onClick={() => setCurrentImageIndex(index + 1)}
                  className={`h-full w-full object-cover cursor-pointer transition-opacity duration-300 ${index === currentImageIndex - 1 ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}
                  alt={`Property ${index + 1}`}
                  onError={(e) => {
                    // Handle image load errors
                    console.error(`Failed to load image at index ${index}:`, image);
                    setImageErrors(prev => ({ ...prev, [index]: true }));
                    // Set fallback image
                    e.target.src = 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjByb29tfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60';
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Host Info */}
            <div className="border-b border-gray-200 pb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {property.type} hosted by Sarah
              </h2>
              <div className="flex items-center space-x-4 text-gray-600">
                <span>4 guests</span>
                <span>•</span>
                <span>2 bedrooms</span>
                <span>•</span>
                <span>2 beds</span>
                <span>•</span>
                <span>1 bathroom</span>
              </div>
            </div>

            {/* Amenities */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">What this place offers</h3>
              <div className="grid grid-cols-2 gap-4">
                {amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <amenity.icon size={20} className="text-gray-600" />
                    <span className="text-gray-900">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">About this place</h3>
              <p className="text-gray-600 leading-relaxed">
                Experience the perfect blend of comfort and style in this beautifully designed space. 
                Located in the heart of {property.location}, this property offers easy access to local 
                attractions while providing a peaceful retreat. The space features modern amenities, 
                thoughtful design, and everything you need for a memorable stay.
              </p>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 border border-gray-200 rounded-xl p-6 shadow-lg">
              <div className="flex items-baseline space-x-2 mb-6">
                <span className="text-2xl font-bold text-gray-900">${property.price}</span>
                <span className="text-gray-600">night</span>
              </div>

              {/* Booking Form */}
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                      style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                      style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                    style={{ '--tw-ring-color': 'var(--theme-primary)' }}
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>
                        {num} guest{num > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleBooking}
                className="w-full py-3 rounded-lg text-white font-medium transition-colors"
                style={{ 
                  backgroundColor: 'var(--theme-primary)',
                  ':hover': { backgroundColor: 'var(--theme-primary-hover)' }
                }}
              >
                Reserve
              </button>

              <p className="text-center text-sm text-gray-600 mt-4">
                You won't be charged yet
              </p>

              {/* Price Breakdown */}
              {checkIn && checkOut && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        ${property.price} x {Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))} nights
                      </span>
                      <span className="text-gray-900">
                        ${property.price * Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service fee</span>
                      <span className="text-gray-900">$25</span>
                    </div>
                    <div className="flex justify-between font-semibold text-lg pt-2 border-t border-gray-200">
                      <span>Total</span>
                      <span>
                        ${property.price * Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) + 25}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;

