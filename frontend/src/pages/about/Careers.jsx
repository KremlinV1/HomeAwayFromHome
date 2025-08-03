import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Briefcase, Globe, Users, Sparkles, MapPin, Search } from 'lucide-react';

const Careers = () => {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Career departments
  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'product', name: 'Product' },
    { id: 'design', name: 'Design' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'operations', name: 'Operations' },
    { id: 'customer', name: 'Customer Experience' }
  ];
  
  // Job listings (shortened)
  const jobs = [
    {
      id: 1,
      title: "Senior Full-Stack Developer",
      department: "engineering",
      location: "San Francisco, CA",
      type: "Full-time",
      posted: "2 days ago"
    },
    {
      id: 2,
      title: "UX/UI Designer",
      department: "design",
      location: "Remote",
      type: "Full-time",
      posted: "1 week ago"
    },
    {
      id: 3,
      title: "Product Manager, Growth",
      department: "product",
      location: "New York, NY",
      type: "Full-time",
      posted: "3 days ago"
    },
    {
      id: 4,
      title: "Customer Support Specialist",
      department: "customer",
      location: "Remote",
      type: "Full-time",
      posted: "5 days ago"
    },
    {
      id: 5,
      title: "Digital Marketing Manager",
      department: "marketing",
      location: "Austin, TX",
      type: "Full-time",
      posted: "1 day ago"
    }
  ];
  
  // Filter jobs based on department and search query
  const filteredJobs = jobs.filter(job => {
    const matchesDepartment = filter === 'all' || job.department === filter;
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesDepartment && matchesSearch;
  });
  
  // Benefits (shortened)
  const benefits = [
    {
      title: "Travel Credit",
      description: "Annual travel credit to experience StayHub as a guest"
    },
    {
      title: "Health Coverage",
      description: "Comprehensive health, dental, and vision insurance"
    },
    {
      title: "Flexible Work",
      description: "Remote-friendly with flexible schedules"
    },
    {
      title: "Paid Time Off",
      description: "Generous vacation policy and paid holidays"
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
          <h1 className="text-4xl font-bold mb-4">Join Our Team</h1>
          <p className="text-xl max-w-3xl">
            Help us create a world where anyone can belong anywhere. Discover career opportunities at StayHub.
          </p>
        </div>
      </div>
      
      {/* Job search and filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white shadow-sm rounded-lg border p-6 -mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search for jobs..." 
                  className="w-full bg-white border border-gray-300 text-gray-800 py-3 pl-10 pr-4 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search size={18} className="absolute left-3 top-3.5 text-gray-500" />
              </div>
            </div>
            <div className="lg:col-span-4">
              <select 
                className="w-full bg-white border border-gray-300 text-gray-800 py-3 px-4 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary focus:outline-none"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {departments.map(dept => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
      
      {/* Open Positions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold mb-8">Open Positions</h2>
        
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <div key={job.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{job.title}</h3>
                      <div className="flex items-center text-gray-500 mb-4">
                        <MapPin size={16} className="mr-1" />
                        {job.location}
                      </div>
                    </div>
                    <span className="bg-theme-primary/10 text-theme-primary text-xs px-2 py-1 rounded-full">
                      {job.posted}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {departments.find(d => d.id === job.department)?.name || job.department}
                    </span>
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {job.type}
                    </span>
                  </div>
                  
                  <a 
                    href={`#job-${job.id}`}
                    className="block w-full text-center bg-theme-primary text-white py-2 rounded-md hover:bg-theme-primary-hover transition-colors"
                  >
                    View Details
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No jobs found matching your criteria. Please try another search.</p>
          </div>
        )}
      </div>
      
      {/* Benefits section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Work With Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Our values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-block p-4 rounded-full bg-theme-primary/10 mb-4">
              <Sparkles size={32} className="text-theme-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Innovation</h3>
            <p className="text-gray-600">We constantly reimagine what's possible to create breakthrough solutions.</p>
          </div>
          <div className="text-center">
            <div className="inline-block p-4 rounded-full bg-theme-primary/10 mb-4">
              <Users size={32} className="text-theme-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Inclusivity</h3>
            <p className="text-gray-600">We value diverse perspectives and create a culture where everyone belongs.</p>
          </div>
          <div className="text-center">
            <div className="inline-block p-4 rounded-full bg-theme-primary/10 mb-4">
              <Globe size={32} className="text-theme-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Global Mindset</h3>
            <p className="text-gray-600">We think and act globally, recognizing our impact across cultures.</p>
          </div>
        </div>
      </div>
      
      {/* CTA */}
      <div className="bg-theme-primary py-16 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Don't See a Role That Fits?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals to join our team. Send us your resume, and we'll keep you in mind for future opportunities.
          </p>
          <a 
            href="#general-application" 
            className="inline-block bg-white text-theme-primary px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Submit General Application
          </a>
        </div>
      </div>
    </div>
  );
};

export default Careers;
