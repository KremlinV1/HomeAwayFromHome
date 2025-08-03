import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, Heart, Home, Settings, LogOut, MessageSquare, CreditCard, History, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useProperty } from '../contexts/PropertyContext';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { currentUser } = useAuth();
  const { getUserProperties, getSavedProperties } = useProperty();
  
  // Get properties owned by the current user
  const userProperties = getUserProperties();
  
  // User data from AuthContext
  const userData = {
    name: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Guest User',
    email: currentUser ? currentUser.email : 'guest@example.com',
    joined: currentUser ? new Date(currentUser.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) : 'Not logged in',
    bio: currentUser?.bio || 'No bio yet',
    location: currentUser?.location || 'Location not specified',
    profileImage: currentUser?.profileImage || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80',
    verifications: currentUser?.verifications || ['Email'],
    listings: userProperties,
    trips: [
      {
        id: 1,
        name: 'Beachfront Villa',
        location: 'Malibu, California',
        dates: 'Aug 15 - 22, 2023',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        status: 'completed',
        price: 1200
      },
      {
        id: 2,
        name: 'Modern Downtown Loft',
        location: 'New York, NY',
        dates: 'Oct 3 - 8, 2023',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        status: 'upcoming',
        price: 850
      }
    ],
    // Get saved properties using the PropertyContext
    saved: getSavedProperties()
  };

  // Tab content components
  const ProfileContent = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start gap-8">
        <div className="w-full md:w-1/3 flex flex-col items-center">
          <img 
            src={userData.profileImage} 
            alt={userData.name} 
            className="w-40 h-40 rounded-full object-cover"
          />
          <div className="mt-4 text-center">
            <h2 className="text-xl font-semibold">{userData.name}</h2>
            <p className="text-gray-600">Member since {userData.joined}</p>
          </div>
          
          <div className="mt-6 w-full">
            <h3 className="text-lg font-medium mb-3">Verified Info</h3>
            <ul className="space-y-2">
              {userData.verifications.map((verification, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="p-1 bg-green-100 text-green-700 rounded-full">✓</span>
                  <span>{verification}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="w-full md:w-2/3">
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-2">About</h3>
            <p>{userData.bio}</p>
            <p className="mt-3 flex items-center text-gray-700">
              <Home size={16} className="mr-2" /> 
              Lives in {userData.location}
            </p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-3">Account Settings</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link to="/account/personal-info" className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <User size={20} className="mr-3 text-gray-600" />
                <div>
                  <div className="font-medium">Personal info</div>
                  <div className="text-sm text-gray-500">Update your profile information</div>
                </div>
              </Link>
              
              <Link to="/account/login-security" className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <Settings size={20} className="mr-3 text-gray-600" />
                <div>
                  <div className="font-medium">Login & security</div>
                  <div className="text-sm text-gray-500">Update password and security settings</div>
                </div>
              </Link>
              
              <Link to="/account/payments-payouts" className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <CreditCard size={20} className="mr-3 text-gray-600" />
                <div>
                  <div className="font-medium">Payments & payouts</div>
                  <div className="text-sm text-gray-500">Manage payment methods and settings</div>
                </div>
              </Link>
              
              <Link to="/account/notifications" className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <MessageSquare size={20} className="mr-3 text-gray-600" />
                <div>
                  <div className="font-medium">Notifications</div>
                  <div className="text-sm text-gray-500">Choose notification preferences</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const TripsContent = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Your trips</h2>
      
      {userData.trips.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <History size={24} className="text-gray-500" />
          </div>
          <h3 className="text-lg font-medium">No trips booked...yet!</h3>
          <p className="text-gray-500 mt-1">Time to start your next adventure</p>
          <Link 
            to="/"
            className="mt-4 inline-block px-6 py-3 bg-theme-primary text-white rounded-lg font-medium hover:bg-theme-primary-hover transition-colors"
          >
            Start searching
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userData.trips.map(trip => (
            <div key={trip.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 overflow-hidden relative">
                <img src={trip.image} alt={trip.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium bg-white">
                  {trip.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-medium text-lg">{trip.name}</h3>
                <p className="text-gray-600">{trip.location}</p>
                <p className="text-gray-600 text-sm mt-1">{trip.dates}</p>
                <p className="mt-2 font-medium">${trip.price} total</p>
                
                <div className="mt-4 flex justify-between">
                  <Link to={`/trips/${trip.id}`} className="text-theme-primary font-medium">
                    {trip.status === 'upcoming' ? 'View trip details' : 'Leave a review'}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const SavedContent = () => {
    // Get saved properties from context
    const savedProperties = getSavedProperties();
    
    return (
      <div className="space-y-8">
        <h2 className="text-2xl font-semibold">Saved Properties</h2>
        
        {savedProperties.length === 0 ? (
          <div className="text-center py-10">
            <Heart size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No saved properties yet</h3>
            <p className="text-gray-600">When you find properties you like, save them here to revisit later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProperties.map(item => (
              <div key={item.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-48 overflow-hidden relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm">
                    <Heart size={18} fill="#FF385C" color="#FF385C" />
                  </button>
                </div>
                
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium">{item.name}</h3>
                    <div className="flex items-center">
                      <Star size={16} className="text-theme-primary" />
                      <span className="ml-1 text-sm">{item.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{item.location}</p>
                  <p className="mt-2"><span className="font-medium">${item.price}</span> night</p>
                  
                  <Link 
                    to={`/property/${item.id}`}
                    className="mt-3 block text-center px-4 py-2 border border-gray-900 rounded-md font-medium hover:bg-gray-900 hover:text-white transition-colors"
                  >
                    View property
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileContent />;
      case 'trips':
        return <TripsContent />;
      case 'saved':
        return <SavedContent />;
      default:
        return <ProfileContent />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar navigation */}
        <div className="w-full md:w-64 shrink-0">
          <nav className="space-y-1">
            <button 
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('profile');
              }}
              className={`w-full flex items-center px-3 py-3 text-left rounded-lg transition-colors ${
                activeTab === 'profile' 
                  ? 'bg-gray-100 text-gray-900' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <User size={20} className="mr-3" />
              <span className="font-medium">Profile</span>
            </button>
            
            <button 
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('trips');
              }}
              className={`w-full flex items-center px-3 py-3 text-left rounded-lg transition-colors ${
                activeTab === 'trips' 
                  ? 'bg-gray-100 text-gray-900' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <History size={20} className="mr-3" />
              <span className="font-medium">Trips</span>
            </button>
            
            <button 
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('saved');
              }}
              className={`w-full flex items-center px-3 py-3 text-left rounded-lg transition-colors ${
                activeTab === 'saved' 
                  ? 'bg-gray-100 text-gray-900' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Heart size={20} className="mr-3" />
              <span className="font-medium">Saved</span>
            </button>
            
            <Link 
              to="/logout"
              className="w-full flex items-center px-3 py-3 text-left rounded-lg transition-colors text-gray-600 hover:bg-gray-50"
            >
              <LogOut size={20} className="mr-3" />
              <span className="font-medium">Log out</span>
            </Link>
          </nav>
        </div>
        
        {/* Main content area */}
        <div className="flex-1">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
