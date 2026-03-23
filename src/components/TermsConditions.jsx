import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CitiesAndSearches from './CitiesAndSearches';

const TermsConditions = () => {
  const navigate = useNavigate();

  const termsItems = [
    "Online payment nonrefundable",
    "Wash before use.",
    "Not responsible for bird disease.",
    "Open parcel and keep in a cool and dry place.",
    "Dont allowed delivery man inside the home.",
    "IAmFresh will not delivery chicken on goverment ban days"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { 
        type: 'spring',
        damping: 12,
        stiffness: 100,
        duration: 0.5 
      }
    }
  };

  return (
    <div className="bg-gray-100 text-gray-800 font-['Inter'] min-h-screen">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-black text-white px-[80px] py-[12px] text-[14px]"
      >
        <a 
          href="/main.html" 
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="hover:text-green-400 transition-colors"
        >
          HOME
        </a>
        &nbsp; &gt; &nbsp;
        <span className="font-semibold">TERMS & CONDITIONS</span>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mt-[50px]"
      >
        <h1 className="text-[32px] font-semibold font-['Poppins']">TERMS & CONDITIONS</h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '60px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-[60px] h-[3px] bg-green-500 mx-auto mt-[10px]"
        />
      </motion.div>

      {/* Black Content Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-black text-white px-[80px] py-[80px] mt-[50px] leading-[2] text-[16px]"
      >
        {termsItems.map((item, index) => (
          <motion.p
            key={index}
            variants={itemVariants}
            whileHover={{ 
              x: 15, 
              color: '#10b981',
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.98 }}
            className="mb-[20px] cursor-pointer border-l-2 border-transparent hover:border-green-500 pl-4 transition-all duration-300"
          >
            {item}
          </motion.p>
        ))}
      </motion.section>

      {/* Cities and Searches Section */}
      <CitiesAndSearches />
    </div>
  );
};

export default TermsConditions;