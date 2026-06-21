import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import LeftSidebar from './LeftSidebar'; 

const SubscriptionHistory = () => {
  const navigate = useNavigate();
  const [subscriptionHistory, setSubscriptionHistory] = useState([]);
  const [activePlan, setActivePlan] = useState(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [userData, setUserData] = useState({});

  // Load user data and subscription history
  useEffect(() => {
    loadUserData();
    loadSubscriptionHistory();
    loadActivePlan();
  }, []);

  const loadUserData = () => {
    const user = JSON.parse(localStorage.getItem('freshUser')) || {};
    const mobile = localStorage.getItem('userMobile');
    setUserData({ ...user, mobile: mobile || user.mobile });
  };

  const loadSubscriptionHistory = () => {
    const userMobile = localStorage.getItem('userMobile');
    const allSubscriptions = JSON.parse(localStorage.getItem('subscriptions')) || [];
    const userSubscriptions = allSubscriptions.filter(sub => sub.userMobile === userMobile);
    setSubscriptionHistory(userSubscriptions.sort((a, b) => new Date(b.startDate) - new Date(a.startDate)));
  };

  const loadActivePlan = () => {
    const activeSubscription = JSON.parse(localStorage.getItem('activeSubscription'));
    if (activeSubscription) {
      const expiryDate = new Date(activeSubscription.expiryDate);
      const today = new Date();
      if (expiryDate > today) {
        setActivePlan(activeSubscription);
      } else {
        localStorage.removeItem('activeSubscription');
        setActivePlan(null);
      }
    } else {
      setActivePlan(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDaysRemaining = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusBadge = (status, expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    
    if (status === 'active' && expiry > today) {
      return { color: 'bg-green-100 text-green-800', text: 'Active' };
    } else if (expiry <= today) {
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
    window.dispatchEvent(new Event('loginStatusChanged'));
    navigate('/');
  };

  const handleRenewPlan = () => {
    navigate('/subscription');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      {/* Desktop Layout - Sidebar on Left, Content on Right */}
      <div className="hidden lg:flex max-w-7xl mx-auto px-4 py-6 gap-6">
        {/* Left Sidebar Component */}
        <LeftSidebar userData={userData} onLogout={handleLogout} />

        {/* Right Content Area - Subscription History */}
        <div className="flex-1">
          {/* Header */}
          <div className="mb-5">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
              Subscription <span className="text-red-600">History</span>
            </h1>
            <p className="text-sm text-gray-600">
              View all your past and current subscriptions
            </p>
          </div>

          {/* Active Plan Section */}
          {activePlan && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow border border-green-200 overflow-hidden">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-5 py-2.5">
                  <h2 className="text-white font-semibold text-base flex items-center gap-2">
                    <i className="fa-solid fa-crown text-sm"></i>
                    Active Subscription Plan
                  </h2>
                </div>
                <div className="p-4">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center">
                          <i className="fa-solid fa-calendar-check text-green-700 text-lg"></i>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">{activePlan.planName}</h3>
                          <p className="text-xs text-gray-600">{activePlan.duration}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-3 mt-2">
                        <div>
                          <p className="text-xs text-gray-500">Amount</p>
                          <p className="text-base font-bold text-green-700">₹{activePlan.price}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Start Date</p>
                          <p className="text-xs font-medium text-gray-700">{formatDate(activePlan.startDate)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Expiry Date</p>
                          <p className="text-xs font-medium text-gray-700">{formatDate(activePlan.expiryDate)}</p>
                        </div>
                      </div>
                      
                      <div className="mt-3 pt-2 border-t border-green-200">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                            <div 
                              className="bg-green-500 h-1.5 rounded-full transition-all duration-500"
                              style={{ 
                                width: `${Math.max(0, Math.min(100, (getDaysRemaining(activePlan.expiryDate) / 
                                (activePlan.duration === 'Monthly' ? 30 : 365) * 100)))}%` 
                              }}
                            ></div>
                          </div>
                          <span className="text-xs font-semibold text-green-700 whitespace-nowrap">
                            {getDaysRemaining(activePlan.expiryDate)} days left
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={handleRenewPlan}
                      className="px-4 py-1.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all duration-300 flex items-center gap-1 whitespace-nowrap"
                    >
                      <i className="fa-solid fa-rotate-right text-xs"></i>
                      Renew
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Subscription History Table */}
          {subscriptionHistory.length === 0 && !activePlan ? (
            <div className="bg-white rounded-xl shadow p-8 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fa-solid fa-history text-3xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-1">No Subscription History</h3>
              <p className="text-sm text-gray-500 mb-4">You haven't purchased any subscriptions yet</p>
              <button
                onClick={() => navigate('/subscription')}
                className="bg-gradient-to-r from-red-500 to-red-600 text-white px-5 py-2 rounded-lg font-semibold text-sm hover:shadow-lg transition-all duration-300"
              >
                View Subscription Plans
              </button>
            </div>
          ) : (
            <>
              {/* History Section Title */}
              {subscriptionHistory.length > 0 && (
                <div className="mb-3">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <i className="fa-solid fa-clock-rotate-left text-gray-600 text-sm"></i>
                    Past Subscriptions
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">View your subscription history</p>
                </div>
              )}
              
              <div className="bg-white rounded-xl shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Invoice</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Plan</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Start</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Expiry</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                      {subscriptionHistory.map((subscription) => {
                        const status = getStatusBadge(subscription.status, subscription.expiryDate);
                        return (
                          <tr key={subscription.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-2 whitespace-nowrap">
                              <span className="text-xs font-mono text-gray-600">
                                {subscription.invoiceNumber || `SUB-${subscription.id}`}
                              </span>
                            </td>
                            <td className="px-4 py-2 whitespace-nowrap">
                              <span className="text-xs font-medium text-gray-900">{subscription.planName}</span>
                            </td>
                            <td className="px-4 py-2 whitespace-nowrap">
                              <span className="text-xs text-gray-600">{subscription.duration}</span>
                            </td>
                            <td className="px-4 py-2 whitespace-nowrap">
                              <span className="text-xs font-semibold text-red-600">₹{subscription.price}</span>
                            </td>
                            <td className="px-4 py-2 whitespace-nowrap">
                              <span className="text-xs text-gray-600">{formatDate(subscription.startDate)}</span>
                            </td>
                            <td className="px-4 py-2 whitespace-nowrap">
                              <span className="text-xs text-gray-600">{formatDate(subscription.expiryDate)}</span>
                            </td>
                            <td className="px-4 py-2 whitespace-nowrap">
                              <span className={`px-2 py-0.5 inline-flex text-xs leading-4 font-semibold rounded-full ${status.color}`}>
                                {status.text}
                              </span>
                            </td>
                            <td className="px-4 py-2 whitespace-nowrap">
                              <button
                                onClick={() => viewInvoice(subscription)}
                                className="text-blue-600 hover:text-blue-800 text-xs font-medium flex items-center gap-1 transition-colors"
                              >
                                <i className="fa-solid fa-file-invoice text-xs"></i>
                                Invoice
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Subscription History</h1>
        <p className="text-sm text-gray-600 mb-5">View all your past and current subscriptions</p>

        {activePlan && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow border border-green-200 mb-5">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-2 rounded-t-xl">
              <h2 className="text-white font-bold text-sm">Active Plan</h2>
            </div>
            <div className="p-3">
              <h3 className="font-bold text-gray-800">{activePlan.planName}</h3>
              <p className="text-xs text-gray-600 mb-2">{activePlan.duration}</p>
              <div className="flex justify-between mb-1 text-sm">
                <span className="text-gray-500">Amount:</span>
                <span className="font-bold text-green-700">₹{activePlan.price}</span>
              </div>
              <div className="flex justify-between mb-2 text-sm">
                <span className="text-gray-500">Expires in:</span>
                <span className="text-sm font-semibold text-green-700">{getDaysRemaining(activePlan.expiryDate)} days</span>
              </div>
              <button onClick={handleRenewPlan} className="w-full mt-2 py-1.5 bg-green-500 text-white rounded-lg font-semibold text-sm">
                Renew Plan
              </button>
            </div>
          </div>
        )}

        {subscriptionHistory.length === 0 && !activePlan ? (
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <i className="fa-solid fa-history text-3xl text-gray-400 mb-3"></i>
            <h3 className="text-base font-semibold text-gray-700 mb-1">No Subscription History</h3>
            <p className="text-xs text-gray-500 mb-3">You haven't purchased any subscriptions yet</p>
            <button onClick={() => navigate('/subscription')} className="bg-red-500 text-white px-4 py-1.5 rounded-lg font-semibold text-sm">
              View Plans
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {subscriptionHistory.map((subscription) => {
              const status = getStatusBadge(subscription.status, subscription.expiryDate);
              return (
                <div key={subscription.id} className="bg-white rounded-xl shadow p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{subscription.planName}</p>
                      <p className="text-xs text-gray-500">{subscription.duration}</p>
                    </div>
                    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${status.color}`}>{status.text}</span>
                  </div>
                  <div className="space-y-0.5 text-xs">
                    <p>Amount: <span className="font-semibold">₹{subscription.price}</span></p>
                    <p>Start: {formatDate(subscription.startDate)}</p>
                    <p>Expiry: {formatDate(subscription.expiryDate)}</p>
                  </div>
                  <button onClick={() => viewInvoice(subscription)} className="mt-2 text-blue-600 text-xs font-medium flex items-center gap-1">
                    <i className="fa-solid fa-file-invoice text-xs"></i> View Invoice
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Invoice Modal */}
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
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 w-full max-w-2xl z-[1001] shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Subscription Invoice</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Thank you for subscribing!</p>
                </div>
                <button onClick={() => setShowInvoiceModal(false)} className="text-gray-400 hover:text-gray-600">
                  <i className="fa-solid fa-xmark text-xl"></i>
                </button>
              </div>

              <div className="border-b pb-3 mb-3">
                <div className="flex justify-between text-sm">
                  <div>
                    <p className="text-xs text-gray-500">Invoice Number</p>
                    <p className="font-mono font-semibold text-gray-800 text-sm">{selectedInvoice.invoiceNumber || `SUB-${selectedInvoice.id}`}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Transaction ID</p>
                    <p className="font-mono text-xs text-gray-600">{selectedInvoice.transactionId || 'N/A'}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg mb-3">
                <h4 className="font-semibold text-gray-800 text-sm mb-2">Customer Details</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div><p className="text-gray-500">Name</p><p className="font-medium text-gray-800">{selectedInvoice.userData?.name || 'N/A'}</p></div>
                  <div><p className="text-gray-500">Mobile</p><p className="font-medium text-gray-800">{selectedInvoice.userMobile}</p></div>
                  <div><p className="text-gray-500">Purchase Date</p><p className="text-gray-800">{formatDateTime(selectedInvoice.startDate)}</p></div>
                  <div><p className="text-gray-500">Payment Method</p><p className="text-gray-800 capitalize">{selectedInvoice.paymentMethod || 'Card'}</p></div>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden mb-3">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold text-gray-700">Plan</th>
                      <th className="px-3 py-2 text-left font-semibold text-gray-700">Duration</th>
                      <th className="px-3 py-2 text-right font-semibold text-gray-700">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="px-3 py-2">{selectedInvoice.planName}</td>
                      <td className="px-3 py-2">{selectedInvoice.duration}</td>
                      <td className="px-3 py-2 text-right font-semibold">₹{selectedInvoice.price}</td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-gray-50 border-t">
                    <tr>
                      <td colSpan="2" className="px-3 py-2 text-right font-bold">Total</td>
                      <td className="px-3 py-2 text-right font-bold text-red-600">₹{selectedInvoice.price}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="bg-green-50 p-3 rounded-lg mb-3">
                <div className="flex justify-between text-sm">
                  <div>
                    <p className="text-xs text-green-700">Subscription Period</p>
                    <p className="font-semibold text-green-800 text-xs">{formatDate(selectedInvoice.startDate)} - {formatDate(selectedInvoice.expiryDate)}</p>
                  </div>
                  <div className="text-right">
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
                <button onClick={() => setShowInvoiceModal(false)} className="flex-1 px-3 py-1.5 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600">Close</button>
                <button onClick={() => window.print()} className="flex-1 px-3 py-1.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg text-sm font-medium hover:shadow-lg">
                  <i className="fa-solid fa-print mr-1 text-xs"></i>Print
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SubscriptionHistory;