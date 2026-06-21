import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import LeftSidebar from './LeftSidebar'; 

const Wishlist = () => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [removingId, setRemovingId] = useState(null);
  const [addingToCartId, setAddingToCartId] = useState(null);
  const [categoryBarTop, setCategoryBarTop] = useState(0);
  const [userData, setUserData] = useState({});
  
  const categoryBarRef = useRef(null);
  const scrollContentRef = useRef(null);

  const categories = [
    { name: 'FISH', icon: 'fa-solid fa-fish', path: '/categories/fish' },
    { name: 'MUTTON', icon: 'fa-solid fa-cow', path: '/categories/mutton' },
    { name: 'CHICKEN', icon: 'fa-solid fa-drumstick-bite', path: '/categories/chicken' },
    { name: 'EGGS', icon: 'fa-solid fa-egg', path: '/categories/eggs' },
    { name: 'MARINADES', icon: 'fa-solid fa-utensils', path: '/categories/marinades' },
    { name: 'READY TO EAT', icon: 'fa-solid fa-bowl-food', path: '/categories/ready-to-eat' }
  ];

  // Duplicate categories for seamless infinite scroll
  const infiniteCategories = [...categories, ...categories, ...categories];

  // Auto-scroll category bar continuously for all screen sizes
  useEffect(() => {
    const scrollContainer = categoryBarRef.current;
    const contentContainer = scrollContentRef.current;
    
    if (!scrollContainer || !contentContainer) return;

    let animationId;
    let isHovered = false;
    let scrollSpeed = 0.8;

    const scroll = () => {
      if (!isHovered && scrollContainer) {
        scrollContainer.scrollLeft += scrollSpeed;
        
        const maxScroll = contentContainer.scrollWidth / 3;
        if (scrollContainer.scrollLeft >= maxScroll) {
          scrollContainer.scrollLeft -= maxScroll;
        }
        if (scrollContainer.scrollLeft <= 0) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    const handleMouseEnter = () => {
      isHovered = true;
    };

    const handleMouseLeave = () => {
      isHovered = false;
    };

    scrollContainer.scrollLeft = 0;
    animationId = requestAnimationFrame(scroll);
    
    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
        scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  // Get navbar height for sticky positioning
  useEffect(() => {
    const getNavbarHeight = () => {
      const navbar = document.querySelector('nav');
      if (navbar) {
        const navbarHeight = navbar.offsetHeight;
        setCategoryBarTop(navbarHeight);
      }
    };
    
    getNavbarHeight();
    window.addEventListener('resize', getNavbarHeight);
    
    return () => window.removeEventListener('resize', getNavbarHeight);
  }, []);

  // Load wishlist and check login status
  useEffect(() => {
    checkLoginStatus();
    loadWishlist();
    loadUserData();
    
    window.addEventListener('loginStatusChanged', checkLoginStatus);
    window.addEventListener('wishlistUpdated', loadWishlist);
    
    return () => {
      window.removeEventListener('loginStatusChanged', checkLoginStatus);
      window.removeEventListener('wishlistUpdated', loadWishlist);
    };
  }, []);

  const checkLoginStatus = () => {
    const user = localStorage.getItem('freshUser');
    const mobile = localStorage.getItem('userMobile');
    setIsLoggedIn(!!(mobile && user));
  };

  const loadUserData = () => {
    const user = JSON.parse(localStorage.getItem('freshUser')) || {};
    const mobile = localStorage.getItem('userMobile');
    setUserData({ 
      name: user.name || user.fullName || 'User Name',
      mobile: mobile || user.mobile,
      userId: user.userId || user.id || 'USER' + Math.random().toString(36).substr(2, 9)
    });
  };

  const loadWishlist = () => {
    // UPDATED: Using 'wishlist' instead of 'freshWishlist'
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlist(savedWishlist);
  };

  const removeItem = (id) => {
    setRemovingId(id);
    
    setTimeout(() => {
      const updatedWishlist = wishlist.filter(item => item.id !== id);
      setWishlist(updatedWishlist);
      // UPDATED: Using 'wishlist' instead of 'freshWishlist'
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      window.dispatchEvent(new Event('wishlistUpdated'));
      setRemovingId(null);
    }, 300);
  };

  const addToCart = (item, id) => {
    if (!isLoggedIn) {
      alert('Please login to add items to cart');
      return;
    }
    
    setAddingToCartId(id);
    
    setTimeout(() => {
      const cart = JSON.parse(localStorage.getItem('freshCart')) || [];
      cart.push(item);
      localStorage.setItem('freshCart', JSON.stringify(cart));
      
      const updatedWishlist = wishlist.filter(i => i.id !== id);
      setWishlist(updatedWishlist);
      // UPDATED: Using 'wishlist' instead of 'freshWishlist'
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      
      window.dispatchEvent(new Event('cartUpdated'));
      window.dispatchEvent(new Event('wishlistUpdated'));
      setAddingToCartId(null);
    }, 300);
  };

  const handleCategoryClick = (category, path) => {
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem('freshUser');
    localStorage.removeItem('userMobile');
    window.dispatchEvent(new Event('loginStatusChanged'));
    navigate('/');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5
      }
    }),
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className="bg-gray-100 font-[Inter] min-h-screen">
      {/* Desktop Layout - Sidebar on Left, Content on Right */}
      <div className="hidden lg:flex max-w-7xl mx-auto px-4 py-8 gap-6">
        {/* Left Sidebar Component */}
        <LeftSidebar userData={userData} onLogout={handleLogout} />

        {/* Right Content Area - Wishlist */}
        <div className="flex-1">
          {/* Breadcrumb */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-6 text-sm text-gray-600"
          >
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="hover:text-red-600 transition-colors">Home</a>
            <span className="mx-2">{'>'}</span>
            <span className="text-black font-medium">Wishlist</span>
            <span className="ml-2 text-xs text-gray-500">({wishlist.length} items)</span>
          </motion.div>

          {/* Wishlist Content */}
          {wishlist.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-sm text-center py-12 md:py-20"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                animate={{ 
                  scale: [1, 1.05, 1],
                  transition: { repeat: Infinity, duration: 2 }
                }}
                className="inline-block"
              >
                <i className="fa-regular fa-heart text-5xl md:text-6xl text-gray-300 mb-4 hover:text-red-300 cursor-pointer transition-all duration-300"></i>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl font-semibold mb-2 hover:scale-105 transition-transform duration-300 px-4"
              >
                Your Wishlist is Empty
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-gray-500 mb-6 animate-pulse text-sm md:text-base px-4"
              >
                Save your favourite items here ❤️
              </motion.p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/')}
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-5 md:px-6 py-2.5 md:py-3 rounded-lg flex items-center gap-2 mx-auto transition-all duration-300 group text-sm md:text-base"
              >
                <i className="fa fa-arrow-right transition-transform duration-300 group-hover:translate-x-2"></i>
                Continue Shopping
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
            >
              <AnimatePresence>
                {wishlist.map((item, index) => (
                  <motion.div
                    key={item.id || index}
                    custom={index}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    layout
                    whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                    className="bg-white p-3 md:p-4 rounded-lg shadow relative group"
                  >
                    <motion.div 
                      className="absolute top-2 right-2 z-10"
                      whileHover={{ scale: 1.2, rotate: 12 }}
                    >
                      <i className="fa-solid fa-heart text-red-500 text-lg md:text-xl"></i>
                    </motion.div>
                    
                    <div className="overflow-hidden rounded-lg mb-2 md:mb-3">
                      <motion.img 
                        src={item.image || './images/chicken.jpg'} 
                        alt={item.name}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                        className="h-32 sm:h-36 md:h-40 w-full object-cover rounded-lg"
                      />
                    </div>

                    <motion.h3 
                      whileHover={{ color: '#dc2626' }}
                      className="font-semibold text-sm md:text-base transition-colors duration-300 truncate"
                    >
                      {item.name}
                    </motion.h3>
                    <p className="text-green-600 font-medium text-sm md:text-base mb-2">₹{item.price}</p>

                    <div className="flex justify-between text-xs md:text-sm gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05, rotate: 12 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeItem(item.id || index)}
                        className="text-red-500 hover:text-red-700 transition-all duration-300 flex items-center gap-1"
                      >
                        <i className="fa-regular fa-trash-can text-xs md:text-sm"></i>
                        <span className="hidden sm:inline">Remove</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(item, item.id || index)}
                        className="text-green-600 hover:text-green-800 transition-all duration-300 group/add flex items-center gap-1"
                      >
                        <i className="fa-solid fa-cart-plus text-xs md:text-sm transition-all duration-300 group-hover/add:rotate-12"></i>
                        <span className="hidden sm:inline">Add to Cart</span>
                      </motion.button>
                    </div>
                    
                    <div className="mt-2 text-[10px] md:text-xs text-gray-500 flex items-center gap-1">
                      <i className="fa-solid fa-circle-check text-green-500 animate-pulse text-[8px] md:text-[10px]"></i>
                      <span>In Stock</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden">
        {/* Category Bar - Continuous Auto-Scroll */}
        <motion.section 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#ded9d7] py-[12px] md:py-[14px] sticky z-40 shadow-sm transition-all duration-300 overflow-x-hidden"
          style={{ top: `${categoryBarTop}px` }}
        >
          <div 
            ref={categoryBarRef}
            className="overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
            style={{ scrollBehavior: 'auto' }}
          >
            <div 
              ref={scrollContentRef}
              className="flex gap-[20px] md:gap-[80px] text-[13px] md:text-[18px] font-medium px-4 min-w-max"
            >
              {infiniteCategories.map((category, index) => (
                <motion.button
                  key={`${category.name}-${index}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleCategoryClick(category, category.path);
                  }}
                  className="flex items-center gap-[6px] md:gap-[10px] transition whitespace-nowrap hover:text-red-600"
                >
                  <i className={`${category.icon} text-red-600 text-[12px] md:text-base`}></i>
                  <span className="text-[12px] md:text-[18px]">{category.name}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Breadcrumb */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="px-4 md:px-6 py-3 md:py-4 text-sm text-gray-600"
        >
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="hover:text-red-600 transition-colors">Home</a>
          <span className="mx-2">{'>'}</span>
          <span className="text-black font-medium">Wishlist</span>
          <span className="ml-2 text-xs text-gray-500">({wishlist.length} items)</span>
        </motion.div>

        {/* Main Content */}
        <div className="px-3 sm:px-4 md:px-6 py-6 md:py-10">
          {wishlist.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-12 md:py-20"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                animate={{ 
                  scale: [1, 1.05, 1],
                  transition: { repeat: Infinity, duration: 2 }
                }}
                className="inline-block"
              >
                <i className="fa-regular fa-heart text-5xl md:text-6xl text-gray-300 mb-4 hover:text-red-300 cursor-pointer transition-all duration-300"></i>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl font-semibold mb-2 hover:scale-105 transition-transform duration-300 px-4"
              >
                Your Wishlist is Empty
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-gray-500 mb-6 animate-pulse text-sm md:text-base px-4"
              >
                Save your favourite items here ❤️
              </motion.p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/')}
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-5 md:px-6 py-2.5 md:py-3 rounded-lg flex items-center gap-2 mx-auto transition-all duration-300 group text-sm md:text-base"
              >
                <i className="fa fa-arrow-right transition-transform duration-300 group-hover:translate-x-2"></i>
                Continue Shopping
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
            >
              <AnimatePresence>
                {wishlist.map((item, index) => (
                  <motion.div
                    key={item.id || index}
                    custom={index}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    layout
                    whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                    className="bg-white p-3 md:p-4 rounded-lg shadow relative group"
                  >
                    <motion.div 
                      className="absolute top-2 right-2 z-10"
                      whileHover={{ scale: 1.2, rotate: 12 }}
                    >
                      <i className="fa-solid fa-heart text-red-500 text-lg md:text-xl"></i>
                    </motion.div>
                    
                    <div className="overflow-hidden rounded-lg mb-2 md:mb-3">
                      <motion.img 
                        src={item.image || './images/chicken.jpg'} 
                        alt={item.name}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                        className="h-32 sm:h-36 md:h-40 w-full object-cover rounded-lg"
                      />
                    </div>

                    <motion.h3 
                      whileHover={{ color: '#dc2626' }}
                      className="font-semibold text-sm md:text-base transition-colors duration-300 truncate"
                    >
                      {item.name}
                    </motion.h3>
                    <p className="text-green-600 font-medium text-sm md:text-base mb-2">₹{item.price}</p>

                    <div className="flex justify-between text-xs md:text-sm gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05, rotate: 12 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeItem(item.id || index)}
                        className="text-red-500 hover:text-red-700 transition-all duration-300 flex items-center gap-1"
                      >
                        <i className="fa-regular fa-trash-can text-xs md:text-sm"></i>
                        <span className="hidden sm:inline">Remove</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(item, item.id || index)}
                        className="text-green-600 hover:text-green-800 transition-all duration-300 group/add flex items-center gap-1"
                      >
                        <i className="fa-solid fa-cart-plus text-xs md:text-sm transition-all duration-300 group-hover/add:rotate-12"></i>
                        <span className="hidden sm:inline">Add to Cart</span>
                      </motion.button>
                    </div>
                    
                    <div className="mt-2 text-[10px] md:text-xs text-gray-500 flex items-center gap-1">
                      <i className="fa-solid fa-circle-check text-green-500 animate-pulse text-[8px] md:text-[10px]"></i>
                      <span>In Stock</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default Wishlist;