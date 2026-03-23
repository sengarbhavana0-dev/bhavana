import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const CartDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [showFreeShippingPopup, setShowFreeShippingPopup] = useState(false);
  const [previousSubtotal, setPreviousSubtotal] = useState(0);
  const drawerRef = useRef(null);
  let popupTimeoutRef = useRef(null);

  const FREE_SHIPPING_THRESHOLD = 2000;

  // Load cart from localStorage
  useEffect(() => {
    loadCart();
    
    // Listen for cart updates
    window.addEventListener('cartUpdated', loadCart);
    
    return () => {
      window.removeEventListener('cartUpdated', loadCart);
      if (popupTimeoutRef.current) {
        clearTimeout(popupTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (cart.length > 0) {
      calculateTotals();
    }
  }, [cart]);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('freshCart')) || [];
    setCart(savedCart);
    calculateTotals(savedCart);
  };

  const calculateTotals = (cartData = cart) => {
    const newSubtotal = cartData.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setSubtotal(newSubtotal);
    setTotalAmount(newSubtotal);
    
    // Check for free shipping threshold
    if (previousSubtotal < FREE_SHIPPING_THRESHOLD && newSubtotal >= FREE_SHIPPING_THRESHOLD) {
      showFreeShippingPopupModal();
    }
    setPreviousSubtotal(newSubtotal);
  };

  const showFreeShippingPopupModal = () => {
    setShowFreeShippingPopup(true);
    
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current);
    }
    popupTimeoutRef.current = setTimeout(() => {
      setShowFreeShippingPopup(false);
    }, 5000);
  };

  const closePopup = () => {
    setShowFreeShippingPopup(false);
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current);
    }
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    const updatedCart = cart.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem('freshCart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
    calculateTotals(updatedCart);
  };

  const removeItem = (itemId) => {
    const updatedCart = cart.filter(item => item.id !== itemId);
    setCart(updatedCart);
    localStorage.setItem('freshCart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
    calculateTotals(updatedCart);
  };

  const checkout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }
    alert(`Proceeding to checkout\nTotal Amount: ₹${totalAmount}`);
    // Add navigation to checkout page
  };

  const goToCategories = () => {
    onClose();
    
    // Check if we're on the home page
    const currentPath = window.location.pathname;
    if (currentPath === '/' || currentPath === '/main' || currentPath === '/main.html') {
      // Scroll to categories section
      setTimeout(() => {
        const categoriesSection = document.getElementById('categories-section');
        if (categoriesSection) {
          categoriesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          // Fallback: scroll to categories section by class
          const categoriesElement = document.querySelector('.categories-section');
          if (categoriesElement) {
            categoriesElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }, 300);
    } else {
      // Navigate to home page and then scroll to categories
      navigate('/');
      setTimeout(() => {
        const categoriesSection = document.getElementById('categories-section');
        if (categoriesSection) {
          categoriesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          const categoriesElement = document.querySelector('.categories-section');
          if (categoriesElement) {
            categoriesElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }, 500);
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      fish: '🐟',
      mutton: '🐑',
      chicken: '🍗',
      eggs: '🥚',
      marinades: '🍲',
      ready_to_eat: '🍱'
    };
    return icons[category?.toLowerCase()] || '🛒';
  };

  const getCategoryClass = (category) => {
    const classes = {
      fish: 'fish',
      mutton: 'mutton',
      chicken: 'chicken',
      eggs: 'eggs',
      marinades: 'marinades',
      ready_to_eat: 'readytoeat'
    };
    return classes[category?.toLowerCase()] || 'other';
  };

  // Group items by category
  const groupedItems = cart.reduce((groups, item) => {
    const category = item.category || 'Other';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {});

  const remainingForFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  const drawerVariants = {
    hidden: { x: '100%' },
    visible: { 
      x: 0,
      transition: { type: 'spring', damping: 25, stiffness: 200 }
    },
    exit: { 
      x: '100%',
      transition: { duration: 0.3 }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const popupVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { type: 'spring', damping: 20 }
    },
    exit: { 
      opacity: 0, 
      scale: 0.9, 
      y: 20,
      transition: { duration: 0.2 }
    }
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black/40 z-[9999]"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={drawerRef}
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 w-full max-w-[400px] h-full bg-white shadow-2xl flex flex-col z-[10000]"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-[20px] py-[15px] border-b bg-white sticky top-0 z-10">
              <h2 className="font-semibold text-[20px]">YOUR CART</h2>
              <motion.button
                whileHover={{ scale: 1.1, color: '#dc2626' }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="text-[24px] hover:text-red-600 transition"
              >
                <i className="fa-solid fa-xmark"></i>
              </motion.button>
            </div>

            {/* Free Shipping Banner */}
            {isFreeShipping ? (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-green-400 to-green-500 px-[20px] py-[12px] border-b"
              >
                <p className="text-[13px] text-white flex items-center justify-center gap-2 font-medium">
                  <i className="fa-solid fa-circle-check text-white text-lg"></i>
                  <span className="flex items-center gap-1">
                    <i className="fa-solid fa-truck-fast animate-bounce"></i>
                    FREE SHIPPING UNLOCKED! 
                    <i className="fa-solid fa-star text-yellow-300 animate-spin-slow"></i>
                  </span>
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-orange-400 to-orange-500 px-[20px] py-[12px]"
              >
                <p className="text-[13px] text-white text-center font-medium flex items-center justify-center gap-2">
                  <i className="fa-solid fa-cart-plus animate-pulse"></i>
                  <span>Add ₹{remainingForFreeShipping} more for</span>
                  <span className="bg-yellow-300 text-orange-700 px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1">
                    <i className="fa-solid fa-truck"></i>
                    FREE SHIPPING
                  </span>
                </p>
              </motion.div>
            )}

            {/* Items Container */}
            <div 
              id="cartItemsContainer"
              className="flex-1 overflow-y-auto px-[20px] py-[15px]"
              style={{ scrollbarWidth: 'thin', scrollbarColor: '#f97316 #f1f1f1' }}
            >
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <i className="fa-solid fa-cart-shopping text-gray-300 text-7xl mb-4"></i>
                  <h3 className="text-[20px] font-semibold text-gray-700 mb-2">Your cart is empty</h3>
                  <p className="text-gray-500 text-sm mb-6">Looks like you haven't added anything yet</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={goToCategories}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2"
                  >
                    <i className="fa-solid fa-shop"></i>
                    START SHOPPING
                    <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition"></i>
                  </motion.button>
                </div>
              ) : (
                Object.entries(groupedItems).map(([category, items]) => (
                  <div key={category}>
                    <div 
                      className={`category-header ${getCategoryClass(category)} flex items-center gap-2 text-white font-bold text-[13px] my-3 px-5 py-2 -mx-5`}
                      style={{ backgroundColor: '#f97316' }}
                    >
                      <span>{getCategoryIcon(category)}</span>
                      {category.toUpperCase()}
                    </div>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="cart-item flex gap-3 mb-4 pb-3 border-b border-dashed border-gray-200 items-center"
                      >
                        <img 
                          src={item.image || '/images/chicken.jpg'} 
                          alt={item.name}
                          className="w-[60px] h-[60px] object-cover rounded-lg flex-shrink-0"
                        />
                        <div className="cart-item-info flex-1 min-w-0">
                          <h4 className="cart-item-name text-sm font-semibold text-gray-800 truncate">{item.name}</h4>
                          <p className="cart-item-cost-line text-xs text-green-600">
                            ₹{item.price} × {item.quantity || 1}
                          </p>
                        </div>
                        <div className="cart-item-actions flex items-center gap-3 flex-shrink-0">
                          <div className="quantity-selector flex items-center gap-1 border border-gray-200 rounded-md px-2 py-1 bg-gray-50">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                              className="quantity-btn text-gray-600 hover:text-orange-500 font-bold px-1"
                            >
                              -
                            </motion.button>
                            <span className="quantity-value min-w-[20px] text-center text-xs font-medium">{item.quantity || 1}</span>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                              className="quantity-btn text-gray-600 hover:text-orange-500 font-bold px-1"
                            >
                              +
                            </motion.button>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1, color: '#b91c1c' }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeItem(item.id)}
                            className="cart-item-remove text-red-500 hover:bg-red-50 p-1 rounded-md"
                          >
                            <i className="fa-regular fa-trash-can"></i>
                          </motion.button>
                          <span className="item-total font-bold text-sm text-orange-500 min-w-[50px] text-right">
                            ₹{((item.price * (item.quantity || 1))).toFixed(2)}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-t bg-gray-50 sticky bottom-0"
              >
                <div className="p-[20px]">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600 font-medium">Subtotal</span>
                    <span id="cartSubtotal" className="font-bold text-gray-900 text-lg">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-gray-500 mb-4 flex items-center gap-2">
                    <i className="fa-solid fa-truck"></i>
                    <span>Free shipping on orders above ₹{FREE_SHIPPING_THRESHOLD}</span>
                  </div>
                  <div className="border-t border-gray-200 my-3"></div>
                  <div className="flex items-center justify-between gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={checkout}
                      className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-[14px] rounded-lg font-semibold transition text-[14px] relative overflow-hidden group"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        <i className="fa-solid fa-bolt"></i>
                        CHECKOUT
                        <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition"></i>
                      </span>
                    </motion.button>
                    <div className="flex flex-col items-end">
                      <span className="text-gray-500 text-xs">Total Amount</span>
                      <span id="cartTotalAmount" className="font-bold text-[24px] text-gray-900">₹{totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Free Shipping Celebration Popup */}
      <AnimatePresence>
        {showFreeShippingPopup && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-[10001]"
            onClick={closePopup}
          >
            <motion.div
              variants={popupVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 max-w-[350px] relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Confetti Animation */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-4"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: -20,
                      background: ['#ffd700', '#ff6b6b', '#4ecdc4', '#ffe66d', '#c084fc'][Math.floor(Math.random() * 5)]
                    }}
                    animate={{
                      y: [0, 400],
                      rotate: [0, 720],
                      opacity: [1, 0]
                    }}
                    transition={{
                      duration: 3,
                      delay: Math.random() * 2,
                      repeat: Infinity
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10 text-center text-white">
                <div className="celebration-icon flex justify-center gap-4 mb-5">
                  <motion.i 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="fa-solid fa-truck-fast text-4xl"
                  ></motion.i>
                  <motion.i 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                    className="fa-solid fa-gift text-4xl"
                  ></motion.i>
                  <motion.i 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                    className="fa-solid fa-party-horn text-4xl"
                  ></motion.i>
                </div>
                
                <h3 className="popup-title text-2xl font-bold mb-4 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  🎉 FREE SHIPPING UNLOCKED! 🎉
                </h3>
                
                <p className="popup-message text-base mb-5">
                  Congratulations! Your order qualifies for <span className="highlight bg-yellow-300 text-gray-800 px-2 py-1 rounded-full font-bold inline-block">FREE DELIVERY</span>
                </p>
                
                <div className="shipping-badge bg-white/20 p-3 rounded-full mb-5 flex items-center justify-center gap-3 backdrop-blur-sm">
                  <i className="fa-solid fa-check-circle"></i>
                  <span>₹0 Shipping Cost</span>
                </div>
                
                <div className="progress-complete h-2 bg-white/20 rounded-full mb-5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1 }}
                    className="progress-bar-complete h-full bg-gradient-to-r from-yellow-300 to-orange-400 rounded-full"
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={closePopup}
                  className="celebrate-btn bg-white text-purple-600 px-8 py-3 rounded-full font-bold flex items-center justify-center gap-2 mx-auto"
                >
                  <i className="fa-regular fa-face-smile"></i>
                  YAY! Celebrate
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        /* Custom scrollbar styling */
        #cartItemsContainer::-webkit-scrollbar {
          width: 5px;
        }
        
        #cartItemsContainer::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        
        #cartItemsContainer::-webkit-scrollbar-thumb {
          background: #f97316;
          border-radius: 10px;
        }
        
        /* Category header icons */
        .category-header.fish::before,
        .category-header.mutton::before,
        .category-header.chicken::before,
        .category-header.eggs::before,
        .category-header.marinades::before,
        .category-header.readytoeat::before,
        .category-header.other::before {
          display: none;
        }
        
        /* Animation classes */
        .animate-bounce {
          animation: bounce 1s ease infinite;
        }
        
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        
        .animate-pulse {
          animation: pulse 2s ease infinite;
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </>
  );
};

export default CartDrawer;