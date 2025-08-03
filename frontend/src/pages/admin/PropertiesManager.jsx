import React, { useState, useEffect } from 'react';
import { PlusCircle, Plus, Eye, Edit2, Trash2, Search, MapPin, Home, DollarSign, Star, Download, RefreshCw } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useProperty } from '../../contexts/PropertyContext';
import { propertyApi } from '../../utils/apiUtils';
import PropertyForm from './components/PropertyForm';

const PropertiesManager = () => {
  // For detecting mobile screens
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Add window resize listener to detect mobile screens
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { theme } = useTheme();
  const { properties, addProperty, updateProperty, deleteProperty: deletePropertyFromContext } = useProperty();
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  useEffect(() => {
    // Simply mark as not loading after a short delay to simulate API fetch
    // In a real app, this would fetch from an API
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  // Add new property handler
  const handleAddProperty = () => {
    setEditingProperty(null);
    setShowForm(true);
  };

  // Edit property handler
  const handleEditProperty = (property) => {
    setEditingProperty(property);
    setShowForm(true);
  };

  // Handle form close
  const handleFormClose = () => {
    setShowForm(false);
    setEditingProperty(null);
  };

  // Handle form save
  const handleFormSave = async (savedProperty) => {
    setShowForm(false);
    
    // Format property to match expected structure in PropertyContext
    const formattedProperty = {
      ...savedProperty,
      // Generate ID for new properties
      id: editingProperty ? savedProperty.id : `P-${Math.floor(1000 + Math.random() * 9000)}`,
      // Ensure created timestamp exists
      created: savedProperty.created || new Date().toISOString(),
      // Map property fields to the format expected by PropertyContext
      price_per_night: savedProperty.pricePerNight || 0,
      max_guests: savedProperty.guests || 1,
      // Make sure images are in the expected format
      images: Array.isArray(savedProperty.images) 
        ? savedProperty.images.filter(img => typeof img === 'string')
        : [],
      // Ensure rating exists
      rating: savedProperty.rating || 5.0,
      // Ensure reviewCount exists
      reviewCount: savedProperty.reviewCount || 0,
    };

    console.log('Saving property:', formattedProperty);
    
    try {
      // Save to API (will fall back to localStorage if API is unavailable)
      let result;
      
      if (editingProperty) {
        // Update existing property
        result = await propertyApi.update(formattedProperty);
        if (result.success) {
          // Update existing property in context
          updateProperty(formattedProperty);
        }
      } else {
        // Add new property
        result = await propertyApi.create(formattedProperty);
        if (result.success || result.useLocalStorage) {
          // Add new property to context
          addProperty(formattedProperty);
        }
      }
    } catch (error) {
      console.error('Error saving property:', error);
      // Even if API fails, still save to PropertyContext
      if (editingProperty) {
        updateProperty(formattedProperty);
      } else {
        addProperty(formattedProperty);
      }
    }
  };

  // Delete property
  const deleteProperty = (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      deletePropertyFromContext(id);
    }
  };

  const filteredProperties = properties.filter(property => {
    const matchesSearch = 
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'all' || property.type === selectedType;
    
    return matchesSearch && matchesType;
  });

  // Sort properties
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.created) - new Date(a.created);
      case 'priceHigh':
        return b.pricePerNight - a.pricePerNight;
      case 'priceLow':
        return a.pricePerNight - b.pricePerNight;
      case 'rating':
        return b.rating - a.rating;
      default:
        return new Date(b.created) - new Date(a.created);
    }
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Active
          </span>
        );
      case 'maintenance':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            Maintenance
          </span>
        );
      case 'draft':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            Draft
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {status}
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" 
               style={{ borderColor: 'var(--theme-primary)' }}></div>
          <p className="text-gray-600">Loading properties data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Property Management</h1>
              <p className="text-gray-600 mt-1">Manage your vacation rental listings</p>
            </div>
            <button
              onClick={handleAddProperty}
              className="flex items-center justify-center w-full sm:w-auto px-4 py-3 sm:py-2 rounded-lg text-white font-medium transition-colors"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <Plus size={20} className="mr-2" />
              Add Property
            </button>
            <button 
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium bg-white hover:bg-gray-50"
            >
              <Download size={18} className="mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm mb-4 sm:mb-6 p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center sm:justify-between gap-3 sm:gap-4">
            {/* Search */}
            <div className="relative w-full sm:flex-1 sm:min-w-[250px] mb-3 sm:mb-0">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              />
            </div>
            
            {/* Type Filter */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3 w-full sm:w-auto mb-3 sm:mb-0">
              <div className="text-sm text-gray-500 font-medium">Type:</div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full sm:w-auto border border-gray-300 rounded-md py-3 sm:py-2 pl-3 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              >
                <option value="all">All Types</option>
                <option value="apartment">Apartments</option>
                <option value="house">Houses</option>
                <option value="cabin">Cabins</option>
                <option value="villa">Villas</option>
              </select>
            </div>
            
            {/* Sort */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3 w-full sm:w-auto mb-3 sm:mb-0">
              <div className="text-sm text-gray-500 font-medium">Sort by:</div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-auto border border-gray-300 rounded-md py-3 sm:py-2 pl-3 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              >
                <option value="newest">Newest</option>
                <option value="price_high">Price: High to Low</option>
                <option value="price_low">Price: Low to High</option>
                <option value="rating">Rating</option>
              </select>
            </div>
            
            {/* Refresh Button */}
            <button 
              onClick={() => fetchProperties()}
              className="flex items-center justify-center w-full sm:w-auto text-gray-600 hover:text-gray-900 p-3 sm:p-2 border border-gray-200 rounded-lg sm:rounded-md"
            >
              <RefreshCw size={18} className="mr-2" />
              <span className="text-sm font-medium">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProperties.map((property) => (
            <div key={property.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Property Image */}
              <div className="aspect-video bg-gray-200 relative">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                {property.featured && (
                  <div className="absolute top-3 left-3 bg-theme-primary px-2 py-1 rounded-full text-xs font-medium text-white shadow-sm">
                    Featured
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  {getStatusBadge(property.status)}
                </div>
              </div>

              {/* Property Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-lg">{property.title}</h3>
                  <div className="flex items-center space-x-1">
                    <span className="text-sm text-yellow-500">★</span>
                    <span className="text-sm text-gray-900">{property.rating}</span>
                    <span className="text-xs text-gray-500">({property.reviewCount})</span>
                  </div>
                </div>
                
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <MapPin size={16} className="mr-1" />
                  {property.location}
                </div>
                
                <div className="flex flex-wrap gap-y-2 mb-3">
                  <div className="w-1/2 flex items-center text-sm text-gray-600">
                    <Home size={14} className="mr-1" />
                    {property.bedrooms} {property.bedrooms > 1 ? 'bedrooms' : 'bedroom'}
                  </div>
                  <div className="w-1/2 flex items-center text-sm text-gray-600">
                    {property.bathrooms} {Math.floor(property.bathrooms) === property.bathrooms ? 
                      (property.bathrooms > 1 ? 'bathrooms' : 'bathroom') : 
                      'bath'}
                  </div>
                  <div className="w-1/2 flex items-center text-sm text-gray-600">
                    Up to {property.guests} {property.guests > 1 ? 'guests' : 'guest'}
                  </div>
                  <div className="w-1/2 flex items-center text-sm text-gray-600">
                    {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="text-lg font-semibold text-gray-900">
                    ${property.price_per_night || property.pricePerNight}
                    <span className="text-sm font-normal text-gray-600"> / night</span>
                  </div>
                  <div className="flex space-x-1 sm:space-x-2">
                    <button
                      onClick={() => window.open(`/property/${property.id}`, '_blank')}
                      className="p-3 sm:p-2 text-gray-600 hover:text-gray-900 transition-colors rounded-md"
                      title="View Property"
                      aria-label="View Property"
                    >
                      <Eye size={isMobile ? 20 : 16} />
                    </button>
                    <button
                      onClick={() => handleEditProperty(property)}
                      className="p-3 sm:p-2 text-blue-600 hover:text-blue-800 transition-colors rounded-md"
                      title="Edit Property"
                      aria-label="Edit Property"
                    >
                      <Edit2 size={isMobile ? 20 : 16} />
                    </button>
                    <button
                      onClick={() => deleteProperty(property.id)}
                      className="p-3 sm:p-2 text-red-600 hover:text-red-800 transition-colors rounded-md"
                      title="Delete Property"
                      aria-label="Delete Property"
                    >
                      <Trash2 size={isMobile ? 20 : 16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedProperties.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search size={48} className="mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Property Form Modal */}
      {showForm && (
        <PropertyForm
          property={editingProperty}
          onClose={handleFormClose}
          onSave={handleFormSave}
        />
      )}
    </div>
  );
};

export default PropertiesManager;
