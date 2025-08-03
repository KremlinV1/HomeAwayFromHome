import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, MessageCircle, HeadphonesIcon, BookOpen, HelpCircle } from 'lucide-react';

const HelpCenter = () => {
  // Common questions
  const commonQuestions = [
    { question: 'How do I cancel my booking?', link: '#cancellation' },
    { question: 'How do I contact my host?', link: '#contact-host' },
    { question: 'How do I get a refund?', link: '#refunds' },
    { question: 'How do I change my payment method?', link: '#payment' },
    { question: 'How do I reset my password?', link: '#password' },
    { question: 'How do I create a new listing?', link: '#create-listing' },
  ];

  // Help categories
  const helpCategories = [
    { 
      title: 'Booking Help', 
      icon: <BookOpen size={24} />, 
      description: 'Questions about reservations, payments, and cancellations',
      link: '#booking-help'
    },
    { 
      title: 'Account Help', 
      icon: <HelpCircle size={24} />, 
      description: 'Profile, personal info, and account security',
      link: '#account-help'
    },
    { 
      title: 'Live Chat', 
      icon: <MessageCircle size={24} />, 
      description: 'Connect with our support team in real-time',
      link: '#chat'
    },
    { 
      title: 'Contact Support', 
      icon: <HeadphonesIcon size={24} />, 
      description: 'Get in touch with our dedicated support team',
      link: '#contact'
    },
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
          <h1 className="text-4xl font-bold mb-4">StayHub Help Center</h1>
          <p className="text-xl max-w-3xl">Find answers, get support, and resolve issues with your StayHub experience.</p>
          
          {/* Search bar */}
          <div className="mt-8 max-w-2xl">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search help articles, topics..." 
                className="w-full bg-white text-gray-800 py-4 pl-12 pr-4 rounded-lg focus:ring-2 focus:ring-white focus:outline-none"
              />
              <Search size={20} className="absolute left-4 top-4 text-gray-500" />
              <button className="absolute right-2 top-2 bg-theme-primary text-white px-4 py-2 rounded-md hover:bg-theme-primary-hover transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Common questions */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Common Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {commonQuestions.map((item, index) => (
              <a 
                key={index} 
                href={item.link}
                className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <p className="text-theme-primary font-medium">{item.question}</p>
              </a>
            ))}
          </div>
        </div>
        
        {/* Help categories */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Help Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {helpCategories.map((category, index) => (
              <a 
                key={index} 
                href={category.link}
                className="flex items-start p-6 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="bg-theme-primary/10 p-3 rounded-full mr-4">
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-xl font-medium">{category.title}</h3>
                  <p className="text-gray-600 mt-1">{category.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
        
        {/* Contact support */}
        <div className="bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-semibold mb-4">Can't find what you need?</h2>
          <p className="text-gray-600 mb-6">Our customer support team is ready to help you with any questions or issues.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#email-support" className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors">
              Email Support
            </a>
            <a href="#phone-support" className="bg-white border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Call Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
