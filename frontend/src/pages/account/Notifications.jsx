import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Bell, Calendar, MessageSquare, Star, Gift, Smartphone, Laptop } from 'lucide-react';

const Notifications = () => {
  // Mock notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    // Communication preferences
    messages: {
      email: true,
      push: true,
      sms: false
    },
    bookingUpdates: {
      email: true,
      push: true,
      sms: true
    },
    accountAlerts: {
      email: true,
      push: true,
      sms: false
    },
    
    // Marketing preferences
    discounts: {
      email: true,
      push: false,
      sms: false
    },
    tripInspirations: {
      email: false,
      push: false,
      sms: false
    },
    hostUpdates: {
      email: true,
      push: false,
      sms: false
    },
    
    // Devices
    registeredDevices: [
      { id: 'dev1', name: 'iPhone 13', type: 'mobile', lastActive: '2 hours ago' },
      { id: 'dev2', name: 'MacBook Pro', type: 'desktop', lastActive: 'Just now' }
    ]
  });

  // Update notification preferences
  const updateNotificationSetting = (category, channel) => {
    setNotificationSettings({
      ...notificationSettings,
      [category]: {
        ...notificationSettings[category],
        [channel]: !notificationSettings[category][channel]
      }
    });
  };

  // Remove device
  const removeDevice = (deviceId) => {
    setNotificationSettings({
      ...notificationSettings,
      registeredDevices: notificationSettings.registeredDevices.filter(
        device => device.id !== deviceId
      )
    });
  };

  // Notification toggle component
  const NotificationToggle = ({ category, channel, icon }) => {
    const isEnabled = notificationSettings[category][channel];
    
    return (
      <button
        onClick={() => updateNotificationSetting(category, channel)}
        className={`w-12 h-6 rounded-full p-1 transition-colors ${isEnabled ? 'bg-theme-primary' : 'bg-gray-300'}`}
      >
        <div 
          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${isEnabled ? 'translate-x-6' : 'translate-x-0'}`}
        >
          {isEnabled && (
            <Check size={12} className="text-theme-primary absolute -left-0.5 -top-0.5" />
          )}
        </div>
      </button>
    );
  };

  // Notification category section component
  const NotificationCategory = ({ title, description, category, icon: Icon }) => {
    return (
      <div className="py-6">
        <div className="flex items-center mb-3">
          <Icon size={20} className="mr-3 text-theme-primary" />
          <h3 className="text-lg font-medium">{title}</h3>
        </div>
        {description && (
          <p className="text-gray-600 mb-4 pl-8">{description}</p>
        )}
        
        <div className="pl-8 space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <p className="font-medium">Email</p>
            <NotificationToggle category={category} channel="email" />
          </div>
          <div className="flex items-center justify-between">
            <p className="font-medium">Push notifications</p>
            <NotificationToggle category={category} channel="push" />
          </div>
          <div className="flex items-center justify-between">
            <p className="font-medium">SMS</p>
            <NotificationToggle category={category} channel="sms" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white min-h-[calc(100vh-200px)]">
      <div className="mb-8">
        <Link to="/profile" className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors">
          <ArrowLeft size={18} className="mr-2" />
          Back to profile
        </Link>
        <h1 className="mt-4 text-3xl font-semibold">Notifications</h1>
        <p className="text-gray-600 mt-2">
          Choose how and when you want to be notified
        </p>
      </div>

      <div className="bg-white rounded-lg shadow mb-8">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-medium">Communication preferences</h2>
          <p className="text-gray-600 mt-1">
            How we communicate with you about your activity on StayHub
          </p>
        </div>
        
        <div className="divide-y">
          <NotificationCategory
            title="Messages"
            description="Notifications about messages from hosts and guests"
            category="messages"
            icon={MessageSquare}
          />
          
          <NotificationCategory
            title="Booking updates"
            description="Updates about your upcoming or current stays, experiences, and other booking activities"
            category="bookingUpdates"
            icon={Calendar}
          />
          
          <NotificationCategory
            title="Account alerts"
            description="Important notifications about your account, payments, and policies"
            category="accountAlerts"
            icon={Bell}
          />
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-medium">Marketing preferences</h2>
          <p className="text-gray-600 mt-1">
            Choose what marketing materials you want to receive
          </p>
        </div>
        
        <div className="divide-y">
          <NotificationCategory
            title="Discounts and promotions"
            description="Sales, coupons, and other special offers"
            category="discounts"
            icon={Gift}
          />
          
          <NotificationCategory
            title="Trip inspiration"
            description="Recommendations for destinations and experiences"
            category="tripInspirations"
            icon={Star}
          />
          
          <NotificationCategory
            title="Host updates"
            description="News from hosts in your area"
            category="hostUpdates"
            icon={Calendar}
          />
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-medium">Registered devices</h2>
          <p className="text-gray-600 mt-1">
            Devices that can receive push notifications
          </p>
        </div>
        
        <div className="divide-y">
          {notificationSettings.registeredDevices.map((device) => (
            <div key={device.id} className="p-6 flex justify-between items-center">
              <div className="flex items-center">
                {device.type === 'mobile' ? (
                  <Smartphone size={20} className="mr-3 text-gray-700" />
                ) : (
                  <Laptop size={20} className="mr-3 text-gray-700" />
                )}
                <div>
                  <p className="font-medium">{device.name}</p>
                  <p className="text-sm text-gray-600">Active {device.lastActive}</p>
                </div>
              </div>
              <button
                onClick={() => removeDevice(device.id)}
                className="text-theme-primary hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        
        <div className="p-6">
          <p className="text-gray-600">
            To add a device, install the StayHub app on your phone or tablet and sign in.
          </p>
        </div>
      </div>
      
      <div className="mt-8 text-gray-600">
        <p>
          You'll always receive important service announcements, trust and safety updates, and account-related notifications via email. 
          These cannot be disabled for security reasons.
        </p>
      </div>
    </div>
  );
};

export default Notifications;
