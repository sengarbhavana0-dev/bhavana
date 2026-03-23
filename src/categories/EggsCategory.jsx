import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CitiesAndSearches from '../components/CitiesAndSearches';

const EggsCategory = () => {
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState({ title: '', message: '' });
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [categoryBarTop, setCategoryBarTop] = useState(0);

  const products = [
    {
      id: 'eggs_classic_1',
      name: 'Classic Eggs',
      price: 108,
      weight: 'Net Wt. 1.00 Dozen',
      category: 'classic',
      image: 'https://iamfresh.in/resources/assets/image/product/09112021061100.jpg'
    },
    {
      id: 'eggs_country_2',
      name: 'Country Chicken Eggs',
      price: 324,
      weight: 'Net Wt. 1.00 Dozen',
      category: 'country',
      image: 'https://iamfresh.in/resources/assets/image/product/09112021061100.jpg'
    }
  ];

  const categories = [
    { name: 'FISH', icon: 'fa-solid fa-fish', path: '/categories/fish', active: false },
    { name: 'MUTTON', icon: 'fa-solid fa-cow', path: '/categories/mutton', active: false },
    { name: 'CHICKEN', icon: 'fa-solid fa-drumstick-bite', path: '/categories/chicken', active: false },
    { name: 'EGGS', icon: 'fa-solid fa-egg', path: '/categories/eggs', active: true },
    { name: 'MARINADES', icon: 'fa-solid fa-utensils', path: '/categories/marinades', active: false },
    { name: 'READY TO EAT', icon: 'fa-solid fa-bowl-food', path: '/categories/ready-to-eat', active: false }
  ];

  const faqs = [
    {
      q: 'Where do I get my eggs online?',
      a: 'Our eggs are fresh and packaged in hygienic conditions. They are sourced from poultry farms where the animals are given natural feed and therefore the eggs are of superior quality and free from harmful chemicals.'
    }
  ];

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

  // Load cart and wishlist from localStorage
  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem('freshWishlist')) || [];
    setWishlist(savedWishlist);
    
    const savedCart = JSON.parse(localStorage.getItem('freshCart')) || [];
    setCart(savedCart);
  }, []);

  const showToastMessage = (title, message) => {
    setToastMessage({ title, message });
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const addToCart = (event, product) => {
    event.stopPropagation();
    
    const exists = cart.some(item => item.id === product.id);
    if (exists) {
      const updatedCart = cart.map(item =>
        item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      );
      setCart(updatedCart);
      localStorage.setItem('freshCart', JSON.stringify(updatedCart));
    } else {
      const newCart = [...cart, { ...product, quantity: 1 }];
      setCart(newCart);
      localStorage.setItem('freshCart', JSON.stringify(newCart));
    }
    
    showToastMessage('Added to Cart! 🛒', `${product.name} added to cart`);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const addToWishlist = (event, product) => {
    event.stopPropagation();
    
    const exists = wishlist.some(item => item.id === product.id);
    if (exists) {
      const newWishlist = wishlist.filter(item => item.id !== product.id);
      setWishlist(newWishlist);
      localStorage.setItem('freshWishlist', JSON.stringify(newWishlist));
      showToastMessage('Removed from Wishlist!', `${product.name} removed`);
    } else {
      const newWishlist = [...wishlist, { ...product, quantity: 1 }];
      setWishlist(newWishlist);
      localStorage.setItem('freshWishlist', JSON.stringify(newWishlist));
      showToastMessage('Added to Wishlist! ❤️', `${product.name} added successfully`);
    }
    
    window.dispatchEvent(new Event('wishlistUpdated'));
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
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
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const toastVariants = {
    hidden: { x: 400, opacity: 0 },
    visible: { x: 0, opacity: 1 },
    exit: { x: 400, opacity: 0 }
  };

  return (
    <div className="bg-gray-100 text-gray-800 font-['Inter'] min-h-screen">
      {/* Category Bar - Sticky with dynamic top position */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-[#ded9d7] py-[14px] sticky z-40 shadow-sm transition-all duration-300"
        style={{ top: `${categoryBarTop}px` }}
      >
        <div className="flex justify-center gap-[80px] text-[18px] font-medium flex-wrap px-4">
          {categories.map((category, index) => (
            <motion.a
              key={index}
              href="#"
              whileHover={{ scale: 1.05 }}
              onClick={(e) => {
                e.preventDefault();
                navigate(category.path);
              }}
              className={`flex items-center gap-[10px] transition ${
                category.active ? 'text-red-600 font-bold' : 'hover:text-red-600'
              }`}
            >
              <i className={`${category.icon} text-red-600`}></i>
              {category.name}
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* Banner */}
      <motion.img
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        src="https://iamfresh.in/uploads/banner/15022022064332.jpg"
        alt="Eggs Banner"
        className="w-full h-[380px] object-cover"
      />

      {/* Products Section */}
      <section className="px-[80px] py-[60px]">
        <div className="flex justify-between items-center mb-[30px]">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[24px] font-semibold"
          >
            Fresh Eggs
          </motion.h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
              className="bg-white rounded-lg shadow-md overflow-hidden product-card"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[220px] w-full object-cover"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => addToWishlist(e, product)}
                  className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all ${
                    isInWishlist(product.id) ? 'bg-red-500' : 'bg-white'
                  }`}
                >
                  <i className={`fa-regular fa-heart ${isInWishlist(product.id) ? 'text-white' : 'text-red-500'}`}></i>
                </motion.button>
              </div>
              <div className="p-[15px]">
                <h3 className="font-medium text-lg line-clamp-2 min-h-[56px]">{product.name}</h3>
                <p className="text-gray-500 text-[13px]">{product.weight}</p>
                <p className="text-[20px] font-semibold mt-[10px] text-green-600">₹ {product.price}</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => addToCart(e, product)}
                  className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition add-to-cart-btn"
                >
                  ADD TO CART
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* About Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-[80px] py-[50px] bg-white"
      >
        <h2 className="text-[24px] font-semibold mb-[15px]">About iamfresh Eggs</h2>
        <p className="text-gray-700 leading-[28px]">
          Our eggs are fresh and packaged in hygienic conditions. They are sourced from poultry farms where the animals
          are given natural feed and therefore the eggs are of superior quality and free from harmful chemicals.
          Each egg is carefully selected to ensure the highest quality standards for our customers.
        </p>
      </motion.section>

      {/* FAQ Section */}
      <section className="px-[80px] py-[60px]">
        <h2 className="text-[24px] font-semibold mb-[20px]">FAQs</h2>
        <div className="space-y-[20px]">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <p className="font-semibold">Q: {faq.q}</p>
              <p className="text-gray-600 mt-[6px] leading-[26px]">Ans: {faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cities and Searches Section */}
      <CitiesAndSearches />

      {/* Toast Message */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            variants={toastVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'spring', damping: 20 }}
            className="fixed top-5 right-5 bg-white rounded-lg shadow-xl z-[10000] flex items-center gap-3 p-4 min-w-[300px] border-l-4 border-red-500"
          >
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-heart text-red-500 text-xl"></i>
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-800 text-base">{toastMessage.title}</div>
              <div className="text-sm text-gray-500 mt-0.5">{toastMessage.message}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EggsCategory;