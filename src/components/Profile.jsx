import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import LeftSidebar from './LeftSidebar'; 

const Profile = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({});
  const [userAccountInfo, setUserAccountInfo] = useState({});
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [showChangeMobileModal, setShowChangeMobileModal] = useState(false);
  const [editProfileData, setEditProfileData] = useState({
    name: '',
    email: '',
    mobile: '',
    gender: 'Not specified',
    dob: ''
  });
   
  const [changeMobileStep, setChangeMobileStep] = useState(1); 
  const [oldMobile, setOldMobile] = useState('');
  const [oldMobileOtp, setOldMobileOtp] = useState('');
  const [newMobile, setNewMobile] = useState('');
  const [newMobileOtp, setNewMobileOtp] = useState('');
  const [generatedOldOtp, setGeneratedOldOtp] = useState('');
  const [generatedNewOtp, setGeneratedNewOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  
  const [hoveredField, setHoveredField] = useState(null);

  // testing otp
  const DEFAULT_OTP = '123456';
 
  useEffect(() => {
    loadUserData();
  }, []);

  // Countdown timer for OTP
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);
 
  const generateUserId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `FRESH${timestamp.toString().slice(-8)}${random}`;
  };

  const loadUserData = () => {
    const user = JSON.parse(localStorage.getItem('freshUser')) || {};
    const mobile = localStorage.getItem('userMobile');
    const accountInfo = JSON.parse(localStorage.getItem('freshAccountInfo')) || {};
    
    // Check if user has a userId, if not create one
    let userId = user.userId;
    if (!userId && (user.name || mobile)) {
      userId = generateUserId();
      user.userId = userId;
      localStorage.setItem('freshUser', JSON.stringify(user));
    }
    
    setUserData({ ...user, mobile: mobile || user.mobile });
    setUserAccountInfo(accountInfo);
    setEditProfileData({
      name: user.name || '',
      email: user.email || '',
      mobile: mobile || user.mobile || '',
      gender: accountInfo.gender || 'Not specified',
      dob: accountInfo.dob || ''
    });
  };

  const handleSaveProfile = () => {
    const updatedUser = { 
      ...userData, 
      name: editProfileData.name, 
      email: editProfileData.email,
      userId: userData.userId
    };
    const updatedAccountInfo = { ...userAccountInfo, gender: editProfileData.gender, dob: editProfileData.dob };
    
    localStorage.setItem('freshUser', JSON.stringify(updatedUser));
    localStorage.setItem('freshAccountInfo', JSON.stringify(updatedAccountInfo));
    
    setUserData(updatedUser);
    setUserAccountInfo(updatedAccountInfo);
    setShowEditProfileModal(false);
    
    Swal.fire({
      title: 'Success!',
      text: 'Your profile has been updated successfully!',
      icon: 'success',
      confirmButtonColor: '#10b981',
      confirmButtonText: 'Great!',
      timer: 2000,
      timerProgressBar: true,
      background: '#fff',
      backdrop: true,
      customClass: {
        popup: 'z-[100000]'
      }
    });
  };
 
  const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  // Send OTP (simulate)
  const sendOtp = async (mobile, type) => {
    // Use default OTP for demo
    const otp = DEFAULT_OTP;
    if (type === 'old') {
      setGeneratedOldOtp(otp);
    } else {
      setGeneratedNewOtp(otp);
    }
     
    console.log(`OTP for ${mobile}: ${otp}`);
    
    await Swal.fire({
      title: 'OTP Sent!',
      html: `OTP has been sent to ${mobile}<br/><strong class="text-green-600">Default OTP: ${otp}</strong>`,
      icon: 'info',
      confirmButtonColor: '#10b981',
      timer: 3000,
      timerProgressBar: true,
      showConfirmButton: true,
      customClass: {
        popup: 'z-[100000]'
      }
    });
    
    setCountdown(60);
  };

  // Verify old mobile OTP
  const handleVerifyOldMobile = async () => {
    if (!oldMobile) {
      Swal.fire({
        title: 'Error',
        text: 'Please enter your registered mobile number',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'z-[100000]'
        }
      });
      return;
    }
    
    // Check if old mobile matches registered mobile
    const registeredMobile = userData.mobile || localStorage.getItem('userMobile');
    if (oldMobile !== registeredMobile) {
      Swal.fire({
        title: 'Error',
        text: 'This mobile number is not registered with your account',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'z-[100000]'
        }
      });
      return;
    }
    
    setLoading(true);
    await sendOtp(oldMobile, 'old');
    setChangeMobileStep(2);
    setLoading(false);
  };

  // Verify old mobile OTP
  const handleVerifyOldOtp = async () => {
    if (!oldMobileOtp) {
      Swal.fire({
        title: 'Error',
        text: 'Please enter the OTP',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'z-[100000]'
        }
      });
      return;
    }
    
    if (oldMobileOtp !== generatedOldOtp) {
      Swal.fire({
        title: 'Error',
        text: 'Invalid OTP. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'z-[100000]'
        }
      });
      return;
    }
    
    Swal.fire({
      title: 'Success',
      text: 'Mobile number verified! Now enter your new mobile number.',
      icon: 'success',
      confirmButtonColor: '#10b981',
      customClass: {
        popup: 'z-[100000]'
      }
    });
    setChangeMobileStep(3);
    setOldMobileOtp('');
    setGeneratedOldOtp('');
  };

  // Check if new mobile is already registered
  const handleCheckNewMobile = async () => {
    if (!newMobile || newMobile.length !== 10) {
      Swal.fire({
        title: 'Error',
        text: 'Please enter a valid 10-digit mobile number',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'z-[100000]'
        }
      });
      return;
    }
    
    if (newMobile === oldMobile) {
      Swal.fire({
        title: 'Error',
        text: 'New mobile number cannot be the same as old mobile number',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'z-[100000]'
        }
      });
      return;
    }
    
    // Check if new mobile is already registered in localStorage
    const registeredMobile = userData.mobile || localStorage.getItem('userMobile');
    const allUsers = JSON.parse(localStorage.getItem('allUsers')) || [];
    const isMobileRegistered = allUsers.some(user => user.mobile === newMobile) || registeredMobile === newMobile;
    
    if (isMobileRegistered) {
      Swal.fire({
        title: 'Error',
        text: 'This mobile number is already registered with another account. Please use a different number.',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'z-[100000]'
        }
      });
      return;
    }
    
    setLoading(true);
    await sendOtp(newMobile, 'new');
    setChangeMobileStep(4);
    setLoading(false);
  };

  // Verify new mobile OTP 
  const handleVerifyNewOtp = async () => {
    if (!newMobileOtp) {
      Swal.fire({
        title: 'Error',
        text: 'Please enter the OTP',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'z-[100000]'
        }
      });
      return;
    }
    
    if (newMobileOtp !== generatedNewOtp) {
      Swal.fire({
        title: 'Error',
        text: 'Invalid OTP. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ef4444',
        customClass: {
          popup: 'z-[100000]'
        }
      });
      return;
    }
     
    const updatedUser = { 
      ...userData, 
      mobile: newMobile
    };
    
    localStorage.setItem('freshUser', JSON.stringify(updatedUser));
    localStorage.setItem('userMobile', newMobile);
     
    const allUsers = JSON.parse(localStorage.getItem('allUsers')) || [];
    const userIndex = allUsers.findIndex(u => u.mobile === oldMobile);
    if (userIndex !== -1) {
      allUsers[userIndex].mobile = newMobile;
      localStorage.setItem('allUsers', JSON.stringify(allUsers));
    }
    
    setUserData(updatedUser);
    setEditProfileData({ ...editProfileData, mobile: newMobile });
    
    Swal.fire({
      title: 'Success!',
      text: 'Your mobile number has been updated successfully!',
      icon: 'success',
      confirmButtonColor: '#10b981',
      timer: 2000,
      timerProgressBar: true,
      customClass: {
        popup: 'z-[100000]'
      }
    });
     
    resetMobileChangeModal();
    setShowChangeMobileModal(false);
  };

  // Reset mobile change modal state
  const resetMobileChangeModal = () => {
    setChangeMobileStep(1);
    setOldMobile('');
    setOldMobileOtp('');
    setNewMobile('');
    setNewMobileOtp('');
    setGeneratedOldOtp('');
    setGeneratedNewOtp('');
    setCountdown(0);
  };

  const handleCopyUserId = () => {
    if (userData.userId) {
      navigator.clipboard.writeText(userData.userId);
      Swal.fire({
        title: 'Copied!',
        text: 'User ID copied to clipboard!',
        icon: 'success',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
        customClass: {
          popup: 'z-[100000]'
        }
      });
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', damping: 20 }
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: { duration: 0.2 }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will be logged out of your account!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, logout',
      cancelButtonText: 'Cancel',
      customClass: {
        popup: 'z-[100000]'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Logged Out!',
          text: 'You have been successfully logged out.',
          icon: 'success',
          confirmButtonColor: '#10b981',
          confirmButtonText: 'OK',
          timer: 1500,
          timerProgressBar: true,
          customClass: {
            popup: 'z-[100000]'
          }
        }).then(() => {
          localStorage.removeItem('freshUser');
          localStorage.removeItem('userMobile');
          window.dispatchEvent(new Event('loginStatusChanged'));
          navigate('/');
        });
      }
    });
  };
  const FieldCard = ({ icon, iconColor, label, value, actionButton }) => (
    <motion.div
      whileHover={{ y: -2, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
      className="relative space-y-2 p-4 rounded-xl transition-all duration-300 bg-white border border-gray-200"
    >
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
        <i className={`${icon} ${iconColor} text-base`}></i>
        {label}
      </p>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-gray-800 flex-1">
          {value || '-'}
        </p>
        {actionButton}
      </div>
    </motion.div>
  );

  return (
    <>
      {/* Add global style for z-index */}
      <style jsx global>{`
        .swal2-popup {
          z-index: 100000 !important;
        }
        .swal2-container {
          z-index: 99999 !important;
        }
      `}</style>
      
      <div className="min-h-screen bg-white"> 
        <div className="hidden lg:flex max-w-7xl mx-auto px-4 py-8 gap-6">
          <LeftSidebar userData={userData} onLogout={handleLogout} />

          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200"
            >
              <div className="px-8 py-6 border-b border-gray-200 flex justify-between items-center bg-white">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2 text-black">
                    <motion.i 
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="fas fa-user-circle text-blue-600 text-2xl cursor-pointer"
                    ></motion.i>
                    Account Information
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">View and manage your personal details</p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowEditProfileModal(true)} 
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-5 py-2 rounded-xl transition-all duration-200 flex items-center gap-2 shadow-md"
                >
                  <motion.i whileHover={{ rotate: 15 }} className="fas fa-pen text-white"></motion.i>
                  Edit Profile
                </motion.button>
              </div>
              
              <div className="p-8 bg-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldCard
                    icon="fas fa-id-card"
                    iconColor="text-purple-600"
                    label="User ID"
                    value={userData.userId || 'Not assigned'}
                    actionButton={userData.userId && (
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleCopyUserId}
                        className="text-blue-600 hover:text-blue-700 p-2 hover:bg-blue-50 rounded-lg transition"
                        title="Copy User ID"
                      >
                        <i className="fas fa-copy"></i>
                      </motion.button>
                    )}
                  />

                  <FieldCard
                    icon="fas fa-calendar-alt"
                    iconColor="text-green-600"
                    label="Member Since"
                    value={userData.userId ? new Date(parseInt(userData.userId.slice(5, 13))).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    }) : 'N/A'}
                  />

                  <FieldCard
                    icon="fas fa-user"
                    iconColor="text-blue-600"
                    label="Full Name"
                    value={userData.name || '-'}
                  /> 
                  <FieldCard
                    icon="fas fa-mobile-alt"
                    iconColor="text-orange-600"
                    label="Mobile Number"
                    value={`+91 ${userData.mobile || '-'}`}
                    actionButton={
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowChangeMobileModal(true)}
                        className="text-orange-600 hover:text-orange-700 p-2 hover:bg-orange-50 rounded-lg transition text-sm font-medium"
                        title="Change Mobile Number"
                      >
                        <i className="fas fa-exchange-alt"></i>
                      </motion.button>
                    }
                  />

                  <FieldCard
                    icon="fas fa-envelope"
                    iconColor="text-red-600"
                    label="Email Address"
                    value={userData.email || '-'}
                  />

                  <FieldCard
                    icon="fas fa-venus-mars"
                    iconColor="text-pink-600"
                    label="Gender"
                    value={userAccountInfo.gender || 'Not specified'}
                  />

                  <FieldCard
                    icon="fas fa-birthday-cake"
                    iconColor="text-yellow-600"
                    label="Date of Birth"
                    value={userAccountInfo.dob || 'Not specified'}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200"
            >
              <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center bg-white">
                <div>
                  <h2 className="text-lg font-bold flex items-center gap-2 text-black">
                    <motion.i className="fas fa-user-circle text-blue-600 text-xl"></motion.i>
                    Account Information
                  </h2>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowEditProfileModal(true)} 
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1.5 rounded-lg text-sm flex items-center gap-1"
                >
                  <i className="fas fa-pen text-xs"></i>
                  Edit
                </motion.button>
              </div>
              
              <div className="p-5 space-y-4 bg-gray-100">
                {/* Mobile fields similar to desktop with colored icons */}
                <motion.div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-200 shadow-sm">
                  <div className="text-purple-600 text-xl"><i className="fas fa-id-card"></i></div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-500">User ID</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-sm font-mono text-gray-800 flex-1 break-all">{userData.userId || 'Not assigned'}</p>
                      {userData.userId && (
                        <motion.button whileTap={{ scale: 0.9 }} onClick={handleCopyUserId} className="text-blue-600 p-1">
                          <i className="fas fa-copy"></i>
                        </motion.button>
                      )}
                    </div>
                  </div>
                </motion.div>

                <motion.div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-200 shadow-sm">
                  <div className="text-green-600 text-xl"><i className="fas fa-calendar-alt"></i></div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-500">Member Since</p>
                    <p className="text-sm text-gray-800 mt-1">
                      {userData.userId ? new Date(parseInt(userData.userId.slice(5, 13))).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      }) : 'N/A'}
                    </p>
                  </div>
                </motion.div>

                <motion.div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-200 shadow-sm">
                  <div className="text-blue-600 text-xl"><i className="fas fa-user"></i></div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-500">Full Name</p>
                    <p className="text-sm text-gray-800 mt-1">{userData.name || '-'}</p>
                  </div>
                </motion.div>

                <motion.div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-200 shadow-sm">
                  <div className="text-orange-600 text-xl"><i className="fas fa-mobile-alt"></i></div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-500">Mobile Number</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-sm text-gray-800">+91 {userData.mobile || '-'}</p>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowChangeMobileModal(true)}
                        className="text-orange-600 text-sm px-2 py-1 rounded"
                      >
                        <i className="fas fa-exchange-alt"></i> Change
                      </motion.button>
                    </div>
                  </div>
                </motion.div>

                <motion.div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-200 shadow-sm">
                  <div className="text-red-600 text-xl"><i className="fas fa-envelope"></i></div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-500">Email Address</p>
                    <p className="text-sm text-gray-800 break-all mt-1">{userData.email || '-'}</p>
                  </div>
                </motion.div>

                <motion.div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-200 shadow-sm">
                  <div className="text-pink-600 text-xl"><i className="fas fa-venus-mars"></i></div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-500">Gender</p>
                    <p className="text-sm text-gray-800 mt-1">{userAccountInfo.gender || 'Not specified'}</p>
                  </div>
                </motion.div>

                <motion.div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-200 shadow-sm">
                  <div className="text-yellow-600 text-xl"><i className="fas fa-birthday-cake"></i></div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-500">Date of Birth</p>
                    <p className="text-sm text-gray-800 mt-1">{userAccountInfo.dob || 'Not specified'}</p>
                  </div>
                </motion.div>
              </div>

              <div className="px-5 py-4 border-t border-gray-200 bg-white">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  className="w-full bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 text-red-600 py-3 rounded-xl transition flex items-center justify-center gap-2 font-medium"
                >
                  <i className="fas fa-sign-out-alt"></i>
                  Logout
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Edit Profile */}
        <AnimatePresence>
          {showEditProfileModal && (
            <>
              <motion.div
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[10000]"
                onClick={() => setShowEditProfileModal(false)}
              />
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 max-w-md w-[90%] z-[10001] max-h-[90vh] overflow-y-auto shadow-2xl"
              >
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent">
                    Edit Profile
                  </h3>
                  <motion.button 
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowEditProfileModal(false)} 
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center"
                  >
                    <i className="fas fa-times text-gray-600 text-xl"></i>
                  </motion.button>
                </div>
                
                <div className="space-y-4">
                  <motion.div whileHover={{ x: 5 }} className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      <i className="fas fa-user text-blue-500 mr-2"></i>
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={editProfileData.name}
                      onChange={(e) => setEditProfileData({ ...editProfileData, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                      placeholder="Enter your full name"
                    />
                  </motion.div>

                  <motion.div whileHover={{ x: 5 }} className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      <i className="fas fa-envelope text-red-500 mr-2"></i>
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={editProfileData.email}
                      onChange={(e) => setEditProfileData({ ...editProfileData, email: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                      placeholder="Enter your email"
                    />
                  </motion.div>

                  <motion.div whileHover={{ x: 5 }} className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      <i className="fas fa-venus-mars text-pink-500 mr-2"></i>
                      Gender
                    </label>
                    <select
                      value={editProfileData.gender}
                      onChange={(e) => setEditProfileData({ ...editProfileData, gender: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="Not specified">Not specified</option>
                    </select>
                  </motion.div>

                  <motion.div whileHover={{ x: 5 }} className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      <i className="fas fa-birthday-cake text-yellow-500 mr-2"></i>
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      value={editProfileData.dob}
                      onChange={(e) => setEditProfileData({ ...editProfileData, dob: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                    />
                  </motion.div>
                </div>
                
                <div className="flex gap-3 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSaveProfile}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-600 text-white py-2.5 rounded-xl font-medium hover:from-blue-700 hover:to-blue-700 shadow-md"
                  >
                    <i className="fas fa-save mr-2"></i>
                    Save Changes
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowEditProfileModal(false)}
                    className="flex-1 border border-gray-300 py-2.5 rounded-xl font-medium hover:bg-gray-50 text-black"
                  >
                    Cancel
                  </motion.button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Change Mobile Number */}
        <AnimatePresence>
          {showChangeMobileModal && (
            <>
              <motion.div
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[10000]"
                onClick={() => {
                  resetMobileChangeModal();
                  setShowChangeMobileModal(false);
                }}
              />
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 max-w-md w-[90%] z-[10001] shadow-2xl"
              >
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-600 bg-clip-text text-transparent">
                    Change Mobile Number
                  </h3>
                  <motion.button 
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      resetMobileChangeModal();
                      setShowChangeMobileModal(false);
                    }} 
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center"
                  >
                    <i className="fas fa-times text-gray-600 text-xl"></i>
                  </motion.button>
                </div>

                {/* enter exixting no  */}
                {changeMobileStep === 1 && (
                  <div className="space-y-4">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <i className="fas fa-shield-alt text-orange-600 text-2xl"></i>
                      </div>
                      <p className="text-gray-600 text-sm">Enter your registered mobile number to verify</p>
                    </div>
                    
                    <div className="group">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        <i className="fas fa-phone text-orange-500 mr-2"></i>
                        Registered Mobile Number
                      </label>
                      <input
                        type="tel"
                        maxLength="10"
                        value={oldMobile}
                        onChange={(e) => setOldMobile(e.target.value.replace(/\D/g, ''))}
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-black"
                        placeholder="Enter 10-digit mobile number"
                      />
                    </div>

                    <div className="flex gap-3 mt-6">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          resetMobileChangeModal();
                          setShowChangeMobileModal(false);
                        }}
                        className="flex-1 border border-gray-300 py-2.5 rounded-xl font-medium hover:bg-gray-50 text-black"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleVerifyOldMobile}
                        disabled={loading}
                        className="flex-1 bg-gradient-to-r from-orange-600 to-orange-600 text-white py-2.5 rounded-xl font-medium hover:from-orange-700 hover:to-orange-700 shadow-md disabled:opacity-50"
                      >
                        {loading ? <i className="fas fa-spinner fa-spin mr-2"></i> : null}
                        Send OTP
                      </motion.button>
                    </div>
                  </div>
                )}

                {/* verify old otp to chnage the number  */}
                {changeMobileStep === 2 && (
                  <div className="space-y-4">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <i className="fas fa-key text-blue-600 text-2xl"></i>
                      </div>
                      <p className="text-gray-600 text-sm">OTP sent to {oldMobile}</p>
                    </div>
                    
                    <div className="group">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        <i className="fas fa-lock text-blue-500 mr-2"></i>
                        Enter OTP
                      </label>
                      <input
                        type="text"
                        maxLength="6"
                        value={oldMobileOtp}
                        onChange={(e) => setOldMobileOtp(e.target.value.replace(/\D/g, ''))}
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black text-center text-2xl tracking-widest"
                        placeholder="000000"
                      />
                      <p className="text-xs text-gray-400 mt-2 text-center">
                        <i className="fas fa-info-circle text-gray-400 mr-1"></i>
                        Default OTP: {DEFAULT_OTP}
                      </p>
                      {countdown > 0 && (
                        <p className="text-xs text-gray-500 mt-2 text-center">Resend OTP in {countdown}s</p>
                      )}
                      {countdown === 0 && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          onClick={handleVerifyOldMobile}
                          className="text-blue-600 text-sm mt-2 hover:underline"
                        >
                          Resend OTP
                        </motion.button>
                      )}
                    </div>

                    <div className="flex gap-3 mt-6">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          resetMobileChangeModal();
                          setShowChangeMobileModal(false);
                        }}
                        className="flex-1 border border-gray-300 py-2.5 rounded-xl font-medium hover:bg-gray-50 text-black"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleVerifyOldOtp}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-blue-600 text-white py-2.5 rounded-xl font-medium hover:from-blue-700 hover:to-blue-700 shadow-md"
                      >
                        Verify & Continue
                      </motion.button>
                    </div>
                  </div>
                )}

                {/* chnage mobile no  */}
                {changeMobileStep === 3 && (
                  <div className="space-y-4">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <i className="fas fa-plus-circle text-green-600 text-2xl"></i>
                      </div>
                      <p className="text-gray-600 text-sm">Enter your new mobile number</p>
                    </div>
                    
                    <div className="group">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        <i className="fas fa-mobile-alt text-green-500 mr-2"></i>
                        New Mobile Number
                      </label>
                      <input
                        type="tel"
                        maxLength="10"
                        value={newMobile}
                        onChange={(e) => setNewMobile(e.target.value.replace(/\D/g, ''))}
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-black"
                        placeholder="Enter 10-digit mobile number"
                      />
                    </div>

                    <div className="flex gap-3 mt-6">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          resetMobileChangeModal();
                          setShowChangeMobileModal(false);
                        }}
                        className="flex-1 border border-gray-300 py-2.5 rounded-xl font-medium hover:bg-gray-50 text-black"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleCheckNewMobile}
                        disabled={loading}
                        className="flex-1 bg-gradient-to-r from-green-600 to-green-600 text-white py-2.5 rounded-xl font-medium hover:from-green-700 hover:to-green-700 shadow-md disabled:opacity-50"
                      >
                        {loading ? <i className="fas fa-spinner fa-spin mr-2"></i> : null}
                        Send OTP
                      </motion.button>
                    </div>
                  </div>
                )}

                {/* Step 4: Verify New Mobile OTP */}
                {changeMobileStep === 4 && (
                  <div className="space-y-4">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <i className="fas fa-check-double text-purple-600 text-2xl"></i>
                      </div>
                      <p className="text-gray-600 text-sm">OTP sent to {newMobile}</p>
                    </div>
                    
                    <div className="group">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        <i className="fas fa-lock text-purple-500 mr-2"></i>
                        Enter OTP
                      </label>
                      <input
                        type="text"
                        maxLength="6"
                        value={newMobileOtp}
                        onChange={(e) => setNewMobileOtp(e.target.value.replace(/\D/g, ''))}
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-black text-center text-2xl tracking-widest"
                        placeholder="000000"
                      />
                      <p className="text-xs text-gray-400 mt-2 text-center">
                        <i className="fas fa-info-circle text-gray-400 mr-1"></i>
                        Default OTP: {DEFAULT_OTP}
                      </p>
                      {countdown > 0 && (
                        <p className="text-xs text-gray-500 mt-2 text-center">Resend OTP in {countdown}s</p>
                      )}
                      {countdown === 0 && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          onClick={handleCheckNewMobile}
                          className="text-purple-600 text-sm mt-2 hover:underline"
                        >
                          Resend OTP
                        </motion.button>
                      )}
                    </div>

                    <div className="flex gap-3 mt-6">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          resetMobileChangeModal();
                          setShowChangeMobileModal(false);
                        }}
                        className="flex-1 border border-gray-300 py-2.5 rounded-xl font-medium hover:bg-gray-50 text-black"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleVerifyNewOtp}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-purple-600 text-white py-2.5 rounded-xl font-medium hover:from-purple-700 hover:to-purple-700 shadow-md"
                      >
                        Update Mobile Number
                      </motion.button>
                    </div>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Profile;