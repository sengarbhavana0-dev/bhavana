import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import LeftSidebar from './LeftSidebar'; // Adjust the import path as needed

const Subscription = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [userData, setUserData] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [subscriptionDetails, setSubscriptionDetails] = useState(null);
  const [subscriptionHistory, setSubscriptionHistory] = useState([]);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  // Plans data (keeping original colors)
  const plans = [
    {
      id: 1,
      name: 'Monthly',
      duration: '1 Month',
      durationMonths: 1,
      price: 299,
      originalPrice: 499,
      savings: '40% OFF',
      popular: false,
      features: [
        'Unlimited fresh produce delivery',
        'Priority customer support',
        'Free delivery on all orders',
        'Early access to deals'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: 'Quarterly',
      duration: '3 Months',
      durationMonths: 3,
      price: 799,
      originalPrice: 1497,
      savings: 'Save ₹698',
      popular: true,
      features: [
        'All Monthly plan features',
        '15% off on all items',
        'Free gift on first delivery',
        'Exclusive member-only products'
      ],
      color: 'from-green-500 to-green-600'
    },
    {
      id: 3,
      name: 'Half Yearly',
      duration: '6 Months',
      durationMonths: 6,
      price: 1499,
      originalPrice: 2994,
      savings: 'Save ₹1495',
      popular: false,
      features: [
        'All Quarterly plan features',
        '20% off on all items',
        'Birthday special gift',
        'Priority delivery slots'
      ],
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 4,
      name: 'Yearly',
      duration: '12 Months',
      durationMonths: 12,
      price: 2799,
      originalPrice: 5988,
      savings: 'Save ₹3189',
      popular: false,
      features: [
        'All Half Yearly plan features',
        '25% off on all items',
        'Free premium gift',
        'Exclusive chef recipes',
        'Dedicated account manager'
      ],
      color: 'from-red-500 to-red-600'
    }
  ];

  // Load subscription history
  const loadSubscriptionHistory = () => {
    const userMobile = localStorage.getItem('userMobile');
    const allSubscriptions = JSON.parse(localStorage.getItem('subscriptions')) || [];
    let userSubscriptions = allSubscriptions.filter(sub => sub.userMobile === userMobile);
    
    // Add a fake expired entry if user is logged in
    if (userMobile) {
      // Check if fake entry already exists in the list
      const fakeExists = userSubscriptions.some(sub => sub.isFakeExpired === true);
      
      if (!fakeExists) {
        const fakeExpiredSubscription = {
          id: 999999,
          planId: 1,
          planName: 'Monthly',
          duration: '1 Month',
          durationMonths: 1,
          price: 299,
          startDate: new Date('2024-01-01').toISOString(),
          expiryDate: new Date('2024-02-01').toISOString(),
          status: 'expired',
          userMobile: userMobile,
          userData: JSON.parse(localStorage.getItem("freshUser")) || { name: 'Demo User' },
          invoiceNumber: `INV-DEMO-001`,
          transactionId: `TXN-DEMO-001`,
          paymentMethod: 'card',
          isFakeExpired: true
        };
        
        userSubscriptions.unshift(fakeExpiredSubscription);
      }
    }
    
    setSubscriptionHistory(userSubscriptions.sort((a, b) => new Date(b.startDate) - new Date(a.startDate)));
  };

  // Check login status
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("freshUser"));
    const mobile = localStorage.getItem("userMobile");
    
    if (mobile && user) {
      setIsLoggedIn(true);
      setUserData(user);
      loadSubscriptionHistory();
    } else {
      setIsLoggedIn(false);
      setUserData(null);
      setSubscriptionHistory([]);
    }
  }, []);

  // Check if user already has active subscription
  useEffect(() => {
    const existingSubscription = localStorage.getItem('activeSubscription');
    if (existingSubscription) {
      const subscription = JSON.parse(existingSubscription);
      const expiryDate = new Date(subscription.expiryDate);
      const today = new Date();
      
      if (expiryDate > today) {
        setSubscriptionDetails(subscription);
      } else {
        // Subscription expired
        localStorage.removeItem('activeSubscription');
        loadSubscriptionHistory();
      }
    }
  }, []);

  const handleSelectPlan = (plan) => {
    if (!isLoggedIn) {
      alert("Please login to subscribe");
      navigate('/');
      return;
    }
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handlePayment = async () => {
    if (!selectedPlan) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      // Create subscription record
      const startDate = new Date();
      const expiryDate = new Date();
      expiryDate.setMonth(expiryDate.getMonth() + selectedPlan.durationMonths);
      
      const subscription = {
        id: Date.now(),
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        duration: selectedPlan.duration,
        durationMonths: selectedPlan.durationMonths,
        price: selectedPlan.price,
        startDate: startDate.toISOString(),
        expiryDate: expiryDate.toISOString(),
        status: 'active',
        userMobile: localStorage.getItem("userMobile"),
        userData: JSON.parse(localStorage.getItem("freshUser")),
        invoiceNumber: `INV-${Date.now()}`,
        transactionId: `TXN-${Date.now()}`,
        paymentMethod: paymentMethod
      };
      
      // Save subscription to localStorage
      localStorage.setItem('activeSubscription', JSON.stringify(subscription));
      
      // Save to subscriptions list
      const subscriptions = JSON.parse(localStorage.getItem('subscriptions')) || [];
      subscriptions.push(subscription);
      localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
      
      // Dispatch event for subscription update
      window.dispatchEvent(new CustomEvent('subscriptionUpdated'));
      
      // Reload history
      loadSubscriptionHistory();
      
      setShowPaymentModal(false);
      setShowSuccessModal(true);
      setSubscriptionDetails(subscription);
      setIsProcessing(false);
      
      // Auto close success modal after 3 seconds
      setTimeout(() => {
        setShowSuccessModal(false);
      }, 3000);
    }, 2000);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Calculate days remaining
  const getDaysRemaining = () => {
    if (!subscriptionDetails) return 0;
    const expiry = new Date(subscriptionDetails.expiryDate);
    const today = new Date();
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const getStatusBadge = (subscription) => {
    const expiryDate = new Date(subscription.expiryDate);
    const today = new Date();
    
    if (subscription.status === 'active' && expiryDate > today) {
      return { color: 'bg-green-100 text-green-800', text: 'Active' };
    } else if (expiryDate <= today || subscription.status === 'expired') {
      return { color: 'bg-red-100 text-red-800', text: 'Expired' };
    }
    return { color: 'bg-gray-100 text-gray-800', text: 'Inactive' };
  };

  const viewInvoice = (subscription) => {
    setSelectedInvoice(subscription);
    setShowInvoiceModal(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('freshUser');
    localStorage.removeItem('userMobile');
    localStorage.removeItem('activeSubscription');
    setIsLoggedIn(false);
    setUserData(null);
    setSubscriptionDetails(null);
    setSubscriptionHistory([]);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Sidebar - Desktop only */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <LeftSidebar 
              userData={userData || { name: '', mobile: '', userId: '' }}
              onLogout={handleLogout}
            />
          </div>

          {/* Main Content - Full width on mobile */}
          <div className="flex-1">
            {/* Header */}
            <div className="text-center mb-8 sm:mb-12">
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-3 sm:mb-4 px-4"
              >
                Choose Your <span className="text-red-600">Subscription Plan</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4"
              >
                Get fresh produce delivered to your doorstep with amazing savings.
                Cancel anytime.
              </motion.p>
            </div>

            {/* Active Subscription Banner */}
            {subscriptionDetails && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 sm:mb-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-4 sm:p-6 text-white shadow-lg"
              >
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="bg-white/20 p-2 sm:p-3 rounded-full">
                      <i className="fa-solid fa-crown text-xl sm:text-2xl"></i>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-xl font-bold">Active Subscription</h3>
                      <p className="text-white/90 text-xs sm:text-sm">
                        {subscriptionDetails.planName} Plan -{" "}
                        {subscriptionDetails.duration}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center sm:items-end">
                    <p className="text-xs sm:text-sm">
                      Valid until: {formatDate(subscriptionDetails.expiryDate)}
                    </p>
                    <p className="text-xl sm:text-2xl font-bold">
                      {getDaysRemaining()} days remaining
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Plans Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 ${
                    selectedPlan?.id === plan.id
                      ? "ring-2 ring-red-500 shadow-2xl"
                      : "hover:shadow-2xl"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 sm:px-4 sm:py-1 text-xs sm:text-sm font-semibold rounded-bl-lg">
                      MOST POPULAR
                    </div>
                  )}

                  <div className={`bg-gradient-to-r ${plan.color} p-4 sm:p-6 text-white`}>
                    <h3 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">{plan.name}</h3>
                    <p className="text-white/90 text-xs sm:text-sm">{plan.duration}</p>
                  </div>

                  <div className="p-4 sm:p-6">
                    <div className="mb-3 sm:mb-4">
                      <span className="text-3xl sm:text-4xl font-bold text-gray-800">
                        ₹{plan.price}
                      </span>
                      <span className="text-gray-500 line-through ml-2 text-sm sm:text-base">
                        ₹{plan.originalPrice}
                      </span>
                      <span className="block text-xs sm:text-sm text-green-600 font-semibold mt-1">
                        {plan.savings}
                      </span>
                    </div>

                    <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                      {plan.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center text-gray-600 text-xs sm:text-sm"
                        >
                          <i className="fa-solid fa-check-circle text-green-500 mr-2 text-xs sm:text-sm"></i>
                          <span className="flex-1">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelectPlan(plan)}
                      disabled={
                        !isLoggedIn ||
                        (subscriptionDetails &&
                          subscriptionDetails.planId === plan.id)
                      }
                      className={`w-full py-2 sm:py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base ${
                        !isLoggedIn ||
                        (subscriptionDetails &&
                          subscriptionDetails.planId === plan.id)
                          ? "bg-gray-300 cursor-not-allowed"
                          : "bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg"
                      }`}
                    >
                      {!isLoggedIn
                        ? "Login to Subscribe"
                        : subscriptionDetails &&
                            subscriptionDetails.planId === plan.id
                          ? "Current Plan"
                          : "Subscribe Now"}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Subscription History Table */}
            {subscriptionHistory.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8 sm:mt-16 bg-white rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-4 sm:px-6 py-3 sm:py-4">
                  <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                    <i className="fa-solid fa-clock-rotate-left"></i>
                    Subscription History
                  </h2>
                  <p className="text-gray-300 text-xs sm:text-sm mt-1">View all your past and current subscriptions</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Plan</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">Start Date</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Expiry Date</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                      {subscriptionHistory.map((subscription) => {
                        const status = getStatusBadge(subscription);
                        const isCurrentActive = subscriptionDetails && subscriptionDetails.id === subscription.id;
                        const isExpired = new Date(subscription.expiryDate) <= new Date();
                        const isFakeExpired = subscription.isFakeExpired === true;
                        
                        return (
                          <tr key={subscription.id} className={`hover:bg-gray-50 transition-colors ${isCurrentActive ? 'bg-green-50' : ''} ${isFakeExpired ? 'bg-red-50' : ''}`}>
                            <td className="px-3 sm:px-6 py-2 sm:py-3 whitespace-nowrap">
                              <div className="flex items-center gap-1 sm:gap-2">
                                <span className="text-xs sm:text-sm font-medium text-gray-900">{subscription.planName}</span>
                                {isCurrentActive && (
                                  <span className="px-1.5 sm:px-2 py-0.5 text-xs font-semibold bg-green-200 text-green-800 rounded-full">
                                    Current
                                  </span>
                                )}
                                {isFakeExpired && (
                                  <span className="px-1.5 sm:px-2 py-0.5 text-xs font-semibold bg-yellow-200 text-yellow-800 rounded-full">
                                    Demo
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-3 sm:px-6 py-2 sm:py-3 whitespace-nowrap">
                              <span className="text-xs sm:text-sm text-gray-600">{subscription.duration}</span>
                            </td>
                            <td className="px-3 sm:px-6 py-2 sm:py-3 whitespace-nowrap">
                              <span className="text-xs sm:text-sm font-semibold text-red-600">₹{subscription.price}</span>
                            </td>
                            <td className="px-3 sm:px-6 py-2 sm:py-3 whitespace-nowrap hidden sm:table-cell">
                              <span className="text-xs sm:text-sm text-gray-600">{formatDate(subscription.startDate)}</span>
                            </td>
                            <td className="px-3 sm:px-6 py-2 sm:py-3 whitespace-nowrap hidden md:table-cell">
                              <span className={`text-xs sm:text-sm ${isExpired ? 'text-red-500 font-medium' : 'text-gray-600'}`}>
                                {formatDate(subscription.expiryDate)}
                              </span>
                            </td>
                            <td className="px-3 sm:px-6 py-2 sm:py-3 whitespace-nowrap">
                              <span className={`px-1.5 sm:px-2 py-1 inline-flex text-xs leading-4 font-semibold rounded-full ${status.color}`}>
                                {status.text}
                              </span>
                            </td>
                            <td className="px-3 sm:px-6 py-2 sm:py-3 whitespace-nowrap">
                              <button
                                onClick={() => viewInvoice(subscription)}
                                className="text-blue-600 hover:text-blue-800 text-xs sm:text-sm font-medium flex items-center gap-1 transition-colors"
                              >
                                <i className="fa-solid fa-file-invoice text-xs sm:text-sm"></i>
                                <span className="hidden sm:inline">Invoice</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Benefits Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 sm:mt-16 bg-white rounded-2xl p-6 sm:p-8 shadow-lg"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-center text-gray-800 mb-6 sm:mb-8">
                All Plans Include
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                <div className="text-center p-3 sm:p-4">
                  <div className="bg-green-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <i className="fa-solid fa-truck-fast text-green-600 text-xl sm:text-2xl"></i>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1 sm:mb-2 text-sm sm:text-base">
                    Free Delivery
                  </h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Unlimited free delivery on all orders
                  </p>
                </div>
                <div className="text-center p-3 sm:p-4">
                  <div className="bg-red-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <i className="fa-solid fa-percent text-red-600 text-xl sm:text-2xl"></i>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1 sm:mb-2 text-sm sm:text-base">
                    Member Discounts
                  </h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    Exclusive discounts on fresh produce
                  </p>
                </div>
                <div className="text-center p-3 sm:p-4">
                  <div className="bg-blue-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <i className="fa-solid fa-headset text-blue-600 text-xl sm:text-2xl"></i>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1 sm:mb-2 text-sm sm:text-base">
                    Priority Support
                  </h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    24/7 dedicated customer support
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Payment Modal - Made responsive */}
        <AnimatePresence>
          {showPaymentModal && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-[1000]"
                onClick={() => setShowPaymentModal(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-4 sm:p-6 w-[95%] max-w-md z-[1001] shadow-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800">
                    Complete Payment
                  </h3>
                  <button
                    onClick={() => setShowPaymentModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <i className="fa-solid fa-xmark text-2xl"></i>
                  </button>
                </div>

                <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs sm:text-sm text-gray-600">Selected Plan</p>
                  <p className="font-bold text-base sm:text-lg text-gray-800">
                    {selectedPlan?.name} Plan
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-red-600">
                    ₹{selectedPlan?.price}
                  </p>
                  <p className="text-xs sm:text-sm text-green-600">
                    {selectedPlan?.savings}
                  </p>
                </div>

                <div className="mb-4 sm:mb-6">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Payment Method
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center p-2 sm:p-3 border rounded-lg cursor-pointer hover:bg-gray-50 text-xs sm:text-sm">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-2 sm:mr-3"
                      />
                      <i className="fa-regular fa-credit-card text-gray-600 mr-2"></i>
                      <span>Credit/Debit Card</span>
                    </label>
                    <label className="flex items-center p-2 sm:p-3 border rounded-lg cursor-pointer hover:bg-gray-50 text-xs sm:text-sm">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={paymentMethod === "upi"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-2 sm:mr-3"
                      />
                      <i className="fa-brands fa-google-pay text-gray-600 mr-2"></i>
                      <span>UPI (Google Pay, PhonePe, etc.)</span>
                    </label>
                    <label className="flex items-center p-2 sm:p-3 border rounded-lg cursor-pointer hover:bg-gray-50 text-xs sm:text-sm">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="netbanking"
                        checked={paymentMethod === "netbanking"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-2 sm:mr-3"
                      />
                      <i className="fa-solid fa-building-columns text-gray-600 mr-2"></i>
                      <span>Net Banking</span>
                    </label>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className={`w-full py-2 sm:py-3 rounded-lg font-semibold text-white transition-all duration-300 text-sm sm:text-base ${
                    isProcessing
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-red-500 to-red-600 hover:shadow-lg"
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                      Processing...
                    </>
                  ) : (
                    `Pay ₹${selectedPlan?.price}`
                  )}
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Success Modal - Made responsive */}
        <AnimatePresence>
          {showSuccessModal && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-[1000]"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-4 sm:p-6 w-[90%] max-w-sm text-center z-[1001] shadow-2xl"
              >
                <div className="mb-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <i className="fa-solid fa-check text-green-600 text-2xl sm:text-3xl"></i>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                    Subscription Successful!
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    You have successfully subscribed to the {selectedPlan?.name}{" "}
                    plan.
                  </p>
                  <p className="text-xs sm:text-sm text-green-600 mt-2">
                    Enjoy unlimited fresh produce delivery!
                  </p>
                </div>
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full py-2 sm:py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
                >
                  Continue Shopping
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Invoice Modal - Made responsive */}
        <AnimatePresence>
          {showInvoiceModal && selectedInvoice && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 z-[1000]"
                onClick={() => setShowInvoiceModal(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-4 sm:p-6 w-[95%] max-w-2xl z-[1001] shadow-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800">Subscription Invoice</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Thank you for subscribing!</p>
                  </div>
                  <button onClick={() => setShowInvoiceModal(false)} className="text-gray-400 hover:text-gray-600">
                    <i className="fa-solid fa-xmark text-xl"></i>
                  </button>
                </div>

                <div className="border-b pb-3 mb-3">
                  <div className="flex flex-col sm:flex-row justify-between text-xs sm:text-sm gap-2">
                    <div>
                      <p className="text-xs text-gray-500">Invoice Number</p>
                      <p className="font-mono font-semibold text-gray-800 text-xs sm:text-sm">{selectedInvoice.invoiceNumber || `SUB-${selectedInvoice.id}`}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Transaction ID</p>
                      <p className="font-mono text-xs text-gray-600">{selectedInvoice.transactionId || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg mb-3">
                  <h4 className="font-semibold text-gray-800 text-xs sm:text-sm mb-2">Customer Details</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div><p className="text-gray-500">Name</p><p className="font-medium text-gray-800">{selectedInvoice.userData?.name || 'N/A'}</p></div>
                    <div><p className="text-gray-500">Mobile</p><p className="font-medium text-gray-800">{selectedInvoice.userMobile}</p></div>
                    <div className="col-span-2 sm:col-span-1"><p className="text-gray-500">Purchase Date</p><p className="text-gray-800">{formatDate(selectedInvoice.startDate)}</p></div>
                    <div className="col-span-2 sm:col-span-1"><p className="text-gray-500">Payment Method</p><p className="text-gray-800 capitalize">{selectedInvoice.paymentMethod || 'Card'}</p></div>
                  </div>
                </div>

                <div className="border rounded-lg overflow-hidden mb-3">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-2 sm:px-3 py-2 text-left font-semibold text-gray-700">Plan</th>
                        <th className="px-2 sm:px-3 py-2 text-left font-semibold text-gray-700">Duration</th>
                        <th className="px-2 sm:px-3 py-2 text-right font-semibold text-gray-700">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="px-2 sm:px-3 py-2">{selectedInvoice.planName}</td>
                        <td className="px-2 sm:px-3 py-2">{selectedInvoice.duration}</td>
                        <td className="px-2 sm:px-3 py-2 text-right font-semibold">₹{selectedInvoice.price}</td>
                      </tr>
                    </tbody>
                    <tfoot className="bg-gray-50 border-t">
                      <tr>
                        <td colSpan="2" className="px-2 sm:px-3 py-2 text-right font-bold">Total</td>
                        <td className="px-2 sm:px-3 py-2 text-right font-bold text-red-600">₹{selectedInvoice.price}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="bg-green-50 p-3 rounded-lg mb-3">
                  <div className="flex flex-col sm:flex-row justify-between text-xs sm:text-sm gap-2">
                    <div>
                      <p className="text-xs text-green-700">Subscription Period</p>
                      <p className="font-semibold text-green-800 text-xs">{formatDate(selectedInvoice.startDate)} - {formatDate(selectedInvoice.expiryDate)}</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-xs text-green-700">Status</p>
                      <p className="font-semibold text-green-800 text-xs">{new Date(selectedInvoice.expiryDate) > new Date() ? 'Active' : 'Expired'}</p>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-3 border-t">
                  <p className="text-xs text-gray-500">Thank you for choosing iamFRESH!</p>
                  <p className="text-xs text-gray-400 mt-0.5">For any queries, contact support@iamfresh.com</p>
                </div>

                <div className="flex gap-2 mt-4">
                  <button onClick={() => setShowInvoiceModal(false)} className="flex-1 px-2 sm:px-3 py-1.5 bg-gray-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-600">Close</button>
                  <button onClick={() => window.print()} className="flex-1 px-2 sm:px-3 py-1.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg text-xs sm:text-sm font-medium hover:shadow-lg">
                    <i className="fa-solid fa-print mr-1 text-xs"></i>
                    <span className="hidden sm:inline">Print</span>
                    <span className="inline sm:hidden">Print</span>
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Subscription;