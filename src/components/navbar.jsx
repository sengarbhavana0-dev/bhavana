import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
  
  const profileContainerRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Load saved location from localStorage
  useEffect(() => {
    const savedLocation = localStorage.getItem('selectedLocation');
    if (savedLocation) {
      setSelectedLocation(savedLocation.toUpperCase());
    }
  }, []);

  // Check if user is logged in
  const checkLoginStatus = () => {
    const user = JSON.parse(localStorage.getItem("freshUser"));
    const mobile = localStorage.getItem("userMobile");
    
    if (mobile && user) {
      setIsLoggedIn(true);
      setUserData(user);
      setUserMobile(mobile);
    } else {
      setIsLoggedIn(false);
      setUserData(null);
      setUserMobile(null);
    }
  };

  // Update wishlist count
  const updateWishlistCount = () => {
    const wishlist = JSON.parse(localStorage.getItem("freshWishlist")) || [];
    setWishlistCount(wishlist.length);
  };

  // Update cart count
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("freshCart")) || [];
    setCartCount(cart.length);
  };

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
    
    // Custom event listeners for cart/wishlist updates
    window.addEventListener('cartUpdated', updateCartCount);
    window.addEventListener('wishlistUpdated', updateWishlistCount);
    window.addEventListener('loginStatusChanged', checkLoginStatus);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', updateCartCount);
      window.removeEventListener('wishlistUpdated', updateWishlistCount);
      window.removeEventListener('loginStatusChanged', checkLoginStatus);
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
      alert("Please login to view wishlist");
      openLogin();
      return;
    }
    navigate('/wishlist');
    setIsMobileMenuOpen(false);
  };

  const openPartyPlan = () => {
    navigate('/party-plan');
    setIsMobileMenuOpen(false);
  };

  const openProfilePage = (e) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      alert("Please login to view your profile");
      openLogin();
      return;
    }
    
    setIsDropdownOpen(false);
    navigate('/profile');
    setIsMobileMenuOpen(false);
  };

  const viewMyOrders = () => {
    if (!isLoggedIn) {
      alert("Please login to view your orders");
      openLogin();
      return;
    }
    
    setIsDropdownOpen(false);
    openCart();
    setIsMobileMenuOpen(false);
    
    setTimeout(() => {
      const cartHeader = document.querySelector('.cart-header h2');
      if (cartHeader) {
        cartHeader.textContent = 'MY ORDERS';
      }
      
      const freeShippingBanner = document.getElementById('freeShippingBanner');
      const addMoreMessage = document.getElementById('addMoreMessage');
      if (freeShippingBanner) freeShippingBanner.style.display = 'none';
      if (addMoreMessage) addMoreMessage.style.display = 'none';
    }, 100);
  };

  const logoutUser = () => {
    localStorage.removeItem("freshUser");
    localStorage.removeItem("userMobile");
    setIsLoggedIn(false);
    setUserData(null);
    setUserMobile(null);
    setIsDropdownOpen(false);
    
    window.dispatchEvent(new Event('loginStatusChanged'));
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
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
      x: '100%',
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
      <nav className="sticky top-0 z-50 flex justify-between items-center px-[20px] md:px-[60px] py-[12px] bg-white shadow-sm hover:shadow-md transition-all duration-300">
        {/* Logo and Location Section */}
        <div className="flex items-center gap-[30px]">
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
              setIsMobileMenuOpen(false);
            }}
            className="text-[24px] font-bold tracking-tight group cursor-pointer no-underline"
          >
            <span className="text-red-600 inline-block transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-md">i</span>
            am
            <span className="text-green-500 inline-block transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-md">FRESH</span>
          </a>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={openLocationModal}
            className="hidden md:flex items-center gap-[6px] border border-dashed border-gray-300 px-[14px] py-[6px] rounded bg-gray-50 cursor-pointer text-sm transition-all duration-300 hover:border-green-500 hover:bg-green-50 group"
          >
            <i className="fa-solid fa-location-dot text-gray-600 transition-colors duration-300 group-hover:text-green-600"></i>
            <span className="text-gray-700 transition-colors duration-300 group-hover:text-green-700">{selectedLocation}</span>
          </motion.div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-[28px]">
          {/* Party Plan Button */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openPartyPlan}
            className="px-[24px] py-[8px] bg-green-600 text-white rounded-md font-medium text-sm transition-all duration-300 hover:bg-green-700 hover:shadow-lg active:bg-green-800 tracking-wide border border-green-600 hover:border-green-700"
          >
            PARTY PLAN
          </motion.button>

          {/* Login/Signup Button (shown when NOT logged in) */}
          {!isLoggedIn && (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openLogin}
              className="text-sm font-medium bg-red-50 text-red-600 px-5 py-1.5 rounded-md hover:bg-red-100 transition-all duration-200 hover:shadow-sm border border-transparent hover:border-red-200"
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
                className="flex items-center gap-2 text-sm font-medium bg-red-50 text-red-600 px-4 py-1.5 rounded-md hover:bg-red-100 transition-all duration-200 hover:shadow-sm border border-transparent hover:border-red-200"
              >
                <i className="fa-regular fa-circle-user text-[16px]"></i>
                <span>{userData?.name?.split(' ')[0] || "User"}</span>
                <i className="fa-solid fa-chevron-down text-[10px] ml-1"></i>
              </motion.button>
              
              {/* Profile Dropdown */}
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
                      <p className="font-semibold text-gray-800">
                        Hello, {userData?.name?.split(' ')[0] || "User"}!
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{userMobile}</p>
                    </div>
                    <div className="p-2">
                      <motion.a 
                        href="#" 
                        whileHover={{ x: 5 }}
                        onClick={openProfilePage}
                        className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors"
                      >
                        <i className="fa-regular fa-user mr-3 w-4"></i> My Profile
                      </motion.a>
                      
                      <motion.a 
                        href="#" 
                        whileHover={{ x: 5 }}
                        onClick={viewMyOrders}
                        className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors"
                      >
                        <i className="fa-regular fa-clipboard mr-3 w-4"></i> My Orders
                      </motion.a>
                      
                      <div className="border-t border-gray-100 my-2"></div>
                      
                      <motion.button 
                        whileHover={{ x: 5 }}
                        onClick={logoutUser}
                        className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      >
                        <i className="fa-solid fa-sign-out-alt mr-3 w-4"></i> Logout
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Wishlist Button (shown when logged in) */}
          {isLoggedIn && (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openWishlist}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-red-600 transition-all duration-200"
            >
              <div className="relative">
                <i className="fa-regular fa-heart text-[20px] hover:scale-110 transition-transform"></i>
                <motion.span 
                  key={wishlistCount}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="absolute top-[-8px] right-[-10px] bg-red-600 text-white text-[10px] px-[5px] py-[2px] rounded-full"
                >
                  {wishlistCount}
                </motion.span>
              </div>
              <span className="hidden lg:inline">WISHLIST</span>
            </motion.button>
          )}

          {/* Cart Button */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={openCart}
            className="flex items-center gap-[6px] cursor-pointer group relative"
          >
            <div className="relative text-[18px] text-gray-700 group-hover:text-red-600 transition-all duration-300 group-hover:scale-110">
              <i className="fa-solid fa-cart-shopping"></i>
              <motion.span 
                key={cartCount}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="absolute top-[-8px] right-[-10px] bg-red-600 text-white text-[10px] px-[5px] py-[2px] rounded-full transition-all duration-300 group-hover:bg-red-700 group-hover:scale-110"
              >
                {cartCount}
              </motion.span>
            </div>
            <span className="text-sm text-gray-700 group-hover:text-red-600 transition-all duration-300 group-hover:font-medium">
              MY CART
            </span>

            {/* Mini Cart Preview on Hover */}
            <div className="absolute top-full right-0 mt-3 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-gray-100 translate-y-2 group-hover:translate-y-0">
              <div className="p-4 text-center">
                <i className="fa-solid fa-cart-shopping text-gray-300 text-3xl mb-2"></i>
                <p className="text-gray-500 text-sm">Your cart is empty</p>
                <p className="text-xs text-gray-400 mt-1">Add items to get started</p>
              </div>
              <div className="border-t border-gray-100 p-3 text-center bg-gray-50">
                <span className="text-xs text-green-600 font-medium flex items-center justify-center gap-1">
                  <i className="fa-solid fa-truck"></i> Free delivery on orders above ₹499
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-4 lg:hidden">
          {/* Mobile Cart Icon */}
          <motion.div 
            whileTap={{ scale: 0.95 }}
            onClick={openCart}
            className="relative cursor-pointer"
          >
            <i className="fa-solid fa-cart-shopping text-[20px] text-gray-700"></i>
            <span className="absolute top-[-8px] right-[-10px] bg-red-600 text-white text-[10px] px-[5px] py-[2px] rounded-full">
              {cartCount}
            </span>
          </motion.div>

          {/* Animated Hamburger Button */}
          <motion.button
            className="hamburger-btn flex flex-col justify-center items-center w-10 h-10 cursor-pointer relative z-50"
            onClick={toggleMobileMenu}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              variants={lineVariants}
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              className="w-6 h-0.5 bg-gray-700 rounded-full mb-1.5"
            />
            <motion.div
              variants={line2Variants}
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              className="w-6 h-0.5 bg-gray-700 rounded-full mb-1.5"
            />
            <motion.div
              variants={line3Variants}
              animate={isMobileMenuOpen ? 'open' : 'closed'}
              className="w-6 h-0.5 bg-gray-700 rounded-full"
            />
          </motion.button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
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
              className="fixed top-0 right-0 w-[280px] h-full bg-white shadow-2xl z-[1000] lg:hidden flex flex-col"
            >
              {/* Mobile Menu Header */}
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-xl font-bold">
                  <span className="text-red-600">i</span>am
                  <span className="text-green-500">FRESH</span>
                </h2>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-2xl text-gray-500">
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              {/* Mobile Menu Content */}
              <div className="flex-1 overflow-y-auto p-5">
                {/* Location */}
                <div 
                  onClick={() => {
                    openLocationModal();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 p-3 mb-4 border border-dashed border-gray-300 rounded-lg bg-gray-50 cursor-pointer"
                >
                  <i className="fa-solid fa-location-dot text-green-600"></i>
                  <span className="text-gray-700">{selectedLocation}</span>
                </div>

                {/* Party Plan */}
                <button
                  onClick={openPartyPlan}
                  className="w-full text-left py-3 px-3 mb-2 rounded-lg hover:bg-gray-100 transition font-medium"
                >
                  <i className="fa-solid fa-calendar-check mr-3 text-green-600"></i>
                  PARTY PLAN
                </button>

                {/* Login/Signup or Profile */}
                {!isLoggedIn ? (
                  <button
                    onClick={openLogin}
                    className="w-full text-left py-3 px-3 mb-2 rounded-lg hover:bg-gray-100 transition font-medium"
                  >
                    <i className="fa-regular fa-circle-user mr-3 text-red-600"></i>
                    LOGIN / SIGN UP
                  </button>
                ) : (
                  <>
                    <div className="p-3 mb-2 bg-red-50 rounded-lg">
                      <p className="font-semibold">Hello, {userData?.name?.split(' ')[0] || "User"}!</p>
                      <p className="text-xs text-gray-500 mt-1">{userMobile}</p>
                    </div>
                    <button
                      onClick={openProfilePage}
                      className="w-full text-left py-3 px-3 mb-2 rounded-lg hover:bg-gray-100 transition"
                    >
                      <i className="fa-regular fa-user mr-3 text-gray-600"></i>
                      My Profile
                    </button>
                    <button
                      onClick={viewMyOrders}
                      className="w-full text-left py-3 px-3 mb-2 rounded-lg hover:bg-gray-100 transition"
                    >
                      <i className="fa-regular fa-clipboard mr-3 text-gray-600"></i>
                      My Orders
                    </button>
                    <button
                      onClick={logoutUser}
                      className="w-full text-left py-3 px-3 mb-2 rounded-lg hover:bg-red-50 transition text-red-600"
                    >
                      <i className="fa-solid fa-sign-out-alt mr-3"></i>
                      Logout
                    </button>
                  </>
                )}

                {/* Wishlist (if logged in) */}
                {isLoggedIn && (
                  <button
                    onClick={openWishlist}
                    className="w-full text-left py-3 px-3 mb-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    <i className="fa-regular fa-heart mr-3 text-red-500"></i>
                    WISHLIST 
                    {wishlistCount > 0 && (
                      <span className="ml-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">{wishlistCount}</span>
                    )}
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
    </>
  );
};

export default Navbar;