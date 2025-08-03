import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, AlertCircle, Check } from 'lucide-react';

const LoginSecurity = () => {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showTwoFactorModal, setShowTwoFactorModal] = useState(false);
  
  // Mock security data
  const [securityData, setSecurityData] = useState({
    lastPasswordUpdate: 'January 15, 2023',
    loginHistory: [
      { device: 'MacBook Pro', location: 'San Francisco, CA', date: 'July 18, 2025', current: true },
      { device: 'iPhone 13', location: 'San Francisco, CA', date: 'July 17, 2025', current: false },
      { device: 'iPad Air', location: 'New York, NY', date: 'July 10, 2025', current: false },
    ],
    twoFactorEnabled: false,
    connectedAccounts: [
      { name: 'Google', connected: true, email: 'alex.johnson@gmail.com' },
      { name: 'Facebook', connected: false, email: null },
      { name: 'Apple', connected: false, email: null }
    ],
  });

  const PasswordModal = () => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      
      if (!currentPassword || !newPassword || !confirmPassword) {
        setError('All fields are required');
        return;
      }
      
      if (newPassword !== confirmPassword) {
        setError('New passwords don\'t match');
        return;
      }
      
      if (newPassword.length < 8) {
        setError('Password must be at least 8 characters');
        return;
      }
      
      // Password change simulation
      setError('');
      setSuccess(true);
      setTimeout(() => {
        setShowPasswordModal(false);
        setSecurityData({
          ...securityData,
          lastPasswordUpdate: new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })
        });
      }, 1500);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <h2 className="text-xl font-semibold mb-4">Update password</h2>
          
          {success ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Check size={24} className="text-green-600" />
              </div>
              <p className="text-green-600 font-medium">Password updated successfully!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 text-red-700 rounded-md flex items-center">
                  <AlertCircle size={18} className="mr-2 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current password
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New password
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Must be at least 8 characters long and contain at least one number and one letter.
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm new password
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => setShowPasswordModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                >
                  Update password
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  };

  const TwoFactorModal = () => {
    const [verificationCode, setVerificationCode] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('+1 (555) 123-4567');
    const [step, setStep] = useState(1);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSendCode = () => {
      // Simulate sending code
      setStep(2);
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      
      if (!verificationCode) {
        setError('Verification code is required');
        return;
      }
      
      if (verificationCode !== '123456') { // Simple validation for demo
        setError('Invalid verification code');
        return;
      }
      
      // 2FA activation simulation
      setError('');
      setSuccess(true);
      setTimeout(() => {
        setShowTwoFactorModal(false);
        setSecurityData({
          ...securityData,
          twoFactorEnabled: true
        });
      }, 1500);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <h2 className="text-xl font-semibold mb-4">
            {step === 1 ? 'Setup two-factor authentication' : 'Enter verification code'}
          </h2>
          
          {success ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Check size={24} className="text-green-600" />
              </div>
              <p className="text-green-600 font-medium">Two-factor authentication enabled!</p>
              <p className="text-gray-600 mt-2">Your account is now more secure.</p>
            </div>
          ) : step === 1 ? (
            <div className="space-y-4">
              <p className="text-gray-600">
                Two-factor authentication adds an extra layer of security to your account by requiring access to your phone.
              </p>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone number
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => setShowTwoFactorModal(false)}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendCode}
                  className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                >
                  Send code
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 text-red-700 rounded-md flex items-center">
                  <AlertCircle size={18} className="mr-2 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              
              <p className="text-gray-600">
                We've sent a 6-digit code to {phoneNumber}. Enter it below to verify your phone number.
              </p>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Verification code
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  placeholder="123456"
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/[^0-9]/g, ''))}
                />
                <p className="text-xs text-gray-500 mt-1">
                  For this demo, the code is 123456
                </p>
              </div>
              
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => setShowTwoFactorModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                >
                  Verify
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  };

  // Toggle two-factor authentication
  const handleTwoFactorToggle = () => {
    if (securityData.twoFactorEnabled) {
      // Disable 2FA (would normally require confirmation)
      setSecurityData({...securityData, twoFactorEnabled: false});
    } else {
      // Show 2FA setup modal
      setShowTwoFactorModal(true);
    }
  };

  // Handle social account connection/disconnection
  const handleSocialAccount = (accountName) => {
    const updatedAccounts = securityData.connectedAccounts.map(account => {
      if (account.name === accountName) {
        return {
          ...account,
          connected: !account.connected,
          email: account.connected ? null : 'alex.johnson@gmail.com' // Simple toggle for demo
        };
      }
      return account;
    });
    
    setSecurityData({...securityData, connectedAccounts: updatedAccounts});
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white min-h-[calc(100vh-200px)]">
      {showPasswordModal && <PasswordModal />}
      {showTwoFactorModal && <TwoFactorModal />}
      
      <div className="mb-8">
        <Link to="/profile" className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors">
          <ArrowLeft size={18} className="mr-2" />
          Back to profile
        </Link>
        <h1 className="mt-4 text-3xl font-semibold">Login & security</h1>
        <p className="text-gray-600 mt-2">
          Update your password and secure your account
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow">
        {/* Password Section */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Password</h2>
              <p className="text-gray-600 mt-1">Last updated {securityData.lastPasswordUpdate}</p>
            </div>
            <button 
              onClick={() => setShowPasswordModal(true)} 
              className="px-4 py-2 border border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors"
            >
              Update
            </button>
          </div>
        </div>
        
        {/* Two-Factor Authentication */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Two-factor authentication</h2>
              <p className="text-gray-600 mt-1">
                {securityData.twoFactorEnabled 
                  ? 'Enabled - providing an extra layer of security' 
                  : 'Not enabled - add an extra layer of security'}
              </p>
            </div>
            <button 
              onClick={handleTwoFactorToggle}
              className={`px-4 py-2 border rounded-lg transition-colors ${
                securityData.twoFactorEnabled 
                  ? 'border-red-500 text-red-500 hover:bg-red-500 hover:text-white'
                  : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
              }`}
            >
              {securityData.twoFactorEnabled ? 'Disable' : 'Enable'}
            </button>
          </div>
        </div>
        
        {/* Connected Accounts */}
        <div className="p-6 border-b">
          <h2 className="text-xl font-medium mb-4">Connected accounts</h2>
          
          <div className="space-y-6">
            {securityData.connectedAccounts.map((account, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between py-2">
                <div>
                  <p className="font-medium">{account.name}</p>
                  <p className="text-sm text-gray-600">
                    {account.connected 
                      ? `Connected with ${account.email}` 
                      : 'Not connected'}
                  </p>
                </div>
                <button 
                  onClick={() => handleSocialAccount(account.name)}
                  className={`mt-2 sm:mt-0 px-4 py-2 border rounded-lg transition-colors ${
                    account.connected 
                      ? 'border-red-500 text-red-500 hover:bg-red-500 hover:text-white'
                      : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
                  }`}
                >
                  {account.connected ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Recent Login Activity */}
        <div className="p-6">
          <h2 className="text-xl font-medium mb-4">Recent login activity</h2>
          
          <div className="space-y-6">
            {securityData.loginHistory.map((login, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between py-2">
                <div>
                  <div className="flex items-center">
                    <p className="font-medium">{login.device}</p>
                    {login.current && (
                      <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{login.location} • {login.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Account Deletion */}
      <div className="mt-8 p-6 border border-red-300 rounded-lg bg-red-50">
        <h2 className="text-xl font-medium text-red-700 mb-2">Delete account</h2>
        <p className="text-red-600 mb-4">
          This will permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <button className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors">
          Delete account
        </button>
      </div>
    </div>
  );
};

export default LoginSecurity;
