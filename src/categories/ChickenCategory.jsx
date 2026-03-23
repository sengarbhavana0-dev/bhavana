import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CitiesAndSearches from '../components/CitiesAndSearches';

const ChickenCategory = () => {
  const navigate = useNavigate();
  const [filterSidebarOpen, setFilterSidebarOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState(['all']);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState({ title: '', message: '' });
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [categoryBarTop, setCategoryBarTop] = useState(0);

  const products = [
    {
      id: 'chicken_liver_1',
      name: 'Chicken Liver Chockrail',
      price: 150,
      weight: 'Net Wt. 500 Gm',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_gizzard_2',
      name: 'Chicken Gizzard Cockrail',
      price: 180,
      weight: 'Net Wt. 500 Gm',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_curry_pieces_3',
      name: 'Chicken Curry Pieces Without Skin',
      price: 150,
      weight: 'Net Wt. 500 Gm',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_breast_boneless_4',
      name: 'Chicken Breast Boneless Without Skin',
      price: 200,
      weight: 'Net Wt. 500 Gm',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_thigh_boneless_5',
      name: 'Chicken Thigh Boneless Without Skin',
      price: 250,
      weight: 'Net Wt. 500 Gm',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_small_boneless_6',
      name: 'Chicken Small Boneless',
      price: 200,
      weight: 'Net Wt. 500 Gm',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_minced_7',
      name: 'Chicken Minced',
      price: 200,
      weight: 'Net Wt. 500 Gm',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_hole_leygon_8',
      name: 'Hole Leygon',
      price: 250,
      weight: 'Net Wt. 650 Gm',
      category: 'leygon',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_hole_cockerel_9',
      name: 'Hole Cockerel',
      price: 330,
      weight: 'Net Wt. 600 Gm',
      category: 'cockerel',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_lollipop_10',
      name: 'Chicken Lollipop',
      price: 340,
      weight: 'Net Wt. 1 Kg',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_curry_cut_11',
      name: 'Chicken Curry Cut',
      price: 280,
      weight: 'Net Wt. 1 Kg',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    },
    {
      id: 'chicken_drumstick_12',
      name: 'Chicken Drumstick',
      price: 220,
      weight: 'Net Wt. 500 Gm',
      category: 'broiler',
      image: 'https://iamfresh.in/resources/assets/image/product/13112021010801.jfif'
    }
  ];

  const categories = [
    { name: 'FISH', icon: 'fa-solid fa-fish', path: '/categories/fish', active: false },
    { name: 'MUTTON', icon: 'fa-solid fa-cow', path: '/categories/mutton', active: false },
    { name: 'CHICKEN', icon: 'fa-solid fa-drumstick-bite', path: '/categories/chicken', active: true },
    { name: 'EGGS', icon: 'fa-solid fa-egg', path: '/categories/eggs', active: false },
    { name: 'MARINADES', icon: 'fa-solid fa-utensils', path: '/categories/marinades', active: false },
    { name: 'READY TO EAT', icon: 'fa-solid fa-bowl-food', path: '/categories/ready-to-eat', active: false }
  ];

  const filterOptions = [
    { value: 'all', label: 'All' },
    { value: 'broiler', label: 'Broiler' },
    { value: 'cockerel', label: 'Cockerel' },
    { value: 'leygon', label: 'Leygon' },
    { value: 'country', label: 'Country' }
  ];

  const faqs = [
    {
      q: 'Why should I choose iamfresh chicken?',
      a: 'Our chicken is handpicked and free from antibiotic residue ensuring the best taste and quality. We maintain strict hygiene standards throughout processing.'
    },
    {
      q: 'How long can I store chicken in the refrigerator?',
      a: 'Fresh chicken can be stored for 2–3 days in a refrigerator at 0-4°C. For longer storage, freeze immediately and consume within 3 months.'
    },
    {
      q: 'At what temperature must chicken be stored?',
      a: 'Chicken should be stored between 0 to 5°C in the refrigerator. Our delivery maintains this temperature throughout transit.'
    },
    {
      q: 'Is your chicken hormone-free?',
      a: 'Yes, all our chicken is completely hormone-free and naturally raised, ensuring healthy and tasty meat for your family.'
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

  const toggleFilter = (filterValue) => {
    if (filterValue === 'all') {
      setActiveFilters(['all']);
    } else {
      setActiveFilters(prev => {
        const newFilters = prev.includes(filterValue)
          ? prev.filter(f => f !== filterValue)
          : [...prev.filter(f => f !== 'all'), filterValue];
        return newFilters.length === 0 ? ['all'] : newFilters;
      });
    }
  };

  const filteredProducts = activeFilters.includes('all')
    ? products
    : products.filter(p => activeFilters.includes(p.category));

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

  const sidebarVariants = {
    hidden: { x: -320 },
    visible: { x: 0 },
    exit: { x: -320 }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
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
        alt="Chicken Banner"
        className="w-full h-[380px] object-cover"
      />

      {/* Filter Sidebar */}
      <AnimatePresence>
        {filterSidebarOpen && (
          <>
            <motion.div
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 bg-black/40 z-[9998]"
              onClick={() => setFilterSidebarOpen(false)}
            />
            <motion.div
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 w-[300px] h-full bg-white shadow-xl z-[9999] flex flex-col"
            >
              <div className="flex justify-between items-center px-[20px] py-[16px] border-b">
                <h3 className="text-[18px] font-semibold">Filter Chicken</h3>
                <button onClick={() => setFilterSidebarOpen(false)} className="text-[20px] hover:text-red-600 transition">
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
              <div className="p-[20px] overflow-y-auto flex-1 space-y-[14px] text-[15px]">
                {filterOptions.map(option => (
                  <label key={option.value} className="flex items-center gap-[10px] cursor-pointer hover:text-red-600">
                    <input
                      type="checkbox"
                      checked={activeFilters.includes(option.value)}
                      onChange={() => toggleFilter(option.value)}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Products Section */}
      <section className="px-[80px] py-[60px]">
        <div className="flex justify-between items-center mb-[30px]">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[24px] font-semibold"
          >
            Fresh Chicken
          </motion.h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilterSidebarOpen(true)}
            className="flex items-center gap-[6px] border px-[12px] py-[6px] rounded hover:bg-gray-100 transition"
          >
            <i className="fa-solid fa-filter"></i>
            FILTER
          </motion.button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]"
        >
          {filteredProducts.map((product) => (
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
        <h2 className="text-[24px] font-semibold mb-[15px]">About iamfresh Chicken</h2>
        <p className="text-gray-700 leading-[28px]">
          Chicken recipes are always a favourite in households. At iamfresh we provide the best quality cuts of chicken
          selected by experts. Our chicken is handpicked and free from antibiotic residue ensuring the best taste.
          Each cut is prepared with precision to meet your culinary needs.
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
              <p className="text-gray-600">Ans: {faq.a}</p>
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

export default ChickenCategory;