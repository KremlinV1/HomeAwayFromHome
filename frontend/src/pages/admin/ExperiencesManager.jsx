import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, Search, Filter, Tag, Calendar, Globe, Clock, Users, RefreshCw, Download, Printer } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import ExperienceForm from './components/ExperienceForm';

const API_BASE_URL = 'http://localhost:5000/api';

const ExperiencesManager = () => {
  // For detecting mobile screens
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Add window resize listener to detect mobile screens
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const { theme } = useTheme();
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showForm, setShowForm] = useState(false);
  const [editingExperience, setEditingExperience] = useState(null);

  // Mock data for demonstration - would come from API in production
  const mockExperiences = [
    {
      id: 'E-1001',
      title: 'Sunset Kayaking Adventure',
      description: 'Experience the beauty of a sunset from the water as you kayak through serene waters with an expert guide.',
      image: 'https://images.unsplash.com/photo-1572125675722-238bd51948dc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'outdoor',
      location: 'Seattle, Washington',
      duration: 2.5,
      price: 79.99,
      maxGuests: 8,
      rating: 4.8,
      reviewCount: 42,
      host: {
        name: 'David Miller',
        image: 'https://randomuser.me/api/portraits/men/45.jpg',
        rating: 4.9,
      },
      dates: ['2025-07-24', '2025-07-26', '2025-07-31', '2025-08-02'],
      languages: ['English', 'Spanish'],
      status: 'active',
      featured: true,
      created: '2025-06-15T10:20:30Z'
    },
    {
      id: 'E-1002',
      title: 'Traditional Italian Pasta Making',
      description: 'Learn the secrets of traditional Italian pasta making from a local chef in a hands-on workshop.',
      image: 'https://images.unsplash.com/photo-1556760544-74068565f05c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'food',
      location: 'Rome, Italy',
      duration: 3,
      price: 65.00,
      maxGuests: 10,
      rating: 4.9,
      reviewCount: 87,
      host: {
        name: 'Maria Rossi',
        image: 'https://randomuser.me/api/portraits/women/32.jpg',
        rating: 5.0,
      },
      dates: ['2025-07-22', '2025-07-29', '2025-08-05', '2025-08-12'],
      languages: ['English', 'Italian'],
      status: 'active',
      featured: true,
      created: '2025-06-10T14:30:20Z'
    },
    {
      id: 'E-1003',
      title: 'Urban Street Art Tour',
      description: 'Discover hidden street art gems while exploring the city with a local artist and learning about the culture.',
      image: 'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'arts',
      location: 'Berlin, Germany',
      duration: 2,
      price: 35.00,
      maxGuests: 15,
      rating: 4.7,
      reviewCount: 56,
      host: {
        name: 'Leon Schmidt',
        image: 'https://randomuser.me/api/portraits/men/22.jpg',
        rating: 4.8,
      },
      dates: ['2025-07-23', '2025-07-25', '2025-07-30', '2025-08-01'],
      languages: ['English', 'German'],
      status: 'active',
      featured: false,
      created: '2025-06-05T09:15:00Z'
    },
    {
      id: 'E-1004',
      title: 'Sunrise Yoga on the Beach',
      description: 'Begin your day with a refreshing yoga session on the beach as the sun rises over the horizon.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'wellness',
      location: 'Bali, Indonesia',
      duration: 1.5,
      price: 25.00,
      maxGuests: 12,
      rating: 4.6,
      reviewCount: 38,
      host: {
        name: 'Ayu Dewi',
        image: 'https://randomuser.me/api/portraits/women/65.jpg',
        rating: 4.7,
      },
      dates: ['2025-08-01', '2025-08-03', '2025-08-08', '2025-08-10'],
      languages: ['English', 'Indonesian'],
      status: 'active',
      featured: false,
      created: '2025-06-20T11:45:10Z'
    },
    {
      id: 'E-1005',
      title: 'Historic Walking Tour',
      description: "Step back in time with a guided tour of the city's most significant historical landmarks and hidden stories.",
      image: 'https://images.unsplash.com/photo-1569880153113-76e33fc52d5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'history',
      location: 'Prague, Czech Republic',
      duration: 3,
      price: 40.00,
      maxGuests: 20,
      rating: 4.5,
      reviewCount: 62,
      host: {
        name: 'Petr Novak',
        image: 'https://randomuser.me/api/portraits/men/67.jpg',
        rating: 4.6,
      },
      dates: ['2025-07-24', '2025-07-27', '2025-08-03', '2025-08-10'],
      languages: ['English', 'Czech', 'German'],
      status: 'paused',
      featured: false,
      created: '2025-06-12T13:20:45Z'
    },
    {
      id: 'E-1006',
      title: 'Wildlife Photography Safari',
      description: 'Capture stunning wildlife photographs under the guidance of a professional nature photographer.',
      image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'outdoor',
      location: 'Nairobi, Kenya',
      duration: 6,
      price: 120.00,
      maxGuests: 6,
      rating: 4.9,
      reviewCount: 31,
      host: {
        name: 'James Kimani',
        image: 'https://randomuser.me/api/portraits/men/77.jpg',
        rating: 4.9,
      },
      dates: ['2025-08-05', '2025-08-12', '2025-08-19', '2025-08-26'],
      languages: ['English', 'Swahili'],
      status: 'draft',
      featured: false,
      created: '2025-06-25T16:30:00Z'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchExperiences = async () => {
      try {
        // In a real application, this would be an API call
        // const response = await fetch(`${API_BASE_URL}/experiences`);
        // const data = await response.json();
        
        // Using mock data for now
        setTimeout(() => {
          setExperiences(mockExperiences);
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error('Error fetching experiences:', error);
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  const handleAddExperience = () => {
    setEditingExperience(null);
    setShowForm(true);
  };

  const handleEditExperience = (experience) => {
    setEditingExperience(experience);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingExperience(null);
  };

  const handleFormSave = (savedExperience) => {
    if (editingExperience) {
      // Update existing experience
      setExperiences(experiences.map(exp => 
        exp.id === savedExperience.id ? savedExperience : exp
      ));
    } else {
      // Add new experience
      setExperiences([...experiences, savedExperience]);
    }
  };

  const deleteExperience = (id) => {
    if (!window.confirm('Are you sure you want to delete this experience?')) {
      return;
    }

    setExperiences(experiences.filter(exp => exp.id !== id));
  };

  const filteredExperiences = experiences.filter(experience => {
    const matchesSearch = 
      experience.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      experience.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      experience.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || experience.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Sort experiences
  const sortedExperiences = [...filteredExperiences].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.created) - new Date(a.created);
      case 'priceHigh':
        return b.price - a.price;
      case 'priceLow':
        return a.price - b.price;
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
      case 'paused':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            Paused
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
          <p className="text-gray-600">Loading experiences data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Experiences Management</h1>
              <p className="text-gray-600 mt-1">Manage your hosted experiences</p>
            </div>
            <button
              onClick={handleAddExperience}
              className="flex items-center justify-center w-full sm:w-auto px-4 py-3 sm:py-2 rounded-lg text-white font-medium transition-colors"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <Plus size={20} className="mr-2" />
              Add Experience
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
                placeholder="Search experiences..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3 w-full sm:w-auto mb-3 sm:mb-0">
              <div className="text-sm text-gray-500 font-medium">Category:</div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full sm:w-auto border border-gray-300 rounded-md py-3 sm:py-2 pl-3 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              >
                <option value="all">All Categories</option>
                <option value="outdoor">Outdoor</option>
                <option value="food">Food & Drink</option>
                <option value="arts">Arts & Culture</option>
                <option value="wellness">Wellness</option>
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
              onClick={() => fetchExperiences()}
              className="flex items-center justify-center w-full sm:w-auto text-gray-600 hover:text-gray-900 p-3 sm:p-2 border border-gray-200 rounded-lg sm:rounded-md"
            >
              <RefreshCw size={18} className="mr-2" />
              <span className="text-sm font-medium">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Experiences Grid */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedExperiences.map((experience) => (
            <div key={experience.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Experience Image */}
              <div className="aspect-video bg-gray-200 relative">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover"
                />
                {experience.featured && (
                  <div className="absolute top-3 left-3 bg-theme-primary px-2 py-1 rounded-full text-xs font-medium text-white shadow-sm">
                    Featured
                  </div>
                )}
                {getStatusBadge(experience.status)}
              </div>

              {/* Experience Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-lg">{experience.title}</h3>
                  <div className="flex items-center space-x-1">
                    <span className="text-sm text-yellow-500">★</span>
                    <span className="text-sm text-gray-900">{experience.rating}</span>
                    <span className="text-xs text-gray-500">({experience.reviewCount})</span>
                  </div>
                </div>
                
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <Globe size={16} className="mr-1" />
                  {experience.location}
                </div>
                
                <div className="flex flex-wrap gap-y-2 mb-3">
                  <div className="w-1/2 flex items-center text-sm text-gray-600">
                    <Clock size={14} className="mr-1" />
                    {experience.duration} hours
                  </div>
                  <div className="w-1/2 flex items-center text-sm text-gray-600">
                    <Users size={14} className="mr-1" />
                    Up to {experience.maxGuests}
                  </div>
                  <div className="w-1/2 flex items-center text-sm text-gray-600">
                    <Calendar size={14} className="mr-1" />
                    {experience.dates.length} dates
                  </div>
                  <div className="w-1/2 flex items-center text-sm text-gray-600">
                    <Tag size={14} className="mr-1" />
                    {experience.category.charAt(0).toUpperCase() + experience.category.slice(1)}
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="text-lg font-semibold text-gray-900">
                    ${experience.price.toFixed(2)}
                    <span className="text-sm font-normal text-gray-600"> / person</span>
                  </div>
                  <div className="flex space-x-1 sm:space-x-2">
                    <button
                      onClick={() => window.open(`/experiences/${experience.id}`, '_blank')}
                      className="p-3 sm:p-2 text-gray-600 hover:text-gray-900 transition-colors rounded-md"
                      title="View Experience"
                      aria-label="View Experience"
                    >
                      <Eye size={isMobile ? 20 : 16} />
                    </button>
                    <button
                      onClick={() => handleEditExperience(experience)}
                      className="p-3 sm:p-2 text-blue-600 hover:text-blue-800 transition-colors rounded-md"
                      title="Edit Experience"
                      aria-label="Edit Experience"
                    >
                      <Edit size={isMobile ? 20 : 16} />
                    </button>
                    <button
                      onClick={() => deleteExperience(experience.id)}
                      className="p-3 sm:p-2 text-red-600 hover:text-red-800 transition-colors rounded-md"
                      title="Delete Experience"
                      aria-label="Delete Experience"
                    >
                      <Trash2 size={isMobile ? 20 : 16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedExperiences.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search size={48} className="mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No experiences found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Experience Form Modal */}
      {showForm && (
        <ExperienceForm
          experience={editingExperience}
          onClose={handleFormClose}
          onSave={handleFormSave}
        />
      )}
    </div>
  );
};

export default ExperiencesManager;
