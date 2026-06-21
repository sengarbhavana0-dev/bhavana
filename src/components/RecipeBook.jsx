import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CitiesAndSearches from './CitiesAndSearches';

const RecipeBook = () => {
  const navigate = useNavigate();
  const [currentFilter, setCurrentFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const filterMenuRef = useRef(null);
  const filterButtonRef = useRef(null);
  
  const itemsPerPage = 10;

  // Recipe data with slug and type for navigation
  const recipes = [
    { title: "Ambur Chicken", author: "IamFresh", category: "Chicken", image: null, slug: "ambur-chicken", type: "regular",
      method: "Marinate chicken with red chillies & fennel. Slow cook with curd.", time: "90 min", date: "2022-03-28" },
    { title: "Prawn Pulao", author: "IamFresh", category: "Prawns", image: "https://images.unsplash.com/photo-1604908176997-431c1c5c1f59?w=200&h=150&fit=crop", slug: "prawn-pulao", type: "regular",
      method: "Sauté prawns with onions, layer with basmati & coconut milk.", time: "90 min", date: "2022-03-24" },
    { title: "Chicken Biryani", author: "IamFresh", category: "Biryani", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&h=150&fit=crop", slug: "chicken-biryani", type: "biryani",
      method: "Marinate chicken, layer with half-cooked rice & saffron.", time: "80 min", date: "2022-03-20" },
    { title: "Fish Curry", author: "IamFresh", category: "Fish", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=150&fit=crop", slug: "fish-curry", type: "regular",
      method: "Cook fish in coconut gravy with spices.", time: "60 min", date: "2022-03-18" },
    { title: "Mutton Masala", author: "IamFresh", category: "Main Course", image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=200&h=150&fit=crop", slug: "mutton-masala", type: "regular",
      method: "Brown mutton, add spices & pressure cook.", time: "95 min", date: "2022-03-15" },
    { title: "Egg Curry", author: "IamFresh", category: "Main Course", image: null, slug: "egg-curry", type: "regular",
      method: "Boiled eggs simmered in onion-tomato masala.", time: "35 min", date: "2022-04-05" },
    { title: "Pepper Chicken", author: "IamFresh", category: "Chicken", image: null, slug: "pepper-chicken", type: "regular",
      method: "Sauté chicken with crushed pepper, curry leaves.", time: "45 min", date: "2022-05-01" },
    { title: "Grilled Fish", author: "IamFresh", category: "Fish", image: "https://images.unsplash.com/photo-1629701214829-9f3c5e98f5b3?w=200&h=150&fit=crop", slug: "grilled-fish", type: "regular",
      method: "Marinate fish with lemon & herbs, grill until charred.", time: "40 min", date: "2022-05-10" },
    { title: "Butter Chicken", author: "IamFresh", category: "Chicken", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&h=150&fit=crop", slug: "butter-chicken", type: "regular",
      method: "Tandoori chicken in rich tomato-butter gravy.", time: "70 min", date: "2022-05-12" },
    { title: "Tangdi Kabab", author: "IamFresh", category: "Kebab", image: null, slug: "tangdi-kabab", type: "regular",
      method: "Marinate drumsticks with malai & spices, roast.", time: "60 min", date: "2022-05-15" },
    { title: "Goan Fish Curry", author: "IamFresh", category: "Fish", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=150&fit=crop", slug: "goan-fish-curry", type: "regular",
      method: "Coconut curry with kokum and kingfish.", time: "55 min", date: "2022-05-18" },
    { title: "Chicken Lollipop", author: "IamFresh", category: "Snacks", image: null, slug: "chicken-lollipop", type: "regular",
      method: "Deep fried chicken wings in Schezwan sauce.", time: "40 min", date: "2022-05-20" },
    { title: "Prawn Gassi", author: "IamFresh", category: "Prawns", image: "https://images.unsplash.com/photo-1604908176997-431c1c5c1f59?w=200&h=150&fit=crop", slug: "prawn-gassi", type: "regular",
      method: "Mangalorean prawn curry with coconut.", time: "50 min", date: "2022-05-22" },
    { title: "Fish Finger", author: "IamFresh", category: "Snacks", image: null, slug: "fish-finger", type: "regular",
      method: "Crispy breaded fish strips, deep fried.", time: "30 min", date: "2022-06-01" },
    { title: "Chicken Soup", author: "IamFresh", category: "Soups", image: null, slug: "chicken-soup", type: "regular",
      method: "Clear soup with shredded chicken and herbs.", time: "25 min", date: "2022-06-03" },
    { title: "Prawn Cutlet", author: "IamFresh", category: "Snacks", image: null, slug: "prawn-cutlet", type: "regular",
      method: "Minced prawns coated in breadcrumbs and fried.", time: "35 min", date: "2022-06-05" },
    { title: "Biryani (Prawn)", author: "IamFresh", category: "Biryani", image: "https://images.unsplash.com/photo-1604908176997-431c1c5c1f59?w=200&h=150&fit=crop", slug: "prawn-biryani", type: "biryani",
      method: "Layered prawn biryani with aromatic spices.", time: "85 min", date: "2022-06-07" }
  ];

  const filterCategories = [
    { id: 'all', label: 'All recipes', icon: '🍽️' },
    { id: 'Main Course', label: 'Main Course', icon: '🍛' },
    { id: 'Breakfast', label: 'Breakfast', icon: '🍳' },
    { id: 'Anonymous', label: 'Anonymous', icon: '🕵️' },
    { id: 'Cake', label: 'Cake', icon: '🍰' },
    { id: 'Kebab', label: 'Kebab', icon: '🍢' },
    { id: 'Chinese food', label: 'Chinese food', icon: '🥡' },
    { id: 'Pickles', label: 'Pickles', icon: '🥒' },
    { id: 'Salad', label: 'Salad', icon: '🥗' },
    { id: 'Snacks', label: 'Snacks', icon: '🍿' },
    { id: 'Soups', label: 'Soups', icon: '🍲' },
    { id: 'Desserts', label: 'Desserts', icon: '🍨' },
    { id: 'Italian food', label: 'Italian food', icon: '🍝' },
    { id: 'Sandwich', label: 'Sandwich', icon: '🥪' },
    { id: 'Samosa', label: 'Samosa', icon: '🥟' },
    { id: 'Fish', label: 'Fish', icon: '🐟' },
    { id: 'Prawns', label: 'Prawns', icon: '🦐' },
    { id: 'Chicken', label: 'Chicken', icon: '🍗' },
    { id: 'Biryani', label: 'Biryani', icon: '🍚' }
  ];

  // Close filter menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterMenuRef.current && filterButtonRef.current && 
          !filterMenuRef.current.contains(event.target) && 
          !filterButtonRef.current.contains(event.target)) {
        setShowFilterMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const filteredRecipes = currentFilter === 'all' 
    ? recipes 
    : recipes.filter(r => r.category === currentFilter);

  const totalItems = filteredRecipes.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRecipes = filteredRecipes.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterChange = (category) => {
    setCurrentFilter(category);
    setCurrentPage(1);
    setShowFilterMenu(false);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      document.getElementById('recipeGrid')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const openRecipe = (recipe) => {
    // Check if it's a biryani recipe
    if (recipe.type === 'biryani' || recipe.category === 'Biryani') {
      // Navigate to the BiryaniRecipe page
      navigate('/recipe/biryani');
    } else {
      // For other recipes, you can add more recipe pages later
      // Uncomment to navigate to dynamic recipe pages when available
      // navigate(`/recipe/${recipe.slug}`);
    }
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

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="bg-gray-100 font-['Inter'] min-h-screen">
      {/* Main Content - Responsive */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-[80px] py-4 sm:py-6 md:py-8 mb-8 sm:mb-12 md:mb-16">
        {/* Header + Filter - Responsive */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3 sm:gap-4">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 flex items-center gap-2">
            <i className="fa-solid fa-book-open text-green-600 text-lg sm:text-2xl"></i>
            <span className="text-base sm:text-lg md:text-xl">Non‑Veg Recipe Book</span>
            <span className="text-red-500 font-bold text-sm sm:text-base">({filteredRecipes.length})</span>
          </h1>

          {/* Filter Dropdown - Responsive */}
          <div className="relative w-full sm:w-auto">
            <motion.button
              ref={filterButtonRef}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className="bg-white border border-gray-300 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition w-full sm:w-auto"
            >
              <i className="fa-solid fa-sliders-h text-gray-500"></i> 
              Filter 
              <span className="font-semibold text-green-700 ml-1 truncate max-w-[100px] sm:max-w-none">
                {currentFilter === 'all' ? 'All' : currentFilter}
              </span> 
              ▼
            </motion.button>

            <AnimatePresence>
              {showFilterMenu && (
                <motion.div
                  ref={filterMenuRef}
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 left-0 sm:left-auto mt-2 w-full sm:w-56 bg-white rounded-xl shadow-xl p-2 z-10 border max-h-80 overflow-y-auto"
                >
                  {filterCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleFilterChange(cat.id)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition text-sm ${
                        currentFilter === cat.id 
                          ? 'bg-green-100 text-green-700 font-medium' 
                          : 'hover:bg-green-50'
                      }`}
                    >
                      {cat.icon} {cat.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Recipe Flex Container - Using flex instead of grid */}
        {filteredRecipes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 sm:py-16 text-gray-400 text-base sm:text-lg"
          >
            <i className="fa-regular fa-face-frown text-4xl sm:text-5xl mb-3"></i> <br />
            No recipes match — try another filter!
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap -mx-2"
            id="recipeGrid"
          >
            <AnimatePresence>
              {paginatedRecipes.map((recipe, index) => (
                <motion.div
                  key={recipe.title}
                  variants={cardVariants}
                  whileHover={{ y: -3, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                  onClick={() => openRecipe(recipe)}
                  className="w-full sm:w-1/2 px-2 mb-4"
                >
                  <div className="bg-white rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-lg transition cursor-pointer h-full flex flex-col sm:flex-row">
                    {/* Image - Responsive */}
                    {recipe.image ? (
                      <img 
                        src={recipe.image} 
                        alt={recipe.title}
                        className="w-full sm:w-[120px] md:w-[150px] h-[180px] sm:h-[120px] md:h-[120px] object-cover rounded-lg shadow-sm mb-3 sm:mb-0"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full sm:w-[120px] md:w-[150px] h-[180px] sm:h-[120px] md:h-[120px] bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center text-gray-500 text-xs sm:text-sm border-2 border-dashed mb-3 sm:mb-0">
                        📷 no image
                      </div>
                    )}
                    
                    {/* Content - Responsive */}
                    <div className="sm:pl-4 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                        <h2 className="font-semibold text-base sm:text-lg text-gray-800 line-clamp-1">
                          {recipe.title}
                          {(recipe.type === 'biryani' || recipe.category === 'Biryani') && (
                            <span className="ml-2 text-[10px] sm:text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full">
                              Featured Recipe
                            </span>
                          )}
                        </h2>
                        <span className="bg-orange-100 text-orange-800 text-[10px] sm:text-xs px-2 py-0.5 rounded-full border border-orange-300 self-start sm:self-center w-fit">
                          <i className="fa-solid fa-drumstick-bite mr-1"></i>non-veg
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-500 mb-1 flex flex-wrap items-center gap-1">
                        <i className="fa-regular fa-user mr-1"></i> {recipe.author} · 
                        <span className="text-[10px] sm:text-xs bg-gray-200 px-1.5 sm:px-2 py-0.5 rounded-full">{recipe.category}</span>
                      </p>
                      <p className="text-xs sm:text-sm text-gray-700 line-clamp-2">{recipe.method}</p>
                      <div className="flex flex-wrap justify-between text-[10px] sm:text-xs text-gray-500 mt-2 items-center gap-1">
                        <span className="flex items-center gap-1">
                          <i className="fa-regular fa-clock"></i> {recipe.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <i className="fa-regular fa-calendar"></i> {recipe.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Pagination - Responsive */}
        {totalPages > 1 && filteredRecipes.length > 0 && (
          <div className="flex justify-center items-center mt-6 sm:mt-8 md:mt-10 space-x-1 sm:space-x-2 flex-wrap gap-1 sm:gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-2 sm:px-3 py-1 border rounded-lg text-xs sm:text-sm ${
                currentPage === 1 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:bg-gray-100'
              }`}
            >
              « Prev
            </motion.button>
            
            {getPageNumbers().map((page, index) => (
              page === '...' ? (
                <span key={`dots-${index}`} className="px-1 sm:px-2 text-xs sm:text-sm">…</span>
              ) : (
                <motion.button
                  key={page}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePageChange(page)}
                  className={`px-2 sm:px-3 py-1 border rounded-lg text-xs sm:text-sm ${
                    currentPage === page 
                      ? 'bg-green-500 text-white border-green-500' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {page}
                </motion.button>
              )
            ))}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-2 sm:px-3 py-1 border rounded-lg text-xs sm:text-sm ${
                currentPage === totalPages 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:bg-gray-100'
              }`}
            >
              Next »
            </motion.button>
          </div>
        )}
      </div>

      <CitiesAndSearches/>
    </div>
  );
};

export default RecipeBook;