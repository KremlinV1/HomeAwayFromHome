import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Shield, User, LogOut, Settings, Home, Menu, X, Briefcase, Calendar, Map, Globe, ChevronDown } from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const AdminHeader = () => {
  const { currentAdmin, adminLogout } = useAdminAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showExperiencesSubMenu, setShowExperiencesSubMenu] = useState(false);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if mobile based on screen size
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close dropdown and mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setShowMobileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // Close mobile menu when location changes
  useEffect(() => {
    setShowMobileMenu(false);
  }, [location]);

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  const getRoleColor = (role) => {
    const colors = {
      super_admin: 'bg-red-100 text-red-800',
      manager: 'bg-blue-100 text-blue-800',
      support: 'bg-green-100 text-green-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  const getRoleLabel = (role) => {
    const labels = {
      super_admin: 'Super Admin',
      manager: 'Manager',
      support: 'Support'
    };
    return labels[role] || role;
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center">
            <Link to="/admin/dashboard" className="flex items-center">
              <div className="bg-red-500 p-2 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">StayHub Admin</h1>
                <p className="text-xs text-gray-500">Management Portal</p>
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setShowMobileMenu(!showMobileMenu)} 
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              aria-label="Toggle mobile menu"
            >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/admin/dashboard" 
              className={`font-medium transition-colors ${isActive('/admin/dashboard') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}
            >
              Dashboard
            </Link>
            <Link 
              to="/admin/properties" 
              className={`font-medium transition-colors ${isActive('/admin/properties') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}
            >
              Properties
            </Link>
            <Link 
              to="/admin/bookings" 
              className={`font-medium transition-colors ${isActive('/admin/bookings') ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}
            >
              Bookings
            </Link>
            
            {/* Experiences Dropdown */}
            <div className="relative group">
              <button 
                className={`flex items-center font-medium transition-colors ${isActive('/admin/experiences') || isActive('/admin/online-experiences') ? 'text-red-600' : 'text-gray-700 group-hover:text-red-600'}`}
                onClick={() => setShowExperiencesSubMenu(!showExperiencesSubMenu)}
              >
                Experiences
                <ChevronDown size={16} className="ml-1" />
              </button>
              
              {/* Desktop Experiences Submenu */}
              <div className="hidden group-hover:block absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                <Link 
                  to="/admin/experiences" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  In-Person Experiences
                </Link>
                <Link 
                  to="/admin/online-experiences" 
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Online Experiences
                </Link>
              </div>
            </div>
          </nav>

          {/* Admin Profile Dropdown */}
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <div className="flex items-center space-x-2">
                <div className="bg-red-500 p-1.5 rounded-full">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900">{currentAdmin?.name}</p>
                  <p className="text-xs text-gray-500">@{currentAdmin?.username}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(currentAdmin?.role)}`}>
                  {getRoleLabel(currentAdmin?.role)}
                </span>
              </div>
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">{currentAdmin?.name}</p>
                  <p className="text-xs text-gray-500">@{currentAdmin?.username}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Logged in: {new Date(currentAdmin?.loginTime).toLocaleString()}
                  </p>
                </div>
                
                <Link
                  to="/"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setShowDropdown(false)}
                >
                  <Home size={16} className="mr-3" />
                  View Main Site
                </Link>
                
                <button
                  onClick={() => {
                    setShowDropdown(false);
                    // Add admin settings functionality here
                  }}
                  className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                >
                  <Settings size={16} className="mr-3" />
                  Admin Settings
                </button>
                
                <div className="border-t border-gray-100 my-1"></div>
                
                <button
                  onClick={() => {
                    setShowDropdown(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                >
                  <LogOut size={16} className="mr-3" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden absolute top-16 inset-x-0 z-50 bg-white border-t border-b border-gray-200" ref={mobileMenuRef}>
          <div className="px-4 py-3 border-b border-gray-100 flex items-center">
            <div className="bg-red-500 p-1.5 rounded-full">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">{currentAdmin?.name}</p>
              <p className="text-xs text-gray-500">@{currentAdmin?.username}</p>
            </div>
            <span className={`ml-auto px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(currentAdmin?.role)}`}>
              {getRoleLabel(currentAdmin?.role)}
            </span>
          </div>
          
          <nav className="p-4 space-y-4">
            <Link 
              to="/admin/dashboard" 
              className={`flex items-center py-2 px-3 rounded-md ${isActive('/admin/dashboard') ? 'bg-red-50 text-red-600' : 'text-gray-700'}`}
            >
              <Home size={20} className="mr-3" />
              Dashboard
            </Link>
            
            <Link 
              to="/admin/properties" 
              className={`flex items-center py-2 px-3 rounded-md ${isActive('/admin/properties') ? 'bg-red-50 text-red-600' : 'text-gray-700'}`}
            >
              <Briefcase size={20} className="mr-3" />
              Properties
            </Link>
            
            <Link 
              to="/admin/bookings" 
              className={`flex items-center py-2 px-3 rounded-md ${isActive('/admin/bookings') ? 'bg-red-50 text-red-600' : 'text-gray-700'}`}
            >
              <Calendar size={20} className="mr-3" />
              Bookings
            </Link>
            
            <div className="border-t border-gray-100 pt-2">
              <button 
                onClick={() => setShowExperiencesSubMenu(!showExperiencesSubMenu)}
                className="flex items-center justify-between w-full py-2 px-3 rounded-md text-gray-700"
              >
                <div className="flex items-center">
                  <Map size={20} className="mr-3" />
                  Experiences
                </div>
                <ChevronDown size={16} className={`transition-transform ${showExperiencesSubMenu ? 'rotate-180' : ''}`} />
              </button>
              
              {showExperiencesSubMenu && (
                <div className="ml-8 mt-2 space-y-1">
                  <Link 
                    to="/admin/experiences" 
                    className={`block py-2 px-3 rounded-md ${isActive('/admin/experiences') ? 'bg-red-50 text-red-600' : 'text-gray-700'}`}
                  >
                    In-Person Experiences
                  </Link>
                  <Link 
                    to="/admin/online-experiences" 
                    className={`block py-2 px-3 rounded-md ${isActive('/admin/online-experiences') ? 'bg-red-50 text-red-600' : 'text-gray-700'}`}
                  >
                    Online Experiences
                  </Link>
                </div>
              )}
            </div>
            
            <div className="border-t border-gray-100 pt-4 mt-2">
              <Link
                to="/"
                className="flex items-center py-2 px-3 rounded-md text-gray-700"
              >
                <Home size={20} className="mr-3" />
                View Main Site
              </Link>
              
              <button
                onClick={handleLogout}
                className="flex items-center w-full py-2 px-3 rounded-md text-gray-700 mt-2"
              >
                <LogOut size={20} className="mr-3" />
                Sign Out
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default AdminHeader;
