import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { propertyApi } from '../utils/apiUtils';

// Default fallback image for invalid images
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90ZWwlMjByb29tfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60';

// Create the property context
export const PropertyContext = createContext(null);

export const PropertyProvider = ({ children }) => {
  const { currentUser } = useAuth();
  
  // Initialize state from local storage if available
  const [properties, setProperties] = useState(() => {
    const savedProperties = localStorage.getItem('stayhub_properties');
    return savedProperties ? JSON.parse(savedProperties) : [];
  });
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastSync, setLastSync] = useState(null);

  // Validate image URLs in properties to prevent WebKitBlobResource errors
  const validateAndCleanProperties = (propertyList) => {
    if (!propertyList || !Array.isArray(propertyList)) return [];
    
    return propertyList.map(property => {
      // Create a safe copy of the property
      const cleanedProperty = { ...property };
      
      // Validate images array
      if (cleanedProperty.images && Array.isArray(cleanedProperty.images)) {
        // Filter out invalid URLs (blob:, null, undefined)
        const validImages = cleanedProperty.images.filter(imgUrl => 
          imgUrl && typeof imgUrl === 'string' && !imgUrl.startsWith('blob:')
        );
        
        // If all images were invalid, add a fallback
        if (validImages.length === 0) {
          validImages.push(FALLBACK_IMAGE);
        }
        
        cleanedProperty.images = validImages;
      } else {
        // Ensure property has an images array with at least a fallback
        cleanedProperty.images = [FALLBACK_IMAGE];
      }
      
      return cleanedProperty;
    });
  };
  
  // Update local storage when properties change
  useEffect(() => {
    // Clean properties before saving to localStorage
    const cleanedProperties = validateAndCleanProperties(properties);
    
    // Always save to localStorage, even when empty (to clear previous data)
    localStorage.setItem('stayhub_properties', JSON.stringify(cleanedProperties));
    setIsLoading(false);
    console.log('Properties updated in localStorage:', cleanedProperties.length);
    
    // Record sync timestamp
    setLastSync(new Date().toISOString());
  }, [properties]);
  
  // Initial load from API or localStorage
  useEffect(() => {
    async function fetchProperties() {
      setIsLoading(true);
      setError(null);
      
      try {
        // Always try to fetch from API first
        const result = await propertyApi.getAll();
        
        if (result.success && result.properties) {
          // API fetch successful - always use API data as the source of truth
          console.log('Loaded properties from API:', result.properties.length);
          const cleanedProperties = validateAndCleanProperties(result.properties);
          setProperties(cleanedProperties);
          
          // Save API data to localStorage for offline use
          localStorage.setItem('stayhub_properties', JSON.stringify(cleanedProperties));
          setLastSync(new Date().toISOString());
        } else if (!result.useLocalStorage) {
          // API returned successfully but with no data or error
          console.warn('API returned success but no properties data');
          setProperties([]);
          localStorage.setItem('stayhub_properties', JSON.stringify([]));
        } else {
          // API returned useLocalStorage flag - fall back to localStorage
          console.log('API unavailable, using localStorage fallback');
          const savedProperties = localStorage.getItem('stayhub_properties');
          const fallbackProperties = savedProperties ? JSON.parse(savedProperties) : [];
          const cleanedProperties = validateAndCleanProperties(fallbackProperties);
          setProperties(cleanedProperties);
        }
      } catch (err) {
        console.error('Error loading properties:', err);
        setError('Failed to load properties. Please try again later.');
        
        // Fall back to localStorage as last resort
        const savedProperties = localStorage.getItem('stayhub_properties');
        const fallbackProperties = savedProperties ? JSON.parse(savedProperties) : [];
        const cleanedProperties = validateAndCleanProperties(fallbackProperties);
        setProperties(cleanedProperties);
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchProperties();
    
    // Set up a localStorage change listener for cross-tab communication
    const handleStorageChange = (e) => {
      if (e.key === 'stayhub_properties') {
        console.log('Properties updated in another tab/context, refreshing...');
        try {
          const newProperties = JSON.parse(e.newValue || '[]');
          const cleanedProperties = validateAndCleanProperties(newProperties);
          setProperties(cleanedProperties);
        } catch (err) {
          console.error('Error parsing updated properties:', err);
        }
      }
    };
    
    // Add event listener for storage changes
    window.addEventListener('storage', handleStorageChange);
    
    // Clean up event listener on unmount
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Add a new property
  const addProperty = async (propertyData) => {
    try {
      // Clean up any potentially invalid image URLs
      let cleanImages = [];
      if (propertyData.images && Array.isArray(propertyData.images)) {
        cleanImages = propertyData.images.filter(imgUrl => 
          imgUrl && typeof imgUrl === 'string' && !imgUrl.startsWith('blob:')
        );
        
        if (cleanImages.length === 0) {
          cleanImages = [FALLBACK_IMAGE];
        }
        propertyData.images = cleanImages;
      } else {
        propertyData.images = [FALLBACK_IMAGE];
      }
      
      // Generate a unique ID if not provided
      if (!propertyData.id) {
        propertyData.id = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      }
      
      // Add timestamps
      const now = new Date().toISOString();
      propertyData.createdAt = now;
      propertyData.updatedAt = now;
      
      // Add host details if logged in
      if (currentUser) {
        propertyData.host = {
          id: currentUser.id,
          name: currentUser.firstName + ' ' + currentUser.lastName,
          image: currentUser.profileImage
        };
      }
      
      // Always try API first - this is the primary source of truth
      const result = await propertyApi.create(propertyData);
      
      if (result.success && !result.useLocalStorage) {
        // API was successful - use the returned property (it might have additional server-side data)
        const returnedProperty = result.property || propertyData;
        
        // Update local state with the property returned from API
        setProperties(prev => [...prev, returnedProperty]);
        console.log('Property added successfully via API');
        
        return { success: true, property: returnedProperty };
      } else {
        // API failed or is unavailable - use localStorage as fallback
        console.warn('API unavailable or failed, using localStorage fallback');
        
        // Update local state
        setProperties(prev => [...prev, propertyData]);
        
        return { success: true, property: propertyData, usingFallback: true };
      }
    } catch (err) {
      console.error('Error adding property:', err);
      setError(err.message || 'Failed to add property');
      throw err;
    }
  };

  // Update an existing property
  const updateProperty = async (updatedProperty) => {
    try {
      setError(null);
      
      // Update timestamps
      updatedProperty.updatedAt = new Date().toISOString();
      
      // Always try API first - this is the primary source of truth
      const result = await propertyApi.update(updatedProperty);
      
      if (result.success && !result.useLocalStorage) {
        // API was successful - use the returned property (it might have updated data)
        const returnedProperty = result.property || updatedProperty;
        
        // Update local state with the property returned from API
        setProperties(prev => prev.map(property => 
          property.id === returnedProperty.id ? returnedProperty : property
        ));
        console.log('Property updated successfully via API');
        
        return { success: true, property: returnedProperty };
      } else {
        // API failed or is unavailable - use localStorage as fallback
        console.warn('API unavailable or failed, using localStorage fallback for update');
        
        // Update local state
        setProperties(prev => prev.map(property => 
          property.id === updatedProperty.id ? updatedProperty : property
        ));
        
        return { success: true, property: updatedProperty, usingFallback: true };
      }
    } catch (err) {
      console.error('Error updating property:', err);
      setError(err.message || 'Failed to update property');
      throw err;
    }
  };

  // Delete a property
  const deleteProperty = async (propertyId) => {
    try {
      setError(null);
      
      // Always try API first - this is the primary source of truth
      const result = await propertyApi.delete(propertyId);
      
      if (result.success && !result.useLocalStorage) {
        // API delete was successful
        console.log('Property deleted successfully via API');
        
        // Update local state
        setProperties(prev => prev.filter(property => property.id !== propertyId));
        
        return { success: true };
      } else {
        // API failed or is unavailable - use localStorage as fallback
        console.warn('API unavailable or failed, using localStorage fallback for delete');
        
        // Update local state
        setProperties(prev => prev.filter(property => property.id !== propertyId));
        
        return { success: true, usingFallback: true };
      }
    } catch (err) {
      console.error('Error deleting property:', err);
      setError(err.message || 'Failed to delete property');
      throw err;
    }
  };

  // Get properties for the current user
  const getUserProperties = () => {
    if (!currentUser) return [];
    
    return properties.filter(
      property => property.host?.id === currentUser.id
    );
  };
  
  // Get property by ID
  const getPropertyById = (propertyId) => {
    return properties.find(property => property.id === propertyId);
  };
  
  // Get featured properties
  const getFeaturedProperties = () => {
    return properties.filter(property => property.featured === true);
  };
  
  // Saved properties logic
  const [savedProperties, setSavedProperties] = useState(() => {
    const saved = localStorage.getItem('stayhub_saved_properties');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Update saved properties in local storage
  useEffect(() => {
    if (currentUser && savedProperties.length > 0) {
      localStorage.setItem('stayhub_saved_properties', JSON.stringify(savedProperties));
    }
  }, [savedProperties, currentUser]);
  
  // Save/unsave a property
  const toggleSavedProperty = (propertyId) => {
    if (!currentUser) return { success: false, message: 'User not logged in' };
    
    try {
      const isSaved = savedProperties.includes(propertyId);
      
      if (isSaved) {
        setSavedProperties(prev => prev.filter(id => id !== propertyId));
      } else {
        setSavedProperties(prev => [...prev, propertyId]);
      }
      
      return { success: true };
    } catch (err) {
      setError(err.message || 'Failed to update saved properties');
      throw err;
    }
  };
  
  // Get saved properties for the current user
  const getSavedProperties = () => {
    if (!currentUser || savedProperties.length === 0) return [];
    
    return properties.filter(property => savedProperties.includes(property.id));
  };

  // Force refresh properties from localStorage or API
  const refreshProperties = async () => {
    setIsLoading(true);
    try {
      const result = await propertyApi.getAll();
      
      if (result.success) {
        // Use API data if available
        const cleanedProperties = validateAndCleanProperties(result.properties || []);
        setProperties(cleanedProperties);
        
        // Trigger a localStorage update event for other tabs/contexts
        if (process.env.NODE_ENV === 'production') {
          // Use a different key temporarily to trigger the storage event
          localStorage.setItem('stayhub_properties_temp', JSON.stringify(cleanedProperties));
          localStorage.removeItem('stayhub_properties_temp');
        }
      }
      return { success: true };
    } catch (err) {
      console.error('Error refreshing properties:', err);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };
  
  // Prepare the value object that will be passed through the context
  const value = {
    properties,
    isLoading,
    error,
    lastSync,
    addProperty,
    updateProperty,
    deleteProperty,
    getUserProperties,
    getPropertyById,
    getFeaturedProperties,
    savedProperties,
    toggleSavedProperty,
    getSavedProperties,
    refreshProperties
  };

  return (
    <PropertyContext.Provider value={value}>
      {children}
    </PropertyContext.Provider>
  );
};

// Custom hook to use the property context
export const useProperty = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperty must be used within a PropertyProvider');
  }
  return context;
};

export default PropertyProvider;
