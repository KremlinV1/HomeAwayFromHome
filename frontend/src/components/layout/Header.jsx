import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Globe, Menu, User, LogOut, Settings, Heart, Home } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import SearchModal from '../search/SearchModal';

const Header = () => {
  const { theme } = useTheme();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchModalTab, setSearchModalTab] = useState('location'); // 'location', 'dates', 'guests'
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const profileRef = useRef(null);
  const { currentUser, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleSearch = () => {
    // Open search modal with location tab focused
    setSearchModalTab('location');
    setIsSearchModalOpen(true);
  };
  
  const handleAnywhereClick = () => {
    setSearchModalTab('location');
    setIsSearchModalOpen(true);
  };
  
  const handleAnyWeekClick = () => {
    setSearchModalTab('dates');
    setIsSearchModalOpen(true);
  };
  
  const handleAddGuestsClick = () => {
    setSearchModalTab('guests');
    setIsSearchModalOpen(true);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileRef]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Search Modal */}
      <SearchModal 
        isOpen={isSearchModalOpen} 
        onClose={() => setIsSearchModalOpen(false)}
        initialTab={searchModalTab}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <div 
                className="text-2xl font-bold"
                style={{ color: 'var(--theme-primary)' }}
              >
                StayHub
              </div>
            </Link>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-900 hover:text-gray-600 font-medium transition-colors"
            >
              Stays
            </Link>
            <Link 
              to="/experiences" 
              className="text-gray-900 hover:text-gray-600 font-medium transition-colors"
            >
              Experiences
            </Link>
            <Link 
              to="/online-experiences" 
              className="text-gray-900 hover:text-gray-600 font-medium transition-colors"
            >
              Online Experiences
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex items-center">
            <div 
              className={`flex items-center border rounded-full transition-all duration-300 ${
                isSearchExpanded ? 'shadow-lg' : 'shadow-sm hover:shadow-md'
              }`}
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <div className="flex items-center">
                <button onClick={handleAnywhereClick} className="px-6 py-3 text-sm font-medium text-gray-900 hover:bg-gray-50 rounded-full transition-colors">
                  Anywhere
                </button>
                <div className="w-px h-6 bg-gray-300"></div>
                <button onClick={handleAnyWeekClick} className="px-6 py-3 text-sm font-medium text-gray-900 hover:bg-gray-50 rounded-full transition-colors">
                  Any week
                </button>
                <div className="w-px h-6 bg-gray-300"></div>
                <button onClick={handleAddGuestsClick} className="px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 rounded-full transition-colors">
                  Add guests
                </button>
                <button 
                  onClick={handleSearch}
                  className="p-2 m-2 rounded-full text-white transition-colors"
                  style={{ 
                    backgroundColor: 'var(--theme-primary)',
                    ':hover': { backgroundColor: 'var(--theme-primary-hover)' }
                  }}
                >
                  <Search size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Become a host */}
            <Link to="/become-host" className="hidden lg:block text-sm font-medium text-gray-900 hover:bg-gray-50 px-3 py-2 rounded-full transition-colors">
              Become a host
            </Link>
            
            {/* User menu */}
            <div className="relative">
              <button
                className="border border-gray-300 p-2 rounded-full flex items-center space-x-2 hover:shadow-md transition duration-200"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                ref={profileRef}
                aria-expanded={showProfileDropdown}
                aria-haspopup="true"
              >
                <Menu size={16} />
                {isAuthenticated && currentUser?.profileImage ? (
                  <img 
                    src={currentUser.profileImage} 
                    alt="Profile" 
                    className="w-6 h-6 rounded-full"
                  />
                ) : (
                  <User size={16} className="text-gray-500" />
                )}
              </button>

              {/* Profile dropdown */}
              {showProfileDropdown && (
                <div
                  className="absolute right-0 mt-2 w-60 bg-white rounded-md shadow-lg py-1 border"
                  style={{
                    zIndex: 9999,
                    position: 'absolute',
                    backgroundColor: 'white',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    pointerEvents: 'auto'
                  }}
                  aria-labelledby="user-menu"
                >
                  {isAuthenticated ? (
                    <>
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">
                          {currentUser.firstName} {currentUser.lastName}
                        </p>
                        <p className="text-xs text-gray-500 mt-1 truncate">
                          {currentUser.email}
                        </p>
                      </div>
                      <button
                        className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowProfileDropdown(false);
                          navigate('/profile');
                        }}
                      >
                        <User size={16} className="mr-3" />
                        Profile
                      </button>
                      <button
                        className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowProfileDropdown(false);
                          navigate('/saved');
                        }}
                      >
                        <Heart size={16} className="mr-3" />
                        Saved
                      </button>
                      <button
                        className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowProfileDropdown(false);
                          navigate('/account/personal-info');
                        }}
                      >
                        <Settings size={16} className="mr-3" />
                        Account
                      </button>
                      {currentUser.isHost && (
                        <button
                          className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left cursor-pointer"
                          style={{ pointerEvents: 'auto' }}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setShowProfileDropdown(false);
                            navigate('/hosting/listings');
                          }}
                        >
                          <Home size={16} className="mr-3" />
                          Manage listings
                        </button>
                      )}
                      <div className="border-t border-gray-100 my-1"></div>
                      <button
                        className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowProfileDropdown(false);
                          navigate('/help');
                        }}
                      >
                        Help
                      </button>
                      <button
                        className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          logout();
                          setShowProfileDropdown(false);
                          navigate('/');
                        }}
                      >
                        <LogOut size={16} className="mr-3" />
                        Log out
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowProfileDropdown(false);
                          navigate('/login');
                        }}
                      >
                        Log in
                      </button>
                      <button
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowProfileDropdown(false);
                          navigate('/signup');
                        }}
                      >
                        Sign up
                      </button>
                      <div className="border-t border-gray-100 my-1"></div>
                      <Link
                        to="/help"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowProfileDropdown(false)}
                      >
                        Help
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
            
            {/* Language selector */}
            <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
              <Globe size={18} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden pb-4">
          <div 
            className="flex items-center border rounded-full shadow-sm"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <div className="flex-1 px-4 py-3" onClick={handleAnywhereClick}>
              <div className="text-sm font-medium text-gray-900">Where to?</div>
              <div className="text-xs text-gray-500">Anywhere • Any week • Add guests</div>
            </div>
            <button 
              onClick={handleSearch}
              className="p-3 m-2 rounded-full text-white"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <Search size={16} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

