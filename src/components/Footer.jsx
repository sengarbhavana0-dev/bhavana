import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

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

  return (
    <motion.footer 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-[#969696] text-white pt-8 sm:pt-12 md:pt-16 lg:pt-[60px] mt-8 sm:mt-12 md:mt-16 lg:mt-[30px]"
    >
      {/* MAIN FOOTER CONTENT */}
      <div className="footer-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-[40px] px-4 sm:px-6 md:px-8 lg:px-[80px]">
        
        {/* CATEGORIES */}
        <motion.div variants={itemVariants} className="footer-col">
          <h3 className="mb-3 sm:mb-4 md:mb-5 lg:mb-[20px] font-semibold text-white text-base sm:text-lg md:text-xl text-left">
            CATEGORIES
          </h3>
          <ul className="list-none">
            {categories.map((category, index) => (
              <motion.li 
                key={index}
                whileHover={{ x: 5 }}
                className="mb-2 sm:mb-2.5 md:mb-3 lg:mb-[12px]"
              >
                <a 
                  href={category.path}
                  onClick={(e) => handleNavigation(category.path, e)}
                  className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] hover:underline inline-flex items-center gap-2"
                >
                  <i className={category.icon}></i> 
                  <span className="truncate">{category.name}</span>
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
        
        {/* USEFUL LINKS - Centered heading, 2 columns with flex */}
        <motion.div variants={itemVariants} className="footer-col">
          <h3 className="mb-3 sm:mb-4 md:mb-5 lg:mb-[20px] font-semibold text-white text-base sm:text-lg md:text-xl text-center">
            USEFUL LINKS
          </h3>
          <div className="flex flex-wrap justify-center gap-x-6 sm:gap-x-8 md:gap-x-10 gap-y-2 sm:gap-y-2.5 md:gap-y-3">
            {usefulLinks.map((link, index) => (
              <motion.div 
                key={index}
                whileHover={{ x: 5 }}
                className="w-[calc(50%-12px)] sm:w-[calc(50%-16px)] md:w-[calc(50%-20px)]"
              >
                <a 
                  href={link.path}
                  onClick={(e) => handleNavigation(link.path, e)}
                  className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] hover:underline inline-block text-center w-full"
                >
                  {link.name}
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* DOWNLOAD APP - Centered heading on mobile */}
        <motion.div variants={itemVariants} className="footer-col">
          <h3 className="mb-3 sm:mb-4 md:mb-5 lg:mb-[20px] font-semibold text-white text-base sm:text-lg md:text-xl text-center sm:text-left">
            DOWNLOAD APP
          </h3>
          <div className="flex flex-row justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-0">
            <motion.a 
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="block flex-1"
            >
              <img 
                src="https://iamfresh.in/resources/assets/frontend/img/apple-store.png" 
                className="w-full max-w-[100px] sm:max-w-[120px] md:max-w-[130px] lg:max-w-[150px] mx-auto"
                alt="Download on App Store"
              />
            </motion.a>
            <motion.a 
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="block flex-1"
            >
              <img 
                src="https://iamfresh.in/resources/assets/frontend/img/goggle-play-store.png" 
                className="w-full max-w-[100px] sm:max-w-[120px] md:max-w-[130px] lg:max-w-[150px] mx-auto"
                alt="Get it on Google Play"
              />
            </motion.a>
          </div>
        </motion.div>
        
        {/* SOCIAL LINKS - Centered heading on mobile */}
        <motion.div variants={itemVariants} className="footer-col">
          <h3 className="mb-3 sm:mb-4 md:mb-5 lg:mb-[20px] font-semibold text-white text-base sm:text-lg md:text-xl text-center sm:text-left">
            SOCIAL LINK
          </h3>
          <div className="flex justify-around sm:justify-start gap-2 sm:gap-3 md:gap-4 lg:gap-[10px]">
            {socialLinks.map((social, index) => (
              <motion.a 
                key={index}
                href={social.url}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <img 
                  src={social.img} 
                  className="w-[35px] sm:w-[35px] md:w-[40px] lg:w-[50px]"
                  alt={social.name}
                />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* FULL WIDTH BOTTOM BAR */}
      <motion.div 
        variants={itemVariants}
        className="footer-bottom bg-[#7f7f7f] text-center text-[8px] sm:text-[9px] md:text-[10px] py-3 sm:py-4 md:py-5 lg:py-[15px] mt-6 sm:mt-8 md:mt-10 lg:mt-[40px] w-full"
      >
        <p className="mb-1 sm:mb-2 md:mb-3 lg:mb-[5px]">All Right reserved by IamFresh.</p>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="px-4 sm:px-6 md:px-8 lg:px-[100px] leading-[14px] sm:leading-[15px] md:leading-[16px] lg:leading-[18px] text-[8px] sm:text-[9px] md:text-[10px]"
        >
          IamFresh is your one-stop fresh meat delivery shop. In here, you get nothing but the freshest meat & seafood, delivered straight to your doorstep. Now you can buy meat online anytime at your convenience. Indulge in our diverse selection: Chicken, Mutton, Fish, Marinades Food.
        </motion.p>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;