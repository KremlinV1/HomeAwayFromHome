import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useProperty } from '../../contexts/PropertyContext';
import { useTheme } from '../../contexts/ThemeContext';
import { propertyApi } from '../../utils/apiUtils';
import { PlusCircle, Edit, Trash2, Eye, Search, Filter, Home, Users, DollarSign, Calendar, Clock, Activity, Bookmark, Settings, ArrowRight, ChevronUp, ChevronDown, AlertCircle } from 'lucide-react';
import PropertyForm from './PropertyForm';
import { Link } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api';

const AdminDashboard = () => {
  const { theme } = useTheme();
  const { addProperty: addPropertyToContext, updateProperty: updatePropertyInContext } = useProperty();
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [stats, setStats] = useState({
    totalProperties: 0,
    activeBookings: 0,
    pendingBookings: 0,
    totalRevenue: 0,
    occupancyRate: 0,
    upcomingCheckIns: 0,
    recentBookings: [],
    popularProperties: []
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [expandedSections, setExpandedSections] = useState({
    quickActions: true,
    bookingInsights: true,
    revenueStats: true
  });

  useEffect(() => {
    fetchProperties();
    fetchBookings();
    fetchExperiences();
    calculateStats();
  }, []);
  
  // Calculate dashboard statistics based on real data (currently all zeros for production readiness)
  const calculateStats = () => {
    setStats({
      totalProperties: properties.length || 0,
      activeBookings: 0,
      pendingBookings: 0,
      totalRevenue: 0,
      occupancyRate: 0,
      upcomingCheckIns: 0,
      recentBookings: [],
      popularProperties: []
    });
  };
  
  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const fetchBookings = async () => {
    try {
      // In production, we would fetch from an API
      // For now, initialize with an empty array
      setBookings([]);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };
  
  const fetchExperiences = async () => {
    try {
      // In production, we would fetch from an API
      // For now, initialize with an empty array
      setExperiences([]);
    } catch (error) {
      console.error('Error fetching experiences:', error);
    }
  };
  
  const fetchProperties = async () => {
    try {
      // Use our API utility with localStorage fallback
      const result = await propertyApi.getAll();
      if (result.success) {
        setProperties(result.properties || []);
      }
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProperty = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property?')) {
      return;
    }

    try {
      // Use our API utility with localStorage fallback
      const result = await propertyApi.delete(id);
      
      if (result.success) {
        setProperties(properties.filter(p => p.id !== id));
        alert('Property deleted successfully!');
      } else {
        alert('Error deleting property: ' + (result.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error deleting property:', error);
      alert('Error deleting property');
    }
  };

  const handleAddProperty = () => {
    setEditingProperty(null);
    setShowForm(true);
  };

  const handleEditProperty = (property) => {
    setEditingProperty(property);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProperty(null);
  };

  const handleFormSave = async (savedProperty) => {
    try {
      let result;
      
      if (editingProperty) {
        // Update existing property
        result = await propertyApi.update(savedProperty);
        if (result.success) {
          setProperties(prevProperties => prevProperties.map(p => 
            p.id === savedProperty.id ? savedProperty : p
          ));
          
          // Sync with PropertyContext
          try {
            updatePropertyInContext(savedProperty);
            console.log('Property updated in PropertyContext successfully');
          } catch (err) {
            console.error('Error updating property in PropertyContext:', err);
          }
        }
      } else {
        // Add new property
        result = await propertyApi.create(savedProperty);
        if (result.success) {
          setProperties(prevProperties => [...prevProperties, savedProperty]);
          
          // Sync with PropertyContext
          try {
            addPropertyToContext(savedProperty);
            console.log('Property added to PropertyContext successfully');
          } catch (err) {
            console.error('Error adding property to PropertyContext:', err);
          }
        }
      }
      
      setShowForm(false);
    } catch (error) {
      console.error('Error saving property:', error);
      alert('Error saving property. Please try again.');
    }
  };

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || property.type.toLowerCase().includes(filterType.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" 
               style={{ borderColor: 'var(--theme-primary)' }}></div>
          <p className="text-gray-600">Loading properties...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Overview of your StayHub business</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleAddProperty}
                className="flex items-center px-4 py-2 rounded-lg text-white font-medium transition-colors"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <PlusCircle size={20} className="mr-2" />
                Add Property
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Stats Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Properties */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Properties</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.totalProperties}</h3>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Home className="text-blue-500" size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-600 font-medium flex items-center">
                <ChevronUp size={16} className="mr-1" /> 8%
              </span>
              <span className="text-gray-500 ml-2">from last month</span>
            </div>
          </div>
          
          {/* Active Bookings */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Active Bookings</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.activeBookings}</h3>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <Calendar className="text-green-500" size={24} />
              </div>
            </div>
            <div className="flex justify-between mt-4 text-sm">
              <div className="flex items-center">
                <span className="text-green-600 font-medium flex items-center">
                  <ChevronUp size={16} className="mr-1" /> 12%
                </span>
                <span className="text-gray-500 ml-2">from last month</span>
              </div>
              <div>
                <span className="text-amber-600">{stats.pendingBookings} pending</span>
              </div>
            </div>
          </div>
          
          {/* Revenue */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-2">${stats.totalRevenue.toLocaleString()}</h3>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <DollarSign className="text-purple-500" size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-600 font-medium flex items-center">
                <ChevronUp size={16} className="mr-1" /> 23%
              </span>
              <span className="text-gray-500 ml-2">from last month</span>
            </div>
          </div>
          
          {/* Occupancy Rate */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Occupancy Rate</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats.occupancyRate}%</h3>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg">
                <Activity className="text-amber-500" size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-600 font-medium flex items-center">
                <ChevronUp size={16} className="mr-1" /> 5%
              </span>
              <span className="text-gray-500 ml-2">from last month</span>
            </div>
          </div>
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
    </div>
  );
};

export default AdminDashboard;
