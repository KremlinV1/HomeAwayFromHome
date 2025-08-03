import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Calendar, Map, Home, Users, Bell, Shield, Zap } from 'lucide-react';

const Features = () => {
  // Featured new features
  const featuredFeatures = [
    {
      title: "Split Stays",
      description: "Book multiple homes for longer trips and experience more neighborhoods during your stay.",
      icon: <Home size={24} className="text-theme-primary" />,
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      link: "#split-stays"
    },
    {
      title: "Categories",
      description: "Explore unique homes organized by style, location, and amenities.",
      icon: <Map size={24} className="text-theme-primary" />,
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      link: "#categories"
    },
    {
      title: "Enhanced Trip Planning",
      description: "Save favorite places to a wishlist and collaborate on trip planning with friends.",
      icon: <Calendar size={24} className="text-theme-primary" />,
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      link: "#trip-planning"
    }
  ];

  // Recent updates
  const recentUpdates = [
    {
      title: "Improved Host Tools",
      description: "New dashboard with enhanced insights and booking management features.",
      date: "July 10, 2025",
      link: "#host-tools"
    },
    {
      title: "Guest Favorites",
      description: "Highlighting most-loved properties based on guest reviews and ratings.",
      date: "June 30, 2025",
      link: "#guest-favorites"
    },
    {
      title: "Virtual Experiences",
      description: "Join online cooking classes, tours, and workshops from anywhere.",
      date: "June 15, 2025",
      link: "#virtual-experiences"
    },
    {
      title: "Flexible Dates",
      description: "Find the perfect stay by searching with flexible date options.",
      date: "June 5, 2025",
      link: "#flexible-dates"
    }
  ];

  // Coming soon features
  const comingSoonFeatures = [
    {
      title: "Group Booking Tools",
      description: "New features to simplify planning trips with multiple guests and rooms.",
      icon: <Users size={24} />
    },
    {
      title: "Smart Notifications",
      description: "Personalized alerts about price drops and availability for your favorite stays.",
      icon: <Bell size={24} />
    },
    {
      title: "Enhanced Security",
      description: "Additional verification methods and safety features for guests and hosts.",
      icon: <Shield size={24} />
    },
    {
      title: "Fast Booking",
      description: "Streamlined checkout process for quicker, easier reservations.",
      icon: <Zap size={24} />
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
          <div className="flex items-center mb-4">
            <Sparkles size={32} className="mr-3" />
            <h1 className="text-4xl font-bold">New Features</h1>
          </div>
          <p className="text-xl max-w-3xl">Discover the latest innovations and updates to enhance your StayHub experience.</p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured features */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-8">Featured New Features</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredFeatures.map((feature, index) => (
              <a 
                key={index} 
                href={feature.link} 
                className="block group border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={feature.image} 
                    alt={feature.title} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-sm">
                    {feature.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-theme-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
        
        {/* How it works */}
        <div className="mb-16 bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-semibold mb-6">How We Build New Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-theme-primary text-white text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-medium mb-2">Research</h3>
              <p className="text-gray-600">
                We gather feedback from our community and study user behavior to identify opportunities for improvement.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-theme-primary text-white text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-medium mb-2">Design & Test</h3>
              <p className="text-gray-600">
                Our team designs and tests solutions with real users to ensure they're intuitive and helpful.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-theme-primary text-white text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-medium mb-2">Launch & Improve</h3>
              <p className="text-gray-600">
                We release features globally and continue to refine them based on your ongoing feedback.
              </p>
            </div>
          </div>
        </div>
        
        {/* Recent updates */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Recent Updates</h2>
          <div className="border rounded-lg overflow-hidden">
            {recentUpdates.map((update, index) => (
              <a 
                key={index} 
                href={update.link}
                className={`block p-6 hover:bg-gray-50 transition-colors ${
                  index !== recentUpdates.length - 1 ? 'border-b' : ''
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-medium">{update.title}</h3>
                    <p className="text-gray-600">{update.description}</p>
                  </div>
                  <div className="text-sm text-gray-500">{update.date}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
        
        {/* Coming soon */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Coming Soon</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {comingSoonFeatures.map((feature, index) => (
              <div key={index} className="border rounded-lg p-6 bg-gray-50">
                <div className="bg-white p-3 rounded-full inline-block mb-4 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-medium mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Feedback */}
        <div className="bg-theme-primary/10 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Have Ideas for New Features?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We're always looking to improve the StayHub experience. Share your suggestions and help shape our future updates.
          </p>
          <div className="inline-block">
            <a 
              href="#submit-feedback" 
              className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors"
            >
              Submit Feedback
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
