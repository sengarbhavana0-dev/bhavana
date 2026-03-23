import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      id: 1,
      name: 'Search',
      image: 'https://iamfresh.in/resources/assets/frontend/img/search-location.png',
      alt: 'Search Location'
    },
    {
      id: 2,
      name: 'Choose',
      image: 'https://iamfresh.in/resources/assets/frontend/img/choose.png',
      alt: 'Choose Product'
    },
    {
      id: 3,
      name: 'Pay',
      image: 'https://iamfresh.in/resources/assets/frontend/img/pay.png',
      alt: 'Secure Payment'
    },
    {
      id: 4,
      name: 'Delivered',
      image: 'https://iamfresh.in/resources/assets/frontend/img/enjoy.png',
      alt: 'Enjoy Delivery'
    }
  ];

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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.section 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-gray-200 py-8 md:py-12 text-center relative overflow-hidden"
    >
      {/* Decorative Image - Hidden on mobile */}
      <motion.img 
        initial={{ opacity: 0, x: 100, y: -100 }}
        animate={{ opacity: 0.3, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        src="./images/raw-chicken-bg.png" 
        className="absolute -top-10 right-10 w-[200px] md:w-[300px] hidden md:block pointer-events-none opacity-30"
        alt="Decorative Chicken"
      />

      {/* Title */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-6 md:mb-8"
      >
        <h2 className="text-[14px] sm:text-[16px] md:text-[18px] font-bold">
          PLACE YOUR ORDER IN JUST 4 STEPS!
        </h2>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '60px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-0.5 bg-green-500 mx-auto mt-2 rounded-full"
        />
      </motion.div>

      {/* Services Container - Space around */}
      <div className="flex justify-around items-center px-4 max-w-4xl mx-auto">
        {services.map((service) => (
          <motion.div
            key={service.id}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="text-center cursor-pointer group"
          >
            <div className="relative">
              <motion.img 
                src={service.image} 
                className="w-[35px] sm:w-[40px] md:w-[50px] lg:w-[60px] mx-auto"
                alt={service.alt}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <motion.p 
              className="text-[10px] sm:text-[11px] md:text-[12px] lg:text-[14px] font-medium mt-1 group-hover:text-green-600 transition-colors"
            >
              {service.name}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Services;