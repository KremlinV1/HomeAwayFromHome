/**
 * API utilities for StayHub
 * Provides graceful fallbacks for production environment where backend may not be available
 */

// Base URL configuration for API calls
export const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://stayhub-backend.onrender.com/api' // Production backend URL on Render
  : 'http://localhost:5000/api';

/**
 * Generic fetch wrapper with error handling and localStorage fallback
 * Falls back to localStorage when API is unavailable
 */
export async function apiFetch(endpoint, options = {}) {
  if (!API_BASE_URL) {
    console.log(`API disabled in production - using localStorage for ${endpoint}`);
    return { success: false, useLocalStorage: true };
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    console.log('Falling back to localStorage');
    return { success: false, useLocalStorage: true, error };
  }
}

// Property-specific API utilities with localStorage fallbacks
export const propertyApi = {
  // Get all properties (with localStorage fallback)
  async getAll() {
    const result = await apiFetch('/properties');
    
    if (result.useLocalStorage) {
      // Fallback to localStorage
      const savedProperties = localStorage.getItem('stayhub_properties');
      return { 
        success: true, 
        properties: savedProperties ? JSON.parse(savedProperties) : [] 
      };
    }
    
    return result;
  },
  
  // Create a new property (with localStorage fallback)
  async create(property) {
    const result = await apiFetch('/properties', {
      method: 'POST',
      body: JSON.stringify(property),
    });
    
    if (result.useLocalStorage) {
      // Fallback to localStorage handled by PropertyContext
      return { success: true, property };
    }
    
    return result;
  },
  
  // Update an existing property (with localStorage fallback)
  async update(property) {
    const result = await apiFetch(`/properties/${property.id}`, {
      method: 'PUT',
      body: JSON.stringify(property),
    });
    
    if (result.useLocalStorage) {
      // Fallback to localStorage handled by PropertyContext
      return { success: true, property };
    }
    
    return result;
  },
  
  // Delete a property (with localStorage fallback)
  async delete(id) {
    const result = await apiFetch(`/properties/${id}`, {
      method: 'DELETE',
    });
    
    if (result.useLocalStorage) {
      // Fallback to localStorage handled by PropertyContext
      return { success: true };
    }
    
    return result;
  }
};

// Similar pattern can be expanded for other API resources
