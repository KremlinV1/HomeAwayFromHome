import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Video, MessageCircle, Users, Book, Trophy, Camera } from 'lucide-react';

const HostingResources = () => {
  // Resource categories
  const resourceCategories = [
    {
      title: "Getting Started",
      description: "Everything you need to begin your hosting journey",
      icon: <Book size={24} className="text-theme-primary" />,
      resources: [
        {
          title: "Setting up your listing",
          description: "Learn how to create an effective listing that attracts guests.",
          type: "Article",
          icon: <FileText size={16} />,
          link: "#setup-listing"
        },
        {
          title: "Pricing strategies",
          description: "Tips for setting the right price for your space.",
          type: "Article",
          icon: <FileText size={16} />,
          link: "#pricing"
        },
        {
          title: "Host orientation",
          description: "A video walkthrough of the hosting basics.",
          type: "Video",
          icon: <Video size={16} />,
          link: "#orientation"
        }
      ]
    },
    {
      title: "Hosting Successfully",
      description: "Best practices for providing great experiences",
      icon: <Trophy size={24} className="text-theme-primary" />,
      resources: [
        {
          title: "Creating a standout welcome guide",
          description: "Make your guests feel at home with a comprehensive guide.",
          type: "Article",
          icon: <FileText size={16} />,
          link: "#welcome-guide"
        },
        {
          title: "Communication tips",
          description: "Learn how to communicate effectively with guests.",
          type: "Article",
          icon: <FileText size={16} />,
          link: "#communication"
        },
        {
          title: "Host stories: What I wish I knew",
          description: "Experienced hosts share their insights and lessons learned.",
          type: "Video",
          icon: <Video size={16} />,
          link: "#host-stories"
        }
      ]
    },
    {
      title: "Property Management",
      description: "Tools and guidance for managing your property",
      icon: <Users size={24} className="text-theme-primary" />,
      resources: [
        {
          title: "Cleaning and turnover tips",
          description: "Best practices for preparing your space between guests.",
          type: "Article",
          icon: <FileText size={16} />,
          link: "#cleaning"
        },
        {
          title: "Managing multiple listings",
          description: "Strategies for hosts with more than one property.",
          type: "Article",
          icon: <FileText size={16} />,
          link: "#multiple-listings"
        },
        {
          title: "Working with co-hosts",
          description: "How to effectively collaborate with co-hosts and property managers.",
          type: "Video",
          icon: <Video size={16} />,
          link: "#co-hosts"
        }
      ]
    },
    {
      title: "Photography & Presentation",
      description: "Showcase your property in the best light",
      icon: <Camera size={24} className="text-theme-primary" />,
      resources: [
        {
          title: "Photography tips for hosts",
          description: "Learn how to take stunning photos that attract guests.",
          type: "Article",
          icon: <FileText size={16} />,
          link: "#photography"
        },
        {
          title: "Writing compelling descriptions",
          description: "Craft descriptions that highlight your property's best features.",
          type: "Article",
          icon: <FileText size={16} />,
          link: "#descriptions"
        },
        {
          title: "Virtual tour creation guide",
          description: "How to create immersive virtual tours of your space.",
          type: "Video",
          icon: <Video size={16} />,
          link: "#virtual-tours"
        }
      ]
    }
  ];
  
  // Featured webinars
  const featuredWebinars = [
    {
      title: "Maximizing Your Hosting Income",
      date: "July 25, 2025 • 1:00 PM EST",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      presenter: "Sarah Johnson, Superhost",
      link: "#income-webinar"
    },
    {
      title: "Creating Guest Experiences That Get 5-Star Reviews",
      date: "August 3, 2025 • 2:00 PM EST",
      image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      presenter: "Michael Chen, StayHub Experience Team",
      link: "#experiences-webinar"
    },
    {
      title: "Tax Tips for Hosts",
      date: "August 10, 2025 • 1:00 PM EST",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      presenter: "David Williams, CPA",
      link: "#tax-webinar"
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
          <h1 className="text-4xl font-bold mb-4">Hosting Resources</h1>
          <p className="text-xl max-w-3xl">Everything you need to succeed as a StayHub host – guides, tips, and support.</p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search bar */}
        <div className="mb-16">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search for hosting topics..." 
                className="w-full bg-white border border-gray-300 text-gray-800 py-4 pl-12 pr-4 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary focus:outline-none shadow-sm"
              />
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 absolute left-4 top-4 text-gray-500" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <button className="absolute right-2 top-2 bg-theme-primary text-white px-4 py-2 rounded-md hover:bg-theme-primary-hover transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
        
        {/* Resource categories */}
        {resourceCategories.map((category, index) => (
          <div key={index} className="mb-16">
            <div className="flex items-center mb-6">
              <div className="bg-theme-primary/10 p-3 rounded-full mr-4">
                {category.icon}
              </div>
              <div>
                <h2 className="text-2xl font-semibold">{category.title}</h2>
                <p className="text-gray-600">{category.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {category.resources.map((resource, idx) => (
                <a 
                  key={idx} 
                  href={resource.link}
                  className="border rounded-lg p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center mb-4">
                    <span className="text-xs font-semibold bg-theme-primary/10 text-theme-primary px-3 py-1 rounded-full flex items-center">
                      {resource.icon}
                      <span className="ml-1">{resource.type}</span>
                    </span>
                  </div>
                  <h3 className="font-medium text-lg mb-2">{resource.title}</h3>
                  <p className="text-gray-600">{resource.description}</p>
                </a>
              ))}
            </div>
          </div>
        ))}
        
        {/* Featured webinars */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Upcoming Host Webinars</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWebinars.map((webinar, index) => (
              <a 
                key={index} 
                href={webinar.link}
                className="block group border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={webinar.image} 
                    alt={webinar.title} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-medium">
                    Webinar
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-medium mb-2 group-hover:text-theme-primary transition-colors">
                    {webinar.title}
                  </h3>
                  <p className="text-theme-primary text-sm mb-2">{webinar.date}</p>
                  <p className="text-gray-600 text-sm">Presented by: {webinar.presenter}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-6 text-center">
            <a href="#all-webinars" className="text-theme-primary font-medium hover:underline">
              View all upcoming webinars
            </a>
          </div>
        </div>
        
        {/* Host community */}
        <div className="bg-gray-50 rounded-xl p-8 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Join the Host Community</h2>
              <p className="text-gray-600 mb-6">
                Connect with experienced hosts, share tips, and get advice from the StayHub host community. 
                Our forum is the perfect place to get answers to your hosting questions and learn from fellow hosts.
              </p>
              <div>
                <a 
                  href="#host-community" 
                  className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors inline-flex items-center"
                >
                  <MessageCircle size={18} className="mr-2" />
                  Join the Community
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border">
                <h3 className="font-medium mb-2">Latest Discussions</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-theme-primary hover:underline">Tips for hosting during high season</a></li>
                  <li><a href="#" className="text-theme-primary hover:underline">How to handle last-minute cancellations</a></li>
                  <li><a href="#" className="text-theme-primary hover:underline">Best smart locks for your property</a></li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg border">
                <h3 className="font-medium mb-2">Host Mentors</h3>
                <p className="text-sm text-gray-600">
                  Connect with experienced Superhosts who can guide you through hosting challenges.
                </p>
                <a href="#mentors" className="text-theme-primary text-sm hover:underline">Find a mentor</a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Host support */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Need More Help?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our dedicated host support team is here to assist you with any questions or challenges.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#contact-host-support" 
              className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors"
            >
              Contact Host Support
            </a>
            <Link 
              to="/support/help-center"
              className="bg-white border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Visit Help Center
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostingResources;
