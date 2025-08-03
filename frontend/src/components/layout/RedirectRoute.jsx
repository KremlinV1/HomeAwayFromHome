import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

/**
 * Component to redirect from one route to another
 * Useful for handling URL changes, deprecations or aliases
 * 
 * @param {Object} props Component props
 * @param {string} props.to Path to redirect to
 * @param {boolean} [props.preserveQueryParams=true] Whether to preserve query parameters
 */
const RedirectRoute = ({ to, preserveQueryParams = true }) => {
  const location = useLocation();
  
  // Log redirects for tracking purposes
  useEffect(() => {
    console.log(`Redirecting from ${location.pathname} to ${to}`);
  }, [location.pathname, to]);

  // If preserving query params, add them to the redirect destination
  const redirectTo = preserveQueryParams && location.search ? 
    `${to}${location.search}` : to;
  
  return <Navigate to={redirectTo} replace />;
};

RedirectRoute.propTypes = {
  to: PropTypes.string.isRequired,
  preserveQueryParams: PropTypes.bool
};

export default RedirectRoute;
