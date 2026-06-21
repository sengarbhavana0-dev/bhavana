import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const CitiesAndSearches = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const controls = useAnimation();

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
  };

  const handleSearchClick = (searchTerm, category) => {
    console.log(`Search clicked: ${searchTerm} from ${category}`);
  };

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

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

  // Animation variants for cities - slide from left
  const cityVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: -60,
      transition: {
        duration: 0.5
      }
    }),
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        type: 'spring',
        damping: 12,
        stiffness: 100
      }
    })
  };

  // Animation variants for category headings - slide from left
  const categoryHeadingVariants = {
    hidden: {
      opacity: 0,
      x: -50,
      transition: {
        duration: 0.5
      }
    },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
        type: 'spring',
        damping: 15,
        stiffness: 100
      }
    })
  };

  // Animation variants for search items - slide from left with stagger
  const searchItemVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: -40,
      transition: {
        duration: 0.4
      }
    }),
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        delay: index * 0.03,
        type: 'spring',
        damping: 12,
        stiffness: 100
      }
    })
  };

  // Animation variants for main headings
  const headingVariants = {
    hidden: {
      opacity: 0,
      x: -80,
      scale: 0.9,
      transition: {
        duration: 0.6
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        type: 'spring',
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      
      <motion.section 
        ref={sectionRef}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        className="bg-white px-4 sm:px-6 md:px-8 lg:px-[80px] py-6 sm:py-8 md:py-10 lg:py-12 overflow-hidden"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* Cities We Serve */}
        <motion.div variants={headingVariants}>
          <h3 
            className="text-[16px] sm:text-[17px] md:text-[18px] font-bold mt-4 sm:mt-6 md:mt-8 lg:mt-[30px] mb-2 sm:mb-3 md:mb-4 lg:mb-[15px]"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              background: 'linear-gradient(135deg, #1f2937, #4b5563)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              letterSpacing: '-0.3px'
            }}
          >
            CITIES WE SERVE
          </h3>
          <div className="flex flex-wrap gap-3 sm:gap-4 md:gap-5 lg:gap-[25px]">
            {cities.map((city, index) => (
              <motion.span
                key={index}
                custom={index}
                variants={cityVariants}
                whileHover={{ scale: 1.08, color: '#dc2626' }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer transition-colors duration-200 text-[14px] sm:text-[15px] md:text-[16px] font-medium"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 500,
                  color: '#000000'
                }}
                onClick={() => handleCityClick(city)}
              >
                {city}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Popular Searches */}
        <motion.div variants={headingVariants}>
          <h3 
            className="text-[16px] sm:text-[17px] md:text-[18px] font-bold mt-6 sm:mt-8 md:mt-10 lg:mt-[30px] mb-2 sm:mb-3 md:mb-4 lg:mb-[15px]"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              background: 'linear-gradient(135deg, #1f2937, #4b5563)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              letterSpacing: '-0.3px'
            }}
          >
            POPULAR SEARCHES
          </h3>

          {/* Render each category */}
          {Object.entries(searchData).map(([category, items], categoryIndex) => (
            <motion.div
              key={category}
              custom={categoryIndex}
              variants={categoryHeadingVariants}
              className="search-block border-t border-[#ddd] pt-4 sm:pt-5 md:pt-[20px] mt-4 sm:mt-5 md:mt-[20px] first:border-t-0 first:pt-0 first:mt-0"
            >
              <motion.h4 
                custom={categoryIndex}
                variants={categoryHeadingVariants}
                className="mb-2 sm:mb-2.5 md:mb-3 lg:mb-[10px] text-[15px] sm:text-[15.5px] md:text-[16px] font-semibold"
                style={{
                  fontFamily: "'Space Grotesk', monospace",
                  color: '#dc2626',
                  letterSpacing: '-0.2px'
                }}
              >
                {category}
              </motion.h4>
              <div className="search-items flex flex-wrap gap-2 sm:gap-3 md:gap-4 lg:gap-[18px]">
                {items.map((item, itemIndex) => (
                  <motion.span
                    key={itemIndex}
                    custom={itemIndex}
                    variants={searchItemVariants}
                    whileHover={{ scale: 1.05, color: '#dc2626' }}
                    whileTap={{ scale: 0.95 }}
                    className="cursor-pointer transition-colors duration-200 text-[12px] sm:text-[13px] md:text-[14px]"
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 400,
                      color: '#000000'
                    }}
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
    </>
  );
};

export default CitiesAndSearches;