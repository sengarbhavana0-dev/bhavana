import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CitiesAndSearches from '../components/CitiesAndSearches';
import noImage from '../assets/noimage.jpeg';

// Import images from assets/marinades folder
import chickenPattyImg from '../assets/marinades/chicken patty Pest Pack.jpg';
import chickenSamosaImg from '../assets/marinades/Fresh chicken samosa pack.jpg';
import chickenPopcornImg from '../assets/marinades/Frozen Chicken Popconr Pack.jpg';
import chickenSeekhKababImg from '../assets/marinades/Frozen Chicken seekh kabab Pack.jpg';
import chickenWingsImg from '../assets/marinades/Frozen Chicken wings Pack.jpg';
import kurkureChickenMomosImg from '../assets/marinades/kurkure Chicken momos pack.jpg';
import kurkureChickenStripsImg from '../assets/marinades/kurkure chicken strips pack.jpg';
import kurkureVeggieMomosImg from '../assets/marinades/kurkure veggie momos pack.jpg';
import chickenSpringRollImg from '../assets/marinades/Fresh Chicken Spring Roll Pack.jpg';

const MarinadesCategory = () => {
  const navigate = useNavigate();
  const [filterSidebarOpen, setFilterSidebarOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState(['all']);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [categoryBarTop, setCategoryBarTop] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkProduct, setBulkProduct] = useState(null);
  const [failedImages, setFailedImages] = useState({});
  
  const categoryBarRef = useRef(null);
  const scrollContentRef = useRef(null);

  const products = useMemo(() => [
    {
      id: 'marinades_chicken_patty_1',
      name: 'Chicken Patty',
      price: 299,
      weight: 'Net Wt. 400 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: chickenPattyImg,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_chicken_samosa_2',
      name: 'Chicken Samosa',
      price: 324,
      weight: 'Net Wt. 1 Dozen',
      category: 'chicken',
      mainCategory: 'marinades',
      image: chickenSamosaImg,
      unit: 'dozen',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_chicken_popcorn_3',
      name: 'Chicken Popcorn',
      price: 249,
      weight: 'Net Wt. 300 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: chickenPopcornImg,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_chicken_seekh_kabab_4',
      name: 'Chicken Seekh Kebab',
      price: 350,
      weight: 'Net Wt. 1 Kg',
      category: 'chicken',
      mainCategory: 'marinades',
      image: chickenSeekhKababImg,
      unit: 'kg',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_chicken_wings_5',
      name: 'Chicken Wings',
      price: 399,
      weight: 'Net Wt. 500 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: chickenWingsImg,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_kurkure_chicken_momos_6',
      name: 'Kurkure Chicken Momos',
      price: 279,
      weight: 'Net Wt. 40 Pcs',
      category: 'chicken',
      mainCategory: 'marinades',
      image: kurkureChickenMomosImg,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_kurkure_chicken_strips_7',
      name: 'Kurkure Chicken Strips',
      price: 289,
      weight: 'Net Wt. 400 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: kurkureChickenStripsImg,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_kurkure_veggie_momos_8',
      name: 'Kurkure Veggie Momos',
      price: 249,
      weight: 'Net Wt. 40 Pcs',
      category: 'veg',
      mainCategory: 'marinades',
      image: kurkureVeggieMomosImg,
      unit: 'pack',
      proteinType: 'veg',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_chicken_spring_roll_9',
      name: 'Chicken Spring Roll',
      price: 299,
      weight: 'Net Wt. 20 Pcs',
      category: 'chicken',
      mainCategory: 'marinades',
      image: chickenSpringRollImg,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_mutton_seekh_10',
      name: 'Purani Dilli ki Mutton Seekh Kebab',
      price: 199,
      weight: 'Net Wt. 400.00 Gm',
      category: 'mutton',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'mutton',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_malai_chicken_11',
      name: 'Malai Murgh Tikka Marinade',
      price: 269,
      weight: 'Net Wt. 400.00 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_tandoori_fish_12',
      name: 'Tandoori Fish Tikka Marinade',
      price: 229,
      weight: 'Net Wt. 400.00 Gm',
      category: 'fish',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'fish',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_hariyali_chicken_13',
      name: 'Hariyali Chicken Tikka Marinade',
      price: 249,
      weight: 'Net Wt. 400.00 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_tandoori_paneer_14',
      name: 'Tandoori Paneer Tikka Marinade',
      price: 189,
      weight: 'Net Wt. 400.00 Gm',
      category: 'veg',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'veg',
      inStock: false,
      buttonType: 'enquiry'
    },
    {
      id: 'marinades_achari_chicken_15',
      name: 'Achari Chicken Tikka Marinade',
      price: 259,
      weight: 'Net Wt. 400.00 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: false,
      buttonType: 'disabled'
    },
    {
      id: 'marinades_reshmi_kebab_16',
      name: 'Reshmi Kebab Marinade',
      price: 279,
      weight: 'Net Wt. 400.00 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_galouti_kebab_17',
      name: 'Galouti Kebab Marinade',
      price: 299,
      weight: 'Net Wt. 400.00 Gm',
      category: 'mutton',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'mutton',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_tikka_chicken_18',
      name: 'Chicken Tikka Marinade',
      price: 239,
      weight: 'Net Wt. 400.00 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    },
    {
      id: 'marinades_butter_chicken_19',
      name: 'Butter Chicken Marinade',
      price: 289,
      weight: 'Net Wt. 400.00 Gm',
      category: 'chicken',
      mainCategory: 'marinades',
      image: null,
      unit: 'pack',
      proteinType: 'chicken',
      inStock: true,
      buttonType: 'add'
    }
  ], []);

  const categories = [
    { name: 'FISH', icon: 'fa-solid fa-fish', path: '/categories/fish', active: false },
    { name: 'MUTTON', icon: 'fa-solid fa-cow', path: '/categories/mutton', active: false },
    { name: 'CHICKEN', icon: 'fa-solid fa-drumstick-bite', path: '/categories/chicken', active: false },
    { name: 'EGGS', icon: 'fa-solid fa-egg', path: '/categories/eggs', active: false },
    { name: 'MARINADES', icon: 'fa-solid fa-utensils', path: '/categories/marinades', active: true },
    { name: 'READY TO EAT', icon: 'fa-solid fa-bowl-food', path: '/categories/ready-to-eat', active: false }
  ];

  const filterOptions = [
    { value: 'all', label: 'All' },
    { value: 'fish', label: 'Fish Marinades' },
    { value: 'chicken', label: 'Chicken Marinades' },
    { value: 'mutton', label: 'Mutton Marinades' },
    { value: 'veg', label: 'Veg Marinades' }
  ];

  const faqs = [
    {
      q: 'What are marinades?',
      a: 'Marinades are seasoned liquid mixtures used to flavor and tenderize meat, fish, and vegetables before cooking. Our marinades are crafted with authentic recipes and premium ingredients.'
    },
    {
      q: 'How long should I marinate?',
      a: 'For best results, marinate for at least 2-4 hours. Overnight marination in the refrigerator is recommended for deeper flavor and better tenderness.'
    },
    {
      q: 'Can I freeze marinated meat?',
      a: 'Yes, you can freeze marinated meat for up to 3 months. Thaw in refrigerator before cooking for best results.'
    },
    {
      q: 'Are your marinades ready to use?',
      a: 'Yes, our marinades are ready to use. Simply apply to your choice of meat, fish, or vegetables and let it marinate for the recommended time before cooking.'
    }
  ];

  // Duplicate categories for seamless infinite scroll
  const infiniteCategories = useMemo(() => [...categories, ...categories, ...categories], []);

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

  // Check login status
  useEffect(() => {
    const checkLogin = () => {
      const user = localStorage.getItem('freshUser');
      setIsLoggedIn(!!user);
    };
    checkLogin();
    
    window.addEventListener('loginStatusChanged', checkLogin);
    return () => window.removeEventListener('loginStatusChanged', checkLogin);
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

  // Load wishlist from localStorage - UPDATED to use 'wishlist' key
  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlist(savedWishlist);
    
    const savedCart = JSON.parse(localStorage.getItem('freshCart')) || [];
    setCart(savedCart);
  }, []);

  // Function to get cart quantity for a product
  const getCartQuantity = useCallback((productId) => {
    const cartItem = cart.find(item => item.id === productId);
    return cartItem ? (cartItem.quantity || 1) : 0;
  }, [cart]);

  // Function to update cart quantity
  const updateCartQuantity = useCallback((product, newQuantity, event) => {
    if (event) {
      event.stopPropagation();
    }
    
    // Check if quantity reaches 10 or more for bulk enquiry
    if (newQuantity >= 10 && newQuantity > (getCartQuantity(product.id) || 0)) {
      setBulkProduct(product);
      setShowBulkModal(true);
      return;
    }
    
    if (newQuantity <= 0) {
      // Remove from cart
      const newCart = cart.filter(item => item.id !== product.id);
      setCart(newCart);
      localStorage.setItem('freshCart', JSON.stringify(newCart));
      window.dispatchEvent(new Event('cartUpdated'));
      
      // Show Toastify notification for removal
      toast.info(`${product.name} removed from cart`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        icon: "🥘"
      });
      return;
    }
    
    // Update quantity
    const updatedCart = cart.map(item =>
      item.id === product.id ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem('freshCart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  }, [cart, getCartQuantity]);

  const toggleFilter = useCallback((filterValue) => {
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
  }, []);

  const clearAllFilters = useCallback(() => {
    setActiveFilters(['all']);
  }, []);

  const removeFilter = useCallback((filterValue) => {
    if (filterValue === 'all') return;
    
    const newFilters = activeFilters.filter(f => f !== filterValue);
    if (newFilters.length === 0) {
      setActiveFilters(['all']);
    } else {
      setActiveFilters(newFilters);
    }
  }, [activeFilters]);

  // Fix filtered products to handle both category fields correctly
  const filteredProducts = useMemo(() => {
    if (activeFilters.includes('all')) {
      return products;
    }
    return products.filter(p => {
      // Check if product's category matches any active filter
      // Also check proteinType for marinades-specific filtering
      return activeFilters.some(filter => 
        p.category === filter || p.proteinType === filter
      );
    });
  }, [activeFilters, products]);

  const getActiveFilterLabels = useCallback(() => {
    return activeFilters
      .filter(f => f !== 'all')
      .map(f => filterOptions.find(opt => opt.value === f)?.label || f);
  }, [activeFilters]);

  const addToCart = useCallback((event, product) => {
    event.stopPropagation();
    
    const currentQuantity = getCartQuantity(product.id);
    const newQuantity = currentQuantity + 1;
    
    // Check if adding would reach 10 or more for bulk enquiry
    if (newQuantity >= 10) {
      setBulkProduct(product);
      setShowBulkModal(true);
      return;
    }
    
    // Get the button position for flying animation
    const cartButton = event.currentTarget;
    const startRect = cartButton.getBoundingClientRect();
    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    
    // Dispatch flying cart item event
    window.dispatchEvent(new CustomEvent('flyingCartItem', { 
      detail: { startX, startY, productId: product.id, productName: product.name }
    }));
    
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.mainCategory,
      subCategory: product.category,
      proteinType: product.proteinType,
      weight: product.weight,
      unit: product.unit || 'pack',
      quantity: 1
    };
    
    const exists = cart.some(item => item.id === product.id);
    if (exists) {
      const updatedCart = cart.map(item =>
        item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      );
      setCart(updatedCart);
      localStorage.setItem('freshCart', JSON.stringify(updatedCart));
    } else {
      const newCart = [...cart, cartItem];
      setCart(newCart);
      localStorage.setItem('freshCart', JSON.stringify(newCart));
    }
    
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Show Toastify notification for add to cart
    toast.success(`${product.name} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      icon: "🥘"
    });
  }, [cart, getCartQuantity]);

  // UPDATED addToWishlist function to use 'wishlist' key
  const addToWishlist = useCallback((event, product) => {
    event.stopPropagation();
    
    if (!isLoggedIn) {
      // Show Toastify notification for login required
      toast.warning('Please login to add items to your wishlist', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        onClick: () => {
          window.dispatchEvent(new CustomEvent('openLoginModal'));
        }
      });
      return;
    }
    
    const heartButton = event.currentTarget;
    const startRect = heartButton.getBoundingClientRect();
    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    
    window.dispatchEvent(new CustomEvent('flyingHeart', { 
      detail: { startX, startY, productId: product.id }
    }));
    
    const exists = wishlist.some(item => item.id === product.id);
    if (exists) {
      const newWishlist = wishlist.filter(item => item.id !== product.id);
      setWishlist(newWishlist);
      localStorage.setItem('wishlist', JSON.stringify(newWishlist));
      
      // Show Toastify notification for removal from wishlist
      toast.info(`${product.name} removed from wishlist`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        icon: "❤️"
      });
    } else {
      const wishlistItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.mainCategory,
        subCategory: product.category,
        proteinType: product.proteinType,
        weight: product.weight,
        unit: product.unit || 'pack',
        quantity: 1
      };
      const newWishlist = [...wishlist, wishlistItem];
      setWishlist(newWishlist);
      localStorage.setItem('wishlist', JSON.stringify(newWishlist));
      
      // Show Toastify notification for add to wishlist
      toast.success(`${product.name} added to wishlist!`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        icon: "❤️"
      });
    }
    
    window.dispatchEvent(new Event('wishlistUpdated'));
  }, [isLoggedIn, wishlist]);

  const isInWishlist = useCallback((productId) => {
    return wishlist.some(item => item.id === productId);
  }, [wishlist]);

  const handleCategoryClick = useCallback((category, path) => {
    navigate(path);
  }, [navigate]);

  const handleProductClick = useCallback((productId) => {
    navigate(`/product/marinades/${productId}`);
  }, [navigate]);

  const handleImageError = useCallback((productId) => {
    setFailedImages(prev => ({ ...prev, [productId]: true }));
  }, []);

  const handleBulkEnquiry = useCallback(() => {
    setShowBulkModal(false);
    navigate('/bulk-enquiry', { state: { product: bulkProduct } });
  }, [bulkProduct, navigate]);

  const closeBulkModal = useCallback(() => {
    setShowBulkModal(false);
    setBulkProduct(null);
  }, []);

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

  const activeFiltersList = getActiveFilterLabels();

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&family=Montserrat:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      {/* Font Awesome */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      
      {/* Toastify Container */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      
      <div className="bg-gray-100 text-gray-800 min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
        {/* Animation styles */}
        <style>{`
          @keyframes wishlist-bounce {
            0% { transform: scale(1); }
            30% { transform: scale(1.3); }
            50% { transform: scale(1.1); }
            70% { transform: scale(1.2); }
            100% { transform: scale(1); }
          }
          
          .animate-wishlist-bounce {
            animation: wishlist-bounce 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) !important;
          }
          
          .fa-heart {
            filter: drop-shadow(0 0 4px rgba(239, 68, 68, 0.5));
          }
          
          /* Hide scrollbar for category bar */
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          
          /* Filter chip animations */
          @keyframes chipEnter {
            from {
              opacity: 0;
              transform: scale(0.8);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
          
          .filter-chip {
            animation: chipEnter 0.2s ease-out;
          }
          
          /* Responsive banner */
          @media (max-width: 768px) {
            .banner-image {
              height: 180px;
              object-fit: cover;
            }
          }
          
          /* Product card hover effect */
          .product-card {
            transition: all 0.3s ease;
          }
          
          .product-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          }

          /* Smooth scrolling for category bar */
          .category-scroll {
            scroll-behavior: smooth;
          }

          /* Halal badge animation */
          @keyframes halalPulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.9;
            }
            50% {
              transform: scale(1.05);
              opacity: 1;
            }
          }
          
          .halal-badge {
            animation: halalPulse 2s ease-in-out infinite;
          }
          
          /* Rectangle image container - 3:2 ratio */
          .rectangle-image-container {
            position: relative;
            width: 100%;
            aspect-ratio: 3 / 2;
            overflow: hidden;
            background: #f3f4f6;
          }
          
          .rectangle-image-container img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          
          /* Red border for images that fail to load */
          .image-failed {
            border: 3px solid #dc2626;
            border-radius: 8px;
            overflow: hidden;
          }
          
          /* ADD button */
          .add-button {
            background: #10b981;
            color: white;
            transition: all 0.3s ease;
          }
          
          .add-button:hover {
            background: #059669;
            transform: scale(1.05);
          }
          
          /* ENQUIRY button */
          .enquiry-button {
            background: #f59e0b;
            color: white;
            transition: all 0.3s ease;
            cursor: pointer;
          }
          
          .enquiry-button:hover {
            background: #d97706;
            transform: scale(1.05);
          }
          
          /* Disabled button */
          .disabled-button {
            background: #9ca3af;
            color: white;
            cursor: not-allowed;
            opacity: 0.6;
          }
          
          /* Consistent card layout */
          .product-card {
            display: flex;
            flex-direction: column;
            height: 100%;
          }
          
          .product-info {
            flex: 1;
            display: flex;
            flex-direction: column;
          }
          
          .price-section {
            margin-top: auto;
            padding-top: 12px;
            border-top: 1px solid #e5e7eb;
          }

          /* Font styles */
          .font-poppins {
            font-family: 'Poppins', sans-serif;
          }
          
          .font-montserrat {
            font-family: 'Montserrat', sans-serif;
          }
          
          .font-playfair {
            font-family: 'Playfair Display', serif;
          }
          
          .font-space-grotesk {
            font-family: 'Space Grotesk', monospace;
          }
        `}</style>

        {/* Category Bar - Continuous Auto-Scroll for All Devices */}
        <motion.section 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#ded9d7] py-[12px] md:py-[14px] sticky z-40 shadow-sm transition-all duration-300 overflow-x-hidden"
          style={{ top: `${categoryBarTop}px` }}
        >
          <div 
            ref={categoryBarRef}
            className="overflow-x-auto scrollbar-hide category-scroll cursor-grab active:cursor-grabbing"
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
                  className={`flex items-center gap-[6px] md:gap-[10px] transition whitespace-nowrap ${
                    category.active ? 'text-red-600 font-bold' : 'hover:text-red-600'
                  }`}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <i className={`${category.icon} text-red-600 text-[12px] md:text-base`}></i>
                  <span className="text-[12px] md:text-[18px] font-semibold">{category.name}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Banner - Responsive */}
        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          src="https://iamfresh.in/uploads/banner/15022022064332.jpg"
          alt="Marinades Banner"
          className="w-full h-[180px] md:h-[380px] object-cover banner-image"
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
                className="fixed top-0 left-0 w-[280px] md:w-[300px] h-full bg-white shadow-xl z-[9999] flex flex-col"
              >
                <div className="flex justify-between items-center px-[16px] md:px-[20px] py-[16px] border-b">
                  <h3 className="text-[16px] md:text-[18px] font-semibold" style={{ fontFamily: "'Poppins', sans-serif" }}>Filter Marinades</h3>
                  <button onClick={() => setFilterSidebarOpen(false)} className="text-[20px] hover:text-red-600 transition">
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
                <div className="p-[16px] md:p-[20px] overflow-y-auto flex-1 space-y-[12px] md:space-y-[14px] text-[14px] md:text-[15px]">
                  {filterOptions.map(option => (
                    <label key={option.value} className="flex items-center gap-[10px] cursor-pointer hover:text-red-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                      <input
                        type="checkbox"
                        checked={activeFilters.includes(option.value)}
                        onChange={() => toggleFilter(option.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm md:text-base">{option.label}</span>
                    </label>
                  ))}
                </div>
                {activeFiltersList.length > 0 && (
                  <div className="p-4 border-t">
                    <button
                      onClick={clearAllFilters}
                      className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition text-sm font-medium"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Products Section */}
        <section className="px-[16px] md:px-[80px] py-[30px] md:py-[60px]">
          <div className="flex justify-between items-center mb-[20px] md:mb-[30px] flex-wrap gap-3">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[20px] md:text-[24px] font-semibold"
              style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #dc2626, #f97316)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}
            >
              Fresh Marinades
            </motion.h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilterSidebarOpen(true)}
              className="flex items-center gap-[6px] border px-[10px] md:px-[12px] py-[4px] md:py-[6px] rounded hover:bg-gray-100 transition text-sm md:text-base"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              <i className="fa-solid fa-filter text-xs md:text-sm"></i>
              <span>FILTER</span>
            </motion.button>
          </div>

          {/* Active Filters Chips */}
          {activeFiltersList.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex flex-wrap gap-2">
                  <span className="text-sm text-gray-600 font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>Active Filters:</span>
                  {activeFiltersList.map((filter, index) => (
                    <motion.span
                      key={filter}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="filter-chip inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      <i className="fa-solid fa-tag text-xs"></i>
                      {filter}
                      <button
                        onClick={() => removeFilter(activeFilters.filter(f => f !== 'all')[index])}
                        className="hover:bg-green-200 rounded-full w-5 h-5 flex items-center justify-center transition"
                      >
                        <i className="fa-solid fa-xmark text-xs"></i>
                      </button>
                    </motion.span>
                  ))}
                </div>
                <button
                  onClick={clearAllFilters}
                  className="text-red-500 hover:text-red-600 text-sm font-medium flex items-center gap-1 transition"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  <i className="fa-solid fa-trash-can text-xs"></i>
                  Clear All
                </button>
              </div>
            </motion.div>
          )}

          {/* Product Count */}
          <div className="mb-4 text-sm text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {filteredProducts.map((product, index) => {
              const cartQuantity = getCartQuantity(product.id);
              const inCart = cartQuantity > 0;
              const hasImageFailed = failedImages[product.id];
              const currentImageSrc = hasImageFailed || !product.image ? noImage : product.image;
              const buttonType = product.buttonType || 'add';
              
              return (
                <motion.div
                  key={product.id}
                  variants={cardVariants}
                  custom={index}
                  onClick={() => handleProductClick(product.id)}
                  className="bg-white rounded-lg shadow-md overflow-hidden product-card cursor-pointer"
                >
                  <div className={`rectangle-image-container relative ${hasImageFailed ? 'image-failed' : ''}`}>
                    <img
                      src={currentImageSrc}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError(product.id)}
                    />
                    
                    {/* HALAL FOOD SYMBOL - Top Left Corner */}
                    <div className="absolute top-1 left-1 z-10 w-10 h-10">
                      <img 
                        src="https://beta.iamfresh.in/assets/image/halal-food.png" 
                        alt="Halal Certified"
                        className="halal-badge w-4 h-4 md:w-4 md:h-4 object-contain"
                        title="Halal Certified Product"
                      />
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => addToWishlist(e, product)}
                      className="heart-button absolute top-2 right-2 w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center shadow-md transition-all z-10"
                      style={{ backgroundColor: isInWishlist(product.id) ? '#ef4444' : 'white' }}
                    >
                      <i className={`fa-regular fa-heart text-xs md:text-sm ${isInWishlist(product.id) ? 'text-white' : 'text-red-500'}`}></i>
                    </motion.button>
                  </div>
                  
                  <div className="p-3 md:p-4 flex flex-col flex-1">
                    <div className="product-info">
                      <h3 className="font-medium text-sm md:text-base line-clamp-2 min-h-[40px] md:min-h-[48px]" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>{product.name}</h3>
                      <p className="text-gray-500 text-[10px] md:text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>{product.weight}</p>
                    </div>
                    
                    {/* Price and Button Section */}
                    <div className="price-section flex items-center justify-between mt-3">
                      <div className="flex items-baseline gap-1">
                        <p className="text-[15px] md:text-[17px] font-bold text-green-600" style={{ fontFamily: "'Montserrat', sans-serif" }}>₹{product.price}</p>
                        <p className="text-[9px] text-gray-400" style={{ fontFamily: "'Inter', sans-serif" }}>/{product.unit}</p>
                      </div>
                      
                      {buttonType === 'add' && inCart ? (
                        // In cart quantity controls for ADD button products
                        <div className="flex items-center gap-1 bg-green-600 rounded-md px-2 py-1">
                          <button
                            onClick={(e) => updateCartQuantity(product, cartQuantity - 1, e)}
                            className="text-white font-bold text-base w-5 h-5 flex items-center justify-center hover:bg-green-700 rounded transition-colors"
                          >
                            −
                          </button>
                          <span className="text-white text-sm font-semibold min-w-[20px] text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            {cartQuantity}
                          </span>
                          <button
                            onClick={(e) => updateCartQuantity(product, cartQuantity + 1, e)}
                            className="text-white font-bold text-base w-5 h-5 flex items-center justify-center hover:bg-green-700 rounded transition-colors"
                          >
                            +
                          </button>
                        </div>
                      ) : buttonType === 'add' ? (
                        // Regular ADD button for in-stock products
                        <button
                          onClick={(e) => addToCart(e, product)}
                          className="add-button text-white text-xs font-medium px-3 py-1.5 rounded-md transition whitespace-nowrap"
                          style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                        >
                          ADD
                        </button>
                      ) : buttonType === 'enquiry' ? (
                        // ENQUIRY button
                        <button className="enquiry-button text-white text-xs font-medium px-3 py-1.5 rounded-md transition whitespace-nowrap" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                          <i className="fa-regular fa-envelope mr-1"></i> ENQUIRY
                        </button>
                      ) : buttonType === 'disabled' ? (
                        // Disabled button
                        <button className="disabled-button text-white text-xs font-medium px-3 py-1.5 rounded-md cursor-not-allowed whitespace-nowrap" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }} disabled>
                          OUT OF STOCK
                        </button>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* No Products Message */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <i className="fa-solid fa-utensils text-6xl text-gray-300 mb-4"></i>
              <p className="text-gray-500 text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>No products found</p>
              <button
                onClick={clearAllFilters}
                className="mt-4 text-green-600 hover:text-green-700 font-medium"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </section>

        {/* About Section - Responsive */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="px-[16px] md:px-[80px] py-[30px] md:py-[50px] bg-white"
        >
          <h2 className="text-[20px] md:text-[24px] font-semibold mb-[12px] md:mb-[15px]" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #1f2937, #4b5563)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>About iamfresh Marinades</h2>
          <p className="text-gray-700 leading-[24px] md:leading-[28px] text-sm md:text-base" style={{ fontFamily: "'Inter', sans-serif" }}>
            Our marinades are carefully crafted using authentic recipes and premium ingredients to bring out the best flavors in your dishes. 
            Whether you're grilling, roasting, or frying, our marinades add the perfect touch of taste and tenderness to your meals. 
            Each marinade is made with natural spices and preservatives to ensure the highest quality and freshness.
          </p>
        </motion.section>

        {/* FAQ Section - Responsive */}
        <section className="px-[16px] md:px-[80px] py-[30px] md:py-[60px]">
          <h2 className="text-[20px] md:text-[24px] font-semibold mb-[16px] md:mb-[20px]" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #1f2937, #4b5563)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Frequently Asked Questions</h2>
          <div className="space-y-[16px] md:space-y-[20px]">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="font-semibold text-sm md:text-base" style={{ fontFamily: "'Poppins', sans-serif" }}>Q: {faq.q}</p>
                <p className="text-gray-600 mt-[4px] md:mt-[6px] leading-[22px] md:leading-[26px] text-sm md:text-base" style={{ fontFamily: "'Inter', sans-serif" }}>Ans: {faq.a}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Cities and Searches Section */}
        <CitiesAndSearches />

        {/* Bulk Enquiry Modal */}
        <AnimatePresence>
          {showBulkModal && bulkProduct && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 z-[10000]"
                onClick={closeBulkModal}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white rounded-2xl shadow-2xl z-[10001] overflow-hidden"
              >
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <i className="fa-solid fa-truck-fast text-white text-xl"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>Bulk Enquiry</h3>
                      <p className="text-orange-100 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Get special pricing for bulk orders</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="bg-orange-50 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-600 mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>You're ordering 10+ units of:</p>
                    <p className="font-semibold text-gray-800" style={{ fontFamily: "'Poppins', sans-serif" }}>{bulkProduct.name}</p>
                    <p className="text-green-600 font-medium mt-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>₹{bulkProduct.price} per {bulkProduct.unit || 'pack'}</p>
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
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      Continue to Enquiry
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default MarinadesCategory;