import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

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
      className="bg-gray-200 py-20 text-center relative overflow-hidden"
    >
      {/* Animated Decorative Image */}
      <motion.img 
        initial={{ opacity: 0, x: 100, y: -100, rotate: -10 }}
        animate={{ opacity: 0.5, x: 0, y: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5, type: 'spring' }}
        whileHover={{ scale: 1.05, rotate: 5, opacity: 0.7 }}
        src="./images/raw-chicken-bg.png" 
        className="services-meat absolute -top-10 right-10 w-[342px] hidden lg:block pointer-events-none"
        alt="Decorative Chicken"
      />

      {/* Title with underline animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-24 relative inline-block"
      >
        <h2 className="text-[22px] font-bold relative z-10">
          PLACE YOUR ORDER IN JUST 4 STEPS!
        </h2>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute bottom-0 left-0 h-0.5 bg-green-500 rounded-full"
        />
      </motion.div>

      {/* Services Container */}
      <div className="flex justify-center items-center gap-[195px] flex-wrap relative z-10 px-4">
        {services.map((service) => (
          <motion.div
            key={service.id}
            variants={itemVariants}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
            className="service-box text-center cursor-pointer group"
          >
            <div className="steps-img relative">
              <motion.div
                className="absolute inset-0 bg-green-500 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ width: '80px', height: '80px', margin: '0 auto' }}
              />
              <motion.img 
                src={service.image} 
                className="w-[80px] mb-4 mx-auto relative z-10"
                alt={service.alt}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <motion.p 
              className="center text-[20px] font-medium mt-2 group-hover:text-green-600 transition-colors duration-300"
            >
              {service.name}
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="text-sm text-gray-500 mt-1 opacity-0 group-hover:opacity-100 transition-all duration-300"
            >
              {service.description}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Services;