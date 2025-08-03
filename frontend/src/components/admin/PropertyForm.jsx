import React, { useState, useEffect, useRef } from 'react';
import { X, Upload, Camera, Trash2, Plus, Image as ImageIcon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { propertyApi } from '../../utils/apiUtils';
import { useProperty } from '../../contexts/PropertyContext';

const PropertyForm = ({ onClose, property = null, onSave }) => {
  const { theme } = useTheme();
  const { refreshProperties } = useProperty();
  const [formData, setFormData] = useState({
    title: '',
    type: 'apartment',
    location: '',
    price_per_night: '',
    bedrooms: 1,
    bathrooms: 1,
    max_guests: 2,
    description: '',
    amenities: [],
    images: [],
  });
  const [previewImages, setPreviewImages] = useState([]);
  const fileInputRef = useRef(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Prefill form if editing existing property
  useEffect(() => {
    if (property) {
      setFormData({
        ...property,
        price_per_night: property.price_per_night.toString(),
        bedrooms: property.bedrooms || 1,
        bathrooms: property.bathrooms || 1,
        max_guests: property.max_guests || 2,
      });
      
      // Set preview images if property has images
      if (property.images && property.images.length > 0) {
        setPreviewImages(property.images.map(url => ({
          url,
          isUploaded: true
        })));
      }
    }
  }, [property]);

  // Component cleanup and initialization
  useEffect(() => {
    // Initialize any required state or resources
    
    return () => {
      // With data URLs we don't need to revoke URLs as they're automatically garbage collected
      // Still good practice to clean up any remaining resources
      if (isUploading) {
        setIsUploading(false);
      }
    };
  }, [isUploading]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for this field when user makes changes
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };
  
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    
    // Simulate upload progress
    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsUploading(false);
        setUploadProgress(0);
        
        // Process files in a batch to avoid hook rendering issues
        const processAllFiles = async () => {
          // Process files sequentially to avoid state update issues
          for (const file of files) {
            try {
              // Use a Promise-based wrapper around FileReader for cleaner code
              const dataUrl = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target.result);
                reader.onerror = (e) => reject(e);
                reader.readAsDataURL(file);
              });
              
              // Generate a unique ID for this image
              const imageId = `img-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
              
              // Add the new image to our preview array with consistent structure
              const newPreview = {
                url: dataUrl,
                file,
                isUploaded: false,
                id: imageId
              };
              
              // Update preview state once per file (avoids race conditions)
              setPreviewImages(prevPreviews => [...prevPreviews, newPreview]);
              
              // Simulate successful upload after a delay
              await new Promise(resolve => setTimeout(resolve, 1000));
              
              // Mark as uploaded
              setPreviewImages(prevPreviews => 
                prevPreviews.map(preview => 
                  preview.id === imageId ? { ...preview, isUploaded: true } : preview
                )
              );
              
              // Add to form data
              setFormData(prevForm => {
                const currentImages = prevForm.images || [];
                return { ...prevForm, images: [...currentImages, dataUrl] };
              });
            } catch (err) {
              console.error('Error processing file:', err);
            }
          }
        };
        
        // Kick off the processing
        processAllFiles();
      }
    }, 100);
  };
  
  const handleRemoveImage = (indexToRemove) => {
    // Get the image URL being removed
    const imageUrlToRemove = previewImages[indexToRemove]?.url;
    
    // Update preview images
    setPreviewImages(prevPreviews => 
      prevPreviews.filter((_, index) => index !== indexToRemove)
    );
    
    // Update form data to remove this image
    setFormData(prevForm => ({
      ...prevForm,
      images: (prevForm.images || []).filter(url => url !== imageUrlToRemove)
    }));
    
    // No need to revoke Data URLs as they don't create references
    // that need to be cleaned up like Blob URLs do
  };
  
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleAmenityChange = (amenity) => {
    if (formData.amenities.includes(amenity)) {
      setFormData({
        ...formData,
        amenities: formData.amenities.filter(a => a !== amenity)
      });
    } else {
      setFormData({
        ...formData,
        amenities: [...formData.amenities, amenity]
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = 'Title is required';
    if (!formData.location) newErrors.location = 'Location is required';
    if (!formData.price_per_night) newErrors.price_per_night = 'Price is required';
    if (parseFloat(formData.price_per_night) <= 0) newErrors.price_per_night = 'Price must be greater than zero';
    if (!formData.description) newErrors.description = 'Description is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Process images (convert from FileList to array of URLs)
      let processedImages = [];
      
      // Only process actual file objects (Blob instances)
      if (formData.images && formData.images.length > 0) {
        // Filter to ensure we only have valid Blob objects
        const validFiles = Array.from(formData.images).filter(file => file instanceof Blob);
        
        // Process valid files
        if (validFiles.length > 0) {
          processedImages = await Promise.all(
            validFiles.map((file) => {
              return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.readAsDataURL(file);
              });
            })
          );
        }
      }

      // Create the final property object
      const propertyToSave = {
        ...formData,
        images: [...processedImages, ...previewImages.filter(img => img.isUploaded).map(img => img.url)], // Combine new and existing
        id: property ? property.id : Date.now().toString(), // Use existing ID or create new
        created: property ? property.created : new Date().toISOString(),
        updated: new Date().toISOString(),
      };

      // Save the property
      if (property) {
        // Update existing
        await propertyApi.update(propertyToSave);
      } else {
        // Create new
        await propertyApi.create(propertyToSave);
      }

      // Force refresh properties to ensure changes are available in other contexts
      refreshProperties();
      
      // Try to trigger a localStorage update event for other tabs/contexts
      if (process.env.NODE_ENV === 'production') {
        console.log('Broadcasting property update to other tabs/contexts');
        try {
          // This helps trigger the 'storage' event in other tabs
          const currentData = localStorage.getItem('stayhub_properties');
          localStorage.setItem('stayhub_properties_signal', Date.now().toString());
          localStorage.removeItem('stayhub_properties_signal');
        } catch (err) {
          console.warn('Failed to broadcast property update:', err);
        }
      }

      onSave(propertyToSave);
      setFormData({
        title: '',
        type: 'apartment',
        location: '',
        price_per_night: '',
        bedrooms: 1,
        bathrooms: 1,
        max_guests: 2,
        description: '',
        amenities: [],
        images: [],
      });
      setPreviewImages([]);
    } catch (error) {
      console.error('Error saving property:', error);
      setErrors({ form: error.message || 'An error occurred while saving the property' });
    } finally {
      setLoading(false);
    }
  };

  const amenityOptions = [
    'wifi', 'kitchen', 'washer', 'dryer', 'ac', 'heating', 
    'tv', 'pool', 'hot_tub', 'free_parking', 'gym', 
    'breakfast', 'workspace', 'self_check_in'
  ];
  
  const propertyTypes = [
    'apartment', 'house', 'guesthouse', 'hotel', 
    'cabin', 'villa', 'condo', 'cottage'
  ];

  return (
    <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
      <div className={`bg-${theme === 'dark' ? 'gray-800' : 'white'} rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{property ? 'Edit Property' : 'Add New Property'}</h2>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        {errors.form && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'} ${errors.title ? 'border-red-500' : ''}`}
              />
              {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Property Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
              >
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'} ${errors.location ? 'border-red-500' : ''}`}
                placeholder="City, State, Country"
              />
              {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Price Per Night</label>
              <div className="relative">
                <span className="absolute left-3 top-2">$</span>
                <input
                  type="number"
                  name="price_per_night"
                  value={formData.price_per_night}
                  onChange={handleChange}
                  className={`w-full p-2 pl-7 border rounded ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'} ${errors.price_per_night ? 'border-red-500' : ''}`}
                  min="0"
                  step="0.01"
                />
              </div>
              {errors.price_per_night && <p className="text-red-500 text-sm mt-1">{errors.price_per_night}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Bedrooms</label>
              <input
                type="number"
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleChange}
                className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Bathrooms</label>
              <input
                type="number"
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
                className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
                min="0"
                step="0.5"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Max Guests</label>
              <input
                type="number"
                name="max_guests"
                value={formData.max_guests}
                onChange={handleChange}
                className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'}`}
                min="1"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className={`w-full p-2 border rounded ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'} ${errors.description ? 'border-red-500' : ''}`}
            ></textarea>
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
          </div>
          
          {/* Image Upload Section */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Property Images</label>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-4">
              {/* Image Previews */}
              {previewImages.map((preview, index) => (
                <div 
                  key={index} 
                  className={`relative aspect-[4/3] rounded-lg overflow-hidden border ${theme === 'dark' ? 'border-gray-600' : 'border-gray-300'} group`}
                >
                  <img 
                    src={preview.url} 
                    alt={`Property image ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="p-1.5 bg-red-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  {!preview.isUploaded && (
                    <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
                        <p className="text-white text-xs mt-1">Uploading...</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {/* Upload Button */}
              <div 
                onClick={triggerFileInput}
                className={`aspect-[4/3] rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition ${theme === 'dark' ? 'border-gray-600' : 'border-gray-300'}`}
              >
                <div className="p-2 rounded-full bg-blue-50 dark:bg-blue-900 mb-2">
                  <ImageIcon size={20} className="text-blue-600 dark:text-blue-300" />
                </div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Add Images</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">JPG, PNG, WebP</p>
              </div>
              
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleImageUpload} 
                accept="image/*"
                multiple
                className="hidden"
              />
            </div>
            
            {isUploading && (
              <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mb-4">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full" 
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            )}
            
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Upload high-quality images of your property. First image will be used as the main photo.
            </p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Amenities</label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {amenityOptions.map(amenity => (
                <div key={amenity} className="flex items-center">
                  <input
                    type="checkbox"
                    id={amenity}
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    className="mr-2"
                  />
                  <label htmlFor={amenity} className="text-sm capitalize">
                    {amenity.replace('_', ' ')}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 rounded ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : property ? 'Update Property' : 'Add Property'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PropertyForm;
