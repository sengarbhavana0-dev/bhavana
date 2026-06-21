import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MoreRecipeBooks from './MoreRecipeBooks'; 

const Recipe = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  // Memoized related recipes (prevent re-render)
  const relatedRecipes = useMemo(() => [
    { title: "Mutton Goli Biryani", slug: "mutton-goli-biryani", category: "Biryani", time: "75 min" },
    { title: "Awadhi Biryani", slug: "awadhi-biryani", category: "Biryani", time: "90 min" },
    { title: "Keema Biryani", slug: "keema-biryani", category: "Biryani", time: "60 min" },
    { title: "Jackfruit Biryani", slug: "jackfruit-biryani", category: "Biryani", time: "70 min" },
    { title: "Almond Mix Grain", slug: "almond-mix-grain", category: "Rice", time: "45 min" },
    { title: "Chicken Dum Biryani", slug: "chicken-dum-biryani", category: "Biryani", time: "85 min" }
  ], []);

  // Memoized recipe data
  const recipeData = useMemo(() => ({
    id: 1,
    name: 'Ambur Chicken',
    postedBy: 'IamFresh',
    postedDate: '28 Mar, 2022 11:01 AM',
    cookingTime: '90 Minute',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=400&fit=crop&q=70',
    ingredients: [
      '2 1/2 cup Arborio rice',
      '2 onion',
      '1 tablespoon ginger paste',
      '1/3 cup hung curd',
      '1 handful mint leaves',
      '1 gm bay leaf',
      'salt as required',
      '15 red chilli',
      '500 gm chicken',
      '2 tomato',
      '2 tablespoon garlic paste',
      '1 handful coriander leaves',
      '2 inches cinnamon stick',
      '3 green cardamom',
      '1/4 cup vegetable oil',
      '3 litre water'
    ],
    method: [
      { step: 1, text: 'To prepare this delicious biryani recipe, wash and soak red chillies in water for 20 minutes. Then grind it into a thick paste by adding very little water.' },
      { step: 2, text: 'Similarly, wash short grain or arborio rice and chicken. Soak the rice for 30 minutes.' },
      { step: 3, text: 'Boil 3 liters of water in a large dish and add soaked rice.' },
      { step: 4, text: 'Cook until 3/4th done and drain.' },
      { step: 5, text: 'Heat oil and add curd carefully.' },
      { step: 6, text: 'Add spices and onions.' },
      { step: 7, text: 'Add chicken and cook.' },
      { step: 8, text: 'Add coriander, tomatoes and mint.' },
      { step: 9, text: 'Add chili paste and cook.' },
      { step: 10, text: 'Layer rice and cook on dum.' },
      { step: 11, text: 'Cook 20 minutes.' },
      { step: 12, text: 'Serve hot.' }
    ]
  }), []);

  // FAST LOAD (Removed setTimeout)
  useEffect(() => {
    setRecipe(recipeData);
    setLoading(false);
  }, [id, recipeData]);

  const handleBackToRecipeBook = () => {
    navigate('/recipe');
  };

  // Skeleton loader (Better FCP)
  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 w-1/2 mb-4 rounded"></div>
            <div className="h-4 bg-gray-200 w-1/3 mb-2 rounded"></div>
            <div className="h-4 bg-gray-200 w-1/4 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      {/* Breadcrumb */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="text-sm text-gray-500">
            <span onClick={() => navigate('/')} className="hover:text-orange-500 cursor-pointer">
              Home
            </span>
            {' > '}
            <span onClick={handleBackToRecipeBook} className="hover:text-orange-500 cursor-pointer">
              Recipe Book
            </span>
            {' > '}
            <span className="text-gray-800">Biryani</span>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Left */}
          <div className="lg:flex-1">

            {/* Header */}
            <div className="flex justify-between items-start gap-6 mb-8">

              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                  {recipe.name}
                </h1>

                <div className="text-gray-500 text-sm space-y-1">
                  <p>Posted By : {recipe.postedBy}</p>
                  <p>{recipe.postedDate}</p>
                  <p>Cooking Time : {recipe.cookingTime}</p>
                </div>
              </div>

              {/* Optimized Rotating Image */}
              <div className="relative w-24 h-24 md:w-28 md:h-28 flex-shrink-0">
                
                <div className="absolute inset-0 rounded-full border-2 border-orange-500 shadow-md"></div>

                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="absolute inset-1 w-full h-full object-cover rounded-full animate-spin-slow"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width="112"
                  height="112"
                />

              </div>

            </div>

            {/* Ingredients */}
            <div className="mb-10">
              <h2 className="text-2xl font-semibold mb-4">Ingredients</h2>
              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex gap-2 text-gray-700">
                    <span>-</span>
                    <span>{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Method */}
            <div className="mb-10">
              <h2 className="text-2xl font-semibold mb-4">Method</h2>
              <div className="space-y-4">
                {recipe.method.map(step => (
                  <div key={step.step}>
                    <p className="font-semibold">Step {step.step}</p>
                    <p className="text-gray-700">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <div className="lg:w-80">
            <MoreRecipeBooks recipes={relatedRecipes} currentRecipeSlug={id} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Recipe;