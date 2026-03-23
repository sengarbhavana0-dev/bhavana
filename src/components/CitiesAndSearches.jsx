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
      className="bg-gray-100 px-[80px] py-8"
    >
      {/* Cities We Serve */}
      <motion.div variants={itemVariants}>
        <h3 className="text-[18px] font-semibold mt-[30px] mb-[15px]">
          CITIES WE SERVE
        </h3>
        <div className="flex gap-[25px] text-[#333]">
          {cities.map((city, index) => (
            <motion.span
              key={index}
              whileHover={{ scale: 1.05, color: '#dc2626' }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer hover:text-red-600 transition-colors duration-200"
              onClick={() => handleCityClick(city)}
            >
              {city}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Popular Searches */}
      <motion.div variants={itemVariants}>
        <h3 className="text-[18px] font-semibold mt-[30px] mb-[15px]">
          POPULAR SEARCHES
        </h3>

        {/* Render each category */}
        {Object.entries(searchData).map(([category, items], categoryIndex) => (
          <motion.div
            key={category}
            variants={itemVariants}
            className="search-block border-t border-[#ddd] pt-[20px] mt-[20px] first:border-t-0 first:pt-0 first:mt-0"
          >
            <h4 className="mb-[10px] text-[16px] font-semibold">
              {category}
            </h4>
            <div className="search-items flex flex-wrap gap-[18px] text-[14px] text-[#444]">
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