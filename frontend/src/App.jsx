import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';
import { PropertyProvider } from './contexts/PropertyContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AdminHeader from './components/admin/AdminHeader';
import AdminProtectedRoute from './components/admin/AdminProtectedRoute';
import ProtectedRoute from './components/layout/ProtectedRoute';
import HomePage from './HomePage';
import PropertyDetail from './components/properties/PropertyDetail';
import BookingPage from './components/booking/BookingPage';
import BookingConfirmation from './components/booking/BookingConfirmation';
import AdminDashboard from './components/admin/AdminDashboard';
import BookingsManager from './pages/admin/BookingsManager';
import ExperiencesManager from './pages/admin/ExperiencesManager';
import PropertiesManager from './pages/admin/PropertiesManager';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import ThemeSelector from './components/layout/ThemeSelector';
import ExperiencesPage from './pages/ExperiencesPage';
import OnlineExperiencesPage from './pages/OnlineExperiencesPage';
import OnlineExperiencesManager from './pages/admin/OnlineExperiencesManager';
import ProfilePage from './pages/ProfilePage';

// Account pages
import PersonalInfo from './pages/account/PersonalInfo';
import LoginSecurity from './pages/account/LoginSecurity';
import PaymentsPayouts from './pages/account/PaymentsPayouts';
import Notifications from './pages/account/Notifications';

// Support pages
import HelpCenter from './pages/support/HelpCenter';
import SafetyInfo from './pages/support/SafetyInfo';
import CancellationOptions from './pages/support/CancellationOptions';

// Community pages
import Newsroom from './pages/community/Newsroom';
import Features from './pages/community/Features';
import Investors from './pages/community/Investors';

// Hosting pages
import TryHosting from './pages/hosting/TryHosting';
import HostingResources from './pages/hosting/HostingResources';
import CommunityForum from './pages/hosting/CommunityForum';

// About pages
import AboutUs from './pages/about/AboutUs';
import Careers from './pages/about/Careers';
import PrivacyPolicy from './pages/about/PrivacyPolicy';
import './styles/App.css';

// Removed the inline Footer component as we're now importing it from components/layout/Footer

// Create a NotFound component for 404 pages
const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
    <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
    <h2 className="text-2xl font-medium text-gray-700 mb-6">Page Not Found</h2>
    <p className="text-gray-600 mb-8 max-w-md">The page you're looking for doesn't exist or has been moved.</p>
    <a 
      href="/"
      className="px-6 py-3 rounded-lg text-white font-medium transition-colors"
      style={{ backgroundColor: 'var(--theme-primary)' }}
    >
      Go back home
    </a>
  </div>
);

// Create a layout wrapper for user pages with Header/Footer
const MainLayout = ({ children }) => (
  <div className="min-h-screen bg-white">
    <Header />
    {children}
    <Footer />
  </div>
);

// Create a layout wrapper for admin pages with AdminHeader
const AdminLayout = ({ children }) => (
  <div className="min-h-screen bg-gray-50">
    <AdminHeader />
    {children}
  </div>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <AdminAuthProvider>
          <PropertyProvider>
            <ThemeProvider>
              {/* ThemeSelector is always available regardless of route */}
              <ThemeSelector />
              
              <Routes>
                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLoginPage />} />
                
                <Route path="/admin/dashboard" element={
                  <AdminProtectedRoute>
                    <AdminLayout>
                      <AdminDashboard />
                    </AdminLayout>
                  </AdminProtectedRoute>
                } />
                
                <Route path="/admin/bookings" element={
                  <AdminProtectedRoute requiredPermission="bookings">
                    <AdminLayout>
                      <BookingsManager />
                    </AdminLayout>
                  </AdminProtectedRoute>
                } />
                
                <Route path="/admin/experiences" element={
                  <AdminProtectedRoute requiredPermission="experiences">
                    <AdminLayout>
                      <ExperiencesManager />
                    </AdminLayout>
                  </AdminProtectedRoute>
                } />
                
                <Route path="/admin/online-experiences" element={
                  <AdminProtectedRoute requiredPermission="experiences">
                    <AdminLayout>
                      <OnlineExperiencesManager />
                    </AdminLayout>
                  </AdminProtectedRoute>
                } />
                
                <Route path="/admin/properties" element={
                  <AdminProtectedRoute requiredPermission="properties">
                    <AdminLayout>
                      <PropertiesManager />
                    </AdminLayout>
                  </AdminProtectedRoute>
                } />
                
                {/* Authentication Routes */}
                <Route path="/login" element={<MainLayout><LoginPage /></MainLayout>} />
                <Route path="/signup" element={<MainLayout><SignupPage /></MainLayout>} />
                
                {/* Main Public Routes */}
                <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
                <Route path="/property/:id" element={<MainLayout><PropertyDetail /></MainLayout>} />
                <Route path="/booking/:id" element={
                  <ProtectedRoute>
                    <MainLayout><BookingPage /></MainLayout>
                  </ProtectedRoute>
                } />
                <Route path="/confirmation" element={
                  <ProtectedRoute>
                    <MainLayout><BookingConfirmation /></MainLayout>
                  </ProtectedRoute>
                } />
                <Route path="/experiences" element={<MainLayout><ExperiencesPage /></MainLayout>} />
                <Route path="/online-experiences" element={<MainLayout><OnlineExperiencesPage /></MainLayout>} />
                
                {/* User Account Routes (protected) */}
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <MainLayout><ProfilePage /></MainLayout>
                  </ProtectedRoute>
                } />
                <Route path="/account/personal-info" element={
                  <ProtectedRoute>
                    <MainLayout><PersonalInfo /></MainLayout>
                  </ProtectedRoute>
                } />
                <Route path="/account/login-security" element={
                  <ProtectedRoute>
                    <MainLayout><LoginSecurity /></MainLayout>
                  </ProtectedRoute>
                } />
                <Route path="/account/payments-payouts" element={
                  <ProtectedRoute>
                    <MainLayout><PaymentsPayouts /></MainLayout>
                  </ProtectedRoute>
                } />
                <Route path="/account/notifications" element={
                  <ProtectedRoute>
                    <MainLayout><Notifications /></MainLayout>
                  </ProtectedRoute>
                } />
                
                {/* Support Pages */}
                <Route path="/support/help-center" element={<MainLayout><HelpCenter /></MainLayout>} />
                <Route path="/support/safety-info" element={<MainLayout><SafetyInfo /></MainLayout>} />
                <Route path="/support/cancellation-options" element={<MainLayout><CancellationOptions /></MainLayout>} />
                
                {/* Community Pages */}
                <Route path="/community/newsroom" element={<MainLayout><Newsroom /></MainLayout>} />
                <Route path="/community/features" element={<MainLayout><Features /></MainLayout>} />
                <Route path="/community/investors" element={<MainLayout><Investors /></MainLayout>} />
                
                {/* Hosting Pages */}
                <Route path="/hosting/try-hosting" element={<MainLayout><TryHosting /></MainLayout>} />
                <Route path="/hosting/resources" element={<MainLayout><HostingResources /></MainLayout>} />
                <Route path="/hosting/community-forum" element={<MainLayout><CommunityForum /></MainLayout>} />
                
                {/* About Pages */}
                <Route path="/about/about-us" element={<MainLayout><AboutUs /></MainLayout>} />
                <Route path="/about/careers" element={<MainLayout><Careers /></MainLayout>} />
                <Route path="/about/privacy-policy" element={<MainLayout><PrivacyPolicy /></MainLayout>} />
                
                {/* 404 Not Found Route - must be last */}
                <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />
              </Routes>
            </ThemeProvider>
          </PropertyProvider>
        </AdminAuthProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
