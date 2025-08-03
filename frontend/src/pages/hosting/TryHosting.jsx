import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Star, DollarSign, Shield, MessageCircle, Calendar } from 'lucide-react';

const TryHosting = () => {
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');
  const [guests, setGuests] = useState(1);
  const [income, setIncome] = useState(0);
  
  // Calculate estimated income based on inputs
  const calculateIncome = () => {
    // This is a simple calculation for demo purposes
    // In a real app, this would be based on location data, property type, etc.
    const baseRate = propertyType === 'entire_home' ? 100 : 
                    propertyType === 'private_room' ? 50 : 
                    propertyType === 'shared_room' ? 30 : 0;
    
    const locationMultiplier = location === 'urban' ? 1.5 :
                              location === 'suburban' ? 1.2 :
                              location === 'rural' ? 1 : 0;
    
    const guestMultiplier = Math.min(1 + (guests * 0.1), 1.5); // Cap at 50% extra
    
    const estimatedNightly = baseRate * locationMultiplier * guestMultiplier;
    const estimatedMonthly = Math.round(estimatedNightly * 22); // Assume 22 booked nights per month
    
    setIncome(estimatedMonthly);
  };
  
  // Features of hosting
  const hostingFeatures = [
    {
      title: "You're in control",
      description: "Set your own availability, prices, and house rules for your space.",
      icon: <Home size={24} className="text-theme-primary" />
    },
    {
      title: "We have your back",
      description: "$1M USD in property damage protection and liability insurance.",
      icon: <Shield size={24} className="text-theme-primary" />
    },
    {
      title: "Verified guests",
      description: "We verify guest profiles and let you review ratings before booking.",
      icon: <Star size={24} className="text-theme-primary" />
    }
  ];
  
  // Steps to get started
  const steps = [
    {
      title: "List your space for free",
      description: "Share any space without sign-up charges, from a shared room to a second home and everything in-between.",
    },
    {
      title: "Decide how you host",
      description: "Choose your own schedule, prices, and requirements for guests. We're there to help along the way.",
    },
    {
      title: "Welcome your first guest",
      description: "Once your listing is live, qualified guests can reach out. You can message them before accepting a reservation.",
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
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-1/2">
              <h1 className="text-4xl font-bold mb-4">Become a Host</h1>
              <p className="text-xl mb-6">
                Join the world's largest community of hosts and start earning extra income by sharing your space.
              </p>
              <Link 
                to="/hosting/signup" 
                className="inline-block px-8 py-4 bg-white text-theme-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Earnings calculator */}
        <div className="mb-16 bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-semibold mb-6">Estimate Your Earnings</h2>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">What kind of place will you host?</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button 
                    className={`p-4 border rounded-lg text-left ${propertyType === 'entire_home' ? 'border-theme-primary bg-theme-primary/5' : 'hover:bg-gray-50'}`}
                    onClick={() => setPropertyType('entire_home')}
                  >
                    <h3 className="font-medium">Entire home</h3>
                    <p className="text-gray-500 text-sm">Guests have the whole place</p>
                  </button>
                  <button 
                    className={`p-4 border rounded-lg text-left ${propertyType === 'private_room' ? 'border-theme-primary bg-theme-primary/5' : 'hover:bg-gray-50'}`}
                    onClick={() => setPropertyType('private_room')}
                  >
                    <h3 className="font-medium">Private room</h3>
                    <p className="text-gray-500 text-sm">Guests have their own room</p>
                  </button>
                  <button 
                    className={`p-4 border rounded-lg text-left ${propertyType === 'shared_room' ? 'border-theme-primary bg-theme-primary/5' : 'hover:bg-gray-50'}`}
                    onClick={() => setPropertyType('shared_room')}
                  >
                    <h3 className="font-medium">Shared room</h3>
                    <p className="text-gray-500 text-sm">Guests share the room</p>
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Where is your place located?</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button 
                    className={`p-4 border rounded-lg text-left ${location === 'urban' ? 'border-theme-primary bg-theme-primary/5' : 'hover:bg-gray-50'}`}
                    onClick={() => setLocation('urban')}
                  >
                    <h3 className="font-medium">Urban area</h3>
                    <p className="text-gray-500 text-sm">City center or metropolitan</p>
                  </button>
                  <button 
                    className={`p-4 border rounded-lg text-left ${location === 'suburban' ? 'border-theme-primary bg-theme-primary/5' : 'hover:bg-gray-50'}`}
                    onClick={() => setLocation('suburban')}
                  >
                    <h3 className="font-medium">Suburban</h3>
                    <p className="text-gray-500 text-sm">Residential area</p>
                  </button>
                  <button 
                    className={`p-4 border rounded-lg text-left ${location === 'rural' ? 'border-theme-primary bg-theme-primary/5' : 'hover:bg-gray-50'}`}
                    onClick={() => setLocation('rural')}
                  >
                    <h3 className="font-medium">Rural</h3>
                    <p className="text-gray-500 text-sm">Countryside or remote</p>
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">How many guests can you accommodate?</label>
                <div className="flex items-center border rounded-md w-40">
                  <button 
                    className="px-4 py-2 border-r" 
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    disabled={guests <= 1}
                  >
                    -
                  </button>
                  <div className="flex-1 text-center">{guests}</div>
                  <button 
                    className="px-4 py-2 border-l" 
                    onClick={() => setGuests(Math.min(10, guests + 1))}
                    disabled={guests >= 10}
                  >
                    +
                  </button>
                </div>
              </div>
              
              <button 
                className="px-6 py-3 bg-theme-primary text-white font-medium rounded-lg hover:bg-theme-primary-hover transition-colors"
                onClick={calculateIncome}
                disabled={!propertyType || !location}
              >
                Calculate Earnings
              </button>
            </div>
            
            <div className="lg:col-span-2 bg-white p-6 rounded-xl border">
              <h3 className="text-xl font-semibold mb-2">Your Estimated Earnings</h3>
              <p className="text-gray-500 mb-6">Based on similar listings in your area</p>
              
              <div className="flex items-baseline">
                <span className="text-4xl font-bold">${income}</span>
                <span className="ml-2 text-gray-500">/month</span>
              </div>
              
              {income > 0 && (
                <div className="mt-8">
                  <p className="text-green-600 font-medium flex items-center">
                    <DollarSign size={18} className="mr-1" />
                    Hosts in your area are earning ${Math.round(income * 12)} per year on average
                  </p>
                </div>
              )}
              
              {!income && (
                <p className="text-gray-500 mt-4">
                  Select your property details and click Calculate to see your potential earnings
                </p>
              )}
            </div>
          </div>
        </div>
        
        {/* Why host */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Why Host on StayHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hostingFeatures.map((feature, index) => (
              <div key={index} className="border rounded-lg p-6">
                <div className="bg-theme-primary/10 p-3 inline-flex rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-medium mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* How to start */}
        <div className="mb-16 bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-semibold mb-8 text-center">How to Get Started</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-theme-primary text-white flex items-center justify-center text-xl font-bold mb-4">
                  {index + 1}
                </div>
                <h3 className="text-xl font-medium mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Host types */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Who can host on StayHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Individual Hosts</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Homeowners</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Renters (with permission)</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Primary residence owners</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Investment property owners</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Business Hosts</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Boutique hotels</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Property management companies</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Bed & breakfasts</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Property developers</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* CTA section */}
        <div className="bg-theme-primary rounded-xl p-8 text-white text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Become a Host?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Join our community of hosts and start earning extra income. It's free to get started!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/hosting/signup" 
              className="px-8 py-3 bg-white text-theme-primary font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get Started
            </Link>
            <Link 
              to="/support/help-center"
              className="px-8 py-3 border border-white text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TryHosting;
