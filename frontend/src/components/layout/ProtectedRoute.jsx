import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Protected route component that ensures only authenticated users can access certain routes
 * Redirects to login if not authenticated, remembering the attempted URL
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render when authenticated
 * @param {string} [props.redirectTo] - Custom redirect path (defaults to /login)
 */
const ProtectedRoute = ({ children, redirectTo = '/login' }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  
  // Show a loading state while checking authentication status
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2" 
          style={{ borderColor: 'var(--theme-primary)' }}></div>
        <p className="mt-4 text-gray-600">Checking authentication...</p>
      </div>
    );
  }
  
  // If user is not authenticated, redirect to login with return URL
  if (!isAuthenticated) {
    // Ensure the current path is properly encoded for the redirect
    return <Navigate to={`${redirectTo}?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  // If user is authenticated, render the protected content
  return children;
};

// PropTypes for component validation
ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  redirectTo: PropTypes.string
};

export default ProtectedRoute;
