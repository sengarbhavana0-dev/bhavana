import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import { toast, Toaster } from 'react-hot-toast';
import LocationModal from './LocationModal';
import LoginModal from './LoginModal';
import CartDrawer from './CartDrawer';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [userMobile, setUserMobile] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('NAGPUR');
  const [flyingHeart, setFlyingHeart] = useState(null);
  const [flyingCartItem, setFlyingCartItem] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [hasActiveSubscription, setHasActiveSubscription] = useState(false);
  const [subscriptionDetails, setSubscriptionDetails] = useState(null);
  
  const profileContainerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const wishlistIconRef = useRef(null);
  const mobileWishlistIconRef = useRef(null);
  const cartIconRef = useRef(null);
  const mobileCartIconRef = useRef(null);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Load saved location from localStorage
  useEffect(() => {
    const savedLocation = localStorage.getItem('selectedLocation');
    if (savedLocation) {
      setSelectedLocation(savedLocation.toUpperCase());
    }
  }, []);

  // Check if user has active subscription
  const checkActiveSubscription = () => {
    const subscription = JSON.parse(localStorage.getItem('activeSubscription'));
    if (subscription) {
      const expiryDate = new Date(subscription.expiryDate);
      const today = new Date();
      if (expiryDate > today) {
        setHasActiveSubscription(true);
        setSubscriptionDetails(subscription);
        return true;
      } else {
        localStorage.removeItem('activeSubscription');
        setHasActiveSubscription(false);
        setSubscriptionDetails(null);
        return false;
      }
    }
    setHasActiveSubscription(false);
    setSubscriptionDetails(null);
    return false;
  };

  // Check if user is logged in
  const checkLoginStatus = () => {
    const user = JSON.parse(localStorage.getItem("freshUser"));
    const mobile = localStorage.getItem("userMobile");
    
    if (mobile && user) {
      setIsLoggedIn(true);
      setUserData(user);
      setUserMobile(mobile);
      checkActiveSubscription();
    } else {
      setIsLoggedIn(false);
      setUserData(null);
      setUserMobile(null);
      setHasActiveSubscription(false);
      setSubscriptionDetails(null);
    }
  };

  // Update wishlist count - CHANGED: using 'wishlist' instead of 'freshWishlist'
  const updateWishlistCount = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlistCount(wishlist.length);
  };

  // Update cart count
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("freshCart")) || [];
    setCartCount(cart.length);
  };

  // Function to get wishlist icon position
  const getWishlistIconPosition = () => {
    let wishlistIcon = null;
    
    if (isMobile) {
      wishlistIcon = mobileWishlistIconRef.current || document.querySelector('.mobile-wishlist-icon');
      if (!wishlistIcon) {
        wishlistIcon = document.querySelector('.mobile-wishlist-icon, [data-mobile-wishlist]');
      }
    } else {
      wishlistIcon = wishlistIconRef.current || document.querySelector('.wishlist-icon, [data-wishlist-icon]');
    }
    
    if (wishlistIcon) {
      const rect = wishlistIcon.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      };
    }
    
    if (isMobile) {
      return {
        x: window.innerWidth - 40,
        y: 50
      };
    } else {
      return {
        x: window.innerWidth - 100,
        y: 50
      };
    }
  };

  // Function to get cart icon position
  const getCartIconPosition = () => {
    let cartIcon = null;
    
    if (isMobile) {
      cartIcon = mobileCartIconRef.current || document.querySelector('.mobile-cart-icon');
      if (!cartIcon) {
        cartIcon = document.querySelector('.mobile-cart-icon, [data-mobile-cart]');
      }
    } else {
      cartIcon = cartIconRef.current || document.querySelector('.cart-icon, [data-cart-icon]');
    }
    
    if (cartIcon) {
      const rect = cartIcon.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      };
    }
    
    if (isMobile) {
      return {
        x: window.innerWidth - 20,
        y: 50
      };
    } else {
      return {
        x: window.innerWidth - 60,
        y: 50
      };
    }
  };

  // Listen for flying heart events from product cards
  useEffect(() => {
    const handleFlyingHeart = (event) => {
      const { startX, startY } = event.detail;
      const targetPosition = getWishlistIconPosition();
      
      setFlyingHeart({ 
        x: startX, 
        y: startY, 
        targetX: targetPosition.x,
        targetY: targetPosition.y,
        id: Date.now() 
      });
      
      setTimeout(() => setFlyingHeart(null), 1200);
    };

    window.addEventListener('flyingHeart', handleFlyingHeart);
    return () => window.removeEventListener('flyingHeart', handleFlyingHeart);
  }, [isMobile]);

  // Listen for flying cart item events from product cards
  useEffect(() => {
    const handleFlyingCartItem = (event) => {
      const { startX, startY, productName } = event.detail;
      const targetPosition = getCartIconPosition();
      
      setFlyingCartItem({ 
        x: startX, 
        y: startY, 
        targetX: targetPosition.x,
        targetY: targetPosition.y,
        productName: productName,
        id: Date.now() 
      });
      
      setTimeout(() => setFlyingCartItem(null), 1500);
    };

    window.addEventListener('flyingCartItem', handleFlyingCartItem);
    return () => window.removeEventListener('flyingCartItem', handleFlyingCartItem);
  }, [isMobile]);

  // Listen for storage changes
  useEffect(() => {
    checkLoginStatus();
    updateWishlistCount();
    updateCartCount();

    const handleStorageChange = () => {
      checkLoginStatus();
      updateWishlistCount();
      updateCartCount();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cartUpdated', updateCartCount);
    window.addEventListener('wishlistUpdated', updateWishlistCount);
    window.addEventListener('loginStatusChanged', checkLoginStatus);
    window.addEventListener('subscriptionUpdated', checkActiveSubscription);

    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('navbarReady'));
    }, 100);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', updateCartCount);
      window.removeEventListener('wishlistUpdated', updateWishlistCount);
      window.removeEventListener('loginStatusChanged', checkLoginStatus);
      window.removeEventListener('subscriptionUpdated', checkActiveSubscription);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileContainerRef.current && !profileContainerRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) && !event.target.closest('.hamburger-btn')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Close mobile menu when window resizes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Add bouncing animation to wishlist icon when heart flies into it
  const triggerWishlistBounce = () => {
    const wishlistIcon = isMobile 
      ? mobileWishlistIconRef.current || document.querySelector('.mobile-wishlist-icon')
      : wishlistIconRef.current || document.querySelector('.wishlist-icon');
      
    if (wishlistIcon) {
      wishlistIcon.classList.add('animate-wishlist-bounce');
      setTimeout(() => {
        if (wishlistIcon) {
          wishlistIcon.classList.remove('animate-wishlist-bounce');
        }
      }, 600);
    }
  };

  // Add bouncing animation to cart icon when item flies into it
  const triggerCartBounce = () => {
    const cartIcon = isMobile 
      ? mobileCartIconRef.current || document.querySelector('.mobile-cart-icon')
      : cartIconRef.current || document.querySelector('.cart-icon');
      
    if (cartIcon) {
      cartIcon.classList.add('animate-cart-bounce');
      setTimeout(() => {
        if (cartIcon) {
          cartIcon.classList.remove('animate-cart-bounce');
        }
      }, 600);
    }
  };

  // Listen for wishlist updates to trigger bounce
  useEffect(() => {
    const handleWishlistUpdated = () => {
      triggerWishlistBounce();
    };
    
    window.addEventListener('wishlistUpdated', handleWishlistUpdated);
    return () => window.removeEventListener('wishlistUpdated', handleWishlistUpdated);
  }, [isMobile]);

  // Listen for cart updates to trigger bounce
  useEffect(() => {
    const handleCartUpdated = () => {
      triggerCartBounce();
    };
    
    window.addEventListener('cartUpdated', handleCartUpdated);
    return () => window.removeEventListener('cartUpdated', handleCartUpdated);
  }, [isMobile]);

  // Function to get enquiry count for badge
  const getEnquiryCount = () => {
    const enquiries = JSON.parse(localStorage.getItem('bulkEnquiries')) || [];
    return enquiries.length;
  };

  const enquiryCount = getEnquiryCount();

  // Navigation functions
  const openLocationModal = () => {
    setIsLocationModalOpen(true);
  };

  const closeLocationModal = () => {
    setIsLocationModalOpen(false);
  };

  const handleSelectLocation = (city) => {
    setSelectedLocation(city.toUpperCase());
    localStorage.setItem('selectedLocation', city);
    toast.success(`📍 Location changed to ${city.toUpperCase()}`, {
      icon: '📍',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };

  const openLogin = () => {
    setIsLoginModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const closeLogin = () => {
    setIsLoginModalOpen(false);
  };

  const handleLoginSuccess = (user) => {
    setIsLoggedIn(true);
    setUserData(user);
    setUserMobile(user.mobile);
    setIsLoginModalOpen(false);
    checkActiveSubscription();
    toast.success(`✨ Welcome back, ${user.name?.split(' ')[0] || 'User'}!`, {
      duration: 3000,
      icon: '👋',
    });
  };

  const openCart = () => {
    setIsCartOpen(true);
    setIsMobileMenuOpen(false);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  const openWishlist = () => {
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please login to view your wishlist',
        icon: 'warning',
        confirmButtonColor: '#e73f3f',
        confirmButtonText: 'Login Now',
        showCancelButton: true,
        cancelButtonColor: '#6c757d',
        cancelButtonText: 'Later',
      }).then((result) => {
        if (result.isConfirmed) {
          openLogin();
        }
      });
      return;
    }
    navigate('/wishlist');
    setIsMobileMenuOpen(false);
  };

  const openPartyPlan = () => {
    navigate('/party-plan');
    setIsMobileMenuOpen(false);
  };

  // Bulk Order navigation function
  const openBulkOrder = () => {
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please login to view bulk orders',
        icon: 'warning',
        confirmButtonColor: '#e73f3f',
        confirmButtonText: 'Login Now',
        showCancelButton: true,
        cancelButtonColor: '#6c757d',
        cancelButtonText: 'Later',
      }).then((result) => {
        if (result.isConfirmed) {
          openLogin();
        }
      });
      return;
    }
    navigate('/bulk-order');
    setIsMobileMenuOpen(false);
  };

  // New navigation functions for hamburger menu
  const openEnquiry = () => {
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please login to submit an enquiry',
        icon: 'warning',
        confirmButtonColor: '#e73f3f',
        confirmButtonText: 'Login Now',
        showCancelButton: true,
        cancelButtonColor: '#6c757d',
        cancelButtonText: 'Later',
      }).then((result) => {
        if (result.isConfirmed) {
          openLogin();
        }
      });
      return;
    }
    navigate('/bulk-enquiry-history');
    setIsMobileMenuOpen(false);
  };

  const openHelpSupport = () => {
    navigate('/contact');
    setIsMobileMenuOpen(false);
  };

  const openPrivacyPolicy = () => {
    navigate('/privacy-policy');
    setIsMobileMenuOpen(false);
  };

  // Subscription navigation - Buy/Manage Subscription
  const openSubscription = () => {
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please login to view subscription plans',
        icon: 'warning',
        confirmButtonColor: '#e73f3f',
        confirmButtonText: 'Login Now',
        showCancelButton: true,
        cancelButtonColor: '#6c757d',
        cancelButtonText: 'Later',
      }).then((result) => {
        if (result.isConfirmed) {
          openLogin();
        }
      });
      return;
    }
    
    setIsDropdownOpen(false);
    navigate('/subscription');
    setIsMobileMenuOpen(false);
  };

  const openProfilePage = (e) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please login to view your profile',
        icon: 'warning',
        confirmButtonColor: '#e73f3f',
        confirmButtonText: 'Login Now',
        showCancelButton: true,
        cancelButtonColor: '#6c757d',
        cancelButtonText: 'Later',
      }).then((result) => {
        if (result.isConfirmed) {
          openLogin();
        }
      });
      return;
    }
    
    setIsDropdownOpen(false);
    navigate('/profile');
    setIsMobileMenuOpen(false);
  };

  const openSavedAddresses = () => {
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please login to view your addresses',
        icon: 'warning',
        confirmButtonColor: '#e73f3f',
        confirmButtonText: 'Login Now',
        showCancelButton: true,
        cancelButtonColor: '#6c757d',
        cancelButtonText: 'Later',
      }).then((result) => {
        if (result.isConfirmed) {
          openLogin();
        }
      });
      return;
    }
    
    setIsDropdownOpen(false);
    navigate('/address-book');
    setIsMobileMenuOpen(false);
  };

  // Updated: Link My Orders to My History page
  const viewMyOrders = () => {
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please login to view your orders',
        icon: 'warning',
        confirmButtonColor: '#e73f3f',
        confirmButtonText: 'Login Now',
        showCancelButton: true,
        cancelButtonColor: '#6c757d',
        cancelButtonText: 'Later',
      }).then((result) => {
        if (result.isConfirmed) {
          openLogin();
        }
      });
      return;
    }
    
    setIsDropdownOpen(false);
    navigate('/my-history');
    setIsMobileMenuOpen(false);
  };

  const logoutUser = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will be logged out of your account',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#e73f3f',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, logout',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("freshUser");
        localStorage.removeItem("userMobile");
        setIsLoggedIn(false);
        setUserData(null);
        setUserMobile(null);
        setHasActiveSubscription(false);
        setSubscriptionDetails(null);
        setIsDropdownOpen(false);
        
        window.dispatchEvent(new Event('loginStatusChanged'));
        
        toast.success('🔓 You have been successfully logged out!', {
          duration: 3000,
          icon: '👋',
        });
        
        navigate('/');
        setIsMobileMenuOpen(false);
      }
    });
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Format date for subscription display
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Hamburger animation variants
  const lineVariants = {
    closed: { rotate: 0, y: 0 },
    open: {
      rotate: 45,
      y: 8,
      transition: { duration: 0.3 }
    }
  };

  const line2Variants = {
    closed: { opacity: 1 },
    open: { opacity: 0, transition: { duration: 0.2 } }
  };

  const line3Variants = {
    closed: { rotate: 0, y: 0 },
    open: {
      rotate: -45,
      y: -8,
      transition: { duration: 0.3 }
    }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      x: '-100%',
      transition: { duration: 0.3, ease: 'easeInOut' }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: 'easeInOut' }
    }
  };

  return (
    <>
      {/* Add Toaster for toast notifications */}
      <Toaster 
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      
      {/* Add Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=Space+Grotesk:wght@300..700&family=Outfit:wght@100..900&display=swap" rel="stylesheet" />
      
      <nav className={`sticky top-0 z-50 flex justify-between items-center px-[20px] md:px-[60px] py-[12px] transition-all duration-300 ${
        window.innerWidth < 768 ? 'bg-[#e73f3f] shadow-md' : 'bg-white shadow-sm hover:shadow-md'
      }`}>
        {/* Left Side - Hamburger and Location */}
        <div className="flex items-center gap-[15px] md:gap-[30px]">
          {/* Animated Hamburger Button - Only on mobile */}
          <motion.button
            className="hamburger-btn lg:hidden flex flex-col justify-center items-center w-10 h-10 cursor-pointer relative z-50"
            onClick={toggleMobileMenu}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              variants={lineVariants}
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              className={`w-6 h-0.5 rounded-full mb-1.5 ${window.innerWidth < 768 ? 'bg-white' : 'bg-gray-700'}`}
            />
            <motion.div
              variants={line2Variants}
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              className={`w-6 h-0.5 rounded-full mb-1.5 ${window.innerWidth < 768 ? 'bg-white' : 'bg-gray-700'}`}
            />
            <motion.div
              variants={line3Variants}
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              className={`w-6 h-0.5 rounded-full ${window.innerWidth < 768 ? 'bg-white' : 'bg-gray-700'}`}
            />
          </motion.button>

          {/* Logo - Enhanced with interactive typography */}
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
              setIsMobileMenuOpen(false);
            }}
            className="hidden lg:block text-[26px] font-bold tracking-tight group cursor-pointer no-underline font-space-grotesk"
          >
            <motion.span 
              className="text-red-600 inline-block transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-md group-hover:text-red-500"
              whileHover={{ rotate: -5, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              i
            </motion.span>
            <span className="font-inter font-bold tracking-tight group-hover:text-gray-800 transition-colors duration-300">
              am
            </span>
            <motion.span 
              className="text-green-500 inline-block transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-md group-hover:text-green-600"
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              FRESH
            </motion.span>
          </a>

          {/* Location - Icon only on mobile, with text on desktop */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={openLocationModal}
            className={`flex items-center gap-[6px] border border-dashed px-[10px] md:px-[14px] py-[6px] rounded cursor-pointer text-sm transition-all duration-300 hover:border-green-500 hover:bg-green-50 group ${
              window.innerWidth < 768 
                ? 'border-white/50 bg-white/10 text-white hover:bg-white/20 hover:border-green-300' 
                : 'border-gray-300 bg-gray-50 text-gray-700 hover:border-green-500 hover:bg-green-50'
            }`}
          >
            <i className={`fa-solid fa-location-dot transition-colors duration-300 group-hover:text-green-600 ${
              window.innerWidth < 768 ? 'text-white' : 'text-gray-600'
            }`}></i>
            <span className={`transition-colors duration-300 group-hover:text-green-700 font-outfit font-medium ${
              window.innerWidth < 768 ? 'text-white text-xs ml-1' : 'hidden md:inline text-gray-700'
            }`}>{selectedLocation}</span>
          </motion.div>
        </div>

        {/* Right Side - Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-[28px]">
          {/* Party Plan Button */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openPartyPlan}
            className="px-[24px] py-[8px] bg-gradient-to-r from-green-600 to-green-500 text-white rounded-md font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:from-green-700 hover:to-green-600 active:scale-95 tracking-wide border border-green-600 font-outfit"
          >
            PARTY PLAN
          </motion.button>

          {/* Login/Signup Button (shown when NOT logged in) */}
          {!isLoggedIn && (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openLogin}
              className="text-sm font-semibold bg-gradient-to-r from-red-50 to-red-100 text-red-600 px-5 py-1.5 rounded-md hover:from-red-100 hover:to-red-200 transition-all duration-200 hover:shadow-sm border border-transparent hover:border-red-200 font-inter"
            >
              LOGIN / SIGN UP
            </motion.button>
          )}

          {/* Profile Button (shown when logged in) */}
          {isLoggedIn && (
            <div ref={profileContainerRef} className="relative">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleDropdown}
                className="flex items-center gap-2 text-sm font-semibold bg-gradient-to-r from-red-50 to-red-100 text-red-600 px-4 py-1.5 rounded-md hover:from-red-100 hover:to-red-200 transition-all duration-200 hover:shadow-sm border border-transparent hover:border-red-200 font-inter"
              >
                <i className="fa-regular fa-circle-user text-[16px]"></i>
                <span>{userData?.name?.split(' ')[0] || "User"}</span>
                {hasActiveSubscription && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-1 bg-gradient-to-r from-green-500 to-green-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold shadow-sm"
                  >
                    PRO
                  </motion.span>
                )}
                <i className="fa-solid fa-chevron-down text-[10px] ml-1"></i>
              </motion.button>
              
              {/* Profile Dropdown - Desktop View */}
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-50 border border-gray-100"
                  >
                    <div className="p-4 border-b border-gray-100">
                      <p className="font-bold text-gray-800 font-space-grotesk">
                        Hello, {userData?.name?.split(' ')[0] || "User"}!
                      </p>
                      <p className="text-xs text-gray-500 mt-1 font-inter">{userMobile}</p>
                      {hasActiveSubscription && subscriptionDetails && (
                        <div className="mt-2 text-xs">
                          <p className="text-green-600 font-semibold font-outfit">
                            <i className="fa-solid fa-crown mr-1"></i> Active Subscription
                          </p>
                          <p className="text-gray-500 text-[10px] font-inter">
                            Valid till: {formatDate(subscriptionDetails.expiryDate)}
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="p-2">
                      {/* My Profile */}
                      <motion.a 
                        href="#" 
                        whileHover={{ x: 5 }}
                        onClick={openProfilePage}
                        className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors font-inter"
                      >
                        <i className="fa-regular fa-user mr-3 w-4"></i> My Profile
                      </motion.a>
                      
                      {/* My Orders with Cart Counter */}
                      <motion.a 
                        href="#" 
                        whileHover={{ x: 5 }}
                        onClick={viewMyOrders}
                        className="flex items-center justify-between w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors font-inter"
                      >
                        <span className="flex items-center">
                          <i className="fa-regular fa-clipboard mr-3 w-4"></i> My Orders
                        </span>
                        {cartCount > 0 && (
                          <motion.span 
                            key={cartCount}
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full ml-2 font-bold"
                          >
                            {cartCount}
                          </motion.span>
                        )}
                      </motion.a>
                      
                      {/* Logout button */}
                      <div className="border-t border-gray-100 mt-2 pt-2"></div>
                      
                      <motion.button 
                        whileHover={{ x: 5 }}
                        onClick={logoutUser}
                        className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors mt-1 font-inter"
                      >
                        <i className="fa-solid fa-sign-out-alt mr-3 w-4"></i> Logout
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Wishlist Button with ref - Desktop */}
          {isLoggedIn && (
            <motion.button 
              ref={wishlistIconRef}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openWishlist}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-red-600 transition-all duration-200 wishlist-icon relative"
              data-wishlist-icon="true"
            >
              <div className="relative">
                <i className="fa-regular fa-heart text-[20px] hover:scale-110 transition-transform"></i>
                <motion.span 
                  key={wishlistCount}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="absolute top-[-8px] right-[-10px] bg-red-600 text-white text-[10px] px-[5px] py-[2px] rounded-full font-bold"
                >
                  {wishlistCount}
                </motion.span>
              </div>
              <span className="hidden lg:inline"></span>
            </motion.button>
          )}

          {/* Cart Button with Counter - Opens Cart Drawer */}
          <motion.div 
            ref={cartIconRef}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={openCart}
            className="flex items-center gap-[6px] cursor-pointer group relative cart-icon"
            data-cart-icon="true"
          >
            <div className="relative text-[18px] text-gray-700 group-hover:text-red-600 transition-all duration-300 group-hover:scale-110">
              <i className="fa-solid fa-cart-shopping"></i>
              <motion.span 
                key={cartCount}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="absolute top-[-8px] right-[-10px] bg-red-600 text-white text-[10px] px-[5px] py-[2px] rounded-full transition-all duration-300 group-hover:bg-red-700 group-hover:scale-110 font-bold"
              >
                {cartCount}
              </motion.span>
            </div>
            <span className="text-sm text-gray-700 group-hover:text-red-600 transition-all duration-300 group-hover:font-medium">
            </span>
          </motion.div>
        </div>

        {/* Mobile Right Side - Icons (Cart + Wishlist) */}
        <div className="flex items-center gap-4 lg:hidden">
          {/* Mobile Wishlist Icon */}
          {isLoggedIn && (
            <motion.button 
              ref={mobileWishlistIconRef}
              whileTap={{ scale: 0.95 }}
              onClick={openWishlist}
              className="relative cursor-pointer mobile-wishlist-icon"
              data-mobile-wishlist="true"
            >
              <i className="fa-regular fa-heart text-[20px] text-white"></i>
              <span className="absolute top-[-8px] right-[-10px] bg-white text-[#e73f3f] text-[10px] px-[5px] py-[2px] rounded-full font-bold">
                {wishlistCount}
              </span>
            </motion.button>
          )}
          
          {/* Mobile Cart Icon with Counter - Opens Cart Drawer */}
          <motion.div 
            ref={mobileCartIconRef}
            whileTap={{ scale: 0.95 }}
            onClick={openCart}
            className="relative cursor-pointer mobile-cart-icon"
            data-mobile-cart="true"
          >
            <i className="fa-solid fa-cart-shopping text-[20px] text-white"></i>
            <span className="absolute top-[-8px] right-[-10px] bg-white text-[#e73f3f] text-[10px] px-[5px] py-[2px] rounded-full font-bold">
              {cartCount}
            </span>
          </motion.div>
        </div>
      </nav>

      {/* Flying Heart Animation */}
      <AnimatePresence>
        {flyingHeart && (
          <motion.div
            key={flyingHeart.id}
            initial={{ 
              x: flyingHeart.x - 20, 
              y: flyingHeart.y - 20, 
              scale: 1.2, 
              opacity: 1,
              rotate: 0
            }}
            animate={{ 
              x: flyingHeart.targetX - 20, 
              y: flyingHeart.targetY - 20, 
              scale: 0.2, 
              opacity: 0,
              rotate: 360
            }}
            transition={{ 
              duration: 1.2, 
              ease: [0.4, 0.8, 0.2, 1],
              scale: { duration: 0.9, ease: "easeOut" }
            }}
            className="fixed text-red-500 text-4xl pointer-events-none z-[9999] filter drop-shadow-lg"
            style={{ willChange: 'transform' }}
          >
            ❤️
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flying Cart Item Animation - DARKER, BIGGER, SLOWER */}
      <AnimatePresence>
        {flyingCartItem && (
          <motion.div
            key={flyingCartItem.id}
            initial={{ 
              x: flyingCartItem.x - 20, 
              y: flyingCartItem.y - 20, 
              scale: 1.5, 
              opacity: 1,
              rotate: 0
            }}
            animate={{ 
              x: flyingCartItem.targetX - 20, 
              y: flyingCartItem.targetY - 20, 
              scale: 0.2, 
              opacity: 0,
              rotate: 360
            }}
            transition={{ 
              duration: 1.5, 
              ease: [0.4, 0.8, 0.2, 1],
              scale: { duration: 1.1, ease: "easeOut" }
            }}
            className="fixed text-5xl pointer-events-none z-[9999] filter drop-shadow-2xl"
            style={{ 
              willChange: 'transform',
              color: '#dc2626',
              textShadow: '0 0 10px rgba(0,0,0,0.5)'
            }}
          >
            🛒
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay - Slides from LEFT */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-[999] lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              ref={mobileMenuRef}
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 left-0 w-[280px] h-full bg-white shadow-2xl z-[1000] lg:hidden flex flex-col"
            >
              {/* Mobile Menu Header with clickable logo */}
              <div className="flex justify-between items-center p-5 border-b">
                <a 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-xl font-bold cursor-pointer hover:opacity-80 transition-opacity font-space-grotesk"
                >
                  <span className="text-red-600">i</span>am
                  <span className="text-green-500">FRESH</span>
                </a>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-2xl text-gray-500 hover:text-red-500 transition-colors">
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              {/* Mobile Menu Content */}
              <div className="flex-1 overflow-y-auto p-5 flex flex-col">
                <div className="flex-1">
                  {/* Name/User Info */}
                  {isLoggedIn && (
                    <div className="p-2 mb-2 bg-gradient-to-r from-red-50 to-green-50 rounded-lg border border-gray-100">
                      <p className="font-bold text-gray-800 font-space-grotesk">Hello, {userData?.name?.split(' ')[0] || "User"}!</p>
                      <p className="text-xs text-gray-500 mt-0.5 font-inter">{userMobile}</p>
                      {hasActiveSubscription && subscriptionDetails && (
                        <div className="mt-2 text-xs">
                          <p className="text-green-600 font-semibold font-outfit">
                            <i className="fa-solid fa-crown mr-1"></i> Active Subscription
                          </p>
                          <p className="text-gray-500 text-[10px] font-inter">
                            Valid till: {formatDate(subscriptionDetails.expiryDate)}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* My Profile */}
                  {isLoggedIn ? (
                    <button
                      onClick={openProfilePage}
                      className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition font-medium font-inter"
                    >
                      <i className="fa-regular fa-user mr-3 text-blue-600"></i>
                      My Profile
                    </button>
                  ) : (
                    <button
                      onClick={openLogin}
                      className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition font-medium font-inter"
                    >
                      <i className="fa-regular fa-circle-user mr-3 text-red-600"></i>
                      LOGIN / SIGN UP
                    </button>
                  )}

                  {/* Saved Addresses - Mobile */}
                  {isLoggedIn && (
                    <button
                      onClick={openSavedAddresses}
                      className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition font-inter"
                    >
                      <i className="fa-solid fa-location-dot mr-3 text-green-600"></i>
                      Saved Addresses
                    </button>
                  )}

                  {/* Subscription Link - Mobile */}
                  {isLoggedIn && (
                    <button
                      onClick={openSubscription}
                      className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition flex items-center justify-between font-inter"
                    >
                      <span className="flex items-center">
                        <i className="fa-regular fa-calendar-check mr-3 text-purple-600"></i>
                        Subscription
                      </span>
                      {hasActiveSubscription ? (
                        <span className="bg-gradient-to-r from-green-500 to-green-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">Active</span>
                      ) : (
                        <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">Inactive</span>
                      )}
                    </button>
                  )}

                  {/* My Orders */}
                  {isLoggedIn && (
                    <button
                      onClick={viewMyOrders}
                      className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition flex items-center justify-between font-inter"
                    >
                      <span className="flex items-center">
                        <i className="fa-regular fa-clipboard mr-3 text-orange-600"></i>
                        My Orders
                      </span>
                      {cartCount > 0 && (
                        <motion.span 
                          key={cartCount}
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full font-bold"
                        >
                          {cartCount}
                        </motion.span>
                      )}
                    </button>
                  )}

                  {/* Wishlist */}
                  {isLoggedIn && (
                    <button
                      onClick={openWishlist}
                      className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition flex items-center justify-between font-inter"
                    >
                      <span className="flex items-center">
                        <i className="fa-regular fa-heart mr-3 text-red-500"></i>
                        Wishlist
                      </span>
                      {wishlistCount > 0 && (
                        <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">{wishlistCount}</span>
                      )}
                    </button>
                  )}

                  {/* Party Plan - Mobile */}
                  <button
                    onClick={openPartyPlan}
                    className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition font-medium font-inter"
                  >
                    <i className="fa-solid fa-calendar-check mr-3 text-green-600"></i>
                    Party Plan
                  </button>

                  {/* BULK ORDER - Mobile */}
                  <button
                    onClick={openBulkOrder}
                    className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition font-medium font-inter"
                  >
                    <i className="fa-solid fa-boxes-stacked mr-3 text-indigo-600"></i>
                    Bulk Order
                  </button>

                  {/* Enquiry */}
                  <button
                    onClick={openEnquiry}
                    className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition flex items-center justify-between font-inter"
                  >
                    <span className="flex items-center">
                      <i className="fa-regular fa-file-alt mr-3 text-purple-600"></i>
                      Enquiry
                    </span>
                    {enquiryCount > 0 && (
                      <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                        {enquiryCount}
                      </span>
                    )}
                  </button>

                  {/* Help & Support */}
                  <button
                    onClick={openHelpSupport}
                    className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition font-inter"
                  >
                    <i className="fa-regular fa-circle-question mr-3 text-blue-600"></i>
                    Help & Support
                  </button>

                  {/* Privacy Policy */}
                  <button
                    onClick={openPrivacyPolicy}
                    className="w-full text-left py-2 px-3 mb-1 rounded-lg hover:bg-gray-100 transition font-inter"
                  >
                    <i className="fa-solid fa-shield-heart mr-3 text-gray-600"></i>
                    Privacy Policy
                  </button>
                </div>

                {/* Logout button at bottom of mobile menu */}
                {isLoggedIn && (
                  <button
                    onClick={logoutUser}
                    className="w-full text-left py-2 px-3 mt-auto rounded-lg hover:bg-red-50 transition text-red-600 font-medium border-t border-gray-100 pt-3 font-inter"
                  >
                    <i className="fa-solid fa-sign-out-alt mr-3"></i>
                    Logout
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Location Modal */}
      <LocationModal 
        isOpen={isLocationModalOpen}
        onClose={closeLocationModal}
        onSelectLocation={handleSelectLocation}
      />

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={closeLogin}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={closeCart}
      />

      {/* Add CSS for wishlist and cart bounce animations and font styles */}
      <style>{`
        /* Font imports and styles */
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=Space+Grotesk:wght@300..700&family=Outfit:wght@100..900&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }
        
        .font-space-grotesk {
          font-family: 'Space Grotesk', monospace;
        }
        
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        .font-outfit {
          font-family: 'Outfit', sans-serif;
        }
        
        @keyframes wishlistBounce {
          0% {
            transform: scale(1);
          }
          30% {
            transform: scale(1.3);
          }
          50% {
            transform: scale(1.1);
          }
          70% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
          }
        }
        
        .animate-wishlist-bounce {
          animation: wishlistBounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) !important;
        }

        @keyframes cartBounce {
          0% {
            transform: scale(1);
          }
          30% {
            transform: scale(1.3);
          }
          50% {
            transform: scale(1.1);
          }
          70% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
          }
        }
        
        .animate-cart-bounce {
          animation: cartBounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) !important;
        }
        
        .fa-heart {
          filter: drop-shadow(0 0 4px rgba(239, 68, 68, 0.5));
        }

        .fa-cart-shopping {
          filter: drop-shadow(0 0 2px rgba(34, 197, 94, 0.3));
        }
      `}</style>
    </>
  );
};

export default Navbar;