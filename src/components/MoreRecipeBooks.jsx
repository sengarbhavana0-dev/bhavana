import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MoreRecipeBooks = ({ recipes, currentRecipeSlug = null }) => {
  const navigate = useNavigate();
  const [displayRecipes, setDisplayRecipes] = useState([]);

  // Filter out the current recipe if provided, otherwise show all
  const getRandomRecipes = (allRecipes, currentSlug) => {
    let filteredRecipes = allRecipes;
    
    // Only filter if currentSlug is provided
    if (currentSlug) {
      filteredRecipes = allRecipes.filter(recipe => recipe.slug !== currentSlug);
    }
    
    // Shuffle the array to get random recipes
    const shuffled = [...filteredRecipes];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    // Return first 6 recipes
    return shuffled.slice(0, 6);
  };

  // Default placeholder image
  const defaultImage = "https://via.placeholder.com/100x100?text=Recipe";

  // Only generate random recipes when recipes or currentRecipeSlug changes
  useEffect(() => {
    if (recipes && recipes.length > 0) {
      const randomRecipes = getRandomRecipes(recipes, currentRecipeSlug);
      setDisplayRecipes(randomRecipes);
    } else {
      setDisplayRecipes([]);
    }
  }, [recipes, currentRecipeSlug]); // Re-run only when these dependencies change

  const handleRecipeClick = (slug) => {
    navigate(`/recipe/${slug}`);
  };

  if (displayRecipes.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200 flex items-center gap-2">
          <i className="fa-solid fa-book-open text-orange-500"></i>
          More Recipe Books
        </h3>
        <p className="text-gray-500 text-center py-4">No more recipes available</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200 flex items-center gap-2">
        <i className="fa-solid fa-book-open text-orange-500"></i>
        More Recipe Books
      </h3>
      
      <div className="space-y-3">
        {displayRecipes.map((recipe, index) => (
          <div
            key={recipe.slug || index}
            onClick={() => handleRecipeClick(recipe.slug)}
            className="group cursor-pointer transition-all duration-200 hover:translate-x-1"
          >
            <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-orange-50 transition">
              {/* Recipe Image */}
              <div className="flex-shrink-0">
                <img 
                  src={recipe.image || defaultImage} 
                  alt={recipe.title}
                  className="w-12 h-12 rounded-lg object-cover shadow-sm group-hover:shadow-md transition"
                  onError={(e) => {
                    e.target.src = defaultImage;
                  }}
                />
              </div>
              
              {/* Recipe Details */}
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-800 group-hover:text-orange-600 transition line-clamp-1">
                  {recipe.title}
                </h4>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                    {recipe.category}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <i className="fa-regular fa-clock"></i>
                    {recipe.time || "30 min"}
                  </span>
                </div>
              </div>
              
              {/* Arrow Icon */}
              <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-orange-500 transition text-xs mt-3 flex-shrink-0"></i>
            </div>
          </div>
        ))}
      </div>

      {/* View All Link */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <button
          onClick={() => navigate('/recipe')}
          className="w-full text-center text-sm text-orange-600 hover:text-orange-700 font-medium flex items-center justify-center gap-1 transition"
        >
          <span>View All Recipes</span>
          <i className="fa-solid fa-arrow-right text-xs"></i>
        </button>
      </div>
    </div>
  );
};

export default MoreRecipeBooks;