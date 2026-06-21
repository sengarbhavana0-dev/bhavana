import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import noImage from '../assets/noimage.jpeg';

const FishProductDetail = () => {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [citiesContent, setCitiesContent] = useState('');
  const [footerContent, setFooterContent] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [categoryBarTop, setCategoryBarTop] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [cart, setCart] = useState([]);
  const [failedImages, setFailedImages] = useState({});
  
  const categoryBarRef = useRef(null);
  const scrollContentRef = useRef(null);
  const addToCartTimeoutRef = useRef(null);

  // Product data with complete details for cart
  const product = {
    id: 'fresh_rohu_cut_001',
    name: 'Fresh Rohu Cut',
    grossWeight: '500 Gm',
    netWeight: '450 Gm',
    weight: 'Net Wt: 450 Gm',
    price: 350,
    originalPrice: 400,
    image: 'https://iamfresh.in/resources/assets/image/product/15012022070749.jpg',
    category: 'fish',
    mainCategory: 'fish',
    subCategory: 'rohu',
    unit: 'kg',
    inStock: true
  };

  // Related products with complete details
  const relatedProducts = [
    {
      id: 'fresh_catla_cut_with_head_001',
      name: 'Fresh Catla Cut (with Head)',
      weight: 'Net Wt. 350 Gm',
      price: 300,
      image: 'https://iamfresh.in/resources/assets/image/product/24092018111035.jpg',
      category: 'catla',
      mainCategory: 'fish',
      unit: 'kg',
      inStock: true
    },
    {
      id: 'fresh_catla_cut_without_head_001',
      name: 'Fresh Catla Cut (without Head)',
      weight: 'Net Wt. 450 Gm',
      price: 350,
      image: 'https://iamfresh.in/resources/assets/image/product/24092018111111.jpg',
      category: 'catla',
      mainCategory: 'fish',
      unit: 'kg',
      inStock: true
    },
    {
      id: 'fresh_rohu_cut_with_head_001',
      name: 'Fresh Rohu Cut (with Head)',
      weight: 'Net Wt. 350 Gm',
      price: 280,
      image: 'https://iamfresh.in/resources/assets/image/product/24092018110856.jpg',
      category: 'rohu',
      mainCategory: 'fish',
      unit: 'kg',
      inStock: false
    },
    {
      id: 'fresh_rohu_cut_without_head_001',
      name: 'Fresh Rohu Cut (without Head)',
      weight: 'Net Wt. 450 Gm',
      price: 350,
      image: 'https://iamfresh.in/resources/assets/image/product/24092018111000.jpg',
      category: 'rohu',
      mainCategory: 'fish',
      unit: 'kg',
      inStock: true
    }
  ];

  // Fish types for filter sidebar
  const fishTypes = [
    "Rohu", "Catla", "Tor Tor", "Hilsa", "Kajuli", "Tilapia", "Rani",
    "Tengra", "Magur", "Vaam", "Pomfret", "Lady Fish", "Indian Mackeral", "Prawn"
  ];

  // Categories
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

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('freshCart') || '[]');
    setCart(savedCart);
    const totalItems = savedCart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    setCartCount(totalItems);
    
    const handleCartUpdate = () => {
      const updatedCart = JSON.parse(localStorage.getItem('freshCart') || '[]');
      const updatedTotal = updatedCart.reduce((sum, item) => sum + (item.quantity || 1), 0);
      setCartCount(updatedTotal);
      setCart(updatedCart);
    };
    
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  // Get cart quantity for a product
  const getCartQuantity = (productId) => {
    const cartItem = cart.find(item => item.id === productId);
    return cartItem ? (cartItem.quantity || 1) : 0;
  };

  // Update cart quantity
  const updateCartQuantity = (product, newQuantity, event) => {
    if (event) {
      event.stopPropagation();
    }
    
    if (newQuantity <= 0) {
      // Remove from cart
      const newCart = cart.filter(item => item.id !== product.id);
      setCart(newCart);
      localStorage.setItem('freshCart', JSON.stringify(newCart));
      window.dispatchEvent(new Event('cartUpdated'));
      return;
    }
    
    // Update quantity
    const updatedCart = cart.map(item =>
      item.id === product.id ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem('freshCart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // Add to cart
  const addToCart = (event, product) => {
    event.stopPropagation();
    
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.mainCategory,
      subCategory: product.category,
      weight: product.weight,
      unit: product.unit || 'kg',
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
  };

  // Handle image error
  const handleImageError = (productId) => {
    setFailedImages(prev => ({ ...prev, [productId]: true }));
  };

  // Handle filter selection
  const handleFilterChange = (fish) => {
    setSelectedFilters(prev => {
      if (prev.includes(fish)) {
        return prev.filter(f => f !== fish);
      } else {
        return [...prev, fish];
      }
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedFilters([]);
  };

  // Apply filters
  const applyFilters = () => {
    console.log('Applied filters:', selectedFilters);
    setIsFilterOpen(false);
  };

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
      } else {
        setCategoryBarTop(0);
      }
    };
    
    getNavbarHeight();
    window.addEventListener('resize', getNavbarHeight);
    
    return () => window.removeEventListener('resize', getNavbarHeight);
  }, []);

  // Load external content
  useEffect(() => {
    fetch("/cities.html")
      .then(res => res.text())
      .then(data => setCitiesContent(data))
      .catch(err => console.error('Error loading cities:', err));

    fetch("/footer.html")
      .then(res => res.text())
      .then(data => setFooterContent(data))
      .catch(err => console.error('Error loading footer:', err));
  }, []);

  // Prevent body scroll when filter is open on mobile
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isFilterOpen]);

  const increaseQty = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQty = () => {
    setQuantity(prev => prev > 1 ? prev - 1 : 1);
  };

  const clearAddToCartTimeout = () => {
    if (addToCartTimeoutRef.current) {
      clearTimeout(addToCartTimeoutRef.current);
      addToCartTimeoutRef.current = null;
    }
  };

  const handleAddToCart = useCallback(() => {
    if (isAddingToCart) {
      return;
    }

    setIsAddingToCart(true);
    
    // Create cart item with all required fields
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      grossWeight: product.grossWeight,
      netWeight: product.netWeight,
      weight: product.weight,
      quantity: quantity,
      category: product.category,
      mainCategory: product.mainCategory,
      subCategory: product.subCategory,
      unit: product.unit
    };
    
    const existingCart = JSON.parse(localStorage.getItem('freshCart') || '[]');
    const existingIndex = existingCart.findIndex(item => item.id === cartItem.id);
    
    if (existingIndex > -1) {
      existingCart[existingIndex].quantity += quantity;
    } else {
      existingCart.push(cartItem);
    }
    
    localStorage.setItem('freshCart', JSON.stringify(existingCart));
    const newTotal = existingCart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    setCartCount(newTotal);
    setCart(existingCart);
    
    // Dispatch custom event to update cart in all components
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Also dispatch a storage event for cross-tab sync
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'freshCart',
      newValue: JSON.stringify(existingCart)
    }));
    
    clearAddToCartTimeout();
    
    addToCartTimeoutRef.current = setTimeout(() => {
      setIsAddingToCart(false);
    }, 500);
  }, [quantity, product, isAddingToCart]);

  const handleCategoryClick = (path) => {
    navigate(path);
  };

  const handleRelatedProductClick = (relatedProduct) => {
    navigate(`/product/fish/${relatedProduct.id}`, { state: { product: relatedProduct } });
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (addToCartTimeoutRef.current) {
        clearTimeout(addToCartTimeoutRef.current);
      }
    };
  }, []);

  // Filter Sidebar Component (Desktop)
  const FilterSidebar = () => (
    <div className="w-full lg:w-[260px] bg-white shadow mb-6 lg:mb-0">
      <div className="bg-orange-500 text-white px-[20px] py-[15px] text-[20px] font-semibold flex items-center gap-[10px]">
        🐟 Fish
        {selectedFilters.length > 0 && (
          <button 
            onClick={clearFilters}
            className="ml-auto text-sm text-white hover:text-gray-200"
          >
            Clear All
          </button>
        )}
      </div>
      <div className="divide-y max-h-[500px] overflow-y-auto">
        {fishTypes.map((fish, index) => (
          <label key={index} className="flex items-center gap-[15px] px-[20px] py-[16px] hover:bg-gray-50 cursor-pointer">
            <input 
              type="checkbox" 
              checked={selectedFilters.includes(fish)}
              onChange={() => handleFilterChange(fish)}
              className="cursor-pointer" 
            /> 
            <span className="text-sm">{fish}</span>
          </label>
        ))}
      </div>
    </div>
  );

  // Mobile Filter Modal
  const MobileFilterModal = () => (
    <AnimatePresence>
      {isFilterOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={() => setIsFilterOpen(false)}
          />
          
          {/* Filter Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 left-0 bottom-0 w-[85%] max-w-[320px] bg-white z-50 shadow-xl overflow-y-auto"
          >
            <div className="sticky top-0 bg-orange-500 text-white px-[20px] py-[15px] flex justify-between items-center">
              <div className="flex items-center gap-[10px]">
                <i className="fa-solid fa-filter"></i>
                <span className="text-[18px] font-semibold">Filter Fish</span>
              </div>
              <button 
                onClick={() => setIsFilterOpen(false)}
                className="text-white text-[24px] hover:text-gray-200"
              >
                ×
              </button>
            </div>
            
            <div className="p-[20px]">
              {selectedFilters.length > 0 && (
                <div className="mb-[20px] flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    Selected: {selectedFilters.length}
                  </span>
                  <button 
                    onClick={clearFilters}
                    className="text-orange-500 text-sm font-semibold"
                  >
                    Clear All
                  </button>
                </div>
              )}
              
              <div className="divide-y">
                {fishTypes.map((fish, index) => (
                  <label key={index} className="flex items-center gap-[15px] py-[16px] cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={selectedFilters.includes(fish)}
                      onChange={() => handleFilterChange(fish)}
                      className="cursor-pointer w-[18px] h-[18px]" 
                    /> 
                    <span className="text-base">{fish}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="sticky bottom-0 p-[20px] bg-white border-t border-gray-200">
              <button
                onClick={applyFilters}
                className="w-full bg-orange-500 text-white py-[12px] rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <div className="bg-gray-100 text-gray-800 font-['Inter'] min-h-screen">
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
                onClick={() => handleCategoryClick(category.path)}
                className={`flex items-center gap-[6px] md:gap-[10px] transition whitespace-nowrap ${
                  category.name === 'FISH' ? 'text-red-600 font-bold' : 'hover:text-red-600'
                }`}
              >
                <i className={`${category.icon} text-red-600 text-[12px] md:text-base`}></i>
                <span className="text-[12px] md:text-[18px]">{category.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* BANNER - Responsive */}
      <div className="w-full overflow-hidden">
        <img 
          src="https://iamfresh.in/uploads/banner/15022022064332.jpg"
          alt="Banner"
          className="w-full h-[180px] sm:h-[280px] md:h-[380px] lg:h-[450px] object-cover object-center"
        />
      </div>

      {/* MAIN SECTION */}
      <section className="px-[16px] sm:px-[40px] md:px-[80px] py-[30px] md:py-[60px]">
        <div className="flex flex-col lg:flex-row gap-[30px] items-start">
          
          {/* FILTER SIDEBAR - Desktop */}
          <div className="hidden lg:block">
            <FilterSidebar />
          </div>

          {/* PRODUCT DETAILS - Takes full width on mobile */}
          <div className="flex-1 w-full">
            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-[20px]">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="w-full bg-white shadow rounded-lg px-[20px] py-[12px] flex items-center justify-between hover:shadow-md transition"
              >
                <div className="flex items-center gap-[10px]">
                  <i className="fa-solid fa-filter text-orange-500"></i>
                  <span className="font-semibold text-gray-700">Filter Fish</span>
                </div>
                {selectedFilters.length > 0 && (
                  <span className="bg-orange-500 text-white px-[8px] py-[2px] rounded-full text-[12px]">
                    {selectedFilters.length}
                  </span>
                )}
                <i className="fa-solid fa-chevron-right text-gray-400 text-[12px]"></i>
              </button>
            </div>

            {/* Product Card */}
            <div className="bg-white shadow min-h-[570px] rounded-lg overflow-hidden">
              <div className="bg-orange-500 text-white px-[20px] py-[12px] flex justify-between items-center flex-wrap gap-2">
                <h2 className="text-lg font-semibold">{product.name}</h2>
                <Link to="/categories/fish" className="hover:underline text-sm">
                  Back
                </Link>
              </div>

              <div className="flex flex-col md:flex-row gap-[40px] p-[20px] md:p-[40px] items-center md:items-start">
                <div className="rectangle-image-container w-full max-w-[300px] md:max-w-[350px]">
                  <img 
                    src={product.image}
                    className="w-full h-full object-cover rounded-lg"
                    alt={product.name}
                  />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-[24px] md:text-[28px] font-medium mb-[10px]">
                    {product.name}
                  </h3>

                  <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-[20px] md:gap-[60px] text-gray-600 mb-[25px]">
                    <p>Gross : {product.grossWeight}</p>
                    <p>Net : {product.netWeight}</p>
                  </div>

                  <div className="text-[24px] md:text-[28px] mb-[25px]">
                    <span className="font-bold text-green-600">₹{product.price}</span>
                    <span className="line-through text-red-500 ml-[10px]">₹{product.originalPrice}</span>
                    <span className="text-gray-400 text-sm ml-2">/{product.unit}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-[20px] justify-center md:justify-start">
                    {/* QUANTITY BUTTON */}
                    <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                      <button 
                        onClick={decreaseQty} 
                        className="px-[14px] py-[8px] bg-gray-100 hover:bg-gray-200 text-[18px] font-semibold transition"
                        disabled={isAddingToCart}
                      >
                        -
                      </button>

                      <input 
                        id="qty" 
                        type="text" 
                        value={quantity}
                        readOnly
                        className="w-[45px] text-center outline-none border-l border-r border-gray-300"
                      />

                      <button 
                        onClick={increaseQty} 
                        className="px-[14px] py-[8px] bg-gray-100 hover:bg-gray-200 text-[18px] font-semibold transition"
                        disabled={isAddingToCart}
                      >
                        +
                      </button>
                    </div>

                    {/* ADD TO CART BUTTON */}
                    <button 
                      onClick={handleAddToCart}
                      disabled={isAddingToCart}
                      className={`bg-green-600 hover:bg-green-700 text-white px-[25px] py-[10px] rounded font-semibold shadow transition transform hover:scale-105 ${
                        isAddingToCart ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      {isAddingToCart ? 'ADDING...' : 'ADD TO CART'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS CARDS - Styled exactly like FishCategory */}
        <div className="mt-[40px] md:mt-[50px]">
          <h2 className="text-[20px] md:text-[24px] font-semibold mb-[20px] md:mb-[30px]">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map((relatedProduct) => {
              const cartQuantity = getCartQuantity(relatedProduct.id);
              const inCart = cartQuantity > 0;
              const hasImageFailed = failedImages[relatedProduct.id];
              const currentImageSrc = hasImageFailed ? noImage : relatedProduct.image;
              
              return (
                <motion.div
                  key={relatedProduct.id}
                  whileHover={{ y: -5 }}
                  onClick={() => handleRelatedProductClick(relatedProduct)}
                  className="bg-white rounded-lg shadow-md overflow-hidden product-card cursor-pointer"
                >
                  <div className={`rectangle-image-container ${hasImageFailed ? 'image-failed' : ''}`}>
                    <img
                      src={currentImageSrc}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError(relatedProduct.id)}
                    />
                  </div>
                  
                  <div className="p-3 md:p-4 flex flex-col flex-1">
                    <div className="product-info">
                      <h3 className="font-medium text-sm md:text-base line-clamp-2 min-h-[40px] md:min-h-[48px]">{relatedProduct.name}</h3>
                      <p className="text-gray-500 text-[10px] md:text-xs mt-1">{relatedProduct.weight}</p>
                    </div>
                    
                    {/* Price and Button Section */}
                    <div className="price-section flex items-center justify-between mt-3">
                      <div className="flex items-baseline gap-1">
                        <p className="text-[15px] md:text-[17px] font-bold text-green-600">₹{relatedProduct.price}</p>
                        <p className="text-[9px] text-gray-400">/{relatedProduct.unit}</p>
                      </div>
                      
                      {inCart ? (
                        // In cart quantity controls
                        <div className="flex items-center gap-1 bg-green-600 rounded-md px-2 py-1">
                          <button
                            onClick={(e) => updateCartQuantity(relatedProduct, cartQuantity - 1, e)}
                            className="text-white font-bold text-base w-5 h-5 flex items-center justify-center hover:bg-green-700 rounded transition-colors"
                          >
                            −
                          </button>
                          <span className="text-white text-sm font-semibold min-w-[20px] text-center">
                            {cartQuantity}
                          </span>
                          <button
                            onClick={(e) => updateCartQuantity(relatedProduct, cartQuantity + 1, e)}
                            className="text-white font-bold text-base w-5 h-5 flex items-center justify-center hover:bg-green-700 rounded transition-colors"
                          >
                            +
                          </button>
                        </div>
                      ) : relatedProduct.inStock ? (
                        // ADD button for in-stock products
                        <button
                          onClick={(e) => addToCart(e, relatedProduct)}
                          className="add-button text-white text-xs font-medium px-3 py-1.5 rounded-md transition whitespace-nowrap"
                        >
                          ADD
                        </button>
                      ) : (
                        // OUT OF STOCK button
                        <button className="disabled-button text-white text-xs font-medium px-3 py-1.5 rounded-md cursor-not-allowed whitespace-nowrap" disabled>
                          OUT OF STOCK
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mobile Filter Modal */}
      <MobileFilterModal />

      {/* Cities Section */}
      <div dangerouslySetInnerHTML={{ __html: citiesContent }} />

      {/* Footer Section */}
      <div dangerouslySetInnerHTML={{ __html: footerContent }} />

      {/* Additional styles for responsiveness and scrollbar hide */}
      <style jsx>{`
        /* Hide scrollbar for category bar */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        /* Line clamp for text */
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Rectangle image container - 3:2 aspect ratio */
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
        
        /* Disabled button */
        .disabled-button {
          background: #9ca3af;
          color: white;
          cursor: not-allowed;
          opacity: 0.6;
        }
        
        /* Product card */
        .product-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: all 0.3s ease;
        }
        
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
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
      `}</style>
    </div>
  );
};

export default FishProductDetail;