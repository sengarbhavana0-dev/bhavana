import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const CitiesAndSearches = () => {
  const navigate = useNavigate();

  const cities = ['Nagpur', 'Jalgaon', 'Navsari', 'Bhusawal'];

  const searchData = {
    Fish: [
      'Fresh Rohu Cut (with Head)',
      'Fresh Rohu Cut (without Head)',
      'Fresh Catla Cut (with Head)',
      'Fresh Catla Cut (without Head)',
      'Tilapia',
      'Vaam',
      'Prawn Unclean Mid or small size',
      'Prawn Headless Clean Mid or Small',
      'Black Pomfret'
    ],
    Mutton: [
      'Goat Boneless',
      'Goat Mince/Keema',
      'Goat Biriyani Cut',
      'Goat Curry Cut',
      'Goat Rib Chops',
      'Lamb Curry Cut',
      'Lamb Biryani Cut',
      'Goat Mutton Shoulder Cut',
      'Goat Mutton Liver',
      'Goat Brain',
      'Goat Shanks'
    ],
    Chicken: [
      'Chicken Curry Cut - Skinless',
      'Chicken Boneless Tikka Cut',
      'Chicken Curry Cut - With Skin',
      'Chicken Breast Boneless - Skinless',
      'Chicken Lollipop',
      'Chicken Drumstick - With Skin',
      'Chicken minced',
      'Chicken Biryani Cut - Skinless',
      'Whole Chicken - With Skin',
      'Chicken Small Boneless'
    ],
    Eggs: [
      'Classic Eggs',
      'Country Chicken Eggs'
    ],
    Marinades: [
      'Purani Dilli ki Mutton Seekh Kebab'
    ],
    'Ready to Eat': [
      'Chicken Seekh Kebab',
      'Mutton Seekh Kebab',
      'Chicken Fries',
      'Chicken Biryani',
      'Mutton Biryani',
      'Chicken Samosa',
      'Mutton Samosa'
    ]
  };

  const handleCityClick = (city) => {
    console.log(`Selected city: ${city}`);
    // Add navigation or action logic here
  };

  const handleSearchClick = (searchTerm, category) => {
    console.log(`Search clicked: ${searchTerm} from ${category}`);
    // Add search navigation logic here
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
    <motion.section 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-gray-100 px-4 sm:px-6 md:px-8 lg:px-[80px] py-6 sm:py-8 md:py-10 lg:py-12"
    >
      {/* Cities We Serve */}
      <motion.div variants={itemVariants}>
        <h3 className="text-[16px] sm:text-[17px] md:text-[18px] font-semibold mt-4 sm:mt-6 md:mt-8 lg:mt-[30px] mb-2 sm:mb-3 md:mb-4 lg:mb-[15px]">
          CITIES WE SERVE
        </h3>
        <div className="flex flex-wrap gap-3 sm:gap-4 md:gap-5 lg:gap-[25px] text-[#333]">
          {cities.map((city, index) => (
            <motion.span
              key={index}
              whileHover={{ scale: 1.05, color: '#dc2626' }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer hover:text-red-600 transition-colors duration-200 text-[14px] sm:text-[15px] md:text-[16px]"
              onClick={() => handleCityClick(city)}
            >
              {city}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Popular Searches */}
      <motion.div variants={itemVariants}>
        <h3 className="text-[16px] sm:text-[17px] md:text-[18px] font-semibold mt-6 sm:mt-8 md:mt-10 lg:mt-[30px] mb-2 sm:mb-3 md:mb-4 lg:mb-[15px]">
          POPULAR SEARCHES
        </h3>

        {/* Render each category */}
        {Object.entries(searchData).map(([category, items], categoryIndex) => (
          <motion.div
            key={category}
            variants={itemVariants}
            className="search-block border-t border-[#ddd] pt-4 sm:pt-5 md:pt-[20px] mt-4 sm:mt-5 md:mt-[20px] first:border-t-0 first:pt-0 first:mt-0"
          >
            <h4 className="mb-2 sm:mb-2.5 md:mb-3 lg:mb-[10px] text-[15px] sm:text-[15.5px] md:text-[16px] font-semibold">
              {category}
            </h4>
            <div className="search-items flex flex-wrap gap-2 sm:gap-3 md:gap-4 lg:gap-[18px] text-[12px] sm:text-[13px] md:text-[14px] text-[#444]">
              {items.map((item, itemIndex) => (
                <motion.span
                  key={itemIndex}
                  whileHover={{ scale: 1.05, color: '#dc2626' }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer hover:text-red-600 transition-colors duration-200"
                  onClick={() => handleSearchClick(item, category)}
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default CitiesAndSearches;