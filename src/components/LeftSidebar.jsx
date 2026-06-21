import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const LeftSidebar = ({ userData, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  
  // State for counters to force re-renders
  const [wishlistCount, setWishlistCount] = useState(0);
  const [orderCounts, setOrderCounts] = useState({ all: 3, delivered: 3, processing: 0, cancelled: 0 });
  const [bulkOrderCount, setBulkOrderCount] = useState(7); // Changed from 0 to 7
  const [enquiryStats, setEnquiryStats] = useState({ total: 0, pending: 0, processing: 0, confirmed: 0 });

  // Get current user's mobile number
  const getUserMobile = () => {
    return localStorage.getItem('userMobile') || userData?.mobile || '';
  };
 
  const getUserOrders = () => {
    const allOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
    const userMobile = getUserMobile();
     
    if (userMobile) {
      const filteredOrders = allOrders.filter(order => order.userMobile === userMobile);
      return filteredOrders;
    }
    return [];
  };
 
  const updateOrderCounts = () => {
    const userOrders = getUserOrders();
    let deliveredCount = userOrders.filter(order => order.status === 'delivered').length;
    const processingCount = userOrders.filter(order => order.status === 'processing' || order.status === 'pending').length;
    const cancelledCount = userOrders.filter(order => order.status === 'cancelled').length;
    let allCount = userOrders.length;
     
    if (allCount === 0) {
      allCount = 3;
      deliveredCount = 3;
    }
    
    setOrderCounts({
      all: allCount,
      delivered: deliveredCount,
      processing: processingCount || 0,
      cancelled: cancelledCount || 0
    });
  };
 
  const updateWishlistCount = () => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlistCount(wishlist.length || 0);
  };
 
  const updateBulkOrderCount = () => {
    const bulkOrders = JSON.parse(localStorage.getItem('bulkOrders')) || [];
    setBulkOrderCount(bulkOrders.length || 7); // Changed from 0 to 7 - shows 7 if no orders, otherwise shows actual count
  };
 
  const updateEnquiryStats = () => {
    const enquiries = JSON.parse(localStorage.getItem('bulkEnquiries')) || [];
    setEnquiryStats({
      total: enquiries.length || 0,
      pending: enquiries.filter(e => e.status === 'pending').length || 0,
      processing: enquiries.filter(e => e.status === 'processing').length || 0,
      confirmed: enquiries.filter(e => e.status === 'confirmed').length || 0
    });
  };
 
  const updateAllCounters = () => {
    updateWishlistCount();
    updateOrderCounts();
    updateBulkOrderCount();
    updateEnquiryStats();
  };
 
  useEffect(() => { 
    updateAllCounters();
     
    const handleWishlistUpdate = () => {
      updateWishlistCount();
    }; 

    const handleCartUpdate = () => {
      // Optional: update cart related counts if needed
    };
     
    const handleOrderUpdate = () => {
      updateOrderCounts();
    };
     
    const handleEnquiryUpdate = () => {
      updateEnquiryStats();
    };
     
    const handleLoginStatusChange = () => {
      updateAllCounters();
    };
     
    window.addEventListener('wishlistUpdated', handleWishlistUpdate);
    window.addEventListener('cartUpdated', handleCartUpdate);
    window.addEventListener('orderUpdated', handleOrderUpdate);
    window.addEventListener('enquiryUpdated', handleEnquiryUpdate);
    window.addEventListener('loginStatusChanged', handleLoginStatusChange);
     
    const handleStorageChange = (e) => {
      if (e.key === 'wishlist') {
        updateWishlistCount();
      } else if (e.key === 'freshOrders') {
        updateOrderCounts();
      } else if (e.key === 'bulkEnquiries') {
        updateEnquiryStats();
      } else if (e.key === 'userMobile') {
        updateAllCounters();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    
    return () => {
      window.removeEventListener('wishlistUpdated', handleWishlistUpdate);
      window.removeEventListener('cartUpdated', handleCartUpdate);
      window.removeEventListener('orderUpdated', handleOrderUpdate);
      window.removeEventListener('enquiryUpdated', handleEnquiryUpdate);
      window.removeEventListener('loginStatusChanged', handleLoginStatusChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  
  useEffect(() => {
    updateAllCounters();
  }, [userData?.mobile]);
 
  const navigationLinks = [
    { name: 'My Profile', icon: 'fa-regular fa-user', path: '/profile' },
    { name: 'My Orders', icon: 'fa-regular fa-clipboard', path: '/orders', hasDropdown: true, count: orderCounts.all || 3 },
    { name: 'Saved Addresses', icon: 'fa-solid fa-location-dot', path: '/address-book' },
    { name: 'Wishlist', icon: 'fa-regular fa-heart', path: '/wishlist', count: wishlistCount || 0 },
    { name: 'Subscription', icon: 'fa-regular fa-calendar-check', path: '/subscription' },
    { name: 'Enquiry', icon: 'fa-solid fa-file-alt', path: '/bulk-enquiry-history', count: enquiryStats.total || 0 },
    { name: 'Bulk Order', icon: 'fa-solid fa-cart-shopping', path: '/bulk-order/BULK-2024-001', count: bulkOrderCount || 7 },
    { name: 'Help & Support', icon: 'fa-regular fa-circle-question', path: '/contact' },
    { name: 'Privacy Policy', icon: 'fa-solid fa-shield-heart', path: '/privacy-policy' }
  ];
 
  const orderOptions = [
    { name: 'All Orders', path: '/orders?filter=all', icon: 'fa-solid fa-list', count: orderCounts.all || 3 },
    { name: 'Delivered Orders', path: '/orders?filter=delivered', icon: 'fa-solid fa-circle-check', count: orderCounts.delivered || 3 },
    { name: 'Processing Orders', path: '/orders?filter=processing', icon: 'fa-solid fa-gear', count: orderCounts.processing || 0 },
    { name: 'Cancelled Orders', path: '/orders?filter=cancelled', icon: 'fa-solid fa-circle-xmark', count: orderCounts.cancelled || 0 }
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavigation = (path, linkName) => {
    navigate(path);
    scrollToTop();
  };

  const handleOrderOptionClick = (path) => {
    navigate(path);
    setIsOrdersOpen(false);
    scrollToTop();
  };

  const handleLogout = () => {
    onLogout();
    scrollToTop();
  };

  const isActive = (path, linkName) => {
    if (linkName === 'Enquiry' && location.pathname === '/bulk-enquiry-history') {
      return true;
    }
    if (linkName === 'Bulk Order' && location.pathname.startsWith('/bulk-order/')) {
      return true;
    }
    if (linkName === 'Help & Support' && location.pathname === '/contact') {
      return true;
    }
    if (linkName === 'Privacy Policy' && location.pathname === '/privacy-policy') {
      return true;
    }
    
    if (linkName === 'My Orders' && location.pathname === '/orders') {
      return true;
    }
    
    return path === location.pathname;
  };

  const isOrderOptionActive = (path) => {
    const urlParams = new URLSearchParams(location.search);
    const filter = urlParams.get('filter');
    
    if (path.includes('filter=all') && (!filter || filter === 'all')) return true;
    if (path.includes('filter=delivered') && filter === 'delivered') return true;
    if (path.includes('filter=processing') && filter === 'processing') return true;
    if (path.includes('filter=cancelled') && filter === 'cancelled') return true;
    return false;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-80 bg-white rounded-xl shadow-sm h-fit sticky top-24"
    >
      {/* User Summary Card */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center">
            <span className="text-xl font-bold text-white">
              {userData.name ? userData.name.charAt(0).toUpperCase() : 'U'}
            </span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-800">{userData.name || 'User Name'}</h3>
            <p className="text-xs text-gray-500 mt-0.5">+91 {userData.mobile || '9876543210'}</p>
            {userData.userId && (
              <p className="text-xs text-gray-400 mt-0.5 font-mono">
                ID: {userData.userId.slice(-10)}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="p-3">
        {navigationLinks.map((link) => (
          <div key={link.name}>
            <motion.button
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (link.hasDropdown) {
                  setIsOrdersOpen(!isOrdersOpen);
                } else {
                  handleNavigation(link.path, link.name);
                }
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 mb-1 ${
                isActive(link.path, link.name) 
                  // ? 'bg-green-50 text-green-700 border-l-4 border-green-600'  
                  // : 'text-gray-700 hover:bg-gray-50 hover:text-green-600'  
                  ? 'bg-red-50 text-red-700 border-l-4 border-red-600'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-red-600'
              }`}
            >
              <i className={`${link.icon} text-lg w-5`}></i>
              <span className="font-medium text-sm flex-1 text-left">
                {link.name}
              </span>

              {/* Counter Badge - ALL IN GREEN COLOR */}
              {link.count !== undefined && (
                <span className="text-xs px-2 py-0.5 rounded-full ml-auto min-w-[20px] text-center font-bold bg-green-500 text-white">
                  {link.count}
                </span>
              )}

              {link.name === 'My Orders' && (
                <i className={`fa-solid fa-chevron-${isOrdersOpen ? 'down' : 'right'} ml-2 text-xs text-gray-400 transition-transform duration-200`}></i>
              )}

              {link.name === 'Help & Support' && (
                <i className="fa-solid fa-headset ml-2 text-xs text-gray-400"></i>
              )}

              {link.name === 'Privacy Policy' && (
                <i className="fa-solid fa-lock ml-2 text-xs text-gray-400"></i>
              )}
            </motion.button>

            {/* Dropdown for My Orders */}
            {link.hasDropdown && (
              <AnimatePresence>
                {isOrdersOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="ml-8 mt-1 space-y-1 overflow-hidden"
                  >
                    {orderOptions.map((option) => (
                      <motion.button
                        key={option.name}
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleOrderOptionClick(option.path)}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 text-sm ${
                          isOrderOptionActive(option.path)
                            ? 'bg-red-50 text-red-700 border-l-2 border-red-600'
                            // ? 'bg-green-50 text-green-700 border-l-2 border-green-600' // GREEN VERSION (COMMENTED)
                            : 'text-gray-600 hover:bg-gray-50 hover:text-red-600'
                            // : 'text-gray-600 hover:bg-gray-50 hover:text-green-600' // GREEN VERSION (COMMENTED)
                        }`}
                      >
                        <i className={`${option.icon} text-base w-4`}></i>
                        <span className="font-medium flex-1 text-left">{option.name}</span>
                        {/* Dropdown counters also in GREEN */}
                        <span className="text-xs px-2 py-0.5 rounded-full min-w-[20px] text-center font-bold bg-green-500 text-white">
                          {option.count}
                        </span>
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <div className="p-3 border-t border-gray-100 mt-2">
        <motion.button
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-200"
        >
          <i className="fa-solid fa-arrow-right-from-bracket text-lg w-5"></i>
          <span className="font-medium text-sm">Logout</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default LeftSidebar;