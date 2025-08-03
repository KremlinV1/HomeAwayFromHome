import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, MessageCircle, Star, Clock, Users, Tag, Share2 } from 'lucide-react';

const CommunityForum = () => {
  const [activeTab, setActiveTab] = useState('popular');
  
  // Forum categories
  const categories = [
    { id: 'hosting-tips', name: 'Hosting Tips', count: 348 },
    { id: 'guest-relations', name: 'Guest Relations', count: 214 },
    { id: 'property-management', name: 'Property Management', count: 178 },
    { id: 'pricing-strategy', name: 'Pricing Strategy', count: 153 },
    { id: 'superhost', name: 'Superhost Corner', count: 132 },
    { id: 'host-stories', name: 'Host Stories', count: 97 },
    { id: 'local-regulations', name: 'Local Regulations', count: 86 },
    { id: 'tech-help', name: 'Tech Help', count: 72 }
  ];
  
  // Sample discussions
  const discussions = {
    popular: [
      {
        id: 1,
        title: 'Best smart locks for rental properties?',
        author: 'Michael S.',
        authorStatus: 'Superhost',
        replies: 34,
        views: 1240,
        lastActive: '2 hours ago',
        tags: ['Tech', 'Security']
      },
      {
        id: 2,
        title: 'How to handle last-minute cancellations effectively?',
        author: 'Sarah L.',
        authorStatus: 'Host',
        replies: 27,
        views: 856,
        lastActive: '4 hours ago',
        tags: ['Policies', 'Guest Relations']
      },
      {
        id: 3,
        title: 'Cleaning service recommendations for multiple properties',
        author: 'David W.',
        authorStatus: 'Superhost',
        replies: 19,
        views: 723,
        lastActive: '6 hours ago',
        tags: ['Cleaning', 'Management']
      },
      {
        id: 4,
        title: 'Dynamic pricing tools: which ones do you use?',
        author: 'Rebecca M.',
        authorStatus: 'Host',
        replies: 42,
        views: 1567,
        lastActive: '8 hours ago',
        tags: ['Pricing', 'Tools']
      },
      {
        id: 5,
        title: 'Tips for improving your listing photos',
        author: 'James K.',
        authorStatus: 'Superhost',
        replies: 31,
        views: 982,
        lastActive: '12 hours ago',
        tags: ['Photography', 'Marketing']
      }
    ],
    recent: [
      {
        id: 6,
        title: 'Just became a Superhost! Any tips to maintain status?',
        author: 'Emma R.',
        authorStatus: 'Superhost',
        replies: 8,
        views: 124,
        lastActive: '30 minutes ago',
        tags: ['Superhost', 'Tips']
      },
      {
        id: 7,
        title: 'Issues with the StayHub calendar sync',
        author: 'Thomas H.',
        authorStatus: 'Host',
        replies: 12,
        views: 98,
        lastActive: '1 hour ago',
        tags: ['Tech Issues', 'Calendar']
      },
      {
        id: 8,
        title: 'Host meet-up in Chicago this weekend',
        author: 'Lisa B.',
        authorStatus: 'Community Manager',
        replies: 15,
        views: 203,
        lastActive: '3 hours ago',
        tags: ['Events', 'Networking']
      },
      {
        id: 9,
        title: 'New tax reporting requirements for hosts',
        author: 'Robert N.',
        authorStatus: 'StayHub Team',
        replies: 24,
        views: 412,
        lastActive: '5 hours ago',
        tags: ['Taxes', 'Legal']
      },
      {
        id: 10,
        title: 'Favorite welcome gifts for guests?',
        author: 'Sophie T.',
        authorStatus: 'Host',
        replies: 19,
        views: 178,
        lastActive: '7 hours ago',
        tags: ['Guest Experience', 'Tips']
      }
    ],
    unanswered: [
      {
        id: 11,
        title: 'Trouble with the new review system',
        author: 'Nathan P.',
        authorStatus: 'Host',
        replies: 0,
        views: 34,
        lastActive: '2 hours ago',
        tags: ['Reviews', 'Tech Issues']
      },
      {
        id: 12,
        title: 'How to handle neighbor complaints?',
        author: 'Olivia K.',
        authorStatus: 'New Host',
        replies: 0,
        views: 42,
        lastActive: '5 hours ago',
        tags: ['Neighbors', 'Conflict']
      },
      {
        id: 13,
        title: 'Setting up a legal entity for hosting?',
        author: 'Brian M.',
        authorStatus: 'Host',
        replies: 0,
        views: 21,
        lastActive: '9 hours ago',
        tags: ['Legal', 'Business']
      },
      {
        id: 14,
        title: 'Best property management software for multiple units?',
        author: 'Grace L.',
        authorStatus: 'Host',
        replies: 0,
        views: 19,
        lastActive: '11 hours ago',
        tags: ['Software', 'Management']
      },
      {
        id: 15,
        title: 'Experiences with keyless entry systems?',
        author: 'Daniel R.',
        authorStatus: 'New Host',
        replies: 0,
        views: 27,
        lastActive: '14 hours ago',
        tags: ['Security', 'Tech']
      }
    ]
  };
  
  // Featured members
  const featuredMembers = [
    {
      name: 'Jennifer T.',
      status: 'Superhost',
      contributions: 267,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      name: 'Carlos M.',
      status: 'Superhost',
      contributions: 189,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      name: 'Priya K.',
      status: 'Community Leader',
      contributions: 324,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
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
          <h1 className="text-4xl font-bold mb-4">Community Forum</h1>
          <p className="text-xl max-w-3xl">Connect with hosts from around the world, share tips, and learn from others' experiences.</p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search discussions..." 
                  className="w-full bg-white border border-gray-300 text-gray-800 py-2 pl-10 pr-4 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary focus:outline-none"
                />
                <Search size={16} className="absolute left-3 top-3 text-gray-500" />
              </div>
            </div>
            
            {/* Actions */}
            <div className="mb-8">
              <button className="w-full bg-theme-primary text-white py-3 px-4 rounded-lg hover:bg-theme-primary-hover transition-colors flex items-center justify-center">
                <MessageCircle size={18} className="mr-2" />
                New Discussion
              </button>
            </div>
            
            {/* Categories */}
            <div className="bg-gray-50 rounded-lg p-4 mb-8">
              <h2 className="font-medium text-lg mb-4">Categories</h2>
              <ul className="space-y-2">
                {categories.map(category => (
                  <li key={category.id}>
                    <a href={`#${category.id}`} className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-white transition-colors">
                      <span>{category.name}</span>
                      <span className="bg-gray-200 text-gray-700 text-xs py-1 px-2 rounded-full">{category.count}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Featured members */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h2 className="font-medium text-lg mb-4">Featured Members</h2>
              <div className="space-y-4">
                {featuredMembers.map((member, index) => (
                  <a 
                    key={index} 
                    href="#member-profile" 
                    className="flex items-center p-2 hover:bg-white rounded-md transition-colors"
                  >
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-10 h-10 rounded-full object-cover" 
                    />
                    <div className="ml-3">
                      <h3 className="font-medium">{member.name}</h3>
                      <div className="flex items-center text-xs">
                        <span className="text-theme-primary mr-2">{member.status}</span>
                        <span className="text-gray-500">{member.contributions} contributions</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Main forum content */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="border-b mb-6">
              <div className="flex overflow-x-auto">
                <button 
                  className={`py-3 px-6 border-b-2 font-medium ${
                    activeTab === 'popular' 
                      ? 'border-theme-primary text-theme-primary' 
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTab('popular')}
                >
                  Popular
                </button>
                <button 
                  className={`py-3 px-6 border-b-2 font-medium ${
                    activeTab === 'recent' 
                      ? 'border-theme-primary text-theme-primary' 
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTab('recent')}
                >
                  Recent
                </button>
                <button 
                  className={`py-3 px-6 border-b-2 font-medium ${
                    activeTab === 'unanswered' 
                      ? 'border-theme-primary text-theme-primary' 
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTab('unanswered')}
                >
                  Unanswered
                </button>
              </div>
            </div>
            
            {/* Discussion list */}
            <div className="space-y-4">
              {discussions[activeTab].map(discussion => (
                <div key={discussion.id} className="border rounded-lg p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium text-lg mb-2">
                        <a href={`#discussion-${discussion.id}`} className="hover:text-theme-primary transition-colors">
                          {discussion.title}
                        </a>
                      </h3>
                      <div className="flex flex-wrap items-center text-sm text-gray-500 gap-3">
                        <span className="flex items-center">
                          <Users size={14} className="mr-1" /> 
                          {discussion.author}
                          {discussion.authorStatus && (
                            <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${
                              discussion.authorStatus === 'Superhost' 
                                ? 'bg-yellow-100 text-yellow-800' 
                                : discussion.authorStatus === 'StayHub Team'
                                ? 'bg-blue-100 text-blue-800'
                                : discussion.authorStatus === 'Community Manager'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {discussion.authorStatus}
                            </span>
                          )}
                        </span>
                        <span className="flex items-center">
                          <MessageCircle size={14} className="mr-1" /> 
                          {discussion.replies} replies
                        </span>
                        <span className="flex items-center">
                          <Clock size={14} className="mr-1" /> 
                          {discussion.lastActive}
                        </span>
                      </div>
                    </div>
                    <div className="text-gray-500 text-sm">
                      {discussion.views} views
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {discussion.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="inline-flex items-center bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                        >
                          <Tag size={12} className="mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div>
                      <button className="text-gray-500 hover:text-theme-primary transition-colors p-1">
                        <Share2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Pagination */}
            <div className="mt-8 flex justify-center">
              <nav className="flex items-center">
                <a href="#prev" className="px-4 py-2 border rounded-l-md hover:bg-gray-50">
                  Previous
                </a>
                <a href="#page-1" className="px-4 py-2 border-t border-b border-r bg-theme-primary text-white">
                  1
                </a>
                <a href="#page-2" className="px-4 py-2 border-t border-b border-r hover:bg-gray-50">
                  2
                </a>
                <a href="#page-3" className="px-4 py-2 border-t border-b border-r hover:bg-gray-50">
                  3
                </a>
                <a href="#next" className="px-4 py-2 border-t border-b border-r rounded-r-md hover:bg-gray-50">
                  Next
                </a>
              </nav>
            </div>
          </div>
        </div>
        
        {/* Community guidelines */}
        <div className="bg-gray-50 rounded-xl p-6 mt-12">
          <h2 className="text-xl font-semibold mb-4">Community Guidelines</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-medium mb-2">Be respectful</h3>
              <p className="text-gray-600 text-sm">
                Treat others with kindness and respect. Avoid personal attacks, hate speech, or discriminatory language.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Share knowledge</h3>
              <p className="text-gray-600 text-sm">
                Contribute valuable insights, ask thoughtful questions, and help others succeed on their hosting journey.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Protect privacy</h3>
              <p className="text-gray-600 text-sm">
                Don't share personal information about guests or other hosts. Respect everyone's privacy and confidentiality.
              </p>
            </div>
          </div>
          <div className="mt-4 text-center">
            <a href="#guidelines" className="text-theme-primary text-sm font-medium hover:underline">
              Read full community guidelines
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityForum;
