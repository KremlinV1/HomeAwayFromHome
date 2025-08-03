import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Globe, TrendingUp, Users } from 'lucide-react';

const Newsroom = () => {
  // Featured news
  const featuredNews = {
    title: "StayHub Reaches 10 Million Global Listings",
    date: "July 15, 2025",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    excerpt: "StayHub celebrates a major milestone with 10 million listings worldwide, spanning over 100,000 cities and towns in 220+ countries and territories.",
    category: "Company News",
    link: "#featured"
  };

  // Recent news
  const recentNews = [
    {
      title: "StayHub Introduces Enhanced Cleaning Protocol",
      date: "July 10, 2025",
      image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      excerpt: "New cleaning standards developed with health experts to help hosts clean and sanitize their homes effectively.",
      category: "Health & Safety",
      link: "#cleaning"
    },
    {
      title: "New Features for Long-term Stays",
      date: "July 3, 2025",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      excerpt: "StayHub launches new tools and features to help guests find monthly stays as remote work continues to grow.",
      category: "Product",
      link: "#long-term"
    },
    {
      title: "StayHub Partners with Local Tourism Boards",
      date: "June 28, 2025",
      image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      excerpt: "New partnerships aim to revitalize tourism and economic growth in communities worldwide.",
      category: "Partnerships",
      link: "#tourism"
    }
  ];

  // Press resources
  const pressResources = [
    {
      title: "Press Releases",
      description: "Official announcements and news from StayHub.",
      icon: <Globe size={24} className="text-theme-primary" />,
      link: "#press-releases"
    },
    {
      title: "Media Kit",
      description: "Logos, brand assets, and guidelines for media use.",
      icon: <TrendingUp size={24} className="text-theme-primary" />,
      link: "#media-kit"
    },
    {
      title: "Leadership Team",
      description: "Meet the executives leading StayHub's mission.",
      icon: <Users size={24} className="text-theme-primary" />,
      link: "#leadership"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-theme-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Link to="/" className="flex items-center text-white hover:text-gray-200">
              <ArrowLeft size={18} className="mr-2" />
              Back to Home
            </Link>
          </div>
          <h1 className="text-4xl font-bold mb-4">StayHub Newsroom</h1>
          <p className="text-xl max-w-3xl">The latest news, updates, and stories from StayHub.</p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured news */}
        <div className="mb-16">
          <a href={featuredNews.link} className="block">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 bg-gray-50 rounded-xl overflow-hidden">
              <div className="lg:col-span-3 h-80 lg:h-auto">
                <img 
                  src={featuredNews.image} 
                  alt={featuredNews.title}
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="lg:col-span-2 p-8 flex flex-col justify-center">
                <div className="flex items-center mb-3">
                  <span className="text-xs font-semibold bg-theme-primary/10 text-theme-primary px-3 py-1 rounded-full">
                    {featuredNews.category}
                  </span>
                  <div className="flex items-center ml-3 text-gray-500 text-sm">
                    <Clock size={14} className="mr-1" />
                    {featuredNews.date}
                  </div>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-4">{featuredNews.title}</h2>
                <p className="text-gray-600 mb-6">{featuredNews.excerpt}</p>
                <div>
                  <span className="inline-block text-theme-primary font-medium hover:underline">
                    Read full story
                  </span>
                </div>
              </div>
            </div>
          </a>
        </div>
        
        {/* Recent news */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Recent News</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentNews.map((item, index) => (
              <a key={index} href={item.link} className="block group">
                <div className="border rounded-xl overflow-hidden shadow-sm transition-shadow group-hover:shadow-md">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      <span className="text-xs font-semibold bg-theme-primary/10 text-theme-primary px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                      <div className="flex items-center ml-3 text-gray-500 text-sm">
                        <Clock size={14} className="mr-1" />
                        {item.date}
                      </div>
                    </div>
                    <h3 className="text-xl font-medium mb-2 group-hover:text-theme-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{item.excerpt}</p>
                    <span className="text-theme-primary font-medium group-hover:underline">
                      Read more
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
        
        {/* Press resources */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Press Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pressResources.map((resource, index) => (
              <a 
                key={index} 
                href={resource.link}
                className="flex flex-col items-center text-center p-8 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="bg-theme-primary/10 p-4 rounded-full mb-4">
                  {resource.icon}
                </div>
                <h3 className="text-xl font-medium mb-2">{resource.title}</h3>
                <p className="text-gray-600">{resource.description}</p>
              </a>
            ))}
          </div>
        </div>
        
        {/* Contact for press */}
        <div className="bg-gray-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Press Inquiries</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            For press inquiries, interview requests, or additional information, please contact our press team.
          </p>
          <div className="inline-block">
            <a 
              href="mailto:press@stayhub.com" 
              className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors"
            >
              Contact Press Team
            </a>
          </div>
          <div className="mt-4 text-gray-500">
            <p>press@stayhub.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsroom;
