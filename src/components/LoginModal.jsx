import React, { useState, useEffect, useRef } from 'react';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import { initializeFakeOrdersForUser } from './deliveredOrdersHelper';

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [showNameField, setShowNameField] = useState(false);
  const [showOtpSection, setShowOtpSection] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const modalRef = useRef(null);
  const overlayRef = useRef(null);

  // Close modal when clicking outside (only on the overlay, not when clicking inside modal)
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the click is on the overlay (background) and not on the modal content
      if (overlayRef.current && overlayRef.current === event.target) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Handle ESC key press
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [isOpen, onClose]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setMobile('');
      setName('');
      setOtp('');
      setShowNameField(false);
      setShowOtpSection(false);
      setIsLoading(false);
    }
  }, [isOpen]);

  const sendOtp = async () => {
    if (!mobile || mobile.length !== 10) {
      await Swal.fire({
        icon: 'error',
        title: 'Invalid Mobile Number',
        text: 'Please enter a valid 10-digit mobile number',
        confirmButtonColor: '#22c55e',
        confirmButtonText: 'OK'
      });
      return;
    }

    // For new users, check if name is provided
    const users = JSON.parse(localStorage.getItem('freshUsers')) || [];
    const existingUser = users.find(u => u.mobile === mobile);
    
    if (!existingUser && (!name || name.trim() === '')) {
      await Swal.fire({
        icon: 'warning',
        title: 'Name Required',
        text: 'Please enter your name before getting OTP',
        confirmButtonColor: '#22c55e',
        confirmButtonText: 'OK'
      });
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(async () => {
      if (existingUser) {
        // Existing user - no name field needed
        setShowNameField(false);
        await Swal.fire({
          icon: 'info',
          title: 'Welcome Back!',
          text: `OTP sent to ${mobile}`,
          confirmButtonColor: '#22c55e',
          timer: 2000,
          showConfirmButton: false
        });
      } else {
        // New user - name already provided
        await Swal.fire({
          icon: 'info',
          title: 'OTP Sent!',
          text: `Demo OTP: 123456 sent to ${mobile}`,
          confirmButtonColor: '#22c55e',
          timer: 2000,
          showConfirmButton: false
        });
      }

      setShowOtpSection(true);
      setIsLoading(false);
    }, 1000);
  };

  const verifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      await Swal.fire({
        icon: 'error',
        title: 'Invalid OTP',
        text: 'Please enter a valid 6-digit OTP',
        confirmButtonColor: '#22c55e',
        confirmButtonText: 'OK'
      });
      return;
    }

    // Demo OTP check - in production, verify with backend
    if (otp !== '123456') {
      await Swal.fire({
        icon: 'error',
        title: 'Invalid OTP',
        text: 'Please try again with correct OTP',
        confirmButtonColor: '#22c55e',
        confirmButtonText: 'OK'
      });
      return;
    }

    setIsLoading(true);

    // Check if user exists
    const users = JSON.parse(localStorage.getItem('freshUsers')) || [];
    let existingUser = users.find(u => u.mobile === mobile);

    if (!existingUser) {
      // Create new user
      existingUser = {
        mobile: mobile,
        name: name.trim(),
        createdAt: new Date().toISOString()
      };
      users.push(existingUser);
      localStorage.setItem('freshUsers', JSON.stringify(users));
    }

    // Store user data in localStorage
    localStorage.setItem('freshUser', JSON.stringify(existingUser));
    localStorage.setItem('userMobile', mobile);

    // Initialize fake orders for this user (adds 3 delivered orders)
    initializeFakeOrdersForUser(mobile);

    // FORCE REFRESH: Manually trigger multiple events to ensure sidebar detects changes
    const orders = localStorage.getItem('freshOrders');
    
    // Dispatch storage event for freshOrders
    const storageEvent = new StorageEvent('storage', {
      key: 'freshOrders',
      newValue: orders,
      oldValue: null,
      storageArea: localStorage
    });
    window.dispatchEvent(storageEvent);
    
    // Dispatch storage event for userMobile
    const mobileEvent = new StorageEvent('storage', {
      key: 'userMobile',
      newValue: mobile,
      oldValue: null,
      storageArea: localStorage
    });
    window.dispatchEvent(mobileEvent);
    
    // Dispatch custom events
    window.dispatchEvent(new Event('loginStatusChanged'));
    window.dispatchEvent(new Event('orderUpdated'));
    
    // Force additional refreshes after short delays
    setTimeout(() => {
      window.dispatchEvent(new Event('orderUpdated'));
      window.dispatchEvent(new Event('loginStatusChanged'));
      console.log('🔄 Forced sidebar refresh #1');
    }, 50);
    
    setTimeout(() => {
      window.dispatchEvent(new Event('orderUpdated'));
      console.log('🔄 Forced sidebar refresh #2');
    }, 200);

    setIsLoading(false);
    
    // Show welcome message with SweetAlert2 and wait for user to click Continue
    const result = await Swal.fire({
      title: `Welcome${existingUser.name ? ' ' + existingUser.name : ''}!`,
      text: 'You have successfully logged in!',
      icon: 'success',
      confirmButtonColor: '#22c55e',
      confirmButtonText: 'Continue',
      showConfirmButton: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
      backdrop: true
    });

    // Only proceed if user clicked Continue or closed the alert
    if (result.isConfirmed || result.isDismissed) {
      onLoginSuccess && onLoginSuccess(existingUser);
      onClose();
    }
  };

  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    setMobile(value);
    
    // Reset OTP section when mobile number changes
    if (showOtpSection) {
      setShowOtpSection(false);
      setOtp('');
    }
    
    // Check if user exists when mobile number changes
    const users = JSON.parse(localStorage.getItem('freshUsers')) || [];
    const existingUser = users.find(u => u.mobile === value);
    
    if (existingUser) {
      setShowNameField(false);
    } else if (value.length === 10) {
      setShowNameField(true);
    } else {
      setShowNameField(false);
    }
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
    setOtp(value);
  };

  // Stop propagation for clicks inside the modal content
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  // Handle name input blur to validate if name is provided for new users
  const handleNameBlur = () => {
    if (showNameField && name.trim() === '') {
      Swal.fire({
        icon: 'info',
        title: 'Name Required',
        text: 'Please enter your name to continue',
        confirmButtonColor: '#22c55e',
        confirmButtonText: 'OK'
      });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        ref={overlayRef}
        className="fixed inset-0 bg-black/50 z-[999] flex items-center justify-center"
      >
        <div 
          ref={modalRef}
          onClick={handleModalClick}
          className="bg-white w-[380px] rounded-xl shadow-2xl p-6 relative animate-in fade-in zoom-in duration-200"
        >
          {/* CLOSE Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-xl text-gray-500 hover:text-red-500 transition-colors"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

          {/* TITLE */}
          <h2 className="text-xl font-semibold text-center mb-5">
            Login / Sign Up
          </h2>

          {/* MOBILE Number Input */}
          <div className="mb-4">
            <label className="text-sm text-gray-600">Mobile Number</label>
            <input 
              id="mobileInput"
              type="text"
              maxLength="10"
              value={mobile}
              onChange={handleMobileChange}
              placeholder="Enter mobile number"
              disabled={isLoading}
              className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          {/* NAME Field (shown only for new users) */}
          {showNameField && (
            <div className="mb-4 animate-in slide-in-from-top-2 duration-200">
              <label className="text-sm text-gray-600">Full Name</label>
              <input 
                id="nameInput"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={handleNameBlur}
                placeholder="Enter your full name"
                disabled={isLoading}
                className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
              <p className="text-xs text-gray-500 mt-1">Please enter your name to continue</p>
            </div>
          )}

          {/* GET OTP Button - Show only when conditions are met */}
          {!showOtpSection && (
            <button 
              onClick={sendOtp}
              disabled={isLoading || !mobile || mobile.length !== 10 || (showNameField && !name.trim())}
              className="w-full bg-green-500 text-white py-2 rounded-md font-medium hover:bg-green-600 transition transform hover:scale-[1.02] active:scale-[0.98] disabled:bg-green-300 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isLoading ? 'Sending OTP...' : 'Get OTP'}
            </button>
          )}

          {/* OTP Section */}
          {showOtpSection && (
            <div className="mt-4 animate-in slide-in-from-top-2 duration-200">
              <label className="text-sm text-gray-600">Enter OTP</label>
              <input 
                id="otpInput"
                type="text"
                maxLength="6"
                value={otp}
                onChange={handleOtpChange}
                placeholder="Enter 6-digit OTP"
                disabled={isLoading}
                className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition mb-3 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
              <button 
                onClick={verifyOtp}
                disabled={isLoading}
                className="w-full bg-green-500 text-white py-2 rounded-md font-medium hover:bg-green-600 transition transform hover:scale-[1.02] active:scale-[0.98] disabled:bg-green-300 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isLoading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </div>
          )}

          {/* Demo Info */}
          <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-700">
            <p className="font-semibold mb-1">📱 Testing Information:</p>
            <p>• Registered users: Enter mobile number → Get OTP → Verify</p>
            <p>• New users: Enter mobile number → Enter name → Get OTP → Verify</p>
            <p className="mt-1 text-blue-500">💡 Demo OTP for testing: <span className="font-mono font-bold">123456</span></p>
            <p className="mt-1 text-green-600">✅ After login, 3 sample delivered orders will be added automatically!</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginModal;