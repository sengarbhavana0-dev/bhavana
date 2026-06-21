import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import fishImage from '../assets/fish.webp';
// import muttonImage from '../assets/mutton.webp';
// import chickenImage from '../assets/chicken.webp';
// import eggsImage from '../assets/eggs.webp';
// import marinadesImage from '../assets/marinades.webp';
// import readyToEatImage from '../assets/ready-to-eat.webp';

const CategoriesSection = () => {
  const navigate = useNavigate();
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = [
    {
      id: 'fish',
      name: 'Fish',
      image: fishImage,
      path: '/categories/fish',
      altText: 'Fresh Fish',
      categoryKey: 'fish'
    },
    {
      id: 'mutton',
      name: 'Mutton',
      image: fishImage,
      path: '/categories/mutton',
      altText: 'Fresh Mutton',
      categoryKey: 'mutton'
    },
    {
      id: 'chicken',
      name: 'Chicken',
      image: fishImage,
      path: '/categories/chicken',
      altText: 'Fresh Chicken',
      categoryKey: 'chicken'
    },
    {
      id: 'eggs',
      name: 'Eggs',
      image: fishImage,
      path: '/categories/eggs',
      altText: 'Fresh Eggs',
      categoryKey: 'eggs'
    },
    {
      id: 'marinades',
      name: 'Marinades',
      image: fishImage,
      path: '/categories/marinades',
      altText: 'Marinated Products',
      categoryKey: 'marinades'
    },
    {
      id: 'ready-to-eat',
      name: 'Ready to Eat',
      image: fishImage,
      path: '/categories/ready-to-eat',
      altText: 'Ready to Eat Meals',
      categoryKey: 'ready_to_eat'
    }
  ];

  const handleCategoryClick = (categoryPath, event) => {
    event.preventDefault();
    navigate(categoryPath);
  };

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet" />
      
      <section 
        id="categories-section"
        className="w-full py-16 bg-gradient-to-br from-gray-50 via-white to-gray-100 flex flex-col items-center"
        style={{ width: '100vw', position: 'relative', left: '50%', right: '50%', marginLeft: '-50vw', marginRight: '-50vw' }}
      >
        <div className="w-full px-5 lg:px-10 xl:px-16 2xl:px-24 3xl:px-32 4xl:px-48">
          {/* Heading with Gradient Underline */}
          <div className="text-center mb-12">
            <h2 
              className="text-[32px] md:text-[42px] lg:text-[48px] xl:text-[56px] 2xl:text-[64px] font-bold inline-block relative"
              style={{
                fontFamily: "'Playfair Display', serif",
                background: 'linear-gradient(135deg, #1f2937, #4b5563)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                letterSpacing: '-0.02em'
              }}
            >
              CATEGORIES
            </h2>
            {/* Red-Black-Green Gradient Underline */}
            <div 
              className="mt-3 mx-auto rounded-full"
              style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, #dc2626, #1f2937, #22c55e)',
                borderRadius: '4px'
              }}
            />
          </div>

          {/* Categories Grid */}
          <div className="categories-wrapper">
            {categories.map((category) => (
              <a
                key={category.id}
                href={category.path}
                onClick={(e) => handleCategoryClick(category.path, e)}
                className="category-item"
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <div 
                  className="bg-white rounded-xl shadow-md flex flex-col overflow-hidden h-full transition-all duration-300"
                  style={{
                    transform: hoveredCategory === category.id ? 'translateY(-4px)' : 'translateY(0)',
                    boxShadow: hoveredCategory === category.id 
                      ? '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)' 
                      : '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)'
                  }}
                >
                  <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    <img
                      src={category.image}
                      alt={category.altText}
                      className="w-full object-cover transition-transform duration-500"
                      style={{
                        transform: hoveredCategory === category.id ? 'scale(1.05)' : 'scale(1)',
                        height: 'auto'
                      }}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/images/placeholder-category.jpg';
                      }}
                    />
                    
                    {/* Simple overlay on hover */}
                    <div 
                      className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent transition-opacity duration-300"
                      style={{
                        opacity: hoveredCategory === category.id ? 1 : 0
                      }}
                    />
                  </div>
                  
                  <h3 
                    className="p-4 text-center font-semibold m-0 transition-all duration-300"
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: '1.125rem',
                      color: hoveredCategory === category.id ? '#f97316' : '#1f2937'
                    }}
                  >
                    {category.name}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>

        <style>{`
          /* Edge to edge fix */
          html, body {
            overflow-x: hidden;
          }
          
          /* Base styles - Desktop first approach */
          .categories-wrapper {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 32px;
            padding: 20px 0;
          }
          
          .category-item {
            text-decoration: none;
            color: inherit;
            cursor: pointer;
            display: block;
          }
          
          .category-item img {
            aspect-ratio: 4 / 3;
            width: 100%;
            background: linear-gradient(
              90deg,
              #f0f0f0 0%,
              #e0e0e0 50%,
              #f0f0f0 100%
            );
            background-size: 1000px 100%;
            animation: shimmer 2s infinite;
          }
          
          /* Larger Desktops (1200px - 1600px) */
          @media (min-width: 1280px) and (max-width: 1535px) {
            .categories-wrapper {
              gap: 40px;
            }
            
            .category-item h3 {
              font-size: 1.25rem !important;
              padding: 1.25rem !important;
            }
          }
          
          /* Extra Large Desktops (1600px - 1920px) */
          @media (min-width: 1536px) and (max-width: 1919px) {
            .categories-wrapper {
              gap: 48px;
              padding: 30px 0;
            }
            
            .category-item h3 {
              font-size: 1.35rem !important;
              padding: 1.5rem !important;
            }
          }
          
          /* Ultra Wide Screens (1920px - 2560px) */
          @media (min-width: 1920px) and (max-width: 2559px) {
            .categories-wrapper {
              grid-template-columns: repeat(4, 1fr);
              gap: 50px;
              padding: 40px 0;
              max-width: 1800px;
              margin: 0 auto;
            }
            
            .category-item h3 {
              font-size: 1.4rem !important;
              padding: 1.6rem !important;
            }
          }
          
          /* 4K Screens (2560px and above) */
          @media (min-width: 2560px) {
            .categories-wrapper {
              grid-template-columns: repeat(4, 1fr);
              gap: 60px;
              padding: 50px 0;
              max-width: 2200px;
              margin: 0 auto;
            }
            
            .category-item h3 {
              font-size: 1.6rem !important;
              padding: 1.8rem !important;
            }
            
            .categories-section-heading {
              font-size: 80px !important;
            }
          }
          
          /* Tablet: 2 columns */
          @media (max-width: 1024px) and (min-width: 768px) {
            .categories-wrapper {
              grid-template-columns: repeat(2, 1fr);
              gap: 24px;
            }
          }
          
          /* Mobile: 2 columns */
          @media (max-width: 767px) {
            .categories-wrapper {
              grid-template-columns: repeat(2, 1fr);
              gap: 16px;
              padding: 10px 0;
            }
            
            .category-item img {
              height: auto;
              aspect-ratio: 4 / 3;
            }
            
            .category-item h3 {
              font-size: 14px !important;
              padding: 12px 8px !important;
            }
          }
          
          /* Very small devices (below 480px) */
          @media (max-width: 480px) {
            .categories-wrapper {
              gap: 12px;
            }
            
            .category-item img {
              aspect-ratio: 4 / 3;
            }
            
            .category-item h3 {
              font-size: 12px !important;
              padding: 10px 6px !important;
            }
          }
          
          /* Smooth transitions */
          .category-item div,
          .category-item img,
          .category-item h3 {
            transition: all 0.3s ease;
          }
          
          /* Loading skeleton animation */
          @keyframes shimmer {
            0% {
              background-position: -1000px 0;
            }
            100% {
              background-position: 1000px 0;
            }
          }
          
          .category-item img.loaded {
            animation: none;
            background: none;
          }
        `}</style>
      </section>
    </>
  );
};

export default CategoriesSection;