import React, { useState, useEffect, useRef } from 'react';
import { propertyApi } from '../../../utils/apiUtils';
import { X, Plus, Trash2, Home, MapPin, Bed, Bath, Users, DollarSign, Camera, Tag, Image as ImageIcon, Upload } from 'lucide-react';
import { useProperty } from '../../../contexts/PropertyContext';

const PropertyForm = ({ property, onClose, onSave }) => {
  // Access property context functions
  const { refreshProperties } = useProperty();
  // For detecting mobile screens
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Add window resize listener to detect mobile screens
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const initialFormState = {
    id: '',
    title: '',
    description: '',
    images: [],
    type: 'apartment',
    location: '',
    bedrooms: 1,
    bathrooms: 1,
    guests: 1,
    pricePerNight: 0,
    amenities: ['Wifi'],
    host: {
      name: 'Current Host', // Would be populated from auth context in real app
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
      rating: 5.0,
    },
    status: 'draft',
    featured: false
  };

  const [form, setForm] = useState(initialFormState);
  const [imageUrl, setImageUrl] = useState('');
  const [amenityInput, setAmenityInput] = useState('');
  const [errors, setErrors] = useState({});
  const [previewImages, setPreviewImages] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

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

  // Load property data if editing
  useEffect(() => {
    if (property) {
      setForm(property);
      // Set preview images if property has images
      if (property.images && property.images.length > 0) {
        setPreviewImages(property.images.map(url => ({
          url,
          isUploaded: true
        })));
      }
    } else {
      // Generate a random ID for new properties
      setForm({
        ...initialFormState,
        id: `P-${Math.floor(1000 + Math.random() * 9000)}`,
        created: new Date().toISOString()
      });
    }
  }, [property]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setForm((prevForm) => ({
      ...prevForm,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear validation error when field is edited
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: null }));
    }
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    const numValue = parseFloat(value);
    
    setForm((prevForm) => ({
      ...prevForm,
      [name]: isNaN(numValue) ? 0 : numValue
    }));

    // Clear validation error when field is edited
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: null }));
    }
  };

  const addImage = () => {
    if (!imageUrl.trim()) return;
    
    const newImages = [...previewImages, imageUrl];
    setPreviewImages(newImages);
    
    setForm((prevForm) => ({
      ...prevForm,
      images: newImages
    }));
    
    setImageUrl('');
    
    // Clear validation error
    if (errors.images) {
      setErrors((prevErrors) => ({ ...prevErrors, images: null }));
    }
  };

  const removeImage = (indexToRemove) => {
    // Get the image URL being removed
    const imageUrlToRemove = previewImages[indexToRemove]?.url;
    
    // Update preview images
    setPreviewImages(prevPreviews => 
      prevPreviews.filter((_, index) => index !== indexToRemove)
    );
    
    // Update form data to remove this image
    setForm(prevForm => ({
      ...prevForm,
      images: prevForm.images.filter(url => url !== imageUrlToRemove)
    }));
    
    // No need to revoke Data URLs as they don't create references
    // that need to be cleaned up like Blob URLs do
  };

  const addAmenity = () => {
    if (!amenityInput.trim()) return;
    
    setForm((prevForm) => ({
      ...prevForm,
      amenities: [...prevForm.amenities, amenityInput]
    }));
    
    setAmenityInput('');
  };

  const removeAmenity = (indexToRemove) => {
    setForm((prevForm) => ({
      ...prevForm,
      amenities: prevForm.amenities.filter((_, index) => index !== indexToRemove)
    }));
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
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
              setForm(prevForm => {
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

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.location.trim()) newErrors.location = 'Location is required';
    if (form.pricePerNight <= 0) newErrors.pricePerNight = 'Price must be greater than 0';
    if (form.bedrooms <= 0) newErrors.bedrooms = 'Bedrooms must be greater than 0';
    if (form.bathrooms <= 0) newErrors.bathrooms = 'Bathrooms must be greater than 0';
    if (form.guests <= 0) newErrors.guests = 'Guests must be greater than 0';
    if (form.images.length === 0) newErrors.images = 'At least one image is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Prevent double submission
    if (isUploading) {
      console.log('Submission blocked: Upload in progress');
      return;
    }
    
    if (!validateForm()) {
      return;
    }
    
    // Check if we're creating a new property or updating an existing one
    const isNewProperty = !property;
    
    try {
      // Mobile safety: Ensure we have valid image URLs
      const safeImages = previewImages
        .filter(img => img && img.url && typeof img.url === 'string')
        .map(img => img.url.startsWith('blob:') ? 
          // Replace blob URLs with a placeholder for mobile safety
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjByb29tfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60' : 
          img.url
        );
      
      // Process property data
      const propertyData = {
        ...form,
        updated: new Date().toISOString(),
        // For a new property, set creation date
        ...(isNewProperty && { created: new Date().toISOString() }),
        // Use safe image URLs
        images: safeImages.length > 0 ? safeImages : [
          // Fallback image if none provided
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjByb29tfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60'
        ]
      };
      
      // Call the appropriate API method
      let result;
      if (isNewProperty) {
        result = await propertyApi.create(propertyData);
      } else {
        result = await propertyApi.update(propertyData);
      }
      
      // Handle the response
      if (result.success || result.useLocalStorage) {
        // Force refresh properties to ensure changes are available in other contexts
        try {
          if (typeof refreshProperties === 'function') {
            // Call without await since it might not be async
            refreshProperties();
          }
          
          // Try to trigger a localStorage update event for other tabs/contexts
          if (process.env.NODE_ENV === 'production') {
            console.log('Broadcasting property update to other tabs/contexts');
            // This helps trigger the 'storage' event in other tabs
            localStorage.setItem('stayhub_properties_signal', Date.now().toString());
            localStorage.removeItem('stayhub_properties_signal');
          }
          
          // Call onSave with small delay on mobile to prevent rendering issues
          if (isMobile) {
            setTimeout(() => {
              onSave(propertyData);
              onClose();
            }, 100);
          } else {
            onSave(propertyData);
            onClose();
          }
        } catch (err) {
          console.warn('Post-save operations error:', err);
          // Still consider it a success even if refresh fails
          onSave(propertyData);
          onClose();
        }
      } else {
        setErrors({
          form: 'Failed to save property. Please try again.'
        });
      }
    } catch (error) {
      console.error('Error saving property:', error);
      setErrors({
        form: 'An unexpected error occurred. Please try again.'
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-2 sm:px-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-screen overflow-hidden my-2 sm:my-4">
        <div className="p-3 sm:p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 50px)' }}>
          <h2 className="text-xl font-semibold text-gray-900">
            {property ? 'Edit Property' : 'Add New Property'}
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X size={24} />
          </button>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Left Column */}
              <div>
                {/* Title */}
                <div className="mb-4">
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-md ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                </div>
                
                {/* Description */}
                <div className="mb-4">
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Description *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full px-3 py-2 border rounded-md ${errors.description ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                </div>
                
                {/* Type */}
                <div className="mb-4">
                  <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                    Property Type *
                  </label>
                  <div className="relative">
                    <Home size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <select
                      id="type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="apartment">Apartment</option>
                      <option value="house">House</option>
                      <option value="cabin">Cabin</option>
                      <option value="cottage">Cottage</option>
                      <option value="villa">Villa</option>
                      <option value="condo">Condo</option>
                      <option value="townhouse">Townhouse</option>
                    </select>
                  </div>
                </div>
                
                {/* Location */}
                <div className="mb-4">
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                    Location *
                  </label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="City, State"
                      className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.location ? 'border-red-500' : 'border-gray-300'}`}
                    />
                  </div>
                  {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                </div>
                
                {/* Rooms & Guests */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4">
                  <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700 mb-1">
                      Bedrooms *
                    </label>
                    <div className="relative">
                      <Bed size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        id="bedrooms"
                        name="bedrooms"
                        value={form.bedrooms}
                        onChange={handleNumberChange}
                        min="1"
                        className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.bedrooms ? 'border-red-500' : 'border-gray-300'}`}
                      />
                    </div>
                    {errors.bedrooms && <p className="text-red-500 text-xs mt-1">{errors.bedrooms}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700 mb-1">
                      Bathrooms *
                    </label>
                    <div className="relative">
                      <Bath size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        id="bathrooms"
                        name="bathrooms"
                        value={form.bathrooms}
                        onChange={handleNumberChange}
                        min="0.5"
                        step="0.5"
                        className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.bathrooms ? 'border-red-500' : 'border-gray-300'}`}
                      />
                    </div>
                    {errors.bathrooms && <p className="text-red-500 text-xs mt-1">{errors.bathrooms}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
                      Max Guests *
                    </label>
                    <div className="relative">
                      <Users size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        id="guests"
                        name="guests"
                        value={form.guests}
                        onChange={handleNumberChange}
                        min="1"
                        className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.guests ? 'border-red-500' : 'border-gray-300'}`}
                      />
                    </div>
                    {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests}</p>}
                  </div>
                </div>
                
                {/* Price */}
                <div className="mb-4">
                  <label htmlFor="pricePerNight" className="block text-sm font-medium text-gray-700 mb-1">
                    Price per Night ($) *
                  </label>
                  <div className="relative">
                    <DollarSign size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="number"
                      id="pricePerNight"
                      name="pricePerNight"
                      value={form.pricePerNight}
                      onChange={handleNumberChange}
                      min="0.01"
                      step="0.01"
                      className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.pricePerNight ? 'border-red-500' : 'border-gray-300'}`}
                    />
                  </div>
                  {errors.pricePerNight && <p className="text-red-500 text-xs mt-1">{errors.pricePerNight}</p>}
                </div>
              </div>
              
              {/* Right Column */}
              <div>
                {/* Image Upload Section */}
                <div className="col-span-full mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Property Images
                  </label>
                  
                  {/* Image Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
                    {/* Preview Images */}
                    {previewImages.map((preview, index) => (
                      <div key={index} className="relative aspect-[4/3] rounded-lg overflow-hidden group">
                        <img 
                          src={preview.url || preview} 
                          alt={`Property image ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="p-1.5 bg-red-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        
                        {preview.isUploaded === false && (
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
                      className="aspect-[4/3] rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition"
                    >
                      <div className="p-2 rounded-full bg-blue-50 mb-2">
                        <ImageIcon size={20} className="text-blue-600" />
                      </div>
                      <p className="text-sm font-medium text-gray-600">Add Images</p>
                      <p className="text-xs text-gray-500 mt-1">JPG, PNG, WebP</p>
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
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                      <div 
                        className="bg-blue-600 h-2.5 rounded-full" 
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  )}
                  
                  <p className="text-sm text-gray-500">
                    Upload high-quality images of your property. First image will be used as the main photo.
                  </p>
                </div>
                
                {/* Amenities */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amenities
                  </label>
                  <div className="mb-2">
                    <div className="flex">
                      <div className="relative flex-1">
                        <Tag size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          value={amenityInput}
                          onChange={(e) => setAmenityInput(e.target.value)}
                          placeholder="Add amenity..."
                          className="w-full px-3 py-3 pl-10 border border-gray-300 rounded-l-md focus:outline-none text-base"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={addAmenity}
                        className="px-4 py-3 bg-blue-600 text-white rounded-r-md min-w-[70px]"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {form.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                        <span className="text-xs text-gray-800">{amenity}</span>
                        <button
                          type="button"
                          onClick={() => removeAmenity(index)}
                          className="ml-1 text-gray-500 hover:text-red-500"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Status & Featured */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      id="status"
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="draft">Draft</option>
                      <option value="active">Active</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center h-full pt-6">
                    <input
                      type="checkbox"
                      id="featured"
                      name="featured"
                      checked={form.featured}
                      onChange={handleChange}
                      className="h-5 w-5 text-blue-600 border-gray-300 rounded"
                    />
                    <label htmlFor="featured" className="ml-2 block text-sm text-gray-900">
                      Featured Property
                    </label>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Submit Buttons */}
            <div className="flex justify-end sm:gap-3 mt-4 sm:mt-6 pt-4 sm:pt-6 border-t">
              <button
                type="button"
                onClick={onClose}
                className="w-1/2 sm:w-auto px-4 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 sm:w-auto px-4 py-3 text-base font-medium rounded-md text-white shadow-sm"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                {property ? 'Save Changes' : 'Add Property'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PropertyForm;
