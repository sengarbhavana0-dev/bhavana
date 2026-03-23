import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CitiesAndSearches from './CitiesAndSearches';

const ContactUs = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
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

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: { type: 'spring', damping: 12, stiffness: 100 }
    }
  };

  const circleVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, delay: 0.2 }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-gray-50 text-gray-800 font-['Inter'] min-h-screen">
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
          className="hover:underline"
        >
          HOME
        </a>
        &nbsp; &gt; &nbsp;
        <span className="font-semibold">CONTACT US</span>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mt-[50px]"
      >
        <h1 className="text-[32px] font-semibold font-['Poppins']">CONTACT US</h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '60px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-[60px] h-[3px] bg-green-500 mx-auto mt-[10px]"
        />
        <p className="text-gray-500 mt-[10px] tracking-wide">WE ARE READY TO HELP YOU</p>
      </motion.div>

      {/* Contact Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex justify-center gap-[120px] mt-[80px] mb-[80px] flex-wrap px-4"
      >
        {/* Email */}
        <motion.div 
          variants={itemVariants}
          className="text-center"
        >
          <motion.div
            variants={circleVariants}
            whileHover={{ scale: 1.05, borderColor: '#10b981' }}
            className="w-[140px] h-[140px] border border-red-500 rounded-full flex items-center justify-center mx-auto mb-[20px] cursor-pointer transition-all duration-300"
          >
            <motion.i
              variants={iconVariants}
              className="fa-regular fa-envelope text-red-500 text-[40px]"
            />
          </motion.div>
          <p className="text-gray-400 text-[13px] mb-[5px]">EMAIL US</p>
          <motion.p 
            whileHover={{ scale: 1.05, color: '#10b981' }}
            className="text-[16px] font-medium cursor-pointer"
            onClick={() => window.location.href = 'mailto:iamfresh@gmail.com'}
          >
            iamfresh@gmail.com
          </motion.p>
        </motion.div>

        {/* Phone */}
        <motion.div 
          variants={itemVariants}
          className="text-center"
        >
          <motion.div
            variants={circleVariants}
            whileHover={{ scale: 1.05, borderColor: '#10b981' }}
            className="w-[140px] h-[140px] border border-red-500 rounded-full flex items-center justify-center mx-auto mb-[20px] cursor-pointer transition-all duration-300"
          >
            <motion.i
              variants={iconVariants}
              className="fa-solid fa-phone text-red-500 text-[40px]"
            />
          </motion.div>
          <p className="text-gray-400 text-[13px] mb-[5px]">CALL US</p>
          <motion.p 
            whileHover={{ scale: 1.05, color: '#10b981' }}
            className="text-[16px] font-medium cursor-pointer"
            onClick={() => window.location.href = 'tel:+917507231555'}
          >
            +91 7507231555
          </motion.p>
          <motion.p 
            whileHover={{ scale: 1.05, color: '#10b981' }}
            className="text-[16px] font-medium cursor-pointer mt-1"
            onClick={() => window.location.href = 'tel:+918530564455'}
          >
            +91 8530564455
          </motion.p>
        </motion.div>
      </motion.section>

      {/* Contact Form Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="max-w-3xl mx-auto mb-[80px] px-4"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-center mb-6 font-['Poppins']">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition"
              />
            </div>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              placeholder="Subject"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition"
            />
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Your Message"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition resize-none"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
            >
              Send Message
              <i className="fa-solid fa-paper-plane"></i>
            </motion.button>
          </form>
        </div>
      </motion.div>
      <CitiesAndSearches/>
    </div>
  );
};

export default ContactUs;