import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.2 });
  const controls = useAnimation();

  const categories = [
    { name: 'Online Fish Store in Nagpur', path: '/categories/fish', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Mutton Store in Nagpur', path: '/categories/mutton', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Chicken Store in Nagpur', path: '/categories/chicken', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Eggs Store in Nagpur', path: '/categories/eggs', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Marinades Store in Nagpur', path: '/categories/marinades', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Ready to Eat Store in Nagpur', path: '/categories/ready-to-eat', icon: 'fa-regular fa-thumbs-up' }
  ];

  const usefulLinks = [
    { name: 'Recipe Book', path: '/recipe' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'bulk Enquiry', path: '/party-plan' }
  ];

  const socialLinks = [
    { name: 'Facebook', img: 'https://iamfresh.in/resources/assets/frontend/img/facebook.png', url: '#' },
    { name: 'Instagram', img: 'https://iamfresh.in/resources/assets/frontend/img/Instagram-Icon.png', url: '#' },
    { name: 'Twitter', img: 'https://iamfresh.in/resources/assets/frontend/img/twitter.png', url: '#' }
  ];

  const handleNavigation = (path, event) => {
    event.preventDefault();
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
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

  // Animation variants for mobile categories sliding from left
  const mobileCategoryVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: -100,
      transition: {
        duration: 0.5
      }
    }),
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1
      }
    })
  };

  // Animation variants for useful links - slide from left for single column
  const mobileUsefulLinkVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: -100,
      transition: {
        duration: 0.5
      }
    }),
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1
      }
    })
  };

  // Animation variants for download app images - slide from left
  const mobileDownloadVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: -100,
      transition: {
        duration: 0.5
      }
    }),
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.15
      }
    })
  };

  // Animation variants for social links - slide from left
  const mobileSocialVariants = {
    hidden: (index) => ({
      opacity: 0,
      x: -100,
      transition: {
        duration: 0.5
      }
    }),
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.12
      }
    })
  };

  // Animation variants for bottom bar - fade in
  const bottomBarVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      transition: {
        duration: 0.5
      }
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.3
      }
    }
  };

  // Animation variants for desktop (fade up)
  const desktopVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1
      }
    })
  };

  // Check if mobile (client-side only)
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&family=Quicksand:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      <motion.footer 
        ref={footerRef}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        className="bg-[#995353] text-white pt-8 sm:pt-12 md:pt-16 lg:pt-[60px] mt-8 sm:mt-12 md:mt-16 lg:mt-[30px] overflow-hidden"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* MAIN FOOTER CONTENT */}
        <div className="footer-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-[40px] px-4 sm:px-6 md:px-8 lg:px-[80px]">
          
          {/* CATEGORIES - Slide from left on mobile, fade up on desktop */}
          <motion.div 
            variants={itemVariants} 
            className="footer-col"
          >
            <h3 
              className={`mb-3 sm:mb-4 md:mb-5 lg:mb-[20px] font-bold text-white text-base sm:text-lg md:text-xl ${isMobile ? 'text-left' : 'text-left'}`}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: '-0.3px'
              }}
            >
              CATEGORIES
            </h3>
            <ul className={`list-none ${isMobile ? 'text-left' : ''}`}>
              {categories.map((category, index) => (
                <motion.li 
                  key={index}
                  custom={index}
                  variants={isMobile ? mobileCategoryVariants : desktopVariants}
                  initial="hidden"
                  animate={controls}
                  whileHover={{ x: 5 }}
                  className="mb-2 sm:mb-2.5 md:mb-3 lg:mb-[12px]"
                >
                  <a 
                    href={category.path}
                    onClick={(e) => handleNavigation(category.path, e)}
                    className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] inline-flex items-center gap-2 transition-all duration-300"
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 400
                    }}
                  >
                    <i className={category.icon}></i> 
                    <span>{category.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* USEFUL LINKS - Single column with left-to-right animation for mobile */}
          <motion.div variants={itemVariants} className="footer-col">
            <h3 
              className={`mb-3 sm:mb-4 md:mb-5 lg:mb-[20px] font-bold text-white text-base sm:text-lg md:text-xl ${isMobile ? 'text-left' : 'text-left'}`}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: '-0.3px'
              }}
            >
              USEFUL LINKS
            </h3>
            {isMobile ? (
              // Mobile: Single column layout with left-to-right animation
              <ul className="list-none">
                {usefulLinks.map((link, index) => (
                  <motion.li 
                    key={index}
                    custom={index}
                    variants={mobileUsefulLinkVariants}
                    initial="hidden"
                    animate={controls}
                    whileHover={{ x: 5 }}
                    className="mb-2 sm:mb-2.5 md:mb-3 lg:mb-[12px]"
                  >
                    <a 
                      href={link.path}
                      onClick={(e) => handleNavigation(link.path, e)}
                      className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] inline-block transition-all duration-300"
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 400
                      }}
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            ) : (
              // Desktop: Vertical list
              <ul className="list-none">
                {usefulLinks.map((link, index) => (
                  <motion.li 
                    key={index}
                    custom={index}
                    variants={desktopVariants}
                    initial="hidden"
                    animate={controls}
                    whileHover={{ x: 5 }}
                    className="mb-2 sm:mb-2.5 md:mb-3 lg:mb-[12px]"
                  >
                    <a 
                      href={link.path}
                      onClick={(e) => handleNavigation(link.path, e)}
                      className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] inline-block transition-all duration-300"
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 400
                      }}
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            )}
          </motion.div>
          
          {/* DOWNLOAD APP - Slide from left animation for mobile */}
          <motion.div variants={itemVariants} className="footer-col">
            <h3 
              className={`mb-3 sm:mb-4 md:mb-5 lg:mb-[20px] font-bold text-white text-base sm:text-lg md:text-xl ${isMobile ? 'text-left' : 'text-left'}`}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: '-0.3px'
              }}
            >
              DOWNLOAD APP
            </h3>
            <div className={`flex ${isMobile ? 'flex-row justify-start gap-3' : 'flex-col sm:flex-row gap-3 sm:gap-4'}`}>
              {[
                { src: "https://iamfresh.in/resources/assets/frontend/img/apple-store.png", alt: "Download on App Store" },
                { src: "https://iamfresh.in/resources/assets/frontend/img/goggle-play-store.png", alt: "Get it on Google Play" }
              ].map((item, index) => (
                <motion.a 
                  key={index}
                  href="#"
                  custom={index}
                  variants={isMobile ? mobileDownloadVariants : desktopVariants}
                  initial="hidden"
                  animate={controls}
                  whileHover={{ scale: 1.08, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`block ${isMobile ? '' : ''}`}
                >
                  <img 
                    src={item.src} 
                    className={`${isMobile ? 'w-[120px]' : 'w-[120px] sm:w-[130px] md:w-[140px] lg:w-[150px]'} transition-all duration-300`}
                    alt={item.alt}
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* SOCIAL LINKS - Slide from left animation for mobile */}
          <motion.div variants={itemVariants} className="footer-col">
            <h3 
              className={`mb-3 sm:mb-4 md:mb-5 lg:mb-[20px] font-bold text-white text-base sm:text-lg md:text-xl ${isMobile ? 'text-left' : 'text-left'}`}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: '-0.3px'
              }}
            >
              SOCIAL LINK
            </h3>
            <div className={`flex ${isMobile ? 'justify-start gap-3' : 'gap-3 sm:gap-4'}`}>
              {socialLinks.map((social, index) => (
                <motion.a 
                  key={index}
                  href={social.url}
                  custom={index}
                  variants={isMobile ? mobileSocialVariants : desktopVariants}
                  initial="hidden"
                  animate={controls}
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block transition-all duration-300"
                >
                  <img 
                    src={social.img} 
                    className="w-[35px] sm:w-[40px] md:w-[45px] lg:w-[50px]"
                    alt={social.name}
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
        
        {/* FULL WIDTH BOTTOM BAR - Fade In Animation */}
        <motion.div 
          variants={bottomBarVariants}
          initial="hidden"
          animate={controls}
          className="footer-bottom bg-[#8a4a4a] text-center py-3 sm:py-4 md:py-5 lg:py-[15px] mt-6 sm:mt-8 md:mt-10 lg:mt-[40px] w-full"
        >
          <p 
            className="mb-1 sm:mb-2 md:mb-3 lg:mb-[5px] text-[9px] sm:text-[10px] md:text-[11px] font-medium text-white"
            style={{
              fontFamily: "'Quicksand', sans-serif",
              fontWeight: 500
            }}
          >
            All Right reserved by IamFresh.
          </p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="px-4 sm:px-6 md:px-8 lg:px-[100px] leading-[14px] sm:leading-[15px] md:leading-[16px] lg:leading-[18px] text-[8px] sm:text-[9px] md:text-[10px] max-w-7xl mx-auto text-white"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              lineHeight: '1.5'
            }}
          >
            IamFresh is your one-stop fresh meat delivery shop. In here, you get nothing but the freshest meat & seafood, delivered straight to your doorstep. Now you can buy meat online anytime at your convenience. Indulge in our diverse selection: Chicken, Mutton, Fish, Marinades Food.
          </motion.p>
        </motion.div>
      </motion.footer>
    </>
  );
};

export default Footer;