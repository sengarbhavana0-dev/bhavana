import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const categories = [
    { name: 'Online Fish Store in Nagpur', path: '/categories/fish.html', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Mutton Store in Nagpur', path: '/categories/mutton.html', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Chicken Store in Nagpur', path: '/categories/chicken.html', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Eggs Store in Nagpur', path: '/categories/eggs.html', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Marinades Store in Nagpur', path: '/categories/marinades.html', icon: 'fa-regular fa-thumbs-up' },
    { name: 'Online Ready to Eat Store in Nagpur', path: '/categories/ready-to-eat.html', icon: 'fa-regular fa-thumbs-up' }
  ];

  const usefulLinks = [
    { name: 'Recipe Book', path: '/recipe' },
    { name: 'Contact Us', path: '/contact.html' },
    { name: 'Privacy Policy', path: '/privacy-policy.html' },
    { name: 'Terms & Conditions', path: '/terms.html' },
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
    // Scroll to top when navigating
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
      className="bg-[#969696] text-white pt-[60px] mt-[30px]"
    >
      {/* MAIN FOOTER CONTENT */}
      <div className="footer-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[40px] px-[80px]">
        
        {/* CATEGORIES */}
        <motion.div variants={itemVariants} className="footer-col">
          <h3 className="mb-[20px] font-semibold text-white">CATEGORIES</h3>
          <ul className="list-none">
            {categories.map((category, index) => (
              <motion.li 
                key={index}
                whileHover={{ x: 5 }}
                className="mb-[12px]"
              >
                <a 
                  href={category.path}
                  onClick={(e) => handleNavigation(category.path, e)}
                  className="text-[15px] hover:underline inline-flex items-center gap-2"
                >
                  <i className={category.icon}></i> {category.name}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
        
        {/* USEFUL LINKS */}
        <motion.div variants={itemVariants} className="footer-col">
          <h3 className="mb-[20px] font-semibold text-white">USEFUL LINKS</h3>
          <ul className="list-none">
            {usefulLinks.map((link, index) => (
              <motion.li 
                key={index}
                whileHover={{ x: 5 }}
                className="mb-[12px]"
              >
                <a 
                  href={link.path}
                  onClick={(e) => handleNavigation(link.path, e)}
                  className="text-[15px] hover:underline"
                >
                  {link.name}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
        
        {/* DOWNLOAD APP */}
        <motion.div variants={itemVariants} className="footer-col">
          <h3 className="mb-[20px] font-semibold text-white">DOWNLOAD APP</h3>
          <motion.a 
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="block"
          >
            <img 
              src="https://iamfresh.in/resources/assets/frontend/img/apple-store.png" 
              className="w-[150px] mb-[15px]"
              alt="Download on App Store"
            />
          </motion.a>
          <motion.a 
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="block"
          >
            <img 
              src="https://iamfresh.in/resources/assets/frontend/img/goggle-play-store.png" 
              className="w-[150px]"
              alt="Get it on Google Play"
            />
          </motion.a>
        </motion.div>
        
        {/* SOCIAL LINKS */}
        <motion.div variants={itemVariants} className="footer-col">
          <h3 className="mb-[20px] font-semibold text-white">SOCIAL LINK</h3>
          <div className="flex gap-[10px]">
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
                  className="w-[50px]"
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
        className="footer-bottom bg-[#7f7f7f] text-center text-[10px] py-[15px] mt-[40px] w-full"
      >
        <p className="mb-[5px]">All Right reserved by IamFresh.</p>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="px-[100px] leading-[18px]"
        >
          IamFresh is your one-stop fresh meat delivery shop. In here, you get nothing but the freshest meat & seafood, delivered straight to your doorstep. Now you can buy meat online anytime at your convenience. Indulge in our diverse selection: Chicken, Mutton, Fish, Marinades Food.
        </motion.p>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;