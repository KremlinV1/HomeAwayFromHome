import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';

function ExperienceCard({ experience }) {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-square overflow-hidden rounded-lg mb-2">
        <img 
          src={experience.image} 
          alt={experience.title} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
        {experience.badge && (
          <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-full text-xs font-medium">
            {experience.badge}
          </div>
        )}
      </div>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-medium text-gray-900">{experience.title}</h3>
          <p className="text-sm text-gray-600">Hosted by {experience.host}</p>
          <p className="text-sm text-gray-600">{experience.date}</p>
          <p className="mt-1">
            <span className="font-medium">${experience.price}</span>
            <span className="text-gray-600"> / person</span>
          </p>
        </div>
        <div className="flex items-center space-x-1 text-sm">
          <span className="text-gray-900">★ {experience.rating}</span>
          <span className="text-gray-600">({experience.reviewCount})</span>
        </div>
      </div>
    </div>
  );
}

function CategoryFilter({ activeCategory, setActiveCategory }) {
  const categories = [
    'All', 'Adventure', 'Arts & Culture', 'Cooking', 'Tours', 'Wellness',
    'Nature', 'Sports', 'History', 'Food & Drink', 'Entertainment'
  ];
  
  return (
    <div className="mb-8 relative">
      <div className="flex overflow-x-auto pb-4 hide-scrollbar">
        <div className="flex space-x-4">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-4 py-2 rounded-full border transition-colors
                ${category === activeCategory 
                  ? 'border-gray-900 text-gray-900 bg-gray-50' 
                  : 'border-gray-300 text-gray-600 hover:border-gray-900'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="absolute right-0 top-0 h-full flex items-center">
        <button 
          className="p-2 bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition"
          onClick={() => alert('Advanced filters coming soon!')}
        >
          <Filter size={18} />
          <span className="sr-only">Filter</span>
        </button>
      </div>
    </div>
  );
}

const ExperiencesPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredExperiences, setFilteredExperiences] = useState([]);
  // Sample experiences data
  const experiences = [
    {
      id: 1,
      title: 'Sunset Kayaking Adventure',
      host: 'Alex',
      image: 'https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?w=400&h=400&fit=crop',
      price: 65,
      rating: 4.98,
      reviewCount: 124,
      date: 'Available today',
      badge: 'Bestseller'
    },
    {
      id: 2,
      title: 'Local Cooking Class',
      host: 'Maria',
      image: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?w=400&h=400&fit=crop',
      price: 89,
      rating: 4.95,
      reviewCount: 208,
      date: 'Available tomorrow',
    },
    {
      id: 3,
      title: 'Historical Walking Tour',
      host: 'James',
      image: 'https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=400&h=400&fit=crop',
      price: 39,
      rating: 4.82,
      reviewCount: 156,
      date: 'Available this weekend',
      badge: 'Group discount'
    },
    {
      id: 4,
      title: 'Wine Tasting Experience',
      host: 'Sophie',
      image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400&h=400&fit=crop',
      price: 55,
      rating: 4.91,
      reviewCount: 87,
      date: 'Available today',
    },
    {
      id: 5,
      title: 'Mountain Biking Adventure',
      host: 'David',
      image: 'https://images.unsplash.com/photo-1594113468330-5d205ca4f10b?w=400&h=400&fit=crop',
      price: 75,
      rating: 4.89,
      reviewCount: 134,
      date: 'Available tomorrow',
    },
    {
      id: 6,
      title: 'Artisan Craft Workshop',
      host: 'Emma',
      image: 'https://images.unsplash.com/photo-1459908676235-d5f02a50184b?w=400&h=400&fit=crop',
      price: 49,
      rating: 4.97,
      reviewCount: 62,
      date: 'Available this weekend',
      badge: 'New'
    },
    {
      id: 7,
      title: 'Sunset Sailing Tour',
      host: 'Michael',
      image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?w=400&h=400&fit=crop',
      price: 95,
      rating: 4.99,
      reviewCount: 176,
      date: 'Available today',
      badge: 'Top rated'
    },
    {
      id: 8,
      title: 'Local Food Tasting Tour',
      host: 'Lisa',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop',
      price: 59,
      rating: 4.86,
      reviewCount: 219,
      date: 'Available tomorrow',
    }
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Unique experiences hosted by locals</h1>
        <p className="text-lg text-gray-600">
          Find extraordinary activities led by passionate experts, perfect for your trip or local adventure.
        </p>
      </div>
      
      <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {(activeCategory === 'All' ? experiences : experiences.filter(exp => {
          // This is a simple simulation of category filtering
          // In a real app, experiences would have category tags
          const categoryMapping = {
            'Adventure': [1, 5, 7],
            'Arts & Culture': [6],
            'Cooking': [2],
            'Tours': [3, 7],
            'Wellness': [],
            'Nature': [1, 5],
            'Sports': [5],
            'History': [3],
            'Food & Drink': [2, 4, 8],
            'Entertainment': [6, 7]
          };
          
          return categoryMapping[activeCategory]?.includes(exp.id);
        })).map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </div>
      
      {/* Featured Collections */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">Featured Collections</h2>
          <div className="flex space-x-2">
            <button className="p-2 border border-gray-300 rounded-full hover:border-gray-400 transition-colors">
              <ChevronLeft size={16} />
            </button>
            <button className="p-2 border border-gray-300 rounded-full hover:border-gray-400 transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Great for Groups',
              description: 'Fun activities perfect for team building and celebrations',
              image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=300&fit=crop'
            },
            {
              title: 'Family Friendly',
              description: 'Activities the whole family will love and remember',
              image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=600&h=300&fit=crop'
            },
            {
              title: 'Local Favorites',
              description: 'Highly rated experiences loved by locals',
              image: 'https://images.unsplash.com/photo-1504150558240-0b4fd8946624?w=600&h=300&fit=crop'
            }
          ].map((collection, index) => (
            <div key={index} className="relative overflow-hidden rounded-lg cursor-pointer group">
              <div className="aspect-[2/1]">
                <img 
                  src={collection.image} 
                  alt={collection.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                <h3 className="text-lg font-medium text-white">{collection.title}</h3>
                <p className="text-sm text-white/80">{collection.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ExperiencesPage;
