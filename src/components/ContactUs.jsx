import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import CitiesAndSearches from './CitiesAndSearches';
import LeftSidebar from './LeftSidebar';

const ContactUs = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessages, setSubmittedMessages] = useState([]);

  // Load user data from localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('freshUser')) || {};
    const mobile = localStorage.getItem('userMobile');
    setUserData({ ...user, mobile: mobile || user.mobile });
    
    // Load saved messages from localStorage
    const savedMessages = localStorage.getItem('contactMessages');
    if (savedMessages) {
      setSubmittedMessages(JSON.parse(savedMessages));
    } else {
      // Add 2 fake dynamic messages
      const fakeMessages = [
        {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          subject: 'Product Inquiry',
          message: 'I would like to know more about your products.',
          status: 'completed',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane@example.com',
          subject: 'Support Request',
          message: 'Need assistance with my recent order.',
          status: 'pending',
          date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      setSubmittedMessages(fakeMessages);
      localStorage.setItem('contactMessages', JSON.stringify(fakeMessages));
    }
  }, []);

  const handleLogout = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will be logged out of your account!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, logout!',
      cancelButtonText: 'Cancel',
      background: '#fff',
      backdrop: `rgba(0,0,0,0.4)`,
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('freshUser');
        localStorage.removeItem('userMobile');
        window.dispatchEvent(new Event('loginStatusChanged'));
        navigate('/');
        
        Swal.fire({
          title: 'Logged Out!',
          text: 'You have been successfully logged out.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
          background: '#fff',
        });
      }
    });
  };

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      Swal.fire({
        title: 'Missing Information',
        text: 'Please fill in all fields before sending.',
        icon: 'warning',
        confirmButtonColor: '#10b981',
        confirmButtonText: 'OK',
        background: '#fff',
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Swal.fire({
        title: 'Invalid Email',
        text: 'Please enter a valid email address.',
        icon: 'error',
        confirmButtonColor: '#10b981',
        confirmButtonText: 'OK',
        background: '#fff',
      });
      return;
    }

    setIsSubmitting(true);

    // Show loading alert
    Swal.fire({
      title: 'Sending Message...',
      text: 'Please wait while we send your message.',
      allowOutsideClick: false,
      allowEscapeKey: false,
      allowEnterKey: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
      background: '#fff',
    });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create new message object
      const newMessage = {
        id: Date.now(),
        ...formData,
        status: 'pending', // Default status for new messages
        date: new Date().toISOString()
      };
      
      // Update messages list
      const updatedMessages = [newMessage, ...submittedMessages];
      setSubmittedMessages(updatedMessages);
      localStorage.setItem('contactMessages', JSON.stringify(updatedMessages));
      
      // Close loading alert
      Swal.close();
      
      // Success alert
      Swal.fire({
        title: 'Message Sent!',
        text: 'Thank you for contacting us. We will get back to you soon!',
        icon: 'success',
        confirmButtonColor: '#10b981',
        confirmButtonText: 'Great!',
        background: '#fff',
        showClass: {
          popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'
        }
      });
      
      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' });
      
    } catch (error) {
      Swal.close();
      Swal.fire({
        title: 'Error!',
        text: 'Failed to send your message. Please try again later.',
        icon: 'error',
        confirmButtonColor: '#10b981',
        confirmButtonText: 'Try Again',
        background: '#fff',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'completed') {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>
          Completed
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
        <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-1 animate-pulse"></span>
        Pending
      </span>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      {/* Add Animate.css for SweetAlert animations */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
      
      <div className="bg-gray-50 text-gray-800 min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
        {/* Breadcrumb - Responsive */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-black text-white px-4 sm:px-8 md:px-16 lg:px-[80px] py-2 sm:py-3 md:py-[12px] text-xs sm:text-sm md:text-[14px]"
          style={{ fontFamily: "'Poppins', sans-serif" }}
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

        {/* Desktop Layout - Sidebar on Left, Content on Right */}
        <div className="hidden lg:flex max-w-7xl mx-auto px-4 py-8 gap-6">
          {/* Left Sidebar Component */}
          <LeftSidebar userData={userData} onLogout={handleLogout} />

          {/* Right Content Area - Contact Form & Messages Table */}
          <div className="flex-1">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl md:text-[32px] font-semibold" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #1f2937, #4b5563)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>CONTACT US</h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '60px' }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-[60px] h-[3px] bg-gradient-to-r from-green-500 to-green-600 mx-auto mt-2 md:mt-[10px]"
              />
              <p className="text-gray-500 mt-2 md:mt-[10px] tracking-wide text-sm md:text-base" style={{ fontFamily: "'Poppins', sans-serif" }}>WE'D LOVE TO HEAR FROM YOU</p>
            </motion.div>

            {/* Contact Form Section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-12"
            >
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-semibold text-center mb-5 md:mb-6" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #f97316, #ef4444)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      required
                      className="w-full px-4 py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your Email"
                      required
                      className="w-full px-4 py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Subject"
                    required
                    className="w-full px-4 py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your Message"
                    required
                    className="w-full px-4 py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition resize-none"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                  <motion.button
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 text-sm md:text-base shadow-md ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <i className="fa-solid fa-paper-plane text-xs md:text-sm"></i>
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Messages Table Section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                <div className="flex justify-between items-center mb-5 md:mb-6">
                  <h2 className="text-xl md:text-2xl font-semibold" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #1f2937, #4b5563)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Message History</h2>
                  <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {submittedMessages.length} Messages
                  </span>
                </div>
                
                {submittedMessages.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">
                    <i className="fa-regular fa-message text-4xl mb-3"></i>
                    <p>No messages yet. Send your first message!</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {submittedMessages.map((msg) => (
                          <motion.tr
                            key={msg.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="hover:bg-gray-50 transition"
                          >
                            <td className="px-4 py-3 text-sm text-gray-900">{msg.name}</td>
                            <td className="px-4 py-3 text-sm text-gray-600">{msg.email}</td>
                            <td className="px-4 py-3 text-sm font-medium text-gray-900">{msg.subject}</td>
                            <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate" title={msg.message}>
                              {msg.message.length > 50 ? msg.message.substring(0, 50) + '...' : msg.message}
                            </td>
                            <td className="px-4 py-3">{getStatusBadge(msg.status)}</td>
                            <td className="px-4 py-3 text-xs text-gray-500">{formatDate(msg.date)}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mt-8 sm:mt-10 px-4"
          >
            <h1 className="text-2xl sm:text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #1f2937, #4b5563)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>CONTACT US</h1>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '60px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-[60px] h-[3px] bg-gradient-to-r from-green-500 to-green-600 mx-auto mt-2 sm:mt-3"
            />
            <p className="text-gray-500 mt-2 sm:mt-3 tracking-wide text-xs sm:text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>WE'D LOVE TO HEAR FROM YOU</p>
          </motion.div>

          {/* Contact Form Section - Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto mt-8 sm:mt-12 mb-8 sm:mb-12 px-4 sm:px-6"
          >
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-5 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-semibold text-center mb-4 sm:mb-5" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #f97316, #ef4444)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  />
                </div>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Subject"
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your Message"
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition resize-none"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
                <motion.button
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2 sm:py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 text-sm sm:text-base shadow-md ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <i className="fa-solid fa-paper-plane text-xs sm:text-sm"></i>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Messages Table Section - Mobile (Card View) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-3xl mx-auto mb-12 sm:mb-16 px-4 sm:px-6"
          >
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-5 sm:p-6">
              <div className="flex justify-between items-center mb-4 sm:mb-5">
                <h2 className="text-lg sm:text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #1f2937, #4b5563)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Message History</h2>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {submittedMessages.length} Messages
                </span>
              </div>
              
              {submittedMessages.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  <i className="fa-regular fa-message text-3xl mb-2"></i>
                  <p className="text-sm">No messages yet. Send your first message!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {submittedMessages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{msg.name}</h3>
                          <p className="text-xs text-gray-500">{msg.email}</p>
                        </div>
                        {getStatusBadge(msg.status)}
                      </div>
                      <div className="mt-2">
                        <p className="text-xs text-gray-500 font-medium">Subject:</p>
                        <p className="text-sm text-gray-800 font-medium">{msg.subject}</p>
                      </div>
                      <div className="mt-2">
                        <p className="text-xs text-gray-500">Message:</p>
                        <p className="text-sm text-gray-600">{msg.message}</p>
                      </div>
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-400">{formatDate(msg.date)}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <CitiesAndSearches />
      </div>
    </>
  );
};

export default ContactUs;