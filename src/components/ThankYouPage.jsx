import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';

const ThankYouPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { 
    orderId, 
    estimatedDelivery, 
    selectedTimeSlot, 
    orderData, 
    transactionStatus,
    orderType = 'cart'  
  } = location.state || {};
  
  const [showConfirmation, setShowConfirmation] = useState(true);
  const [showThankYou, setShowThankYou] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorType, setErrorType] = useState(null);
  const [networkStatus, setNetworkStatus] = useState(navigator.onLine);
  const [isMobile, setIsMobile] = useState(false);

  // Debug: Log orderType to verify it's being passed correctly
  useEffect(() => {
    console.log('Order Type in ThankYouPage:', orderType);
    console.log('Location State:', location.state);
    console.log('Order Data:', orderData);
    console.log('Selected Time Slot:', selectedTimeSlot);
  }, [orderType, location.state, orderData, selectedTimeSlot]);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Check network status with SweetAlert
  useEffect(() => {
    const handleOnline = () => {
      setNetworkStatus(true);
      Swal.fire({
        title: 'Network Restored!',
        text: 'Your internet connection has been restored.',
        icon: 'success',
        confirmButtonColor: '#f97316',
        confirmButtonText: 'OK',
        timer: 3000,
        showConfirmButton: true,
        background: '#fff',
      });
    };

    const handleOffline = () => {
      setNetworkStatus(false);
      Swal.fire({
        title: 'Network Error!',
        text: 'Please check your internet connection and try again.',
        icon: 'error',
        confirmButtonColor: '#f97316',
        confirmButtonText: 'OK',
        background: '#fff',
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    // For party plan inquiries, skip transaction checks
    if (orderType === 'party-plan') {
      // Auto-hide confirmation and show thank you page after 3 seconds
      const timer = setTimeout(() => {
        setShowConfirmation(false);
        setShowThankYou(true);
      }, 3000);
      
      return () => clearTimeout(timer);
    }

    // Check transaction status from location state for cart orders
    if (transactionStatus === 'failed') {
      setShowError(true);
      setErrorType('transaction');
      setShowConfirmation(false);
      return;
    }

    // If no order data is found or transaction failed - Use SweetAlert
    if ((!orderId && !orderData) || transactionStatus === 'failed') {
      Swal.fire({
        title: 'Transaction Failed!',
        text: 'Your order could not be processed. Please try again or contact support.',
        icon: 'error',
        showCancelButton: true,
        confirmButtonColor: '#f97316',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Try Again',
        cancelButtonText: 'Go to Homepage',
        background: '#fff',
        allowOutsideClick: false,
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/checkout');
        } else {
          navigate('/');
        }
      });
    } else if (!networkStatus) {
      // Network error case
      setShowError(true);
      setErrorType('network');
      setShowConfirmation(false);
    } else {
      // Auto-hide confirmation and show thank you page after 3 seconds
      const timer = setTimeout(() => {
        setShowConfirmation(false);
        setShowThankYou(true);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [orderId, orderData, navigate, transactionStatus, networkStatus, orderType]);

  const handleViewOrders = () => {
    navigate('/my-history');
  };

  const handleViewInquiry = () => {
    console.log('Navigating to bulk enquiry history');
    navigate('/bulk-enquiry-history');
  };

  const handleContinueShopping = () => {
    navigate('/');
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    setShowThankYou(true);
  };

  const handleRetryOrder = () => {
    navigate('/checkout');
  };

  const handleContactSupport = () => {
    window.location.href = 'tel:+917507231555';
  };

  const handleContactEmail = () => {
    window.location.href = 'mailto:iamfresh@gmail.com?subject=Transaction Issue - Order Failed&body=Hello, I encountered an issue while placing my order. Please help me resolve this.';
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
  };

  // Helper function to get time slot string safely
  const getTimeSlotString = (timeSlot) => {
    if (!timeSlot) return 'N/A';
    if (typeof timeSlot === 'string') return timeSlot;
    if (typeof timeSlot === 'object' && timeSlot.label) return timeSlot.label;
    return 'N/A';
  };

  if ((!orderId && !orderData && !showError && orderType !== 'party-plan') && transactionStatus !== 'failed') {
    return null; // Will redirect in useEffect
  }

  const finalOrderId = orderId || orderData?.orderId;
  const inquiryId = orderData?.inquiryId || orderId;

  // Error Page Component
  const ErrorPage = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden mx-4 md:mx-0"
    >
      <div className="relative bg-gradient-to-r from-red-600 to-red-500 py-8 md:py-12 px-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
          className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
        >
          <i className="fa-solid fa-circle-exclamation text-4xl md:text-5xl text-red-600"></i>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            {errorType === 'network' ? 'Network Error!' : 'Transaction Failed!'}
          </h1>
          <p className="text-red-100 text-sm md:text-base">
            {errorType === 'network' 
              ? 'Unable to connect to our servers' 
              : 'Your order could not be processed'}
          </p>
        </motion.div>
      </div>

      <div className="p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-6 md:mb-8"
        >
          {errorType === 'network' ? (
            <>
              <i className="fa-solid fa-wifi text-4xl md:text-5xl text-gray-400 mb-3 md:mb-4"></i>
              <p className="text-gray-600 mb-2 text-base md:text-lg">Internet Connection Issue</p>
              <p className="text-xs md:text-sm text-gray-500 px-4">
                Please check your internet connection and try again.
              </p>
            </>
          ) : (
            <>
              <i className="fa-solid fa-credit-card text-4xl md:text-5xl text-gray-400 mb-3 md:mb-4"></i>
              <p className="text-gray-600 mb-2 text-base md:text-lg">Payment Failed</p>
              <p className="text-xs md:text-sm text-gray-500 px-4">
                Your payment could not be processed due to a technical issue.
              </p>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-red-50 rounded-lg p-3 md:p-4 mb-4 md:mb-6 border border-red-200"
        >
          <div className="flex items-start gap-2 md:gap-3">
            <i className="fa-solid fa-circle-info text-red-600 mt-0.5 text-sm md:text-base"></i>
            <div className="flex-1">
              <p className="text-xs md:text-sm font-medium text-red-800 mb-1 md:mb-2">What went wrong?</p>
              <ul className="text-xs text-red-700 space-y-1">
                {errorType === 'network' ? (
                  <>
                    <li>• Your internet connection was interrupted</li>
                    <li>• Server request timed out</li>
                    <li>• Unable to complete the transaction</li>
                  </>
                ) : (
                  <>
                    <li>• Payment gateway issue</li>
                    <li>• Insufficient funds (if applicable)</li>
                    <li>• Bank server error</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-yellow-50 rounded-lg p-3 md:p-4 mb-4 md:mb-6 border border-yellow-200"
        >
          <div className="flex items-start gap-2 md:gap-3">
            <i className="fa-solid fa-headset text-yellow-600 mt-0.5 text-sm md:text-base"></i>
            <div className="flex-1">
              <p className="text-xs md:text-sm font-medium text-yellow-800 mb-1 md:mb-2">Need Help?</p>
              <p className="text-xs text-yellow-700 mb-2 md:mb-3">
                Our support team is here to help you resolve this issue.
              </p>
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleContactSupport}
                  className="flex items-center justify-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition text-xs md:text-sm"
                >
                  <i className="fa-solid fa-phone text-xs md:text-sm"></i>
                  <span>Call Support: +91 7507231555</span>
                </button>
                <button
                  onClick={handleContactEmail}
                  className="flex items-center justify-center gap-2 px-3 md:px-4 py-1.5 md:py-2 border border-yellow-600 text-yellow-700 rounded-lg hover:bg-yellow-50 transition text-xs md:text-sm"
                >
                  <i className="fa-regular fa-envelope text-xs md:text-sm"></i>
                  <span>Email Support: iamfresh@gmail.com</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-2 md:space-y-3"
        >
          <button
            onClick={handleRetryOrder}
            className="w-full bg-green-700 text-white px-4 md:px-6 py-2.5 md:py-3 rounded-lg hover:bg-green-800 transition font-medium text-sm md:text-base"
          >
            <i className="fa-solid fa-rotate-right mr-2"></i>
            Try Again
          </button>
          <button
            onClick={handleContinueShopping}
            className="w-full border-2 border-gray-300 text-gray-700 px-4 md:px-6 py-2.5 md:py-3 rounded-lg hover:bg-gray-50 transition font-medium text-sm md:text-base"
          >
            <i className="fa-solid fa-shop mr-2"></i>
            Continue Shopping
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 md:mt-8 text-center"
        >
          <p className="text-[10px] md:text-xs text-gray-400 px-2">
            No charges have been made to your account. If you see any pending transaction,
            it will be automatically reversed within 3-5 business days.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );

  if (showError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-6 md:py-12 px-2 md:px-4">
        <div className="max-w-2xl mx-auto">
          <ErrorPage />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-50 py-6 md:py-12 px-3 md:px-4">
      <div className="max-w-2xl mx-auto">
        {/* Confirmation Modal */}
        <AnimatePresence>
          {showConfirmation && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 flex items-center justify-center z-50 px-3 md:px-4"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/50"
                onClick={handleCloseConfirmation}
              />
              <motion.div
                className="bg-white rounded-2xl shadow-2xl p-5 md:p-8 max-w-[90%] md:max-w-md w-full relative z-10 mx-3 md:mx-0"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className={`w-16 h-16 md:w-20 md:h-20 ${orderType === 'party-plan' ? 'bg-red-100' : 'bg-green-100'} rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4`}
                  >
                    <i className={`fa-solid fa-check text-2xl md:text-3xl ${orderType === 'party-plan' ? 'text-red-700' : 'text-green-700'}`}></i>
                  </motion.div>
                  <motion.h2 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl font-bold text-gray-800 mb-2"
                  >
                    {orderType === 'party-plan' ? 'Inquiry Submitted!' : 'Order Confirmed!'}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4"
                  >
                    {orderType === 'party-plan' 
                      ? 'Your party plan inquiry has been submitted successfully' 
                      : 'Your order has been placed successfully'}
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-xs md:text-sm text-gray-500 mb-4 md:mb-6 font-mono break-all"
                  >
                    {orderType === 'party-plan' ? 'Inquiry ID: ' : 'Order ID: '}
                    {finalOrderId || inquiryId}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xs text-gray-400"
                  >
                    Redirecting to {orderType === 'party-plan' ? 'inquiry' : 'order'} details...
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Thank You Page */}
        <AnimatePresence>
          {showThankYou && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden mx-2 md:mx-0"
            >
              {/* Success Animation Header - Red for ENQ, Green for Cart */}
              <div className={`relative bg-gradient-to-r ${orderType === 'party-plan' ? 'from-red-700 to-red-600' : 'from-green-700 to-green-600'} py-8 md:py-12 px-4`}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.2
                  }}
                  className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 shadow-lg"
                >
                  <i className={`fa-solid ${orderType === 'party-plan' ? 'fa-calendar-check' : 'fa-check'} text-4xl md:text-5xl ${orderType === 'party-plan' ? 'text-red-700' : 'text-green-700'}`}></i>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center"
                >
                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">
                    {orderType === 'party-plan' ? 'Thank You for Your Inquiry!' : 'Thank You!'}
                  </h1>
                  <p className={`${orderType === 'party-plan' ? 'text-red-100' : 'text-green-100'} text-sm md:text-base`}>
                    {orderType === 'party-plan' 
                      ? 'Your party plan inquiry has been submitted successfully' 
                      : 'Your order has been placed successfully'}
                  </p>
                </motion.div>
              </div>

              {/* Details Section */}
              <div className="p-5 md:p-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-center mb-6 md:mb-8"
                >
                  <p className="text-xs md:text-sm text-gray-600 mb-1 md:mb-2">
                    {orderType === 'party-plan' ? 'Inquiry Number' : 'Order Number'}
                  </p>
                  <p className={`text-lg md:text-2xl font-bold ${orderType === 'party-plan' ? 'text-red-700' : 'text-green-700'} font-mono break-all px-2`}>
                    {finalOrderId || inquiryId}
                  </p>
                </motion.div>

                {/* Order/Inquiry Details Section */}
                {orderType !== 'party-plan' && orderData && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="border-t border-b border-gray-100 py-4 md:py-5 mb-5 md:mb-6"
                  >
                    <div className="space-y-2 md:space-y-3">
                      {orderData.eventDate && (
                        <div className="flex justify-between items-center">
                          <span className="text-xs md:text-sm text-gray-600">Event Date:</span>
                          <span className="text-xs md:text-sm font-medium text-gray-800">{formatDate(orderData.eventDate)}</span>
                        </div>
                      )}
                      {orderData.eventType && (
                        <div className="flex justify-between items-center">
                          <span className="text-xs md:text-sm text-gray-600">Event Type:</span>
                          <span className="text-xs md:text-sm font-medium text-gray-800">{orderData.eventType}</span>
                        </div>
                      )}
                      {estimatedDelivery && (
                        <div className="flex justify-between items-center">
                          <span className="text-xs md:text-sm text-gray-600">Estimated Delivery:</span>
                          <span className="text-xs md:text-sm font-medium text-gray-800">{estimatedDelivery}</span>
                        </div>
                      )}
                      {/* FIXED: Safely render selectedTimeSlot */}
                      {selectedTimeSlot && (
                        <div className="flex justify-between items-center">
                          <span className="text-xs md:text-sm text-gray-600">Delivery Time:</span>
                          <span className="text-xs md:text-sm font-medium text-gray-800">
                            {getTimeSlotString(selectedTimeSlot)}
                          </span>
                        </div>
                      )}
                      {orderData.totalQuantity && (
                        <div className="flex justify-between items-center">
                          <span className="text-xs md:text-sm text-gray-600">Total Quantity:</span>
                          <span className="text-xs md:text-sm font-medium text-gray-800">{orderData.totalQuantity} kg</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className={`${orderType === 'party-plan' ? 'bg-red-50' : 'bg-green-50'} rounded-lg p-3 md:p-4 mb-5 md:mb-6`}
                >
                  <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                    <i className={`fa-solid fa-envelope ${orderType === 'party-plan' ? 'text-red-600' : 'text-green-600'} text-sm md:text-base`}></i>
                    <p className="text-xs md:text-sm font-medium text-gray-700">
                      {orderType === 'party-plan' ? 'Inquiry Confirmation Email Sent' : 'Order Confirmation Email Sent'}
                    </p>
                  </div>
                  <p className="text-[10px] md:text-xs text-gray-600">
                    {orderType === 'party-plan' 
                      ? "We've received your party plan inquiry. Our event coordinator will contact you within 24 hours to discuss the details and provide a customized quote." 
                      : "We've sent an order confirmation email with all the details. You can also track your order status in real-time."}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-2 md:space-y-3"
                >
                  <button
                    onClick={() => {
                      if (orderType === 'party-plan') {
                        console.log('View Enquiries clicked');
                        handleViewInquiry();
                      } else {
                        console.log('View Orders clicked');
                        handleViewOrders();
                      }
                    }}
                    className={`w-full ${orderType === 'party-plan' ? 'bg-red-700 hover:bg-red-800' : 'bg-green-700 hover:bg-green-800'} text-white px-4 md:px-6 py-2.5 md:py-3 rounded-lg transition font-medium text-sm md:text-base`}
                  >
                    <i className={`${orderType === 'party-plan' ? 'fa-solid fa-calendar-alt' : 'fa-solid fa-receipt'} mr-2 text-xs md:text-sm`}></i>
                    {orderType === 'party-plan' ? 'View My Enquiries' : 'View My Orders'}
                  </button>
                  <button
                    onClick={handleContinueShopping}
                    className={`w-full border-2 ${orderType === 'party-plan' ? 'border-red-700 text-red-700 hover:bg-red-50' : 'border-green-700 text-green-700 hover:bg-green-50'} px-4 md:px-6 py-2.5 md:py-3 rounded-lg transition font-medium text-sm md:text-base`}
                  >
                    <i className="fa-solid fa-shop mr-2 text-xs md:text-sm"></i>
                    Continue Shopping
                  </button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="mt-6 md:mt-8 text-center"
                >
                  <p className="text-[10px] md:text-xs text-gray-400">
                    Need help? Contact our support team at 
                    <a href="mailto:iamfresh@gmail.com" className={`${orderType === 'party-plan' ? 'text-red-600' : 'text-green-600'} hover:underline ml-1`}>
                      iamfresh@gmail.com
                    </a>
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Social Share Section - Only for cart orders */}
        {showThankYou && orderType === 'cart' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-5 md:mt-6 text-center px-3 md:px-0"
          >
            <p className="text-xs md:text-sm text-gray-500 mb-2 md:mb-3">Share your experience</p>
            <div className="flex justify-center gap-3 md:gap-4 flex-wrap">
              <button 
                onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.origin}/thank-you`, '_blank')}
                className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition flex items-center justify-center text-sm md:text-base"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </button>
              <button 
                onClick={() => window.open(`https://twitter.com/intent/tweet?text=Just placed my order on FreshCart! Order ID: ${finalOrderId}`, '_blank')}
                className="w-8 h-8 md:w-10 md:h-10 bg-blue-400 text-white rounded-full hover:bg-blue-500 transition flex items-center justify-center text-sm md:text-base"
              >
                <i className="fa-brands fa-twitter"></i>
              </button>
              <button 
                onClick={() => window.open(`https://www.instagram.com/`, '_blank')}
                className="w-8 h-8 md:w-10 md:h-10 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition flex items-center justify-center text-sm md:text-base"
              >
                <i className="fa-brands fa-instagram"></i>
              </button>
              <button 
                onClick={() => window.open(`https://wa.me/?text=I just placed an order on FreshCart! Order ID: ${finalOrderId}`, '_blank')}
                className="w-8 h-8 md:w-10 md:h-10 bg-green-600 text-white rounded-full hover:bg-green-700 transition flex items-center justify-center text-sm md:text-base"
              >
                <i className="fa-brands fa-whatsapp"></i>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ThankYouPage;