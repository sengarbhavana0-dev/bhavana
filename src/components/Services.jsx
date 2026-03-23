import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      id: 1,
      name: 'Search',
      image: 'https://iamfresh.in/resources/assets/frontend/img/search-location.png',
      alt: 'Search Location',
      description: 'Find your favorite products'
    },
    {
      id: 2,
      name: 'Choose',
      image: 'https://iamfresh.in/resources/assets/frontend/img/choose.png',
      alt: 'Choose Product',
      description: 'Select the best cuts'
    },
    {
      id: 3,
      name: 'Pay',
      image: 'https://iamfresh.in/resources/assets/frontend/img/pay.png',
      alt: 'Secure Payment',
      description: 'Quick and secure checkout'
    },
    {
      id: 4,
      name: 'Delivered',
      image: 'https://iamfresh.in/resources/assets/frontend/img/enjoy.png',
      alt: 'Enjoy Delivery',
      description: 'Fresh at your doorstep'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        type: 'spring',
        damping: 12,
        stiffness: 100,
        duration: 0.5
      }
    }
  };

  return (
    <motion.section 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-gray-200 py-12 md:py-20 text-center relative overflow-hidden"
    >
      {/* Animated Decorative Image - Hidden on mobile */}
      <motion.img 
        initial={{ opacity: 0, x: 100, y: -100, rotate: -10 }}
        animate={{ opacity: 0.5, x: 0, y: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5, type: 'spring' }}
        whileHover={{ scale: 1.05, rotate: 5, opacity: 0.7 }}
        src="./images/raw-chicken-bg.png" 
        className="services-meat absolute -top-10 right-10 w-[200px] md:w-[342px] hidden md:block pointer-events-none"
        alt="Decorative Chicken"
      />

      {/* Title with underline animation - Responsive font size */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-8 md:mb-12 relative inline-block px-4"
      >
        <h2 className="text-[16px] sm:text-[18px] md:text-[22px] font-bold relative z-10 whitespace-nowrap">
          PLACE YOUR ORDER IN JUST 4 STEPS!
        </h2>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute bottom-0 left-0 h-0.5 bg-green-500 rounded-full"
        />
      </motion.div>

      {/* Services Container - Single row with horizontal scroll on mobile, flex on desktop */}
      <div className="flex justify-center items-center gap-4 sm:gap-6 md:gap-12 lg:gap-[195px] overflow-x-auto px-4 pb-4 md:overflow-x-visible md:flex-wrap md:justify-center">
        {services.map((service) => (
          <motion.div
            key={service.id}
            variants={itemVariants}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
            className="service-box text-center cursor-pointer group flex-shrink-0"
          >
            <div className="steps-img relative">
              <motion.div
                className="absolute inset-0 bg-green-500 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ width: '50px', height: '50px', margin: '0 auto' }}
              />
              <motion.img 
                src={service.image} 
                className="w-[40px] sm:w-[50px] md:w-[60px] lg:w-[80px] mb-2 md:mb-4 mx-auto relative z-10"
                alt={service.alt}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <motion.p 
              className="center text-[12px] sm:text-[14px] md:text-[16px] lg:text-[20px] font-medium mt-1 md:mt-2 group-hover:text-green-600 transition-colors duration-300"
            >
              {service.name}
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="text-[10px] sm:text-xs text-gray-500 mt-0.5 md:mt-1 opacity-0 group-hover:opacity-100 transition-all duration-300 hidden sm:block"
            >
              {service.description}
            </motion.p>
          </motion.div>
        ))}
      </div>

      <style>{`
        /* Custom scrollbar styling for mobile horizontal scroll */
        .overflow-x-auto::-webkit-scrollbar {
          height: 4px;
        }
        
        .overflow-x-auto::-webkit-scrollbar-track {
          background: #e5e7eb;
          border-radius: 4px;
        }
        
        .overflow-x-auto::-webkit-scrollbar-thumb {
          background: #9ca3af;
          border-radius: 4px;
        }
        
        .overflow-x-auto::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
        
        /* Hide scrollbar on Firefox */
        .overflow-x-auto {
          scrollbar-width: thin;
          scrollbar-color: #9ca3af #e5e7eb;
        }
      `}</style>
    </motion.section>
  );
};

export default Services;