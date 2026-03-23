import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LocationModal = ({ isOpen, onClose, onSelectLocation }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const modalRef = useRef(null);

  const cities = ['Nagpur', 'Jalgaon', 'Navsari', 'Bhusawal'];

  // Filter cities based on search term
  const filteredCities = cities.filter(city =>
    city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // Prevent body scrolling when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Handle ESC key press
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [isOpen, onClose]);

  const handleCityClick = (city) => {
    onSelectLocation(city);
    onClose();
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
      y: 20
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut'
      }
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: {
        duration: 0.2,
        ease: 'easeIn'
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cityVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black/40 z-[999] flex items-center justify-center"
            onClick={onClose}
          >
            {/* Modal Content */}
            <motion.div
              ref={modalRef}
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white w-[90%] max-w-[700px] rounded-lg shadow-lg p-[25px] relative mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* CLOSE Button */}
              <motion.button
                whileHover={{ scale: 1.1, color: '#dc2626' }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="absolute top-[15px] right-[20px] text-[22px] hover:text-red-600 transition-colors duration-200"
              >
                <i className="fa-solid fa-xmark"></i>
              </motion.button>

              {/* TITLE */}
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="text-[22px] font-semibold mb-[20px]"
              >
                Choose Location
              </motion.h2>

              {/* SEARCH Input */}
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="flex items-center border rounded px-[12px] py-[10px] mb-[25px] bg-gray-50"
              >
                <i className="fa-solid fa-magnifying-glass text-gray-400"></i>
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="ml-[10px] outline-none bg-transparent w-full"
                  autoFocus
                />
              </motion.div>

              {/* CITIES Grid */}
              {filteredCities.length > 0 ? (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[20px] text-[16px]"
                >
                  {filteredCities.map((city, index) => (
                    <motion.p
                      key={city}
                      variants={cityVariants}
                      whileHover={{ scale: 1.05, color: '#10b981' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCityClick(city)}
                      className="cursor-pointer hover:text-green-500 transition-colors duration-200"
                    >
                      {city}
                    </motion.p>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-8 text-gray-500"
                >
                  <i className="fa-solid fa-search text-3xl mb-2 block"></i>
                  <p>No cities found matching "{searchTerm}"</p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LocationModal;