import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Globe, Heart, Users, Home, Shield } from 'lucide-react';

const AboutUs = () => {
  // Company milestones
  const milestones = [
    {
      year: "2018",
      title: "StayHub Founded",
      description: "Started with a simple vision: to create a platform where anyone could find unique stays and experiences around the world."
    },
    {
      year: "2019",
      title: "First 1,000 Listings",
      description: "Reached our first major milestone with 1,000 verified listings across 50 cities worldwide."
    },
    {
      year: "2020",
      title: "Launched Experiences",
      description: "Expanded beyond accommodations to include unique local experiences hosted by passionate experts."
    },
    {
      year: "2021",
      title: "Community Growth",
      description: "Surpassed 1 million hosts and 5 million guests using our platform, creating a truly global community."
    },
    {
      year: "2022",
      title: "Online Experiences Launch",
      description: "Introduced virtual experiences to connect people from anywhere in the world."
    },
    {
      year: "2023",
      title: "Sustainability Initiative",
      description: "Launched our comprehensive sustainability program to reduce the environmental impact of travel."
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Now operating in over 100 countries, making unique stays and experiences accessible worldwide."
    }
  ];
  
  // Team members
  const leadership = [
    {
      name: "Alex Chen",
      title: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80"
    },
    {
      name: "Sarah Johnson",
      title: "Chief Operating Officer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80"
    },
    {
      name: "Michael Rodriguez",
      title: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80"
    },
    {
      name: "Priya Patel",
      title: "Chief Marketing Officer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80"
    }
  ];
  
  // Values
  const values = [
    {
      title: "Community",
      description: "Building global connections through local experiences",
      icon: <Users size={32} className="text-theme-primary" />
    },
    {
      title: "Belonging",
      description: "Creating spaces where everyone feels welcome",
      icon: <Heart size={32} className="text-theme-primary" />
    },
    {
      title: "Sustainability",
      description: "Fostering responsible travel and environmental stewardship",
      icon: <Globe size={32} className="text-theme-primary" />
    },
    {
      title: "Trust",
      description: "Building safety and reliability into every interaction",
      icon: <Shield size={32} className="text-theme-primary" />
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero section */}
      <div className="bg-theme-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center mb-6">
            <Link to="/" className="flex items-center text-white hover:text-gray-200">
              <ArrowLeft size={18} className="mr-2" />
              Back to Home
            </Link>
          </div>
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">About StayHub</h1>
            <p className="text-xl max-w-3xl mx-auto">
              We're creating a world where anyone can belong anywhere, connecting hosts and guests
              across the globe through unique stays and experiences.
            </p>
          </div>
        </div>
      </div>
      
      {/* Our story */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4">
              <p>
                StayHub began with a simple idea: what if you could book someone's home the way you book a hotel?
                This vision was born when our founders couldn't afford their rent and saw an opportunity to
                share their space with travelers looking for a more authentic experience.
              </p>
              <p>
                What started as a way to help a few travelers find unique accommodations has transformed into
                a global community where millions of people can belong anywhere. Today, StayHub is one of
                the world's largest marketplaces for unique and authentic places to stay and things to do,
                offering over 7 million accommodations and tens of thousands of experiences around the world.
              </p>
              <p>
                Our mission is to create a world where anyone can belong anywhere. We're focused on creating
                an end-to-end travel platform that will handle every part of your trip and deliver unparalleled
                experiences to both hosts and guests.
              </p>
            </div>
            <div className="mt-8">
              <Link 
                to="/community/newsroom" 
                className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors inline-block"
              >
                Visit Our Newsroom
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" 
                alt="Home interior" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden mt-8">
              <img 
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" 
                alt="People traveling" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1542304074-9c8ce93b52fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" 
                alt="Home exterior" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden mt-8">
              <img 
                src="https://images.unsplash.com/photo-1558030137-a56c1b004fa3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" 
                alt="Local experience" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Our values */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do at StayHub.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm text-center">
                <div className="inline-block p-4 rounded-full bg-theme-primary/10 mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Milestones */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From a small startup to a global community, here's how we've grown.
          </p>
        </div>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-theme-primary"></div>
          
          {/* Timeline entries */}
          <div className="space-y-12 relative">
            {milestones.map((milestone, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 
                    ? 'md:flex-row' 
                    : 'md:flex-row-reverse'
                } md:items-center`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-theme-primary border-4 border-white z-10"></div>
                
                {/* Content */}
                <div className="ml-12 md:ml-0 md:w-1/2 md:pr-8 md:pl-0">
                  <div className={`bg-white p-6 rounded-lg shadow-sm ${
                    index % 2 === 0 
                      ? 'md:mr-8' 
                      : 'md:ml-8'
                  }`}>
                    <div className="inline-block px-3 py-1 rounded-full bg-theme-primary/10 text-theme-primary font-medium mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Leadership team */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Leadership</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Meet the team dedicated to creating exceptional experiences for our community.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((person, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm">
                <div className="h-64">
                  <img 
                    src={person.image} 
                    alt={person.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-1">{person.name}</h3>
                  <p className="text-gray-600">{person.title}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              to="/about/careers" 
              className="text-theme-primary font-medium hover:underline"
            >
              Join Our Team
            </Link>
          </div>
        </div>
      </div>
      
      {/* Community impact */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Community Impact</h2>
            <div className="space-y-4">
              <p>
                We believe travel is at its best when it's about forging real connections with people 
                and places. Through our Open Homes program, we've helped provide temporary housing for 
                people displaced by natural disasters, conflict, or illness.
              </p>
              <p>
                Our community has also contributed to local economies worldwide, with hosts keeping 
                up to 97% of what they charge and often using the extra income to support their families, 
                pay for education, or pursue new opportunities.
              </p>
              <p>
                Through our sustainability initiatives, we're working to reduce our environmental footprint 
                and help hosts and guests make more sustainable choices when they travel.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a 
                href="#community-fund" 
                className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors"
              >
                Learn About Our Community Fund
              </a>
              <a 
                href="#sustainability" 
                className="border border-theme-primary text-theme-primary px-6 py-3 rounded-lg hover:bg-theme-primary/5 transition-colors"
              >
                Sustainability Report
              </a>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <span className="text-4xl font-bold text-theme-primary block">7M+</span>
                <span className="text-gray-600">Active Listings</span>
              </div>
              <div className="text-center">
                <span className="text-4xl font-bold text-theme-primary block">100+</span>
                <span className="text-gray-600">Countries & Regions</span>
              </div>
              <div className="text-center">
                <span className="text-4xl font-bold text-theme-primary block">$100M+</span>
                <span className="text-gray-600">Community Fund</span>
              </div>
              <div className="text-center">
                <span className="text-4xl font-bold text-theme-primary block">1M+</span>
                <span className="text-gray-600">People Housed in Crisis</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Press and media */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Press and Media</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Looking for more information about StayHub? Our press resources provide everything you need.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/community/newsroom" 
              className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors"
            >
              Visit Newsroom
            </Link>
            <a 
              href="#press-kit" 
              className="border border-theme-primary text-theme-primary px-6 py-3 rounded-lg hover:bg-theme-primary/5 transition-colors"
            >
              Download Press Kit
            </a>
            <a 
              href="#contact-press" 
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Contact Press Team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
