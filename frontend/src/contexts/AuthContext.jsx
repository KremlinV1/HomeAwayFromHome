import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the authentication context
export const AuthContext = createContext(null);

// Create a provider component that will wrap the app
export const AuthProvider = ({ children }) => {
  // Initialize state from local storage if available
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('stayhub_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Update local storage when user changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('stayhub_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('stayhub_user');
    }
    setIsLoading(false);
  }, [currentUser]);

  // Login function - would normally call an API endpoint
  const login = async (email, password, rememberMe = false) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Normally would validate credentials against backend
      // For now, we'll simulate a successful login with mock data
      const user = {
        id: 'u-' + Math.floor(Math.random() * 10000),
        email: email,
        firstName: 'Demo',
        lastName: 'User',
        profileImage: 'https://randomuser.me/api/portraits/men/32.jpg',
        createdAt: new Date().toISOString(),
        preferences: {
          notifications: true,
          language: 'en',
          currency: 'USD',
          theme: 'light',
        }
      };
      
      setCurrentUser(user);
      setError(null);
      return user;
    } catch (err) {
      setError(err.message || 'Failed to login');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Signup function - would normally call an API endpoint
  const signup = async (userData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create a new user based on the signup form data
      const newUser = {
        id: 'u-' + Math.floor(Math.random() * 10000),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        profileImage: 'https://randomuser.me/api/portraits/lego/1.jpg', // Default profile image
        createdAt: new Date().toISOString(),
        preferences: {
          notifications: true,
          language: 'en',
          currency: 'USD',
          theme: 'light',
        }
      };
      
      setCurrentUser(newUser);
      setError(null);
      return newUser;
    } catch (err) {
      setError(err.message || 'Failed to create account');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setCurrentUser(null);
  };

  // Update user profile information
  const updateProfile = (profileData) => {
    setCurrentUser(prevUser => ({
      ...prevUser,
      ...profileData
    }));
  };

  // Update user preferences
  const updatePreferences = (preferences) => {
    setCurrentUser(prevUser => ({
      ...prevUser,
      preferences: {
        ...prevUser.preferences,
        ...preferences
      }
    }));
  };

  // Send verification email
  const sendVerificationEmail = async (email) => {
    setIsLoading(true);
    try {
      // Simulate API call to send verification email
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log(`Verification email sent to: ${email}`);
      
      // Update user state to show verification pending
      setCurrentUser(prevUser => ({
        ...prevUser,
        emailVerificationPending: true,
        emailVerified: false
      }));
      
      return { success: true, message: 'Verification email sent successfully!' };
    } catch (err) {
      setError(err.message || 'Failed to send verification email');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Verify email with token
  const verifyEmail = async (token) => {
    setIsLoading(true);
    try {
      // Simulate API call to verify email token
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log(`Email verified with token: ${token}`);
      
      // Update user state to show email as verified
      setCurrentUser(prevUser => ({
        ...prevUser,
        emailVerified: true,
        emailVerificationPending: false
      }));
      
      return { success: true, message: 'Email verified successfully!' };
    } catch (err) {
      setError(err.message || 'Failed to verify email');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Check if user is authenticated
  const isAuthenticated = !!currentUser;

  // Prepare the value object that will be passed through the context
  const value = {
    currentUser,
    isLoading,
    error,
    login,
    signup,
    logout,
    updateProfile,
    updatePreferences,
    sendVerificationEmail,
    verifyEmail,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthProvider;
