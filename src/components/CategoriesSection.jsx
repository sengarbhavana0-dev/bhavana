import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import fishImage from '../assets/fish.webp';  

const CategoriesSection = () => {
  const navigate = useNavigate();
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = [
    {
      id: 'fish',
      name: 'Fish',
      image: fishImage,  
      path: '/Categories/fish.html',
      altText: 'Fresh Fish'
    },
    {
      id: 'mutton',
      name: 'Mutton',
      image: fishImage,  
      path: '/Categories/mutton.html',
      altText: 'Fresh Mutton'
    },
    {
      id: 'chicken',
      name: 'Chicken',
      image: fishImage,
      path: '/Categories/chicken.html',
      altText: 'Fresh Chicken'
    },
    {
      id: 'eggs',
      name: 'Eggs',
      image: fishImage,
      path: '/Categories/eggs.html',
      altText: 'Fresh Eggs'
    },
    {
      id: 'marinades',
      name: 'Marinades',
      image: fishImage,
      path: '/Categories/marinades.html',
      altText: 'Marinated Products'
    },
    {
      id: 'ready-to-eat',
      name: 'Ready to Eat',
      image: fishImage,
      path: '/Categories/ready-to-eat.html',
      altText: 'Ready to Eat Meals'
    }
  ];

  const handleCategoryClick = (categoryPath, event) => {
    event.preventDefault();
    navigate(categoryPath);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section 
      id="categories-section"
      className="w-full py-16 bg-gray-100 flex flex-col items-center"
    >
      <div className="max-w-7xl w-full px-5">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[30px] font-semibold text-center mb-10 font-['Poppins',sans-serif]"
        >
          CATEGORIES
        </motion.h2>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex gap-8 overflow-x-auto pb-5 lg:flex-wrap lg:justify-center lg:overflow-x-visible categories-wrapper"
          style={{ scrollBehavior: 'smooth' }}
        >
          {categories.map((category) => (
            <motion.a
              key={category.id}
              href={category.path}
              variants={itemVariants}
              onClick={(e) => handleCategoryClick(category.path, e)}
              className="min-w-[220px] no-underline text-inherit cursor-pointer"
              onMouseEnter={() => setHoveredCategory(category.id)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <motion.div
                className="bg-white rounded-xl shadow-md flex flex-col overflow-hidden"
                animate={{
                  y: hoveredCategory === category.id ? -8 : 0,
                  boxShadow: hoveredCategory === category.id 
                    ? '0 20px 25px -5px rgba(0,0,0,0.1)' 
                    : '0 4px 6px rgba(0,0,0,0.1)'
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <motion.div className="relative overflow-hidden">
                  <motion.img
                    src={category.image}
                    alt={category.altText}
                    className="w-full h-40 object-cover rounded-t-xl"
                    animate={{
                      scale: hoveredCategory === category.id ? 1.05 : 1
                    }}
                    transition={{ duration: 0.5 }}
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/placeholder-category.jpg';
                    }}
                  />
                </motion.div>
                <motion.h3
                  className="p-4 text-lg font-semibold text-center font-['Poppins',sans-serif] m-0"
                  animate={{
                    color: hoveredCategory === category.id ? '#10b981' : '#1f2937'
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {category.name}
                </motion.h3>
              </motion.div>
            </motion.a>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .categories-wrapper {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            overflow-x: visible;
          }
        }
        
        .categories-wrapper::-webkit-scrollbar {
          height: 8px;
        }
        
        .categories-wrapper::-webkit-scrollbar-track {
          background: #e5e7eb;
          border-radius: 4px;
        }
        
        .categories-wrapper::-webkit-scrollbar-thumb {
          background: #9ca3af;
          border-radius: 4px;
        }
        
        .categories-wrapper::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
      `}</style>
    </section>
  );
};

export default CategoriesSection;