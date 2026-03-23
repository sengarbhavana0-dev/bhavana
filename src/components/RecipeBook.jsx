import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CitiesAndSearches from './CitiesAndSearches';

const RecipeBook = () => {
  const navigate = useNavigate();
  const [currentFilter, setCurrentFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const filterMenuRef = useRef(null);
  const filterButtonRef = useRef(null);
  
  const itemsPerPage = 10;

  // Recipe data
  const recipes = [
    { title: "Ambur Chicken", author: "IamFresh", category: "Chicken", image: null,
      method: "Marinate chicken with red chillies & fennel. Slow cook with curd.", time: "90 min", date: "2022-03-28" },
    { title: "Prawn Pulao", author: "IamFresh", category: "Prawns", image: "https://images.unsplash.com/photo-1604908176997-431c1c5c1f59?w=200&h=150&fit=crop",
      method: "Sauté prawns with onions, layer with basmati & coconut milk.", time: "90 min", date: "2022-03-24" },
    { title: "Chicken Biryani", author: "IamFresh", category: "Biryani", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&h=150&fit=crop",
      method: "Marinate chicken, layer with half-cooked rice & saffron.", time: "80 min", date: "2022-03-20" },
    { title: "Fish Curry", author: "IamFresh", category: "Fish", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=150&fit=crop",
      method: "Cook fish in coconut gravy with spices.", time: "60 min", date: "2022-03-18" },
    { title: "Mutton Masala", author: "IamFresh", category: "Main Course", image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=200&h=150&fit=crop",
      method: "Brown mutton, add spices & pressure cook.", time: "95 min", date: "2022-03-15" },
    { title: "Egg Curry", author: "IamFresh", category: "Main Course", image: null,
      method: "Boiled eggs simmered in onion-tomato masala.", time: "35 min", date: "2022-04-05" },
    { title: "Pepper Chicken", author: "IamFresh", category: "Chicken", image: null,
      method: "Sauté chicken with crushed pepper, curry leaves.", time: "45 min", date: "2022-05-01" },
    { title: "Grilled Fish", author: "IamFresh", category: "Fish", image: "https://images.unsplash.com/photo-1629701214829-9f3c5e98f5b3?w=200&h=150&fit=crop",
      method: "Marinate fish with lemon & herbs, grill until charred.", time: "40 min", date: "2022-05-10" },
    { title: "Butter Chicken", author: "IamFresh", category: "Chicken", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&h=150&fit=crop",
      method: "Tandoori chicken in rich tomato-butter gravy.", time: "70 min", date: "2022-05-12" },
    { title: "Tangdi Kabab", author: "IamFresh", category: "Kebab", image: null,
      method: "Marinate drumsticks with malai & spices, roast.", time: "60 min", date: "2022-05-15" },
    { title: "Goan Fish Curry", author: "IamFresh", category: "Fish", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=150&fit=crop",
      method: "Coconut curry with kokum and kingfish.", time: "55 min", date: "2022-05-18" },
    { title: "Chicken Lollipop", author: "IamFresh", category: "Snacks", image: null,
      method: "Deep fried chicken wings in Schezwan sauce.", time: "40 min", date: "2022-05-20" },
    { title: "Prawn Gassi", author: "IamFresh", category: "Prawns", image: "https://images.unsplash.com/photo-1604908176997-431c1c5c1f59?w=200&h=150&fit=crop",
      method: "Mangalorean prawn curry with coconut.", time: "50 min", date: "2022-05-22" },
    { title: "Fish Finger", author: "IamFresh", category: "Snacks", image: null,
      method: "Crispy breaded fish strips, deep fried.", time: "30 min", date: "2022-06-01" },
    { title: "Chicken Soup", author: "IamFresh", category: "Soups", image: null,
      method: "Clear soup with shredded chicken and herbs.", time: "25 min", date: "2022-06-03" },
    { title: "Prawn Cutlet", author: "IamFresh", category: "Snacks", image: null,
      method: "Minced prawns coated in breadcrumbs and fried.", time: "35 min", date: "2022-06-05" },
    { title: "Biryani (Prawn)", author: "IamFresh", category: "Biryani", image: "https://images.unsplash.com/photo-1604908176997-431c1c5c1f59?w=200&h=150&fit=crop",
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

  // Auto-hide toast message
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 1900);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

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
    showToast(`Filter: ${category === 'all' ? 'All' : category}`);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      document.getElementById('recipeGrid')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const openRecipe = (title) => {
    showToast(`Opening ${title} recipe page (coming soon)`);
    // Navigate to recipe detail page if needed
    // navigate(`/recipe/${title.toLowerCase().replace(/\s+/g, '-')}`);
  };

  const showToast = (message) => {
    setToastMessage(message);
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
      {/* Main Content */}
      <div className="ml-[80px] mr-[80px] mt-8 mb-16">
        {/* Header + Filter */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
            <i className="fa-solid fa-book-open text-green-600"></i>
            Non‑Veg Recipe Book (
            <span className="text-red-500 font-bold">{filteredRecipes.length}</span>
            )
          </h1>

          {/* Filter Dropdown */}
          <div className="relative">
            <motion.button
              ref={filterButtonRef}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className="bg-white border border-gray-300 px-5 py-2 rounded-full text-sm shadow-sm flex items-center gap-2 hover:bg-gray-50 transition"
            >
              <i className="fa-solid fa-sliders-h text-gray-500"></i> 
              Filter 
              <span className="font-semibold text-green-700 ml-1">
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
                  className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl p-2 z-10 border max-h-80 overflow-y-auto"
                >
                  {filterCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleFilterChange(cat.id)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition ${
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

        {/* Recipe Grid */}
        {filteredRecipes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 text-gray-400 text-lg"
          >
            <i className="fa-regular fa-face-frown text-5xl mb-3"></i> <br />
            No recipes match — try another filter!
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-6"
            id="recipeGrid"
          >
            <AnimatePresence>
              {paginatedRecipes.map((recipe, index) => (
                <motion.div
                  key={recipe.title}
                  variants={cardVariants}
                  whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                  onClick={() => openRecipe(recipe.title)}
                  className="flex bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition cursor-pointer"
                >
                  {/* Image */}
                  {recipe.image ? (
                    <img 
                      src={recipe.image} 
                      alt={recipe.title}
                      className="w-[150px] h-[120px] object-cover rounded-lg shadow-sm"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-[150px] h-[120px] bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center text-gray-500 text-sm border-2 border-dashed">
                      📷 no image
                    </div>
                  )}
                  
                  {/* Content */}
                  <div className="pl-4 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-semibold text-lg text-gray-800">{recipe.title}</h2>
                      <span className="bg-orange-100 text-orange-800 text-xs px-2 py-0.5 rounded-full border border-orange-300">
                        <i className="fa-solid fa-drumstick-bite mr-1"></i>non-veg
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-1 flex items-center">
                      <i className="fa-regular fa-user mr-1"></i> {recipe.author} · 
                      <span className="text-xs bg-gray-200 px-2 py-0.5 rounded-full ml-1">{recipe.category}</span>
                    </p>
                    <p className="text-sm text-gray-700 line-clamp-2">{recipe.method}</p>
                    <div className="flex justify-between text-xs text-gray-500 mt-2 items-center">
                      <span className="flex items-center gap-1">
                        <i className="fa-regular fa-clock"></i> {recipe.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <i className="fa-regular fa-calendar"></i> {recipe.date}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && filteredRecipes.length > 0 && (
          <div className="flex justify-center items-center mt-10 space-x-2 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-3 py-1 border rounded-lg text-sm ${
                currentPage === 1 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:bg-gray-100'
              }`}
            >
              « Prev
            </motion.button>
            
            {getPageNumbers().map((page, index) => (
              page === '...' ? (
                <span key={`dots-${index}`} className="px-2">…</span>
              ) : (
                <motion.button
                  key={page}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-1 border rounded-lg text-sm ${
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
              className={`px-3 py-1 border rounded-lg text-sm ${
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

      {/* Toast Message */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-5 py-3 rounded-full shadow-xl text-sm z-50"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
      <CitiesAndSearches/>
    </div>
  );
};

export default RecipeBook;