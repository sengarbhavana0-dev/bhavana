import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import LeftSidebar from './LeftSidebar'; 

const BulkEnquiryHistory = () => {
  const navigate = useNavigate();
  const [enquiries, setEnquiries] = useState([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [userData, setUserData] = useState({});
  const [viewingDetail, setViewingDetail] = useState(false);

  // Load enquiries and user data from localStorage
  useEffect(() => {
    loadEnquiries();
    loadUserData();
  }, []);

  const loadUserData = () => {
    const user = JSON.parse(localStorage.getItem('freshUser')) || {};
    const mobile = localStorage.getItem('userMobile');
    setUserData({ ...user, mobile: mobile || user.mobile });
  };

  const loadEnquiries = () => {
    const savedEnquiries = JSON.parse(localStorage.getItem('bulkEnquiries')) || [];
    // Sort by date (newest first)
    const sortedEnquiries = savedEnquiries.sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    );
    setEnquiries(sortedEnquiries);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: 'fa-clock', label: 'Pending' },
      processing: { color: 'bg-blue-100 text-blue-800', icon: 'fa-spinner', label: 'Processing' },
      confirmed: { color: 'bg-green-100 text-green-800', icon: 'fa-check-circle', label: 'Confirmed' },
      delivered: { color: 'bg-purple-100 text-purple-800', icon: 'fa-truck', label: 'Delivered' },
      cancelled: { color: 'bg-red-100 text-red-800', icon: 'fa-times-circle', label: 'Cancelled' }
    };
    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.color}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
        <i className={`fa-solid ${config.icon}`}></i>
        {config.label}
      </span>
    );
  };

  const getFilteredEnquiries = () => {
    if (filterStatus === 'all') return enquiries;
    return enquiries.filter(e => e.status === filterStatus);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleViewDetails = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setViewingDetail(true);
  };

  const handleBackToList = () => {
    setViewingDetail(false);
    setSelectedEnquiry(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('freshUser');
    localStorage.removeItem('userMobile');
    window.dispatchEvent(new Event('loginStatusChanged'));
    navigate('/');
  };

  // Detail View Component
  const EnquiryDetailView = () => {
    if (!selectedEnquiry) return null;

    return (
      <div className="flex-1">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={handleBackToList}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span>Back to Enquiries</span>
        </motion.button>

        {/* Enquiry Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-truck-fast text-white text-xl"></i>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Enquiry Details</h2>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Status Section - ID, Status, and Date in one line */}
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <i className="fa-solid fa-ticket text-orange-500"></i>
                  <span className="font-medium text-gray-700" style={{ fontFamily: "'Poppins', sans-serif" }}>ID:</span>
                  <span className="font-mono text-sm font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                    {selectedEnquiry.id}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-chart-line text-orange-500"></i>
                  <span className="font-medium text-gray-700" style={{ fontFamily: "'Poppins', sans-serif" }}>Status:</span>
                  {getStatusBadge(selectedEnquiry.status)}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <i className="fa-regular fa-calendar-alt"></i>
                  <span>{formatDate(selectedEnquiry.timestamp)}</span>
                </div>
              </div>
            </div>

            {/* Customer and Delivery Details in one div */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                <i className="fa-solid fa-user text-orange-500"></i>
                Customer & Delivery Information
              </h3>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
                  <div>
                    <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Full Name</p>
                    <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Email</p>
                    <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.email}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Phone Number</p>
                    <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>+91 {selectedEnquiry.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Contact Person</p>
                    <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.contactPerson || '-'}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
                  <div>
                    <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Delivery Date</p>
                    <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{new Date(selectedEnquiry.deliveryDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Delivery Area</p>
                    <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.area}</p>
                  </div>
                </div>
                <div>
                  <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Full Address</p>
                  <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.address}</p>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                <i className="fa-solid fa-fish text-orange-500"></i>
                Product Details
              </h3>
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                    <img
                      src={selectedEnquiry.product?.image || 'https://via.placeholder.com/100'}
                      alt={selectedEnquiry.product?.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/100?text=Product';
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 text-lg" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>{selectedEnquiry.product?.name || selectedEnquiry.productName}</h4>
                    <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                      <div>
                        <span className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>Quantity:</span>
                        <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.quantity} {selectedEnquiry.product?.unit || 'kg'}</p>
                      </div>
                      <div>
                        <span className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>Price per unit:</span>
                        <p className="font-medium text-green-600" style={{ fontFamily: "'Poppins', sans-serif" }}>₹{selectedEnquiry.product?.price}</p>
                      </div>
                      <div>
                        <span className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>Total Value:</span>
                        <p className="font-medium text-orange-600" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>₹{selectedEnquiry.quantity * (selectedEnquiry.product?.price || 0)}</p>
                      </div>
                      <div>
                        <span className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>Weight:</span>
                        <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.product?.weight || '-'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons - Only Contact Support */}
            <div className="flex gap-3 pt-4 border-t">
              <button
                onClick={() => {
                  alert('Our team will contact you shortly regarding this enquiry.');
                }}
                className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition flex items-center justify-center gap-2"
                style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
              >
                <i className="fa-regular fa-comment-dots"></i>
                Contact Support
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  };

  // List View Component
  const EnquiryListView = () => {
    return (
      <div className="flex-1">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-800" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #f97316, #ef4444)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>
              Bulk Enquiry History
            </h1>
            <p className="text-gray-600 mt-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Track and manage your bulk order enquiries</p>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Total Enquiries</p>
                <p className="text-2xl font-bold text-gray-800" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>{enquiries.length}</p>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-file-alt text-orange-600"></i>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Pending</p>
                <p className="text-2xl font-bold text-yellow-600" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>
                  {enquiries.filter(e => e.status === 'pending').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-clock text-yellow-600"></i>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Processing</p>
                <p className="text-2xl font-bold text-blue-600" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>
                  {enquiries.filter(e => e.status === 'processing').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-spinner text-blue-600"></i>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>Confirmed</p>
                <p className="text-2xl font-bold text-green-600" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>
                  {enquiries.filter(e => e.status === 'confirmed').length}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-check-circle text-green-600"></i>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm mb-6 overflow-x-auto"
        >
          <div className="flex p-2 gap-1">
            {['all', 'pending', 'processing', 'confirmed', 'delivered', 'cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                  filterStatus === status
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {status === 'all' ? 'All' : status}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Enquiries List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          {getFilteredEnquiries().length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fa-solid fa-inbox text-3xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-700 mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>No enquiries found</h3>
              <p className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>You haven't submitted any bulk enquiries yet.</p>
            </div>
          ) : (
            getFilteredEnquiries().map((enquiry, index) => (
              <motion.div
                key={enquiry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleViewDetails(enquiry)}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer border border-gray-100 hover:border-orange-200"
              >
                <div className="p-5">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="font-mono text-sm font-semibold text-orange-600 bg-orange-50 px-3 py-1 rounded-lg" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                          {enquiry.id}
                        </span>
                        {getStatusBadge(enquiry.status)}
                      </div>
                      <h3 className="font-semibold text-gray-800 text-lg mb-1" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>{enquiry.product?.name || enquiry.productName}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-2 flex-wrap" style={{ fontFamily: "'Inter', sans-serif" }}>
                        <div className="flex items-center gap-1">
                          <i className="fa-solid fa-weight-scale text-orange-500"></i>
                          <span>Quantity: {enquiry.quantity} {enquiry.product?.unit || 'kg'}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <i className="fa-solid fa-tag text-orange-500"></i>
                          <span>₹{enquiry.product?.price}/{enquiry.product?.unit || 'kg'}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <i className="fa-solid fa-calendar text-orange-500"></i>
                          <span>{formatDate(enquiry.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="fa-solid fa-chevron-right text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    );
  };

  // Mobile Layout with same placement as desktop
  const MobileLayout = () => {
    if (viewingDetail && selectedEnquiry) {
      return (
        <div className="px-4 py-6">
          {/* Back Button */}
          <button
            onClick={handleBackToList}
            className="mb-4 flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <i className="fa-solid fa-arrow-left"></i>
            <span>Back</span>
          </button>

          {/* Mobile Detail View - Same structure as desktop */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3">
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Enquiry Details</h2>
            </div>
            <div className="p-4">
              {/* Status Section - ID, Status, and Date in one line */}
              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <i className="fa-solid fa-ticket text-orange-500 text-sm"></i>
                      <span className="text-xs text-gray-600" style={{ fontFamily: "'Poppins', sans-serif" }}>ID:</span>
                      <span className="font-mono text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                        {selectedEnquiry.id}
                      </span>
                    </div>
                    {getStatusBadge(selectedEnquiry.status)}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <i className="fa-regular fa-calendar-alt"></i>
                    <span>{formatDate(selectedEnquiry.timestamp)}</span>
                  </div>
                </div>
              </div>

              {/* Customer & Delivery Information - Same as desktop layout */}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                  <i className="fa-solid fa-user text-orange-500 text-sm"></i>
                  Customer & Delivery Information
                </h3>
                <div className="bg-gray-50 rounded-lg p-3">
                  {/* Customer Details Section */}
                  <div className="space-y-3 pb-3 mb-3 border-b border-gray-200">
                    <div>
                      <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Full Name</p>
                      <p className="font-medium text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Email</p>
                      <p className="font-medium text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Phone Number</p>
                      <p className="font-medium text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>+91 {selectedEnquiry.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Contact Person</p>
                      <p className="font-medium text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.contactPerson || '-'}</p>
                    </div>
                  </div>
                  
                  {/* Delivery Details Section */}
                  <div className="space-y-3 pb-3 mb-3 border-b border-gray-200">
                    <div>
                      <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Delivery Date</p>
                      <p className="font-medium text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>{new Date(selectedEnquiry.deliveryDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Delivery Area</p>
                      <p className="font-medium text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.area}</p>
                    </div>
                  </div>
                  
                  {/* Address Section */}
                  <div>
                    <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Full Address</p>
                    <p className="font-medium text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.address}</p>
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                  <i className="fa-solid fa-fish text-orange-500 text-sm"></i>
                  Product Details
                </h3>
                <div className="bg-white border border-gray-200 rounded-lg p-3">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                      <img
                        src={selectedEnquiry.product?.image || 'https://via.placeholder.com/100'}
                        alt={selectedEnquiry.product?.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/100?text=Product';
                        }}
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 text-sm" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>{selectedEnquiry.product?.name || selectedEnquiry.productName}</h4>
                      <div className="grid grid-cols-2 gap-1 mt-1 text-xs">
                        <div>
                          <span className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>Quantity:</span>
                          <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.quantity} {selectedEnquiry.product?.unit || 'kg'}</p>
                        </div>
                        <div>
                          <span className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>Price per unit:</span>
                          <p className="font-medium text-green-600" style={{ fontFamily: "'Poppins', sans-serif" }}>₹{selectedEnquiry.product?.price}</p>
                        </div>
                        <div>
                          <span className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>Total Value:</span>
                          <p className="font-medium text-orange-600" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>₹{selectedEnquiry.quantity * (selectedEnquiry.product?.price || 0)}</p>
                        </div>
                        <div>
                          <span className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>Weight:</span>
                          <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>{selectedEnquiry.product?.weight || '-'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons - Only Contact Support */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => alert('Our team will contact you shortly.')}
                  className="w-full bg-orange-500 text-white py-2 rounded-lg text-sm"
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                >
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2" style={{ fontFamily: "'Playfair Display', serif", background: 'linear-gradient(135deg, #f97316, #ef4444)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Bulk Enquiry History</h1>
        <p className="text-gray-600 mb-5" style={{ fontFamily: "'Poppins', sans-serif" }}>Track and manage your bulk order enquiries</p>

        {/* Stats Cards for Mobile */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-3">
            <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Total Enquiries</p>
            <p className="text-xl font-bold text-gray-800" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>{enquiries.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-3">
            <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Pending</p>
            <p className="text-xl font-bold text-yellow-600" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>{enquiries.filter(e => e.status === 'pending').length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-3">
            <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Processing</p>
            <p className="text-xl font-bold text-blue-600" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>{enquiries.filter(e => e.status === 'processing').length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-3">
            <p className="text-gray-500 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>Confirmed</p>
            <p className="text-xl font-bold text-green-600" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>{enquiries.filter(e => e.status === 'confirmed').length}</p>
          </div>
        </div>

        {/* Filter Tabs for Mobile */}
        <div className="bg-white rounded-xl shadow-sm mb-6 overflow-x-auto">
          <div className="flex p-2 gap-1">
            {['all', 'pending', 'processing', 'confirmed', 'delivered', 'cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 capitalize whitespace-nowrap ${
                  filterStatus === status
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {status === 'all' ? 'All' : status}
              </button>
            ))}
          </div>
        </div>

        {/* Enquiries List for Mobile */}
        {getFilteredEnquiries().length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <i className="fa-solid fa-inbox text-3xl text-gray-400 mb-3"></i>
            <h3 className="text-base font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>No enquiries found</h3>
            <p className="text-xs text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>You haven't submitted any bulk enquiries yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {getFilteredEnquiries().map((enquiry) => (
              <div
                key={enquiry.id}
                onClick={() => handleViewDetails(enquiry)}
                className="bg-white rounded-xl shadow-sm p-4 cursor-pointer hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                    {enquiry.id}
                  </span>
                  {getStatusBadge(enquiry.status)}
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>{enquiry.product?.name || enquiry.productName}</h3>
                <div className="flex items-center justify-between text-xs text-gray-500 mt-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <span>Qty: {enquiry.quantity} {enquiry.product?.unit || 'kg'}</span>
                  <span>₹{enquiry.product?.price}/{enquiry.product?.unit || 'kg'}</span>
                </div>
                <div className="text-xs text-gray-400 mt-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <i className="fa-regular fa-calendar mr-1"></i>
                  {formatDate(enquiry.timestamp)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      <div className="bg-gray-50 min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
        {/* Desktop Layout - Sidebar on Left, Content on Right */}
        <div className="hidden lg:flex max-w-7xl mx-auto px-4 py-8 gap-6">
          {/* Left Sidebar Component */}
          <LeftSidebar userData={userData} onLogout={handleLogout} />

          {/* Right Content Area */}
          {viewingDetail ? <EnquiryDetailView /> : <EnquiryListView />}
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <MobileLayout />
        </div>
      </div>
    </>
  );
};

export default BulkEnquiryHistory;