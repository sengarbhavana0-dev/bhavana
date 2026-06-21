import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

const Services = () => {
  const servicesRef = useRef(null);
  const isInView = useInView(servicesRef, { once: true, amount: 0.2 });
  const controls = useAnimation();

  const services = [
    {
      id: 1,
      name: 'Search',
      image: 'https://iamfresh.in/assets/frontend/img/search-location.png',
      alt: 'Search Location',
      description: 'Find your favorite products'
    },
    {
      id: 2,
      name: 'Choose',
      image: 'https://iamfresh.in/assets/frontend/img/choose.png',
      alt: 'Choose Product',
      description: 'Select from fresh variety'
    },
    {
      id: 3,
      name: 'Pay',
      image: 'https://iamfresh.in/assets/frontend/img/pay.png',
      alt: 'Secure Payment',
      description: 'Quick & secure checkout'
    },
    {
      id: 4,
      name: 'Delivered',
      image: 'https://iamfresh.in/assets/frontend/img/enjoy.png',
      alt: 'Enjoy Delivery',
      description: 'Fresh at your doorstep'
    }
  ];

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
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  // Animation variants for mobile (slide from different sides)
  const mobileItemVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: index === 0 ? -80 : (index === 1 ? -40 : (index === 2 ? 40 : 80)),
      y: 30,
      scale: 0.8,
      rotate: index === 0 ? -10 : (index === 3 ? 10 : 0),
      transition: {
        duration: 0.5
      }
    }),
    visible: (index) => ({
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.12,
        type: 'spring',
        damping: 12,
        stiffness: 100
      }
    })
  };

  // Animation variants for desktop (fade up)
  const desktopItemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        type: 'spring',
        damping: 12,
        stiffness: 100
      }
    })
  };

  // Title animation variants
  const titleVariants = {
    hidden: { opacity: 0, y: -30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        type: 'spring',
        damping: 15,
        stiffness: 100
      }
    }
  };

  // Underline animation variants
  const underlineVariants = {
    hidden: { width: 0, opacity: 0 },
    visible: {
      width: '100px',
      opacity: 1,
      transition: {
        duration: 0.5,
        delay: 0.3
      }
    }
  };

  // Decorative image animation
  const decorativeVariants = {
    hidden: { opacity: 0, x: 100, y: -100, rotate: -10, scale: 0.8 },
    visible: {
      opacity: 0.3,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        duration: 1,
        delay: 0.5,
        type: 'spring',
        damping: 15
      }
    }
  };

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&family=Quicksand:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      <motion.section 
        ref={servicesRef}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        className="bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 py-12 md:py-16 text-center relative overflow-hidden"
      >
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-green-100 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-100 rounded-full filter blur-3xl opacity-20 animate-pulse animation-delay-1000"></div>
        </div>

        {/* Decorative Image - Animated on scroll */}
        <motion.img 
          variants={decorativeVariants}
          src="./images/raw-chicken-bg.png" 
          className="absolute -top-10 right-10 w-[200px] md:w-[300px] hidden md:block pointer-events-none opacity-20"
          alt="Decorative Chicken"
        />

        {/* Title with enhanced typography */}
        <motion.div
          variants={titleVariants}
          className="mb-8 md:mb-10"
        >
          <motion.h2 
            className="text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px] font-extrabold text-center px-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              background: 'linear-gradient(135deg, #dc2626, #f97316, #22c55e)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              letterSpacing: '-0.02em'
            }}
          >
            PLACE YOUR ORDER IN JUST 4 STEPS!
          </motion.h2>
          <motion.div
            variants={underlineVariants}
            className="h-1 bg-gradient-to-r from-red-500 via-green-500 to-green-600 mx-auto mt-3 rounded-full"
            style={{ width: '100px' }}
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-gray-600 text-sm md:text-base mt-3 font-quicksand"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Simple, fast, and hassle-free shopping experience
          </motion.p>
        </motion.div>

        {/* Services Container */}
        <div className="flex justify-around items-center px-4 max-w-5xl mx-auto relative z-10">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              custom={index}
              variants={window.innerWidth < 768 ? mobileItemVariants : desktopItemVariants}
              whileHover={{ y: -12, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="text-center cursor-pointer group relative"
            >
              <div className="relative">
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 to-green-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-md"
                  style={{ width: '100%', height: '100%' }}
                />
                
                {/* Background Circle */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{ 
                    width: '100%', 
                    height: '100%',
                    transform: 'scale(1.1)',
                    filter: 'blur(8px)'
                  }}
                />
                
                <motion.img 
                  src={service.image} 
                  className="w-[40px] sm:w-[50px] md:w-[60px] lg:w-[70px] mx-auto relative z-10 transition-all duration-300"
                  alt={service.alt}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 5,
                    transition: { duration: 0.3 }
                  }}
                />
              </div>
              
              <motion.p 
                className="text-[11px] sm:text-[12px] md:text-[14px] lg:text-[16px] font-bold mt-2 md:mt-3 transition-all duration-300"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#1f2937'
                }}
                whileHover={{ 
                  color: '#22c55e',
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
              >
                {service.name}
              </motion.p>
              
              <motion.p 
                className="text-[9px] sm:text-[10px] md:text-[11px] text-gray-500 mt-1 hidden md:block opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
                initial={{ y: -5 }}
                whileHover={{ y: 0 }}
              >
                {service.description}
              </motion.p>
            </motion.div>
          ))}
        </div>

        {/* Additional decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex justify-center mt-8 md:mt-10"
        >
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((step) => (
              <motion.div
                key={step}
                className="w-2 h-2 rounded-full bg-gradient-to-r from-green-400 to-green-600"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 1.5,
                  delay: step * 0.2
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.section>

      <style>{`
        /* Font families */
        .font-montserrat {
          font-family: 'Montserrat', sans-serif;
        }
        
        .font-playfair {
          font-family: 'Playfair Display', serif;
        }
        
        .font-poppins {
          font-family: 'Poppins', sans-serif;
        }
        
        .font-quicksand {
          font-family: 'Quicksand', sans-serif;
        }
        
        /* Animation delay utilities */
        .animation-delay-1000 {
          animation-delay: 1000ms;
        }
        
        /* Gradient text animation */
        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        
        /* Custom animations */
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        /* Hover effects for service items */
        .service-item:hover .service-icon {
          transform: scale(1.1);
        }
        
        /* Smooth transitions */
        * {
          transition: all 0.3s ease;
        }
      `}</style>
    </>
  );
};

export default Services;