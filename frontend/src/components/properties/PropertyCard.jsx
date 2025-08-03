import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, ChevronLeft, ChevronRight, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import ImageGalleryModal from './ImageGalleryModal';

const PropertyCard = ({ property }) => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [isFavorited, setIsFavorited] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const [validImages, setValidImages] = useState([]);

  // Handle different property field name formats from different sources
  const {
    id,
    images = [],
    title,
    type,
    location,
    price, // from some sources
    price_per_night, // from other sources
    pricePerNight, // from admin form
    rating,
    reviewCount,
    isGuestFavorite = false,
    dates = 'Available'
  } = property;
  
  // Normalize price from different possible field names
  const normalizedPrice = price || price_per_night || pricePerNight || 0;
  
  // Validate and filter out invalid images
  useEffect(() => {
    if (images && images.length > 0) {
      const filtered = images.filter(img => 
        img && typeof img === 'string' && !img.startsWith('blob:')
      );
      
      // If all images were filtered out, use a fallback
      if (filtered.length === 0) {
        filtered.push('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60');
      }
      
      setValidImages(filtered);
    } else {
      setValidImages(['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60']);
    }
  }, [images]);

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % validImages.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  };
  
  const handleImageError = (index) => {
    console.error(`Failed to load property card image at index ${index}:`, validImages[index]);
    setImageErrors(prev => ({ ...prev, [index]: true }));
  };

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  const handleCardClick = () => {
    navigate(`/property/${id}`);
  };
  
  const openGallery = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsGalleryOpen(true);
  };

  return (
    <div className="group cursor-pointer hover:shadow-md transition-shadow duration-300" onClick={handleCardClick}>
      {/* Property Image */}
      <div className="relative aspect-square mb-3 overflow-hidden rounded-xl cursor-pointer" onClick={openGallery}>
        {validImages.length > 0 && (
          <>
            {imageErrors[currentImageIndex] ? (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <div className="flex flex-col items-center justify-center p-4">
                  <ImageIcon size={40} className="text-gray-400 mb-2" />
                  <p className="text-gray-500 text-sm text-center">Image unavailable</p>
                </div>
              </div>
            ) : (
              <img
                src={validImages[currentImageIndex]}
                alt={title}
                className="object-cover w-full h-full group-hover:scale-105 transition-all duration-300 hover:brightness-105"
                onError={() => handleImageError(currentImageIndex)}
              />
            )}
            {/* Image Indicator - Only show when multiple images */}
            {validImages.length > 1 && (
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-md text-white text-xs">
                {currentImageIndex + 1} / {validImages.length}
              </div>
            )}
            
            {/* Navigation Controls */}
            {validImages.length > 1 && (
              <>
                {/* Navigation Dots */}
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
                  {validImages.map((_, index) => (
                    <div
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex(index);
                      }}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer hover:scale-125 ${
                        index === currentImageIndex ? 'bg-white scale-110' : 'bg-white/60 hover:bg-white/90'
                      }`}
                    />
                  ))}
                </div>
                
                {/* Previous button */}
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>
                
                {/* Next button */}
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>
                
                {/* Expand Gallery button */}
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button 
                    onClick={openGallery}
                    className="bg-white/90 hover:bg-white px-2 py-1 rounded text-xs font-medium shadow transition-all hover:shadow-md flex items-center"
                  >
                    <ExternalLink size={14} className="mr-1" />
                    View photos
                  </button>
                </div>
              </>
            )}

            {/* Favorite Button */}
            <button
              onClick={toggleFavorite}
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full hover:scale-110 transition-transform"
            >
              <Heart
                size={20}
                className={`${
                  isFavorited 
                    ? 'fill-red-500 text-red-500' 
                    : 'fill-black/20 text-white hover:fill-black/40'
                } transition-colors`}
              />
            </button>

            {/* Guest Favorite Badge */}
            {isGuestFavorite && (
              <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-800 shadow-sm">
                Guest favorite
              </div>
            )}
          </>
        )}
      </div>

      {/* Image Gallery Modal */}
      <ImageGalleryModal
        images={validImages}
        initialIndex={currentImageIndex}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />

      {/* Property Info */}
      <div className="space-y-1">
        {/* Location and Rating */}
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-gray-900 truncate pr-2">{location}</h3>
          {rating && (
            <div className="flex items-center space-x-1 flex-shrink-0">
              <Star size={12} className="fill-current text-gray-900" />
              <span className="text-sm text-gray-900">
                {rating}
                {reviewCount && (
                  <span className="text-gray-600"> ({reviewCount})</span>
                )}
              </span>
            </div>
          )}
        </div>

        {/* Property Type */}
        <p className="text-gray-600 text-sm truncate">{type}</p>

        {/* Dates */}
        <p className="text-gray-600 text-sm truncate">{dates}</p>

        {/* Price */}
        <div className="flex items-baseline space-x-1">
          <span className="font-medium text-gray-900">${normalizedPrice}</span>
          <span className="text-gray-600 text-sm">night</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;

