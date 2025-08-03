import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, Search, Filter, Tag, Calendar, Globe, Clock, Users, RefreshCw, Download, Printer, Wifi } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import ExperienceForm from './components/ExperienceForm';

const API_BASE_URL = 'http://localhost:5000/api';

const OnlineExperiencesManager = () => {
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
  const mockOnlineExperiences = [
    {
      id: 'OE-1001',
      title: 'Virtual Pasta Making Masterclass',
      description: 'Learn to make authentic Italian pasta from your own kitchen with our expert chef guiding you through each step.',
      image: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'cooking',
      location: 'Online',
      duration: 2,
      price: 49.99,
      maxGuests: 20,
      rating: 4.9,
      reviewCount: 128,
      host: {
        name: 'Marco Rossi',
        image: 'https://randomuser.me/api/portraits/men/32.jpg',
        rating: 5.0,
      },
      dates: ['2025-08-01', '2025-08-03', '2025-08-05', '2025-08-07'],
      languages: ['English', 'Italian', 'Spanish'],
      status: 'active',
      featured: true,
      created: '2025-06-12T08:30:00Z',
      requiresEquipment: true,
      equipment: ['Rolling pin', 'Flour', 'Eggs', 'Knife', 'Cutting board'],
      platform: 'Zoom'
    },
    {
      id: 'OE-1002',
      title: 'Digital Illustration Workshop',
      description: 'Master the art of digital illustration with professional techniques and hands-on guidance from an experienced artist.',
      image: 'https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'arts',
      location: 'Online',
      duration: 1.5,
      price: 35.00,
      maxGuests: 15,
      rating: 4.7,
      reviewCount: 93,
      host: {
        name: 'Sophia Chen',
        image: 'https://randomuser.me/api/portraits/women/44.jpg',
        rating: 4.8,
      },
      dates: ['2025-07-25', '2025-07-30', '2025-08-04', '2025-08-09'],
      languages: ['English', 'Chinese'],
      status: 'active',
      featured: true,
      created: '2025-06-05T14:20:10Z',
      requiresEquipment: true,
      equipment: ['Digital tablet', 'Design software', 'Computer'],
      platform: 'Google Meet'
    },
    {
      id: 'OE-1003',
      title: 'Virtual Wine Tasting Journey',
      description: 'Join our sommelier for an interactive wine tasting experience delivered directly to your door with expert commentary.',
      image: 'https://images.unsplash.com/photo-1567529684892-09290a1b2d05?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'food',
      location: 'Online',
      duration: 1,
      price: 75.00,
      maxGuests: 12,
      rating: 4.9,
      reviewCount: 67,
      host: {
        name: 'François Dubois',
        image: 'https://randomuser.me/api/portraits/men/55.jpg',
        rating: 4.9,
      },
      dates: ['2025-07-24', '2025-07-31', '2025-08-07', '2025-08-14'],
      languages: ['English', 'French'],
      status: 'active',
      featured: false,
      created: '2025-06-08T16:45:30Z',
      requiresEquipment: true,
      equipment: ['Wine glasses', 'Wine (delivered prior to class)'],
      platform: 'Zoom'
    },
    {
      id: 'OE-1004',
      title: 'Live Virtual Yoga Flow',
      description: 'Rejuvenate with a flowing yoga session led by an experienced instructor who will guide you through poses for all levels.',
      image: 'https://images.unsplash.com/photo-1599447292411-778c567e0edc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'wellness',
      location: 'Online',
      duration: 1,
      price: 20.00,
      maxGuests: 30,
      rating: 4.8,
      reviewCount: 215,
      host: {
        name: 'Amara Patel',
        image: 'https://randomuser.me/api/portraits/women/67.jpg',
        rating: 4.9,
      },
      dates: ['2025-07-22', '2025-07-24', '2025-07-29', '2025-07-31', '2025-08-05'],
      languages: ['English'],
      status: 'active',
      featured: true,
      created: '2025-06-01T09:00:00Z',
      requiresEquipment: true,
      equipment: ['Yoga mat', 'Comfortable clothing'],
      platform: 'Zoom'
    },
    {
      id: 'OE-1005',
      title: 'Interactive Music Production Class',
      description: 'Learn the basics of music production from a professional producer using industry-standard software.',
      image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: 'music',
      location: 'Online',
      duration: 2,
      price: 45.00,
      maxGuests: 10,
      rating: 4.6,
      reviewCount: 38,
      host: {
        name: 'Marcus Johnson',
        image: 'https://randomuser.me/api/portraits/men/71.jpg',
        rating: 4.7,
      },
      dates: ['2025-07-26', '2025-08-02', '2025-08-09', '2025-08-16'],
      languages: ['English'],
      status: 'active',
      featured: false,
      created: '2025-06-20T13:15:40Z',
      requiresEquipment: true,
      equipment: ['Computer', 'Digital audio workstation (trial version links provided)', 'Headphones'],
      platform: 'Discord'
    }
  ];

  // Load experiences when component mounts
  useEffect(() => {
    fetchExperiences();
  }, []);

  // Fetch experiences from API (mocked here)
  const fetchExperiences = async () => {
    setLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        setExperiences(mockOnlineExperiences);
        setLoading(false);
      }, 800);
    } catch (error) {
      console.error("Error fetching online experiences:", error);
      setLoading(false);
    }
  };

  // Handle adding a new experience
  const handleAddExperience = () => {
    setEditingExperience(null);
    setShowForm(true);
  };

  // Handle editing an existing experience
  const handleEditExperience = (experience) => {
    setEditingExperience(experience);
    setShowForm(true);
  };

  // Handle closing the form modal
  const handleFormClose = () => {
    setShowForm(false);
  };

  // Handle form submission
  const handleFormSave = (savedExperience) => {
    if (editingExperience) {
      setExperiences(experiences.map(exp => exp.id === savedExperience.id ? savedExperience : exp));
    } else {
      const newExperience = {
        ...savedExperience,
        id: `OE-${Math.floor(1000 + Math.random() * 9000)}`,
        created: new Date().toISOString(),
      };
      setExperiences([newExperience, ...experiences]);
    }
    setShowForm(false);
  };

  // Delete an experience
  const deleteExperience = (id) => {
    if (window.confirm('Are you sure you want to delete this online experience? This action cannot be undone.')) {
      setExperiences(experiences.filter(exp => exp.id !== id));
    }
  };

  // Filter and sort experiences
  const filteredExperiences = experiences.filter(experience => {
    const matchesSearch = 
      experience.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      experience.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      experience.host.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || experience.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const sortedExperiences = [...filteredExperiences].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.created) - new Date(a.created);
      case 'oldest':
        return new Date(a.created) - new Date(b.created);
      case 'priceAsc':
        return a.price - b.price;
      case 'priceDesc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  // Helper function to get status badge styling
  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Active
          </span>
        );
      case 'draft':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            Draft
          </span>
        );
      case 'inactive':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            Inactive
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            Rejected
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

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Online Experiences</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage virtual experiences and workshops hosted online
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            onClick={handleAddExperience}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <Plus size={16} className="mr-2" />
            Add Online Experience
          </button>
        </div>
      </div>

      {/* Search and Filter Controls */}
      <div className="bg-white shadow rounded-lg mb-6">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-grow">
              <label htmlFor="search" className="sr-only">Search experiences</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={18} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="search"
                  id="search"
                  className="focus:ring-red-500 focus:border-red-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                  placeholder="Search online experiences..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="sm:w-48">
              <label htmlFor="category" className="sr-only">Category</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Tag size={18} className="text-gray-400" />
                </div>
                <select
                  id="category"
                  name="category"
                  className="focus:ring-red-500 focus:border-red-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="cooking">Cooking</option>
                  <option value="arts">Arts & Crafts</option>
                  <option value="music">Music</option>
                  <option value="wellness">Wellness</option>
                  <option value="food">Food & Drink</option>
                </select>
              </div>
            </div>

            {/* Sort By */}
            <div className="sm:w-48">
              <label htmlFor="sortby" className="sr-only">Sort by</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Filter size={18} className="text-gray-400" />
                </div>
                <select
                  id="sortby"
                  name="sortby"
                  className="focus:ring-red-500 focus:border-red-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                  <option value="rating">Highest Rating</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Summary */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 mb-6">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="text-sm font-medium text-gray-500">Total Online Experiences</div>
            <div className="mt-1 text-3xl font-semibold text-gray-900">{experiences.length}</div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="text-sm font-medium text-gray-500">Active Online Experiences</div>
            <div className="mt-1 text-3xl font-semibold text-gray-900">
              {experiences.filter(exp => exp.status === 'active').length}
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="text-sm font-medium text-gray-500">Featured Experiences</div>
            <div className="mt-1 text-3xl font-semibold text-gray-900">
              {experiences.filter(exp => exp.featured).length}
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="text-sm font-medium text-gray-500">Average Rating</div>
            <div className="mt-1 text-3xl font-semibold text-gray-900">
              {experiences.length > 0 
                ? (experiences.reduce((sum, exp) => sum + exp.rating, 0) / experiences.length).toFixed(1)
                : '0.0'
              }
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between mb-6">
        <div className="flex space-x-2">
          <button 
            onClick={fetchExperiences} 
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </button>
        </div>
        <div className="flex space-x-2">
          <button 
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <Download size={16} className="mr-2" />
            Export
          </button>
          <button 
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <Printer size={16} className="mr-2" />
            Print
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-3 text-gray-600">Loading online experiences...</p>
        </div>
      )}

      {/* Experience Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {sortedExperiences.map((experience) => (
          <div key={experience.id} className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
            <div className="relative h-48 overflow-hidden">
              <img src={experience.image} alt={experience.title} className="w-full h-full object-cover" />
              {experience.featured && (
                <div className="absolute top-0 right-0 mt-3 mr-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    Featured
                  </span>
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <div className="flex items-center">
                  <Wifi className="h-4 w-4 text-white mr-1" />
                  <span className="text-sm font-medium text-white">{experience.platform}</span>
                </div>
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{experience.title}</h3>
                {getStatusBadge(experience.status)}
              </div>
              
              <p className="text-sm text-gray-600 line-clamp-2 mb-3">{experience.description}</p>
              
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center">
                  <img src={experience.host.image} alt={experience.host.name} className="h-6 w-6 rounded-full" />
                  <span className="ml-2 text-sm text-gray-600">{experience.host.name}</span>
                </div>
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
                    onClick={() => window.open(`/online-experiences/${experience.id}`, '_blank')}
                    className="p-3 sm:p-2 text-gray-600 hover:text-gray-900 transition-colors rounded-md"
                    title="View Online Experience"
                    aria-label="View Online Experience"
                  >
                    <Eye size={isMobile ? 20 : 16} />
                  </button>
                  <button
                    onClick={() => handleEditExperience(experience)}
                    className="p-3 sm:p-2 text-blue-600 hover:text-blue-800 transition-colors rounded-md"
                    title="Edit Online Experience"
                    aria-label="Edit Online Experience"
                  >
                    <Edit size={isMobile ? 20 : 16} />
                  </button>
                  <button
                    onClick={() => deleteExperience(experience.id)}
                    className="p-3 sm:p-2 text-red-600 hover:text-red-800 transition-colors rounded-md"
                    title="Delete Online Experience"
                    aria-label="Delete Online Experience"
                  >
                    <Trash2 size={isMobile ? 20 : 16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {sortedExperiences.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search size={48} className="mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No online experiences found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Experience Form Modal */}
      {showForm && (
        <ExperienceForm
          experience={editingExperience}
          onClose={handleFormClose}
          onSave={handleFormSave}
          isOnlineExperience={true} // Flag to indicate this is an online experience
        />
      )}
    </div>
  );
};

export default OnlineExperiencesManager;
