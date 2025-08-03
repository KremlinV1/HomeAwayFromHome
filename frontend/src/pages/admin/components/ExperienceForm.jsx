import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Calendar, Globe, Clock, Users, DollarSign, Languages, Camera, Wifi, Laptop } from 'lucide-react';

const ExperienceForm = ({ experience, onClose, onSave, isOnlineExperience = false }) => {
  // Initial form state
  const initialFormState = {
    id: '',
    title: '',
    description: '',
    image: '',
    category: isOnlineExperience ? 'cooking' : 'outdoor',
    location: isOnlineExperience ? 'Online' : '',
    duration: 1,
    price: 0,
    maxGuests: isOnlineExperience ? 20 : 10,
    dates: [],
    languages: ['English'],
    status: 'draft',
    featured: false,
    host: {
      name: 'Current User', // Would be populated from auth context in real app
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
      rating: 5.0,
    },
    // Online experience specific fields
    requiresEquipment: false,
    equipment: [],
    platform: isOnlineExperience ? 'Zoom' : ''
  };

  const [form, setForm] = useState(initialFormState);
  const [dateInput, setDateInput] = useState('');
  const [languageInput, setLanguageInput] = useState('');
  const [equipmentInput, setEquipmentInput] = useState('');
  const [errors, setErrors] = useState({});
  const [previewImage, setPreviewImage] = useState('');

  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.classList.add('overflow-hidden');
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, []);

  // Load experience data if editing
  useEffect(() => {
    if (experience) {
      setForm(experience);
      setPreviewImage(experience.image);
    } else {
      // Generate a random ID for new experiences
      setForm({
        ...initialFormState,
        id: isOnlineExperience ? `OE-${Math.floor(1000 + Math.random() * 9000)}` : `E-${Math.floor(1000 + Math.random() * 9000)}`,
        created: new Date().toISOString()
      });
    }
  }, [experience, isOnlineExperience]);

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

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // In a real app, we would upload to a server or cloud storage
    // For now, we'll use a local URL
    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);
    
    setForm((prevForm) => ({
      ...prevForm,
      image: imageUrl
    }));

    // Clear validation error
    if (errors.image) {
      setErrors((prevErrors) => ({ ...prevErrors, image: null }));
    }
  };

  const addDate = () => {
    if (!dateInput) return;
    
    setForm((prevForm) => ({
      ...prevForm,
      dates: [...prevForm.dates, dateInput]
    }));
    setDateInput('');
  };

  const removeDate = (indexToRemove) => {
    setForm((prevForm) => ({
      ...prevForm,
      dates: prevForm.dates.filter((_, index) => index !== indexToRemove)
    }));
  };

  const addLanguage = () => {
    if (!languageInput) return;
    
    setForm((prevForm) => ({
      ...prevForm,
      languages: [...prevForm.languages, languageInput]
    }));
    setLanguageInput('');
  };

  const removeLanguage = (indexToRemove) => {
    setForm((prevForm) => ({
      ...prevForm,
      languages: prevForm.languages.filter((_, index) => index !== indexToRemove)
    }));
  };
  
  const addEquipment = () => {
    if (!equipmentInput) return;
    
    setForm((prevForm) => ({
      ...prevForm,
      equipment: [...prevForm.equipment, equipmentInput]
    }));
    setEquipmentInput('');
  };

  const removeEquipment = (indexToRemove) => {
    setForm((prevForm) => ({
      ...prevForm,
      equipment: prevForm.equipment.filter((_, index) => index !== indexToRemove)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.image) newErrors.image = 'Image is required';
    if (!form.location.trim()) newErrors.location = 'Location is required';
    if (form.price <= 0) newErrors.price = 'Price must be greater than 0';
    if (form.duration <= 0) newErrors.duration = 'Duration must be greater than 0';
    if (form.maxGuests <= 0) newErrors.maxGuests = 'Max guests must be greater than 0';
    if (form.dates.length === 0) newErrors.dates = 'At least one date is required';
    if (isOnlineExperience && !form.platform) newErrors.platform = 'Platform is required';
    if (form.languages.length === 0) newErrors.languages = 'At least one language is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave({
        ...form,
        rating: form.rating || 0,
        reviewCount: form.reviewCount || 0
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b flex-shrink-0">
          <h2 className="text-xl font-semibold text-gray-900">
            {experience ? 'Edit Experience' : 'Add New Experience'}
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Scrollable Form Content */}
        <div className="overflow-y-auto p-6 flex-1">
          <form id="experience-form" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                
                {/* Category */}
                <div className="mb-4">
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    {isOnlineExperience ? (
                      <>
                        <option value="cooking">Cooking</option>
                        <option value="wellness">Wellness</option>
                        <option value="arts">Arts & Crafts</option>
                        <option value="entertainment">Entertainment</option>
                        <option value="learning">Learning</option>
                      </>
                    ) : (
                      <>
                        <option value="outdoor">Outdoor</option>
                        <option value="food">Food & Drink</option>
                        <option value="arts">Arts & Culture</option>
                        <option value="wellness">Wellness</option>
                        <option value="history">History</option>
                      </>
                    )}
                  </select>
                </div>
                
                {/* Location */}
                <div className="mb-4">
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                    Location *
                  </label>
                  <div className="relative">
                    <Globe size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.location ? 'border-red-500' : 'border-gray-300'}`}
                    />
                  </div>
                  {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                </div>
                
                {/* Duration & Max Guests */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
                      Duration (hours) *
                    </label>
                    <div className="relative">
                      <Clock size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        id="duration"
                        name="duration"
                        value={form.duration}
                        onChange={handleNumberChange}
                        min="0.5"
                        step="0.5"
                        className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.duration ? 'border-red-500' : 'border-gray-300'}`}
                      />
                    </div>
                    {errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="maxGuests" className="block text-sm font-medium text-gray-700 mb-1">
                      Max Guests *
                    </label>
                    <div className="relative">
                      <Users size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        id="maxGuests"
                        name="maxGuests"
                        value={form.maxGuests}
                        onChange={handleNumberChange}
                        min="1"
                        className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.maxGuests ? 'border-red-500' : 'border-gray-300'}`}
                      />
                    </div>
                    {errors.maxGuests && <p className="text-red-500 text-xs mt-1">{errors.maxGuests}</p>}
                  </div>
                </div>
                
                {/* Price */}
                <div className="mb-4">
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                    Price per person ($) *
                  </label>
                  <div className="relative">
                    <DollarSign size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="number"
                      id="price"
                      name="price"
                      value={form.price}
                      onChange={handleNumberChange}
                      min="0.01"
                      step="0.01"
                      className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.price ? 'border-red-500' : 'border-gray-300'}`}
                    />
                  </div>
                  {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                </div>
              </div>
              
              {/* Right Column */}
              <div>
                {/* Image */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Experience Image *
                  </label>
                  <div className={`border-2 border-dashed rounded-lg p-4 text-center ${errors.image ? 'border-red-500' : 'border-gray-300'}`}>
                    {previewImage ? (
                      <div className="relative">
                        <img
                          src={previewImage}
                          alt="Experience preview"
                          className="max-h-48 mx-auto object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewImage('');
                            setForm((prevForm) => ({ ...prevForm, image: '' }));
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-48">
                        <Camera size={32} className="text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600 mb-2">Click to upload image</p>
                        <p className="text-xs text-gray-500">JPG, PNG or GIF (max. 2MB)</p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className={`absolute inset-0 w-full h-full opacity-0 cursor-pointer ${previewImage ? 'hidden' : ''}`}
                    />
                  </div>
                  {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
                </div>
                
                {/* Dates */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Available Dates *
                  </label>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="relative flex-1">
                      <Calendar size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        value={dateInput}
                        onChange={(e) => setDateInput(e.target.value)}
                        className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={addDate}
                      className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {form.dates.map((date, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded">
                        <span className="text-sm">{date}</span>
                        <button
                          type="button"
                          onClick={() => removeDate(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                  {errors.dates && <p className="text-red-500 text-xs mt-1">{errors.dates}</p>}
                </div>
                
                {/* Languages */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Languages *
                  </label>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="relative flex-1">
                      <Languages size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={languageInput}
                        onChange={(e) => setLanguageInput(e.target.value)}
                        placeholder="e.g. Spanish"
                        className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={addLanguage}
                      className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {form.languages.map((language, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded">
                        <span className="text-sm">{language}</span>
                        <button
                          type="button"
                          onClick={() => removeLanguage(index)}
                          className="text-red-500 hover:text-red-700"
                          disabled={index === 0 && language === 'English'} // Prevent removing default English
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                  {errors.languages && <p className="text-red-500 text-xs mt-1">{errors.languages}</p>}
                </div>
                
                {/* Online Experience Specific Fields */}
                {isOnlineExperience && (
                  <>
                    <div className="mb-4">
                      <label htmlFor="platform" className="block text-sm font-medium text-gray-700 mb-1">
                        Platform *
                      </label>
                      <div className="relative">
                        <Laptop size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <select
                          id="platform"
                          name="platform"
                          value={form.platform}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 pl-10 border rounded-md ${errors.platform ? 'border-red-500' : 'border-gray-300'}`}
                        >
                          <option value="">Select platform</option>
                          <option value="Zoom">Zoom</option>
                          <option value="Google Meet">Google Meet</option>
                          <option value="Microsoft Teams">Microsoft Teams</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      {errors.platform && <p className="text-red-500 text-xs mt-1">{errors.platform}</p>}
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <input
                          type="checkbox"
                          id="requiresEquipment"
                          name="requiresEquipment"
                          checked={form.requiresEquipment}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        <label htmlFor="requiresEquipment" className="text-sm font-medium text-gray-700">
                          Requires Equipment
                        </label>
                      </div>
                      
                      {form.requiresEquipment && (
                        <div className="ml-6 mt-2">
                          <div className="flex items-center space-x-2 mb-2">
                            <input
                              type="text"
                              value={equipmentInput}
                              onChange={(e) => setEquipmentInput(e.target.value)}
                              placeholder="e.g. Cooking utensils"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                            />
                            <button
                              type="button"
                              onClick={addEquipment}
                              className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          <div className="space-y-2">
                            {form.equipment.map((item, index) => (
                              <div key={index} className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded">
                                <span className="text-sm">{item}</span>
                                <button
                                  type="button"
                                  onClick={() => removeEquipment(index)}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
            
            {/* Status and Featured */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-200 pt-6">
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
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="featured"
                  name="featured"
                  checked={form.featured}
                  onChange={handleChange}
                  className="mr-2"
                />
                <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                  Featured Experience
                </label>
              </div>
            </div>
          </form>
        </div>
        
        {/* Footer with action buttons */}
        <div className="px-6 py-4 border-t bg-gray-50 flex justify-end space-x-2 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="experience-form"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            {experience ? 'Update Experience' : 'Create Experience'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceForm;
