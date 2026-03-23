import React, { useState, useEffect, useRef } from 'react';

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [showNameField, setShowNameField] = useState(false);
  const [showOtpSection, setShowOtpSection] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const modalRef = useRef(null);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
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
      setMessage('');
      setMessageType('');
    }
  }, [isOpen]);

  const checkMobileLength = () => {
    if (mobile.length === 10) {
      return true;
    }
    return false;
  };

  const sendOtp = () => {
    if (!mobile || mobile.length !== 10) {
      setMessage('Please enter a valid 10-digit mobile number');
      setMessageType('error');
      setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 3000);
      return;
    }

    // Check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem('freshUsers')) || [];
    const existingUser = users.find(u => u.mobile === mobile);

    if (existingUser) {
      // Existing user - no name field needed
      setShowNameField(false);
    } else {
      // New user - show name field
      setShowNameField(true);
    }

    setShowOtpSection(true);
    setMessage('OTP sent successfully! Demo OTP: 123456');
    setMessageType('success');
    
    // Clear message after 3 seconds
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 3000);
  };

  const verifyOtp = () => {
    if (!otp || otp.length !== 6) {
      setMessage('Please enter a valid 6-digit OTP');
      setMessageType('error');
      setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 3000);
      return;
    }

    // Demo OTP check - in production, verify with backend
    if (otp !== '123456') {
      setMessage('Invalid OTP. Please try again.');
      setMessageType('error');
      setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 3000);
      return;
    }

    // Check if user exists
    const users = JSON.parse(localStorage.getItem('freshUsers')) || [];
    let existingUser = users.find(u => u.mobile === mobile);

    if (!existingUser) {
      // New user - check if name is provided
      if (!name || name.trim() === '') {
        setMessage('Please enter your name');
        setMessageType('error');
        setTimeout(() => {
          setMessage('');
          setMessageType('');
        }, 3000);
        return;
      }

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

    // Dispatch login event
    window.dispatchEvent(new Event('loginStatusChanged'));

    // Show success message
    setMessage('Login successful!');
    setMessageType('success');
    
    setTimeout(() => {
      setMessage('');
      setMessageType('');
      onLoginSuccess && onLoginSuccess(existingUser);
      onClose();
    }, 1500);
  };

  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    setMobile(value);
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
    setOtp(value);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[999] flex items-center justify-center">
      <div 
        ref={modalRef}
        className="bg-white w-[380px] rounded-xl shadow-2xl p-6 relative"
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
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-green-500"
          />
        </div>

        {/* NAME Field (shown only for new users) */}
        {showNameField && (
          <div className="mb-4">
            <input 
              id="nameInput"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-green-500"
            />
          </div>
        )}

        {/* OTP Section */}
        {showOtpSection && (
          <div className="mb-4">
            <input 
              id="otpInput"
              type="text"
              maxLength="6"
              value={otp}
              onChange={handleOtpChange}
              placeholder="Enter OTP"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-green-500 mb-3"
            />
            <button 
              onClick={verifyOtp}
              className="w-full bg-green-500 text-white py-2 rounded-md font-medium hover:bg-green-600 transition"
            >
              Verify OTP
            </button>
          </div>
        )}

        {/* GET OTP Button (hidden when OTP section is shown) */}
        {!showOtpSection && (
          <button 
            onClick={sendOtp}
            className="w-full bg-green-500 text-white py-2 rounded-md font-medium hover:bg-green-600 transition"
          >
            Get OTP
          </button>
        )}

        {/* Message Display */}
        {message && (
          <div className={`text-center text-sm mt-3 p-2 rounded ${
            messageType === 'error' 
              ? 'bg-red-50 text-red-600' 
              : 'bg-green-50 text-green-600'
          }`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginModal;