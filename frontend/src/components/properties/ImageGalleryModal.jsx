import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, AlertTriangle } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ImageGalleryModal = ({ images = [], initialIndex = 0, isOpen, onClose }) => {
  const { theme } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isLoading, setIsLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const [validImages, setValidImages] = useState([]);
  const thumbnailsRef = useRef(null);
  const thumbnailScrollStep = 200;

  // Validate images and filter out invalid ones
  useEffect(() => {
    if (images && images.length > 0) {
      // Validate images - remove any blob URLs or invalid entries
      const filtered = images.filter(img => 
        img && typeof img === 'string' && !img.startsWith('blob:')
      );
      
      if (filtered.length === 0) {
        // Add a fallback image if all images are invalid
        filtered.push('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60');
      }
      
      setValidImages(filtered);
      
      if (filtered.length !== images.length) {
        console.warn('Some images were filtered out due to invalid URLs', { 
          original: images.length, 
          filtered: filtered.length 
        });
      }
    } else {
      // If no images provided, use a fallback
      setValidImages(['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60']);
    }
  }, [images]);

  // Handle modal animation and reset current index when modal opens
  useEffect(() => {
    if (isOpen) {
      setModalVisible(true);
      // Make sure index is in range
      const safeIndex = validImages.length > 0 ? 
        Math.min(initialIndex, validImages.length - 1) : 0;
      setCurrentIndex(safeIndex);
      setIsZoomed(false);
    } else {
      const timer = setTimeout(() => {
        setModalVisible(false);
      }, 300); // Match this with the CSS transition duration
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialIndex, validImages]);
  
  // Scroll thumbnail into view when current index changes
  useEffect(() => {
    if (thumbnailsRef.current && isOpen) {
      const thumbnailElements = thumbnailsRef.current.querySelectorAll('.thumbnail-item');
      if (thumbnailElements[currentIndex]) {
        thumbnailElements[currentIndex].scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    }
  }, [currentIndex, isOpen]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'ArrowLeft':
          prevImage();
          break;
        case 'ArrowRight':
          nextImage();
          break;
        case 'Escape':
          onClose();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex]);

  if (!modalVisible && !isOpen) return null;
  
  // Scroll thumbnails carousel left/right
  const scrollThumbnails = (direction) => {
    if (thumbnailsRef.current) {
      const scrollAmount = direction === 'left' ? -thumbnailScrollStep : thumbnailScrollStep;
      thumbnailsRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  
  // Toggle image zoom
  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  const nextImage = () => {
    if (isZoomed) return; // Prevent navigation when zoomed
    setCurrentIndex((prevIndex) => (prevIndex + 1) % validImages.length);
    setIsLoading(true);
  };

  const prevImage = () => {
    if (isZoomed) return; // Prevent navigation when zoomed
    setCurrentIndex((prevIndex) => (prevIndex - 1 + validImages.length) % validImages.length);
    setIsLoading(true);
  };

  const handleImageLoad = () => {
    setIsLoading(false);
  };
  
  const handleImageError = (index) => {
    console.error(`Failed to load image at index ${index}`);
    setImageErrors(prev => ({ ...prev, [index]: true }));
    setIsLoading(false);
  };

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-300 ${isOpen ? 'bg-opacity-90 opacity-100' : 'bg-opacity-0 opacity-0 pointer-events-none'}`}
      onClick={() => isZoomed ? toggleZoom() : onClose()}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all hover:scale-110"
        aria-label="Close gallery"
      >
        <X size={24} />
      </button>

      {/* Zoom button */}
      <button
        onClick={(e) => { e.stopPropagation(); toggleZoom(); }}
        className="absolute top-4 left-4 z-50 p-2 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70 transition-all hover:scale-110"
        aria-label={isZoomed ? "Exit zoom" : "Zoom image"}
      >
        <ZoomIn size={24} />
      </button>

      {/* Navigation Controls - only show when multiple images */}
      {validImages.length > 1 && !isZoomed && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/80 text-gray-800 hover:bg-white transition-all shadow-md hover:shadow-lg hover:scale-105"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/80 text-gray-800 hover:bg-white transition-all shadow-md hover:shadow-lg hover:scale-105"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      {/* Main image container */}
      <div 
        className={`relative w-full max-w-6xl max-h-full flex flex-col items-center transition-transform duration-300 ${isOpen ? 'translate-y-0' : 'translate-y-8'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Loading spinner */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-t-2 border-white"></div>
              <div className="text-white mt-4 text-sm">Loading image...</div>
            </div>
          </div>
        )}
        
        {/* Main Image */}
        <div className="relative w-full flex justify-center">
          {imageErrors[currentIndex] ? (
            <div className="flex flex-col items-center justify-center p-8 bg-gray-100 rounded-lg">
              <AlertTriangle size={48} className="text-amber-500 mb-2" />
              <p className="text-gray-700">Unable to load this image</p>
            </div>
          ) : (
            <img
              src={validImages[currentIndex]}
              alt={`Gallery image ${currentIndex + 1}`}
              className={`max-h-[70vh] max-w-full object-contain transition-all duration-500 ${isLoading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'} ${isZoomed ? 'cursor-zoom-out max-h-none' : 'cursor-zoom-in hover:opacity-95'}`}
              onLoad={handleImageLoad}
              onError={() => handleImageError(currentIndex)}
              style={isZoomed ? { maxHeight: 'none', maxWidth: 'none', objectFit: 'cover' } : {}}
              onClick={(e) => { e.stopPropagation(); toggleZoom(); }}
            />
          )}
        </div>
        
        {/* Image counter */}
        <div className="mt-4 bg-black/70 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm shadow-lg">
          {currentIndex + 1} / {validImages.length}
        </div>

        {/* Interactive Thumbnail Carousel */}
        {!isZoomed && validImages.length > 1 && (
          <div className="mt-6 w-full relative max-w-4xl px-10">
            {/* Thumbnail Carousel Controls */}
            <button 
              onClick={(e) => { e.stopPropagation(); scrollThumbnails('left'); }} 
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full bg-white/80 text-gray-800 hover:bg-white transition-colors"
              aria-label="Scroll thumbnails left"
            >
              <ChevronLeft size={16} />
            </button>
            
            <button 
              onClick={(e) => { e.stopPropagation(); scrollThumbnails('right'); }} 
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full bg-white/80 text-gray-800 hover:bg-white transition-colors"
              aria-label="Scroll thumbnails right"
            >
              <ChevronRight size={16} />
            </button>
            
            {/* Thumbnails Container */}
            <div 
              ref={thumbnailsRef}
              className="flex space-x-2 overflow-x-auto pb-2 px-2 scrollbar-hide scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {validImages.map((image, index) => (
                <div
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(index);
                    setIsLoading(true);
                  }}
                  className={`thumbnail-item w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 cursor-pointer transition-all duration-300 ${index === currentIndex ? 'border-white scale-105 shadow-lg' : 'border-white/30 hover:border-white/70'}`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${index === currentIndex ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGalleryModal;
