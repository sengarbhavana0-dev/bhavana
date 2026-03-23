import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Wishlist = () => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [removingId, setRemovingId] = useState(null);
  const [addingToCartId, setAddingToCartId] = useState(null);

  // Load wishlist and check login status
  useEffect(() => {
    checkLoginStatus();
    loadWishlist();
    
    // Listen for login status changes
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

  const loadWishlist = () => {
    const savedWishlist = JSON.parse(localStorage.getItem('freshWishlist')) || [];
    setWishlist(savedWishlist);
  };

  const removeItem = (id) => {
    setRemovingId(id);
    
    setTimeout(() => {
      const updatedWishlist = wishlist.filter(item => item.id !== id);
      setWishlist(updatedWishlist);
      localStorage.setItem('freshWishlist', JSON.stringify(updatedWishlist));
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
      
      // Remove from wishlist
      const updatedWishlist = wishlist.filter(i => i.id !== id);
      setWishlist(updatedWishlist);
      localStorage.setItem('freshWishlist', JSON.stringify(updatedWishlist));
      
      window.dispatchEvent(new Event('cartUpdated'));
      window.dispatchEvent(new Event('wishlistUpdated'));
      setAddingToCartId(null);
    }, 300);
  };

  const categories = [
    { name: 'FISH', icon: 'fa-solid fa-fish', path: '/categories/fish.html' },
    { name: 'MUTTON', icon: 'fa-solid fa-cow', path: '/categories/mutton.html' },
    { name: 'CHICKEN', icon: 'fa-solid fa-drumstick-bite', path: '/categories/chicken.html' },
    { name: 'EGGS', icon: 'fa-solid fa-egg', path: '/categories/eggs.html' },
    { name: 'MARINADES', icon: 'fa-solid fa-utensils', path: '/categories/marinades.html' },
    { name: 'READY TO EAT', icon: 'fa-solid fa-bowl-food', path: '/categories/ready-to-eat.html' }
  ];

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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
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
      {/* Category Bar */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-[#ded9d7] py-[14px] sticky top-0 z-40 shadow-sm"
      >
        <div className="flex justify-center gap-[80px] text-[18px] font-medium flex-wrap px-4">
          {categories.map((category, index) => (
            <motion.a
              key={index}
              href={category.path}
              whileHover={{ scale: 1.1, color: '#dc2626' }}
              className="flex items-center gap-[10px] transition-all duration-300 hover:text-red-600 group"
              onClick={(e) => {
                e.preventDefault();
                navigate(category.path);
              }}
            >
              <i className={`${category.icon} text-red-600 transition-all duration-300 group-hover:rotate-12`}></i>
              {category.name}
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* Breadcrumb */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="px-6 py-4 text-sm text-gray-600"
      >
        <a href="/main.html" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="hover:text-red-600 transition-colors">Home</a>
        <span className="mx-2">{'>'}</span>
        <span className="text-black font-medium">Wishlist</span>
      </motion.div>

      {/* Main Content */}
      <div className="px-6 py-10">
        {wishlist.length === 0 ? (
          // Empty Wishlist State
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-20"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              animate={{ 
                scale: [1, 1.05, 1],
                transition: { repeat: Infinity, duration: 2 }
              }}
              className="inline-block"
            >
              <i className="fa-regular fa-heart text-6xl text-gray-300 mb-4 hover:text-red-300 cursor-pointer transition-all duration-300"></i>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-semibold mb-2 hover:scale-105 transition-transform duration-300"
            >
              Your Wishlist is Empty
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gray-500 mb-6 animate-pulse"
            >
              Save your favourite items here ❤️
            </motion.p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 mx-auto transition-all duration-300 group"
            >
              <i className="fa fa-arrow-right transition-transform duration-300 group-hover:translate-x-2"></i>
              Continue Shopping
            </motion.button>
          </motion.div>
        ) : (
          // Wishlist Items Grid
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 lg:grid-cols-4 gap-6"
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
                  className="bg-white p-4 rounded-lg shadow relative group"
                >
                  {/* Heart Icon */}
                  <motion.div 
                    className="absolute top-2 right-2 z-10"
                    whileHover={{ scale: 1.2, rotate: 12 }}
                  >
                    <i className="fa-solid fa-heart text-red-500 text-xl"></i>
                  </motion.div>
                  
                  {/* Image */}
                  <div className="overflow-hidden rounded-lg mb-3">
                    <motion.img 
                      src={item.image || './images/chicken.jpg'} 
                      alt={item.name}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="h-40 w-full object-cover rounded-lg"
                    />
                  </div>

                  <motion.h3 
                    whileHover={{ color: '#dc2626' }}
                    className="font-semibold transition-colors duration-300"
                  >
                    {item.name}
                  </motion.h3>
                  <p className="text-green-600 font-medium mb-2">₹{item.price}</p>

                  <div className="flex justify-between text-sm">
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 12 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeItem(item.id || index)}
                      className="text-red-500 hover:text-red-700 transition-all duration-300"
                    >
                      <i className="fa-regular fa-trash-can"></i> Remove
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => addToCart(item, item.id || index)}
                      className="text-green-600 hover:text-green-800 transition-all duration-300 group/add"
                    >
                      <i className="fa-solid fa-cart-plus transition-all duration-300 group-hover/add:rotate-12"></i> Add to Cart
                    </motion.button>
                  </div>
                  
                  {/* Stock Status */}
                  <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                    <i className="fa-solid fa-circle-check text-green-500 animate-pulse"></i>
                    In Stock
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;