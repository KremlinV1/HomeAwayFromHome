import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the admin authentication context
export const AdminAuthContext = createContext(null);

// Create a provider component that will wrap admin routes
export const AdminAuthProvider = ({ children }) => {
  // Initialize admin state from local storage if available
  const [currentAdmin, setCurrentAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem('stayhub_admin');
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Update local storage when admin changes
  useEffect(() => {
    if (currentAdmin) {
      localStorage.setItem('stayhub_admin', JSON.stringify(currentAdmin));
    } else {
      localStorage.removeItem('stayhub_admin');
    }
  }, [currentAdmin]);

  // Admin login function
  const adminLogin = async (username, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call for admin authentication
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock admin credentials - in production, this would be a real API call
      const validAdmins = [
        { username: 'OmertaV1', password: 'Robtherich$97', name: 'System Administrator', role: 'super_admin' },
        { username: 'manager', password: 'manager123', name: 'Property Manager', role: 'manager' },
        { username: 'support', password: 'support123', name: 'Support Staff', role: 'support' }
      ];
      
      const admin = validAdmins.find(a => a.username === username && a.password === password);
      
      if (!admin) {
        throw new Error('Invalid admin credentials');
      }
      
      // Create admin session
      const adminSession = {
        id: Date.now(),
        username: admin.username,
        name: admin.name,
        role: admin.role,
        loginTime: new Date().toISOString(),
        permissions: getPermissionsForRole(admin.role)
      };
      
      setCurrentAdmin(adminSession);
      console.log('Admin logged in:', adminSession);
      
      return { success: true, admin: adminSession };
    } catch (err) {
      setError(err.message || 'Admin login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Admin logout function
  const adminLogout = () => {
    setCurrentAdmin(null);
    setError(null);
    console.log('Admin logged out');
  };

  // Get permissions based on admin role
  const getPermissionsForRole = (role) => {
    const permissions = {
      super_admin: ['properties', 'bookings', 'experiences', 'users', 'analytics', 'settings'],
      manager: ['properties', 'bookings', 'experiences', 'analytics'],
      support: ['bookings', 'users']
    };
    return permissions[role] || [];
  };

  // Check if admin has specific permission
  const hasPermission = (permission) => {
    return currentAdmin?.permissions?.includes(permission) || false;
  };

  // Check if admin is authenticated
  const isAdminAuthenticated = !!currentAdmin;

  // Prepare the value object that will be passed through the context
  const value = {
    currentAdmin,
    isLoading,
    error,
    adminLogin,
    adminLogout,
    hasPermission,
    isAdminAuthenticated
  };

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
};

// Custom hook to use the admin auth context
export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};

export default AdminAuthProvider;
