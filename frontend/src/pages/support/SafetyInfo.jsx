import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, CheckCircle, AlertTriangle, Info } from 'lucide-react';

const SafetyInfo = () => {
  const safetyTips = [
    {
      title: "Verify property details",
      description: "Always review property details, photos, and reviews carefully before booking.",
      icon: <CheckCircle size={24} className="text-green-600" />
    },
    {
      title: "Communicate through StayHub",
      description: "Keep all communications and payments on the StayHub platform for your protection.",
      icon: <Shield size={24} className="text-theme-primary" />
    },
    {
      title: "Review safety features",
      description: "Check for smoke detectors, carbon monoxide detectors, and emergency exit information.",
      icon: <AlertTriangle size={24} className="text-yellow-500" />
    },
    {
      title: "Share itinerary with trusted contacts",
      description: "Let someone know where you'll be staying and for how long.",
      icon: <Info size={24} className="text-blue-500" />
    }
  ];

  const emergencyResources = [
    {
      title: "Local Emergency Services",
      description: "In case of immediate danger, contact local emergency services (usually 911)."
    },
    {
      title: "StayHub Safety Team",
      description: "Available 24/7 for urgent safety concerns during your stay.",
      phone: "1-888-314-1234"
    },
    {
      title: "Neighborhood Help",
      description: "Connect with local resources and community support through the StayHub app."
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
          <h1 className="text-4xl font-bold mb-4">Safety Information</h1>
          <p className="text-xl max-w-3xl">Your safety is our priority. Learn about our safety practices and resources.</p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Our commitment */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-4">Our Commitment to Safety</h2>
          <div className="bg-gray-50 p-8 rounded-xl">
            <div className="flex items-start">
              <div className="bg-theme-primary p-3 rounded-full mr-4">
                <Shield size={24} className="text-white" />
              </div>
              <div>
                <p className="text-lg mb-4">
                  At StayHub, we're committed to creating a safe and trusted community. Our comprehensive safety system includes risk scoring, 
                  background checks, secure payments, and 24/7 support.
                </p>
                <p className="text-lg">
                  Every reservation is scored for risk before it's confirmed, and we run background checks on hosts and guests in many jurisdictions. 
                  Our team is available around the clock to help with safety issues, and we offer emergency assistance if you ever feel unsafe.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Safety tips */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Stay Safe with These Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {safetyTips.map((tip, index) => (
              <div key={index} className="border rounded-lg p-6">
                <div className="flex items-center mb-4">
                  {tip.icon}
                  <h3 className="text-xl font-medium ml-3">{tip.title}</h3>
                </div>
                <p className="text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Emergency resources */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Emergency Resources</h2>
          <div className="bg-red-50 p-6 rounded-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {emergencyResources.map((resource, index) => (
                <div key={index} className="p-4">
                  <h3 className="text-lg font-medium mb-2">{resource.title}</h3>
                  <p className="text-gray-700 mb-2">{resource.description}</p>
                  {resource.phone && (
                    <p className="font-medium">{resource.phone}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Safety features */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">StayHub Safety Features</h2>
          <div className="border rounded-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-medium mb-4">Identity Verification</h3>
                <p className="text-gray-600">
                  We use various methods to confirm user identities, including government ID verification, email verification, 
                  and phone verification, creating a community built on trust.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-4">Secure Payments</h3>
                <p className="text-gray-600">
                  All transactions happen through our secure platform. Payment isn't released to the host until after check-in, 
                  providing peace of mind for your booking.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-4">24/7 Support</h3>
                <p className="text-gray-600">
                  Our support team is available around the clock to assist with any safety concerns that may arise during your stay.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-4">Property Requirements</h3>
                <p className="text-gray-600">
                  We encourage hosts to meet basic safety requirements, such as functioning smoke and carbon monoxide detectors, 
                  fire extinguishers, and first aid kits.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact */}
        <div className="bg-gray-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Need Safety Assistance?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            If you have any safety concerns or questions, our team is here to help 24/7.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#contact-safety" className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors">
              Contact Safety Team
            </a>
            <Link to="/support/help-center" className="bg-white border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Visit Help Center
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyInfo;
