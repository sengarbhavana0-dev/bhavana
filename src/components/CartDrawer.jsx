import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const CartDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [showFreeShippingPopup, setShowFreeShippingPopup] = useState(false);
  const [previousSubtotal, setPreviousSubtotal] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkProduct, setBulkProduct] = useState(null);
  const drawerRef = useRef(null);
  let popupTimeoutRef = useRef(null);
  
  // Track if popup has been shown in this SESSION
  const [hasShownPopup, setHasShownPopup] = useState(() => {
    const popupShown = sessionStorage.getItem('freeShippingPopupShown');
    return popupShown === 'true';
  });

  const FREE_SHIPPING_THRESHOLD = 2000;

  // Define category order with proper matching - REMOVED OTHER
  const CATEGORY_ORDER = [
    { key: 'fish', display: 'FISH', icon: '' },
    { key: 'mutton', display: 'MUTTON', icon: '' },
    { key: 'chicken', display: 'CHICKEN', icon: '' },
    { key: 'eggs', display: 'EGGS', icon: '' },
    { key: 'marinades', display: 'MARINADES', icon: '' },
    { key: 'ready_to_eat', display: 'READY TO EAT', icon: '' }
  ];

  // Function to get the original weight display
  const getOriginalWeight = (item) => {
    return item.weight || 'Net Wt: 500 Gm';
  };

  // Check login status
  const checkLoginStatus = () => {
    const user = JSON.parse(localStorage.getItem("freshUser"));
    const mobile = localStorage.getItem("userMobile");
    setIsLoggedIn(!!(mobile && user));
  };

  // Load cart from localStorage
  useEffect(() => {
    loadCart();
    checkLoginStatus();
    
    window.addEventListener('cartUpdated', loadCart);
    window.addEventListener('loginStatusChanged', checkLoginStatus);
    
    return () => {
      window.removeEventListener('cartUpdated', loadCart);
      window.removeEventListener('loginStatusChanged', checkLoginStatus);
      if (popupTimeoutRef.current) {
        clearTimeout(popupTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (cart.length > 0) {
      calculateTotals();
    } else {
      // Reset totals when cart is empty
      setSubtotal(0);
      setTotalAmount(0);
      setPreviousSubtotal(0);
    }
  }, [cart]);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('freshCart')) || [];
    const cartWithCategories = savedCart.map(item => ({
      ...item,
      category: item.category || 'other'
    }));
    setCart(cartWithCategories);
    
    if (cartWithCategories.length === 0) {
      // Reset totals if cart is empty
      setSubtotal(0);
      setTotalAmount(0);
      setPreviousSubtotal(0);
    } else {
      calculateTotals(cartWithCategories);
    }
  };

  const calculateTotals = (cartData = cart) => {
    if (cartData.length === 0) {
      setSubtotal(0);
      setTotalAmount(0);
      return;
    }
    
    const newSubtotal = cartData.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setSubtotal(newSubtotal);
    setTotalAmount(newSubtotal);
    
    const wasBelowThreshold = previousSubtotal < FREE_SHIPPING_THRESHOLD;
    const isNowAboveThreshold = newSubtotal >= FREE_SHIPPING_THRESHOLD;
    
    if (wasBelowThreshold && isNowAboveThreshold && !hasShownPopup && newSubtotal > 0 && previousSubtotal !== 0) {
      showFreeShippingPopupModal();
      setHasShownPopup(true);
      sessionStorage.setItem('freeShippingPopupShown', 'true');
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

  // Clear All Cart Function - NO ALERTS, just toast notification
  const clearAllCart = () => {
    if (cart.length === 0) return;
    
    setCart([]);
    localStorage.setItem('freshCart', JSON.stringify([]));
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Reset all states
    setSubtotal(0);
    setTotalAmount(0);
    setPreviousSubtotal(0);
    setHasShownPopup(false);
    sessionStorage.removeItem('freeShippingPopupShown');
    
    // Show toast notification
    toast.success('Cart cleared successfully!', {
      icon: '🗑️',
      duration: 2000,
      style: {
        background: '#333',
        color: '#fff',
      },
    });
  };

  // Updated updateQuantity function with bulk modal check
  const updateQuantity = (item, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(item.id);
      return;
    }
    
    // Check if quantity reaches 10 or more for bulk enquiry (when increasing)
    if (newQuantity >= 10 && newQuantity > (item.quantity || 1)) {
      setBulkProduct(item);
      setShowBulkModal(true);
      return;
    }
    
    const updatedCart = cart.map(cartItem => 
      cartItem.id === item.id ? { ...cartItem, quantity: newQuantity } : cartItem
    );
    setCart(updatedCart);
    localStorage.setItem('freshCart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
    
    if (updatedCart.length === 0) {
      setSubtotal(0);
      setTotalAmount(0);
      setPreviousSubtotal(0);
    } else {
      calculateTotals(updatedCart);
    }
    
    // Show toast notification
    toast.success(`Quantity updated to ${newQuantity}!`, {
      icon: '🛒',
      duration: 1500,
      style: {
        background: '#333',
        color: '#fff',
      },
    });
  };

  const removeItem = (itemId) => {
    const updatedCart = cart.filter(item => item.id !== itemId);
    setCart(updatedCart);
    localStorage.setItem('freshCart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Show toast notification
    toast.error('Item removed from cart!', {
      icon: '❌',
      duration: 1500,
      style: {
        background: '#333',
        color: '#fff',
      },
    });
    
    if (updatedCart.length === 0) {
      setHasShownPopup(false);
      sessionStorage.removeItem('freeShippingPopupShown');
      setSubtotal(0);
      setTotalAmount(0);
      setPreviousSubtotal(0);
    } else {
      calculateTotals(updatedCart);
    }
  };

  const handleBulkEnquiry = () => {
    setShowBulkModal(false);
    onClose();
    navigate('/bulk-enquiry', { state: { product: bulkProduct } });
  };

  const closeBulkModal = () => {
    setShowBulkModal(false);
    setBulkProduct(null);
  };

  const checkout = () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty!', {
        icon: '🛒',
        duration: 2000,
      });
      return;
    }
    
    if (!isLoggedIn) {
      toast.error('Please login to proceed to checkout!', {
        icon: '🔒',
        duration: 2000,
      });
      onClose();
      window.dispatchEvent(new CustomEvent('openLoginModal'));
      return;
    }
    
    onClose();
    navigate('/checkout');
    
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }, 100);
  };

  const goToCategories = () => {
    onClose();
    
    const currentPath = window.location.pathname;
    if (currentPath === '/' || currentPath === '/main' || currentPath === '/main.html') {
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
      }, 300);
    } else {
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
      fish: '',
      mutton: '',
      chicken: '',
      eggs: '',
      marinades: '',
      ready_to_eat: '',
      other: ''
    };
    return icons[category?.toLowerCase()] || '🛒';
  };

  const getCategoryDisplayName = (category) => {
    const displayNames = {
      fish: 'FISH',
      mutton: 'MUTTON',
      chicken: 'CHICKEN',
      eggs: 'EGGS',
      marinades: 'MARINADES',
      ready_to_eat: 'READY TO EAT'
      // REMOVED 'other' category
    };
    return displayNames[category?.toLowerCase()] || category?.toUpperCase() || '';
  };

  const getSortedCartItems = () => {
    const groups = {};
    
    cart.forEach(item => {
      const category = item.category || 'other';
      const normalizedCategory = category.toLowerCase();
      
      // Skip items with 'other' category
      if (normalizedCategory === 'other') {
        return;
      }
      
      if (!groups[normalizedCategory]) {
        groups[normalizedCategory] = [];
      }
      groups[normalizedCategory].push(item);
    });

    const existingCategories = Object.keys(groups);
    const sortedCategories = [];
    
    CATEGORY_ORDER.forEach(order => {
      if (existingCategories.includes(order.key)) {
        sortedCategories.push(order.key);
      }
    });
    
    // Only include categories that are in CATEGORY_ORDER
    // Remove any categories not in the predefined list
    
    return sortedCategories.map(category => ({
      category: category,
      displayName: getCategoryDisplayName(category),
      icon: getCategoryIcon(category),
      items: groups[category]
    }));
  };

  const remainingForFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const sortedCartItems = getSortedCartItems();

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
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      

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

      {/* Cart Drawer - Edge to Edge */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={drawerRef}
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 w-full max-w-[380px] h-full bg-white shadow-2xl flex flex-col z-[10000]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {/* Header - Edge to Edge with Clear All Button */}
            <div className="flex justify-between items-center px-4 py-3 border-b bg-white sticky top-0 z-10">
              <h2 className="font-semibold text-lg" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>YOUR CART</h2>
              <div className="flex items-center gap-2">
                {/* Small Clear All Button - Only show if cart has items */}
                {cart.length > 0 && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={clearAllCart}
                    className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1 px-2 py-1 rounded-md hover:bg-red-50 transition-colors"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                    title="Clear all items"
                  >
                    <i className="fa-regular fa-trash-can text-sm"></i>
                    <span className="text-xs font-medium">Clear All</span>
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.1, color: '#dc2626' }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="text-2xl hover:text-red-600 transition"
                >
                  <i className="fa-solid fa-xmark"></i>
                </motion.button>
              </div>
            </div>

            {/* Free Shipping Banner - Only show if cart has items */}
            {cart.length > 0 && (
              isFreeShipping ? (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-green-400 to-green-500 px-4 py-2 border-b"
                >
                  <p className="text-xs text-white flex items-center justify-center gap-2 font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    <i className="fa-solid fa-circle-check text-white"></i>
                    <span className="flex items-center gap-1">
                      <i className="fa-solid fa-truck-fast"></i>
                      FREE SHIPPING UNLOCKED!
                      <i className="fa-solid fa-star text-yellow-300"></i>
                    </span>
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-orange-400 to-orange-500 px-4 py-2"
                >
                  <p className="text-xs text-white text-center font-medium flex items-center justify-center gap-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    <i className="fa-solid fa-cart-plus"></i>
                    <span>Add ₹{remainingForFreeShipping} more for</span>
                    <span className="bg-yellow-300 text-orange-700 px-1.5 py-0.5 rounded-full text-[10px] font-bold" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>
                      FREE SHIPPING
                    </span>
                  </p>
                </motion.div>
              )
            )}

            {/* Items Container */}
            <div 
              id="cartItemsContainer"
              className="flex-1 overflow-y-auto"
              style={{ scrollbarWidth: 'thin', scrollbarColor: '#f97316 #f1f1f1' }}
            >
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                  <i className="fa-solid fa-cart-shopping text-gray-300 text-6xl mb-4"></i>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>Your cart is empty</h3>
                  <p className="text-gray-500 text-sm mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>Looks like you haven't added anything yet</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={goToCategories}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold transition flex items-center gap-2 text-sm"
                    style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                  >
                    <i className="fa-solid fa-shop"></i>
                    START SHOPPING
                    <i className="fa-solid fa-arrow-right"></i>
                  </motion.button>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {sortedCartItems.map((categoryData, categoryIndex) => (
                    <div key={categoryData.category}>
                      {/* Category Header */}
                      <div 
                        className={`flex items-center justify-between text-white font-bold text-xs px-4 py-2 sticky top-0 z-5 ${
                          categoryIndex === 0 ? 'mt-2' : ''
                        }`}
                        style={{ backgroundColor: '#f97316' }}
                      >
                        <span className="text-sm uppercase tracking-wide font-semibold" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}>{categoryData.displayName}</span>
                        <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full" style={{ fontFamily: "'Poppins', sans-serif" }}>
                          {categoryData.items.length}
                        </span>
                      </div>
                      
                      {/* Category Items */}
                      {categoryData.items.map((item) => (
                        <div
                          key={item.id}
                          className="px-4 py-3 hover:bg-gray-50 transition-colors"
                        >
                          {/* Top Row: Image and Product Info */}
                          <div className="flex gap-3">
                            <div className="flex-shrink-0">
                              <img 
                                src={item.image || '/images/placeholder.jpg'} 
                                alt={item.name}
                                className="w-14 h-14 object-cover rounded-lg"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = '/images/placeholder.jpg';
                                }}
                              />
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-2" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>{item.name}</h4>
                              <p className="text-xs text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>₹{item.price} per {item.unit || 'kg'}</p>
                              {/* Net Weight below per kg */}
                              <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                                {getOriginalWeight(item)}
                              </p>
                            </div>
                          </div>
                          
                          {/* Bottom Row: Delete Button, Quantity, and Price in one line */}
                          <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => removeItem(item.id)}
                              className="text-red-500 text-xs hover:text-red-700 flex items-center gap-1"
                              style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                              <i className="fa-regular fa-trash-can text-xs"></i>
                              <span>Remove</span>
                            </motion.button>
                            
                            {/* Updated Quantity Controls - Same as FishCategory */}
                            <div className="flex items-center gap-2 bg-green-600 rounded-md px-2 py-1">
                              <button
                                onClick={() => updateQuantity(item, (item.quantity || 1) - 1)}
                                className="text-white font-bold text-base w-6 h-6 flex items-center justify-center hover:bg-green-700 rounded transition-colors"
                                style={{ fontFamily: "'Montserrat', sans-serif" }}
                              >
                                −
                              </button>
                              <span className="text-white text-sm font-semibold min-w-[30px] text-center" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>
                                {item.quantity || 1}
                              </span>
                              <button
                                onClick={() => updateQuantity(item, (item.quantity || 1) + 1)}
                                className="text-white font-bold text-base w-6 h-6 flex items-center justify-center hover:bg-green-700 rounded transition-colors"
                                style={{ fontFamily: "'Montserrat', sans-serif" }}
                              >
                                +
                              </button>
                            </div>
                            
                            <span className="font-bold text-sm text-orange-600" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>
                              ₹{((item.price * (item.quantity || 1))).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer - Only show if cart has items */}
            {cart.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-t bg-white sticky bottom-0 shadow-lg"
              >
                <div className="px-4 py-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Subtotal</span>
                    <span className="font-bold text-gray-900 text-lg" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-gray-500 mb-3 flex items-center gap-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <i className="fa-solid fa-truck"></i>
                    <span>Free shipping on orders above ₹{FREE_SHIPPING_THRESHOLD}</span>
                  </div>
                  <div className="border-t border-gray-200 my-2"></div>
                  
                  <div className="flex items-center justify-between gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={checkout}
                      className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 rounded-lg font-semibold transition text-sm shadow-md"
                      style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}
                    >
                      <span className="flex items-center justify-center gap-2">
                        <i className="fa-solid fa-bolt"></i>
                        CHECKOUT
                        <i className="fa-solid fa-arrow-right"></i>
                      </span>
                    </motion.button>
                    <div className="text-right">
                      <span className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Total</span>
                      <span className="font-bold text-xl text-orange-600" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>₹{totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                  {!isLoggedIn && (
                    <p className="text-xs text-gray-500 text-center mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                      <i className="fa-regular fa-circle-user mr-1"></i>
                      Please login to proceed to checkout
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bulk Enquiry Modal - Same as FishCategory */}
      <AnimatePresence>
        {showBulkModal && bulkProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[10001]"
              onClick={closeBulkModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white rounded-2xl shadow-2xl z-[10002] overflow-hidden"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="fa-solid fa-truck-fast text-white text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Bulk Enquiry</h3>
                    <p className="text-orange-100 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>Get special pricing for bulk orders</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="bg-orange-50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-600 mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>You're ordering 10+ units of:</p>
                  <p className="font-semibold text-gray-800" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>{bulkProduct.name}</p>
                  <p className="text-green-600 font-medium mt-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>₹{bulkProduct.price} per {bulkProduct.unit || 'kg'}</p>
                </div>
                
                <p className="text-gray-600 text-sm mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                  For bulk orders of 10 or more units, we offer special discounted pricing and dedicated support. 
                  Please fill out the bulk enquiry form to get the best rates.
                </p>
                
                <div className="flex gap-3">
                  <button
                    onClick={closeBulkModal}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition font-medium"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleBulkEnquiry}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition font-medium shadow-md"
                    style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                  >
                    Continue to Enquiry
                  </button>
                </div>
              </div>
            </motion.div>
          </>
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
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-[10003]"
            onClick={closePopup}
          >
            <motion.div
              variants={popupVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 max-w-[300px] relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Confetti Animation */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-3"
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
                <div className="flex justify-center gap-3 mb-4">
                  <motion.i 
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="fa-solid fa-truck-fast text-3xl"
                  ></motion.i>
                  <motion.i 
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                    className="fa-solid fa-gift text-3xl"
                  ></motion.i>
                  <motion.i 
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                    className="fa-solid fa-party-horn text-3xl"
                  ></motion.i>
                </div>
                
                <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', serif" }}>
                  🎉 FREE SHIPPING UNLOCKED! 🎉
                </h3>
                
                <p className="text-sm mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Congratulations! Your order qualifies for <span className="bg-yellow-300 text-gray-800 px-1.5 py-0.5 rounded-full text-xs font-bold inline-block" style={{ fontFamily: "'Montserrat', sans-serif" }}>FREE DELIVERY</span>
                </p>
                
                <div className="bg-white/20 p-2 rounded-full mb-4 flex items-center justify-center gap-2 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <i className="fa-solid fa-check-circle"></i>
                  <span>₹0 Shipping Cost</span>
                </div>
                
                <div className="h-1.5 bg-white/20 rounded-full mb-4 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-yellow-300 to-orange-400 rounded-full"
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={closePopup}
                  className="bg-white text-purple-600 px-6 py-2 rounded-full font-bold flex items-center justify-center gap-2 text-sm mx-auto"
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}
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
        /* Font families */
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        .font-poppins {
          font-family: 'Poppins', sans-serif;
        }
        
        .font-montserrat {
          font-family: 'Montserrat', sans-serif;
        }
        
        .font-playfair {
          font-family: 'Playfair Display', serif;
        }
        
        /* Custom scrollbar styling */
        #cartItemsContainer::-webkit-scrollbar {
          width: 4px;
        }
        
        #cartItemsContainer::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        #cartItemsContainer::-webkit-scrollbar-thumb {
          background: #f97316;
          borderRadius: 4px;
        }
        
        /* Line clamp for text */
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        /* Animation classes */
        .animate-bounce {
          animation: bounce 1s ease infinite;
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </>
  );
};

export default CartDrawer;