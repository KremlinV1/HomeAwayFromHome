import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Edit2, Shield, Camera } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const PersonalInfo = () => {
  const { currentUser, updateProfile, sendVerificationEmail } = useAuth();
  const [emailSending, setEmailSending] = useState(false);
  const [emailSentMessage, setEmailSentMessage] = useState('');
  
  // Initialize user data from AuthContext with fallbacks
  const [userData, setUserData] = useState({
    name: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'User Name',
    email: currentUser?.email || 'user@example.com',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
    emergencyContact: currentUser?.emergencyContact || '',
    dateOfBirth: currentUser?.dateOfBirth || '',
    gender: currentUser?.gender || 'Prefer not to say',
    governmentId: currentUser?.governmentId || 'Not verified',
    governmentIdVerified: currentUser?.governmentIdVerified || false,
    governmentIdUploaded: currentUser?.governmentIdUploaded || false,
    governmentIdImage: currentUser?.governmentIdImage || null,
    profilePhoto: currentUser?.profileImage || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=250&q=80',
    emailVerified: currentUser?.emailVerified || false,
    emailVerificationPending: currentUser?.emailVerificationPending || false,
  });

  const [editing, setEditing] = useState({
    name: false,
    email: false,
    phone: false,
    address: false,
    emergencyContact: false,
    dateOfBirth: false,
    gender: false,
  });

  const [formData, setFormData] = useState({...userData});

  const handleEdit = (field) => {
    setEditing({...editing, [field]: true});
    setFormData({...userData});
  };

  const handleCancel = (field) => {
    setEditing({...editing, [field]: false});
  };

  const handleChange = (field, value) => {
    setFormData({...formData, [field]: value});
  };

  const handleSave = (field) => {
    // For email changes, set pending verification state
    if (field === 'email' && formData.email !== userData.email) {
      const updatedData = {
        ...userData,
        [field]: formData[field],
        emailVerified: false,
        emailVerificationPending: true
      };
      setUserData(updatedData);
      
      // Update AuthContext with new email
      updateProfile({
        email: formData[field],
        emailVerified: false,
        emailVerificationPending: true
      });
    } else {
      const updatedData = {...userData, [field]: formData[field]};
      setUserData(updatedData);
      
      // Update AuthContext with the changed field
      if (field === 'name') {
        const nameParts = formData[field].split(' ');
        updateProfile({
          firstName: nameParts[0] || '',
          lastName: nameParts.slice(1).join(' ') || ''
        });
      } else {
        updateProfile({ [field]: formData[field] });
      }
    }
    setEditing({...editing, [field]: false});
  };
  
  const handleSendVerificationEmail = async (email) => {
    setEmailSending(true);
    setEmailSentMessage('');
    
    try {
      const result = await sendVerificationEmail(email);
      setEmailSentMessage(result.message);
      
      // Update local state to reflect the change
      setUserData(prevData => ({
        ...prevData,
        emailVerificationPending: true,
        emailVerified: false
      }));
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setEmailSentMessage('');
      }, 5000);
    } catch (error) {
      console.error('Failed to send verification email:', error);
      setEmailSentMessage('Failed to send verification email. Please try again.');
    } finally {
      setEmailSending(false);
    }
  };
  
  // Government ID functions
  const [showIdUploadModal, setShowIdUploadModal] = useState(false);
  const [idUploadMethod, setIdUploadMethod] = useState(null); // 'camera' or 'file'
  const [uploadedId, setUploadedId] = useState(null);
  
  const handleIdUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onloadend = () => {
        setUploadedId(reader.result);
      };
      
      reader.readAsDataURL(file);
    }
  };
  
  const handleCameraCapture = () => {
    // In a real app, this would access the device camera
    // For demo purposes, we'll simulate with a setTimeout
    setTimeout(() => {
      // Mock camera capture with a placeholder image
      setUploadedId('https://images.unsplash.com/photo-1586374579358-9d19e9abbb3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80');
    }, 1000);
  };
  
  const submitIdVerification = () => {
    setUserData({
      ...userData,
      governmentIdVerified: false,
      governmentIdUploaded: true,
      governmentIdImage: uploadedId,
      governmentId: 'Verification pending - Uploaded ' + new Date().toLocaleDateString()
    });
    setShowIdUploadModal(false);
    setUploadedId(null);
    alert('Government ID submitted for verification. This process may take 1-2 business days.');
  };
  
  // Modal component for ID upload
  const IdUploadModal = () => {
    return (
      <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <h3 className="text-xl font-semibold mb-4">Upload Government ID</h3>
          
          {!idUploadMethod ? (
            <div className="space-y-4">
              <p className="text-gray-600">Choose how you'd like to provide your ID:</p>
              
              <button 
                onClick={() => setIdUploadMethod('camera')} 
                className="w-full py-3 px-4 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <Camera size={20} className="mr-3 text-gray-600" />
                Take a photo
              </button>
              
              <button 
                onClick={() => setIdUploadMethod('file')} 
                className="w-full py-3 px-4 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <Edit2 size={20} className="mr-3 text-gray-600" />
                Upload from device
              </button>
              
              <div className="pt-4 flex justify-end">
                <button 
                  onClick={() => setShowIdUploadModal(false)} 
                  className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {idUploadMethod === 'file' ? (
                <div className="space-y-4">
                  <p className="text-gray-600">Select a clear, well-lit photo of your government-issued ID.</p>
                  
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleIdUpload}
                    className="block w-full text-sm text-gray-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-full file:border-0
                      file:text-sm file:font-semibold
                      file:bg-theme-primary file:text-white
                      hover:file:bg-theme-primary-hover"
                  />
                </div>
              ) : (
                <div className="space-y-4 text-center">
                  <p className="text-gray-600">Position your ID in the frame and take a clear photo.</p>
                  
                  <button 
                    onClick={handleCameraCapture}
                    className="mx-auto px-6 py-3 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                  >
                    <Camera size={20} className="inline mr-2" />
                    Capture Photo
                  </button>
                </div>
              )}
              
              {uploadedId && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
                  <div className="border rounded-lg overflow-hidden">
                    <img 
                      src={uploadedId} 
                      alt="ID Preview" 
                      className="w-full h-auto max-h-40 object-cover"
                    />
                  </div>
                </div>
              )}
              
              <div className="pt-4 flex justify-end space-x-3">
                <button 
                  onClick={() => {
                    setIdUploadMethod(null);
                    setUploadedId(null);
                  }} 
                  className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                
                <button 
                  onClick={() => setShowIdUploadModal(false)} 
                  className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                
                {uploadedId && (
                  <button 
                    onClick={submitIdVerification} 
                    className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                  >
                    Submit for Verification
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 bg-white min-h-[calc(100vh-200px)]">
      {showIdUploadModal && <IdUploadModal />}
      <div className="mb-6">
        <Link to="/profile" className="flex items-center text-theme-primary hover:underline">
          <ArrowLeft size={18} className="mr-2" />
          Back to profile
        </Link>
        <h1 className="mt-4 text-3xl font-semibold">Personal info</h1>
        <p className="text-gray-600 mt-2">
          Update your personal information and how it's shared with the StayHub community.
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow">
        {/* Profile Photo */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
            <div>
              <h2 className="text-xl font-medium">Profile photo</h2>
              <p className="text-gray-600 mt-1">Clear frontal face photos help hosts and guests recognize you.</p>
            </div>
            <div className="mt-4 sm:mt-0 relative">
              <img 
                src={userData.profilePhoto} 
                alt={userData.name} 
                className="w-24 h-24 rounded-full object-cover"
              />
              <button 
                className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-md border"
                aria-label="Update photo"
              >
                <Camera size={18} />
              </button>
            </div>
          </div>
        </div>
        
        {/* Legal Name */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Legal name</h2>
              <p className="text-gray-600 mt-1">This is the name on your travel document, which could be a license or passport.</p>
            </div>
            <div className="sm:text-right">
              {!editing.name ? (
                <>
                  <p>{userData.name}</p>
                  <button 
                    onClick={() => handleEdit('name')} 
                    className="mt-2 text-theme-primary font-medium text-sm underline"
                  >
                    Edit
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  />
                  <div className="flex justify-end space-x-3">
                    <button 
                      onClick={() => handleCancel('name')} 
                      className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => handleSave('name')} 
                      className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Email */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Email address</h2>
              <p className="text-gray-600 mt-1">Use an address you'll always have access to.</p>
            </div>
            <div className="sm:text-right">
              {!editing.email ? (
                <>
                  <p>{userData.email}</p>
                  {userData.emailVerified ? (
                    <span className="inline-flex items-center text-sm text-green-600 mt-1">
                      <Shield size={14} className="mr-1" />
                      Verified
                    </span>
                  ) : userData.emailVerificationPending ? (
                    <>
                      <span className="inline-flex items-center text-sm text-yellow-600 mt-1">
                        <Shield size={14} className="mr-1" />
                        Verification pending
                      </span>
                      <button 
                        onClick={resendVerificationEmail} 
                        className="block mt-2 text-theme-primary font-medium text-sm underline"
                      >
                        Resend verification email
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="inline-flex items-center text-sm text-red-600 mt-1">
                        <Shield size={14} className="mr-1" />
                        Not verified
                      </span>
                      <button 
                        onClick={() => handleSendVerificationEmail(userData.email)}
                        disabled={emailSending}
                        className="block mt-2 text-theme-primary font-medium text-sm underline disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {emailSending ? 'Sending...' : 'Send verification email'}
                      </button>
                      {emailSentMessage && (
                        <div className={`mt-2 text-sm ${
                          emailSentMessage.includes('Failed') 
                            ? 'text-red-600' 
                            : 'text-green-600'
                        }`}>
                          {emailSentMessage}
                        </div>
                      )}
                    </>
                  )}
                  <button 
                    onClick={() => handleEdit('email')} 
                    className="block mt-2 text-theme-primary font-medium text-sm underline"
                  >
                    Edit
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <input 
                    type="email" 
                    value={formData.email} 
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  />
                  <p className="text-sm text-gray-500">
                    If you change this, we'll send a verification email to your new address.
                  </p>
                  <div className="flex justify-end space-x-3">
                    <button 
                      onClick={() => handleCancel('email')} 
                      className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => handleSave('email')} 
                      className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Phone */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Phone number</h2>
              <p className="text-gray-600 mt-1">Add a number for booking confirmations and trip updates.</p>
            </div>
            <div className="sm:text-right">
              {!editing.phone ? (
                <>
                  <p>{userData.phone}</p>
                  <span className="inline-flex items-center text-sm text-green-600 mt-1">
                    <Shield size={14} className="mr-1" />
                    Verified
                  </span>
                  <button 
                    onClick={() => handleEdit('phone')} 
                    className="block mt-2 text-theme-primary font-medium text-sm underline"
                  >
                    Edit
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <input 
                    type="tel" 
                    value={formData.phone} 
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  />
                  <p className="text-sm text-gray-500">
                    If you change this, we'll send a verification code to your new number.
                  </p>
                  <div className="flex justify-end space-x-3">
                    <button 
                      onClick={() => handleCancel('phone')} 
                      className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => handleSave('phone')} 
                      className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Address */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Address</h2>
              <p className="text-gray-600 mt-1">Use a permanent address where you can receive mail.</p>
            </div>
            <div className="sm:text-right">
              {!editing.address ? (
                <>
                  <p>{userData.address}</p>
                  <button 
                    onClick={() => handleEdit('address')} 
                    className="mt-2 text-theme-primary font-medium text-sm underline"
                  >
                    Edit
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <textarea 
                    value={formData.address} 
                    onChange={(e) => handleChange('address', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                    rows="3"
                  />
                  <div className="flex justify-end space-x-3">
                    <button 
                      onClick={() => handleCancel('address')} 
                      className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => handleSave('address')} 
                      className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Emergency Contact */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Emergency contact</h2>
              <p className="text-gray-600 mt-1">StayHub will contact this person in case of emergency.</p>
            </div>
            <div className="sm:text-right">
              {!editing.emergencyContact ? (
                <>
                  <p>{userData.emergencyContact}</p>
                  <button 
                    onClick={() => handleEdit('emergencyContact')} 
                    className="mt-2 text-theme-primary font-medium text-sm underline"
                  >
                    Edit
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <textarea 
                    value={formData.emergencyContact} 
                    onChange={(e) => handleChange('emergencyContact', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                    rows="3"
                    placeholder="Name, phone number, relationship"
                  />
                  <div className="flex justify-end space-x-3">
                    <button 
                      onClick={() => handleCancel('emergencyContact')} 
                      className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => handleSave('emergencyContact')} 
                      className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Date of Birth */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Date of birth</h2>
              <p className="text-gray-600 mt-1">You must be at least 18 years old to use StayHub.</p>
            </div>
            <div className="sm:text-right">
              {!editing.dateOfBirth ? (
                <>
                  <p>{new Date(userData.dateOfBirth).toLocaleDateString()}</p>
                  <button 
                    onClick={() => handleEdit('dateOfBirth')} 
                    className="mt-2 text-theme-primary font-medium text-sm underline"
                  >
                    Edit
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <input 
                    type="date" 
                    value={formData.dateOfBirth} 
                    onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  />
                  <div className="flex justify-end space-x-3">
                    <button 
                      onClick={() => handleCancel('dateOfBirth')} 
                      className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => handleSave('dateOfBirth')} 
                      className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Gender */}
        <div className="p-6 border-b">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Gender</h2>
              <p className="text-gray-600 mt-1">We use this data for analytics and never share it with other users.</p>
            </div>
            <div className="sm:text-right">
              {!editing.gender ? (
                <>
                  <p>{userData.gender}</p>
                  <button 
                    onClick={() => handleEdit('gender')} 
                    className="mt-2 text-theme-primary font-medium text-sm underline"
                  >
                    Edit
                  </button>
                </>
              ) : (
                <div className="space-y-3">
                  <select 
                    value={formData.gender} 
                    onChange={(e) => handleChange('gender', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-theme-primary"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Non-binary">Non-binary</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                  <div className="flex justify-end space-x-3">
                    <button 
                      onClick={() => handleCancel('gender')} 
                      className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => handleSave('gender')} 
                      className="px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-hover transition-colors"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Government ID */}
        <div className="p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-xl font-medium">Government ID</h2>
              <p className="text-gray-600 mt-1">Add your government ID to verify your identity on StayHub.</p>
            </div>
            <div className="sm:text-right">
              {userData.governmentIdUploaded ? (
                <div className="flex flex-col items-end">
                  <p className="flex items-center justify-end">
                    {userData.governmentIdVerified ? (
                      <>
                        <Shield size={16} className="mr-2 text-green-600" />
                        <span>{userData.governmentId}</span>
                      </>
                    ) : (
                      <>
                        <Shield size={16} className="mr-2 text-yellow-600" />
                        <span>{userData.governmentId}</span>
                      </>
                    )}
                  </p>
                  
                  <button 
                    onClick={() => setShowIdUploadModal(true)} 
                    className="mt-2 text-theme-primary font-medium text-sm underline"
                  >
                    Update ID
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <button 
                    onClick={() => {
                      setShowIdUploadModal(true);
                      setIdUploadMethod('camera');
                    }} 
                    className="block w-full py-2 px-4 mb-2 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <Camera size={16} className="mr-2" />
                    Take photo
                  </button>
                  
                  <button 
                    onClick={() => {
                      setShowIdUploadModal(true);
                      setIdUploadMethod('file');
                    }} 
                    className="block w-full py-2 px-4 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <Edit2 size={16} className="mr-2" />
                    Upload from device
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;
