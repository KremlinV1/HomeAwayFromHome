import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Filter, Clock, Star } from 'lucide-react';

function OnlineExperienceCard({ experience }) {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-video overflow-hidden rounded-lg mb-2">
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
      <div>
        <div className="flex items-center space-x-1 mb-1">
          <Star size={14} className="text-gray-900 fill-current" />
          <span className="text-sm font-medium">{experience.rating}</span>
          <span className="text-sm text-gray-600">({experience.reviewCount})</span>
          <span className="text-gray-400">•</span>
          <span className="text-sm text-gray-600">{experience.location}</span>
        </div>
        <h3 className="font-medium text-gray-900">{experience.title}</h3>
        <div className="flex items-center space-x-1 text-sm text-gray-600 my-1">
          <Clock size={14} />
          <span>{experience.duration}</span>
        </div>
        <p className="mt-1">
          <span className="font-medium">From ${experience.price}</span>
          <span className="text-gray-600"> / person</span>
        </p>
      </div>
    </div>
  );
}

function CategoryFilter({ activeCategory, setActiveCategory }) {
  const categories = [
    'All', 'Group activities', 'Family-friendly', 'Arts & crafts', 'Cooking', 
    'Dance', 'Music', 'Magic', 'Wellness', 'Meditation', 'Social impact'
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

const OnlineExperiencesPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredExperiences, setFilteredExperiences] = useState([]);
  // Sample online experiences data
  const onlineExperiences = [
    {
      id: 1,
      title: 'Make Mexican Street Tacos with a Pro Chef',
      location: 'Mexico City, Mexico',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop',
      price: 25,
      rating: 4.98,
      reviewCount: 3842,
      duration: '75 mins',
      badge: 'Bestseller'
    },
    {
      id: 2,
      title: 'Meditation with a Japanese Buddhist Monk',
      location: 'Kyoto, Japan',
      image: 'https://images.unsplash.com/photo-1528319725582-ddc096101511?w=600&h=400&fit=crop',
      price: 15,
      rating: 4.99,
      reviewCount: 1456,
      duration: '60 mins',
    },
    {
      id: 3,
      title: 'Pasta Making Class with Italian Grandmas',
      location: 'Bologna, Italy',
      image: 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?w=600&h=400&fit=crop',
      price: 39,
      rating: 4.97,
      reviewCount: 2954,
      duration: '90 mins',
      badge: 'Group discount'
    },
    {
      id: 4,
      title: 'Magic Show and Lessons with a Magician',
      location: 'London, UK',
      image: 'https://images.unsplash.com/photo-1556196148-1fb724238998?w=600&h=400&fit=crop',
      price: 20,
      rating: 4.92,
      reviewCount: 876,
      duration: '60 mins',
    },
    {
      id: 5,
      title: 'Sangria and Secrets with Drag Queens',
      location: 'Lisbon, Portugal',
      image: 'https://images.unsplash.com/photo-1527620868447-1e7e36e2a344?w=600&h=400&fit=crop',
      price: 30,
      rating: 4.95,
      reviewCount: 1234,
      duration: '90 mins',
      badge: 'Great for groups'
    },
    {
      id: 6,
      title: 'Learn to Draw with a Professional Artist',
      location: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop',
      price: 18,
      rating: 4.91,
      reviewCount: 982,
      duration: '75 mins',
    },
    {
      id: 7,
      title: 'Cocktail Mixing Masterclass',
      location: 'New York, USA',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&h=400&fit=crop',
      price: 35,
      rating: 4.89,
      reviewCount: 1546,
      duration: '60 mins',
      badge: 'Materials included'
    },
    {
      id: 8,
      title: 'Irish Dancing and Music Experience',
      location: 'Dublin, Ireland',
      image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&h=400&fit=crop',
      price: 22,
      rating: 4.96,
      reviewCount: 768,
      duration: '45 mins',
    }
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Online Experiences</h1>
        <p className="text-lg text-gray-600">
          Join interactive activities led by expert hosts from around the world—all without leaving home.
        </p>
      </div>
      
      <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {(activeCategory === 'All' ? onlineExperiences : onlineExperiences.filter(exp => {
          // Simple category filtering simulation
          const categoryMapping = {
            'Group activities': [1, 4, 6],
            'Family-friendly': [2, 3, 7],
            'Arts & crafts': [3, 8],
            'Cooking': [2],
            'Dance': [5],
            'Music': [6],
            'Magic': [4],
            'Wellness': [1],
            'Meditation': [1],
            'Social impact': [7, 8]
          };
          
          return categoryMapping[activeCategory]?.includes(exp.id);
        })).map((experience) => (
          <OnlineExperienceCard key={experience.id} experience={experience} />
        ))}
      </div>
      
      {/* Why Choose Online Experiences */}
      <div className="bg-gray-50 rounded-2xl p-8 mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Why choose online experiences</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Join from anywhere',
              description: 'Connect with people around the world while learning something new together.',
              icon: '🌎'
            },
            {
              title: 'Interactive activities',
              description: 'Not just watching, but doing—cooking, crafting, and creating alongside your host.',
              icon: '👩‍🍳'
            },
            {
              title: 'Expert hosts',
              description: 'Learn from experts who share their passion, culture, and skills with you.',
              icon: '🏆'
            }
          ].map((feature, index) => (
            <div key={index} className="flex flex-col items-start">
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Featured For Groups */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">Featured for groups</h2>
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
          {onlineExperiences.slice(0, 3).map((experience) => (
            <OnlineExperienceCard key={`group-${experience.id}`} experience={{...experience, badge: 'Perfect for teams'}} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default OnlineExperiencesPage;
