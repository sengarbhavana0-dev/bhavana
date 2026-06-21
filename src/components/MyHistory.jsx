// OrderDetailsPage.js - Complete Code with Navigation to Separate Review Page
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import LeftSidebar from './LeftSidebar';
import { 
  categoryConfig, 
  mergeOrdersWithFakeDelivered, 
  getProductImage, 
  generateSubOrderId 
} from './deliveredOrdersHelper';

const OrderDetailsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [userData, setUserData] = useState({});
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [showDetails, setShowDetails] = useState(false);
  const [loading, setLoading] = useState(true);

  // Filters
  const filters = [
    { id: 'all', label: 'All Orders' },
    { id: 'processing', label: 'Processing' },
    { id: 'delivered', label: 'Delivered' },
    { id: 'cancelled', label: 'Cancelled' }
  ];

  // Load user data and orders
  useEffect(() => {
    loadUserData();
    loadOrders();
  }, []);

  // Handle URL filter parameter - default to 'all' if no valid filter
  useEffect(() => {
    const filterParam = searchParams.get('filter');
    if (filterParam && ['processing', 'delivered', 'cancelled'].includes(filterParam)) {
      setActiveFilter(filterParam);
    } else {
      setActiveFilter('all');
      if (filterParam !== 'all') {
        navigate('/orders', { replace: true });
      }
    }
  }, [searchParams, navigate]);

  const loadUserData = () => {
    const user = JSON.parse(localStorage.getItem('freshUser')) || {};
    const mobile = localStorage.getItem('userMobile');
    setUserData({ ...user, mobile: mobile || user.mobile });
  };

  const loadOrders = () => {
    setLoading(true);
    const userMobile = localStorage.getItem('userMobile');
    const allOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
    const userOrders = allOrders.filter(order => order.userMobile === userMobile);
    
    const mergedOrders = mergeOrdersWithFakeDelivered(userOrders, userMobile);
    
    setOrders(mergedOrders);
    setSelectedOrder(null);
    setShowDetails(false);
    setLoading(false);
  };

  const getStatusCount = (status) => {
    return orders.filter(order => order.status === status).length;
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will be logged out of your account!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#f97316',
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
          timer: 1500,
          showConfirmButton: false,
          background: '#fff',
        });
      }
    });
  };

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
    setShowDetails(false);
    setSelectedOrder(null);
    if (filterId === 'all') {
      navigate('/orders', { replace: true });
    } else {
      navigate(`/orders?filter=${filterId}`, { replace: true });
    }
  };

  const handleOrderClick = (order) => {
    setSelectedOrder(order);
    setShowDetails(true);
  };

  const handleBackToList = () => {
    setShowDetails(false);
    setSelectedOrder(null);
  };

  // Navigate to Write Review Page
  const handleWriteReview = (order, e) => {
    if (e) e.stopPropagation();
    navigate('/write-review', { 
      state: { 
        orderToReview: order
      } 
    });
  };

  // Cancel Order Function
  const handleCancelOrder = (order) => {
    Swal.fire({
      title: 'Cancel Order?',
      text: `Are you sure you want to cancel order ${order.orderId}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, Cancel Order',
      cancelButtonText: 'No, Keep It',
      background: '#fff',
    }).then((result) => {
      if (result.isConfirmed) {
        const allOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
        const updatedOrders = allOrders.map(o => {
          if (o.id === order.id) {
            return { ...o, status: 'cancelled' };
          }
          return o;
        });
        localStorage.setItem('freshOrders', JSON.stringify(updatedOrders));
        window.dispatchEvent(new Event('orderUpdated'));
        loadOrders();
        
        Swal.fire({
          title: 'Order Cancelled!',
          text: `Order ${order.orderId} has been cancelled successfully.`,
          icon: 'success',
          confirmButtonColor: '#f97316',
          confirmButtonText: 'OK',
          background: '#fff',
        });
      }
    });
  };

  // Cancel Category Order Function
  const handleCancelCategoryOrder = (category, items, orderId) => {
    Swal.fire({
      title: 'Cancel Category Items?',
      text: `Are you sure you want to cancel ${category.toUpperCase()} items from order ${orderId}?`,
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, Cancel Items',
      cancelButtonText: 'No, Keep Items',
      background: '#fff',
    }).then((result) => {
      if (result.isConfirmed) {
        const allOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
        const updatedOrders = allOrders.map(o => {
          if (o.id === selectedOrder.id) {
            const remainingItems = o.items.filter(item => {
              const itemCategory = item.category?.toLowerCase() || 'other';
              return itemCategory !== category;
            });
            
            if (remainingItems.length === 0) {
              return { ...o, status: 'cancelled', items: remainingItems };
            }
            return { ...o, items: remainingItems };
          }
          return o;
        });
        
        localStorage.setItem('freshOrders', JSON.stringify(updatedOrders));
        window.dispatchEvent(new Event('orderUpdated'));
        const updatedSelectedOrder = updatedOrders.find(o => o.id === selectedOrder.id);
        setSelectedOrder(updatedSelectedOrder);
        
        Swal.fire({
          title: 'Items Cancelled!',
          text: `${category.toUpperCase()} items have been cancelled from your order.`,
          icon: 'success',
          confirmButtonColor: '#f97316',
          confirmButtonText: 'OK',
          background: '#fff',
        });
      }
    });
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'processing': return 'fa-solid fa-gear fa-spin';
      case 'delivered': return 'fa-solid fa-check-circle';
      case 'cancelled': return 'fa-solid fa-times-circle';
      default: return 'fa-solid fa-circle';
    }
  };

  const filteredOrders = activeFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeFilter);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatFullDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateSubtotal = (order) => {
    return order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const groupItemsByCategory = (items) => {
    const groups = {};
    items.forEach(item => {
      const category = item.category?.toLowerCase() || 'other';
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(item);
    });
    return groups;
  };

  const calculateCategorySubtotal = (items) => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateCategoryDeliveryCharge = (items) => {
    const subtotal = calculateCategorySubtotal(items);
    return subtotal >= 2000 ? 0 : 60;
  };

  const calculateTotalDeliveryCharges = (items) => {
    const groups = groupItemsByCategory(items);
    let totalDelivery = 0;
    Object.values(groups).forEach(categoryItems => {
      totalDelivery += calculateCategoryDeliveryCharge(categoryItems);
    });
    return totalDelivery;
  };

  const calculateTotalWithDelivery = (order) => {
    const subtotal = calculateSubtotal(order);
    const deliveryCharges = calculateTotalDeliveryCharges(order.items);
    return subtotal + deliveryCharges;
  };

  const calculateCategoryTotal = (items) => {
    const subtotal = calculateCategorySubtotal(items);
    const deliveryCharge = calculateCategoryDeliveryCharge(items);
    return subtotal + deliveryCharge;
  };

  const openInvoiceInNewPage = (type, category = null, items = null) => {
    navigate('/invoice', {
      state: {
        invoiceType: type,
        orderData: selectedOrder,
        category: category,
        items: items
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Layout */}
      <div className="hidden lg:flex max-w-7xl mx-auto px-4 py-8 gap-6">
        <LeftSidebar userData={userData} onLogout={handleLogout} />
        <div className="flex-1">
          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => handleFilterClick(filter.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                    activeFilter === filter.id
                      ? 'bg-green-600 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {filter.label}
                  {filter.id !== 'all' && (
                    <span className="ml-2 text-xs">
                      ({getStatusCount(filter.id)})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {!showDetails && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                {activeFilter === 'all' ? 'All Orders' : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Orders`}
              </h2>
              {filteredOrders.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                  <i className="fa-solid fa-box-open text-5xl text-gray-300 mb-4"></i>
                  <p className="text-gray-500">No {activeFilter !== 'all' ? activeFilter : ''} orders found</p>
                  <button onClick={() => navigate('/')} className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                    Start Shopping
                  </button>
                </div>
              ) : (
                // Changed to grid layout with 1/2 width cards
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredOrders.map((order) => (
                    <div key={order.id} onClick={() => handleOrderClick(order)} className="bg-white rounded-xl shadow-sm p-5 cursor-pointer hover:shadow-md transition border border-gray-100">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-sm font-medium text-gray-500">Order No</p>
                          <p className="text-lg font-bold text-red-600 font-mono">{order.orderId}</p>
                          <p className="text-xs text-gray-400 mt-1">Placed on {formatDate(order.orderDate)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-800 mb-1">Total Amount</p>
                          <p className="text-xl font-bold text-green-600">₹{order.total}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                        <i className="fa-regular fa-calendar"></i>
                        <span>Delivery: {order.deliveryDate}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span>{order.items.length} item(s)</span>
                      </div>
                      
                      <div className="flex items-center justify-between gap-3">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadgeClass(order.status)}`}>
                          <i className={`${getStatusIcon(order.status)} mr-1 text-xs`}></i>
                          {order.status.toUpperCase()}
                        </span>
                        
                        {/* Write Review Button - Only for delivered orders without review */}
                        {order.status === 'delivered' && !order.reviewSubmitted && (
                          <button
                            onClick={(e) => handleWriteReview(order, e)}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-yellow-500 text-white hover:bg-yellow-600 transition flex items-center gap-1"
                          >
                            <i className="fa-regular fa-star text-xs"></i>
                            Write Review
                          </button>
                        )}
                        
                        {/* Show "Reviewed" badge for orders that already have a review */}
                        {order.status === 'delivered' && order.reviewSubmitted && (
                          <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                            <i className="fa-solid fa-check-circle text-xs"></i>
                            Reviewed
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Order Details View */}
          {showDetails && selectedOrder && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Order No</p>
                    <h1 className="text-2xl font-bold text-red-600 font-mono">{selectedOrder.orderId}</h1>
                    <p className="text-sm text-gray-500 mt-2">Placed on {formatFullDate(selectedOrder.orderDate)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-4 py-2 text-sm font-semibold rounded-full flex items-center gap-2 ${getStatusBadgeClass(selectedOrder.status)}`}>
                      <i className={getStatusIcon(selectedOrder.status)}></i>
                      {selectedOrder.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-truck text-green-600"></i>
                  Delivery Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Delivery Date</p>
                    <p className="text-sm font-medium text-gray-800">{selectedOrder.deliveryDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Time Slot</p>
                    <p className="text-sm font-medium text-gray-800">{selectedOrder.deliveryTimeSlot || '10:00 AM - 12:00 PM'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Payment Method</p>
                    <p className="text-sm font-medium text-gray-800">{selectedOrder.paymentMode}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-800 px-1 flex items-center gap-2">
                  <i className="fa-solid fa-receipt text-green-600"></i>
                  Order Items
                </h2>
                {Object.entries(groupItemsByCategory(selectedOrder.items)).map(([category, items]) => {
                  const config = categoryConfig[category] || categoryConfig.other;
                  const subOrderId = generateSubOrderId(category, selectedOrder.orderId);
                  const categoryTotal = calculateCategoryTotal(items);
                  const deliveryCharge = calculateCategoryDeliveryCharge(items);
                  const isFreeDelivery = deliveryCharge === 0;
                  
                  return (
                    <div key={category} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                      <div className="px-5 py-3 bg-white border-b border-gray-100">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <i className={`${config.icon} text-gray-500 text-sm`}></i>
                            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">{config.name}</h3>
                            <span className="text-xs font-mono bg-orange-600 text-white px-2 py-0.5 rounded-md font-bold shadow-sm">ID: {subOrderId}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => openInvoiceInNewPage('category', category, items)}
                              className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg transition flex items-center gap-1 font-medium"
                            >
                              <i className="fa-solid fa-file-invoice"></i> View Invoice
                            </button>
                            <div className="text-right text-sm">
                              <span className="font-semibold text-gray-800">₹{categoryTotal}</span>
                              {isFreeDelivery ? (
                                <span className="text-xs text-green-600 ml-1">(Free delivery)</span>
                              ) : (
                                <span className="text-xs text-orange-500 ml-1">+₹{deliveryCharge}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="divide-y divide-gray-100">
                        {items.map((item, idx) => (
                          <div key={idx} className="flex gap-4 p-4 hover:bg-gray-50 transition">
                            <div className="w-16 h-16 flex-shrink-0">
                              <img src={getProductImage(item)} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-gray-800">{item.name}</p>
                              <div className="flex flex-wrap gap-3 mt-1">
                                {item.weight && <span className="text-xs text-gray-500">Net Wt: {item.weight}</span>}
                                <span className="text-xs text-gray-500">Quantity: {item.quantity}</span>
                                <span className="text-xs text-gray-500">₹{item.price} each</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-gray-800">₹{item.price * item.quantity}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="px-5 py-3 bg-gray-50 flex justify-between items-center">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <i className="fa-regular fa-clock"></i>
                          <span>Est. delivery: 30-45 mins</span>
                        </div>
                        {selectedOrder.status !== 'cancelled' && selectedOrder.status !== 'delivered' && (
                          <button
                            onClick={() => handleCancelCategoryOrder(category, items, selectedOrder.orderId)}
                            className="text-sm px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-2"
                          >
                            <i className="fa-solid fa-ban"></i> Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-calculator text-green-600"></i>
                  Order Summary
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">₹{calculateSubtotal(selectedOrder)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Delivery Charges</span>
                    <span className="font-medium text-orange-600">+ ₹{calculateTotalDeliveryCharges(selectedOrder.items)}</span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-lg font-semibold text-gray-800">Grand Total</span>
                    <span className="text-2xl font-bold text-green-600">₹{calculateTotalWithDelivery(selectedOrder)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-location-dot text-green-600"></i>
                  Shipping Address
                </h2>
                <p className="text-gray-700">{selectedOrder.shippingAddress}</p>
                <p className="text-sm text-gray-500 mt-1">{selectedOrder.city}, {selectedOrder.state} - {selectedOrder.pincode}</p>
              </div>

              {selectedOrder.status === 'delivered' && !selectedOrder.reviewSubmitted && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <i className="fa-regular fa-star text-yellow-500"></i>
                    Rate Your Order
                  </h2>
                  <button
                    onClick={() => handleWriteReview(selectedOrder)}
                    className="w-full py-3 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 transition flex items-center justify-center gap-2"
                  >
                    <i className="fa-regular fa-star"></i>
                    Write a Review
                  </button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={() => openInvoiceInNewPage('full')} className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2">
                  <i className="fa-solid fa-file-invoice"></i> View Full Invoice
                </button>
                {selectedOrder.status !== 'cancelled' && selectedOrder.status !== 'delivered' && (
                  <button onClick={() => handleCancelOrder(selectedOrder)} className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition flex items-center justify-center gap-2">
                    <i className="fa-solid fa-ban"></i> Cancel Order
                  </button>
                )}
                <button onClick={() => navigate('/contact')} className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition flex items-center justify-center gap-2">
                  <i className="fa-solid fa-headset"></i> Need Help?
                </button>
                <button onClick={handleBackToList} className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition flex items-center justify-center gap-2">
                  <i className="fa-solid fa-arrow-left"></i> Back to Orders
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden">
        <div className="py-4 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => handleFilterClick(filter.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                      activeFilter === filter.id
                        ? 'bg-green-600 text-white'
                        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {filter.label}
                    {filter.id !== 'all' && (
                      <span className="ml-1 text-[10px]">
                        ({getStatusCount(filter.id)})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {showDetails && (
              <button onClick={handleBackToList} className="flex items-center gap-2 mb-4 text-gray-500">
                <i className="fa-solid fa-arrow-left"></i>
                <span>Back</span>
              </button>
            )}

            {!showDetails && (
              <div className="space-y-3">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  {activeFilter === 'all' ? 'All Orders' : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Orders`}
                </h2>
                {filteredOrders.map((order) => (
                  <div key={order.id} onClick={() => handleOrderClick(order)} className="bg-white rounded-xl p-4 shadow-sm cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-xs text-gray-500">Order No</p>
                        <p className="text-sm font-bold text-red-600 font-mono">{order.orderId}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Total</p>
                        <p className="text-base font-bold text-green-600">₹{order.total}</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center mt-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadgeClass(order.status)}`}>
                        {order.status.toUpperCase()}
                      </span>
                      <p className="text-xs text-gray-400">{order.items.length} items</p>
                    </div>
                    
                    {order.status === 'delivered' && !order.reviewSubmitted && (
                      <div className="mt-2">
                        <button
                          onClick={(e) => handleWriteReview(order, e)}
                          className="w-full mt-2 px-3 py-1.5 text-xs font-medium rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition flex items-center justify-center gap-1"
                        >
                          <i className="fa-regular fa-star text-xs"></i>
                          Write a Review
                        </button>
                      </div>
                    )}
                    
                    {order.status === 'delivered' && order.reviewSubmitted && (
                      <div className="mt-2">
                        <span className="w-full mt-2 px-3 py-1.5 text-xs font-medium rounded-lg bg-green-100 text-green-700 flex items-center justify-center gap-1">
                          <i className="fa-solid fa-check-circle text-xs"></i>
                          Reviewed
                        </span>
                      </div>
                    )}
                  </div>
                ))}
                {filteredOrders.length === 0 && (
                  <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                    <i className="fa-solid fa-box-open text-5xl text-gray-300 mb-4"></i>
                    <p className="text-gray-500">No orders found</p>
                    <button onClick={() => navigate('/')} className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                      Start Shopping
                    </button>
                  </div>
                )}
              </div>
            )}

            {showDetails && selectedOrder && (
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-xs text-gray-500 mb-1">Order No</p>
                  <p className="text-lg font-bold text-red-600 font-mono">{selectedOrder.orderId}</p>
                  <p className="text-xs text-gray-500 mt-2">{formatFullDate(selectedOrder.orderDate)}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className={`px-3 py-1 text-xs rounded-full ${getStatusBadgeClass(selectedOrder.status)}`}>
                      {selectedOrder.status.toUpperCase()}
                    </span>
                    <p className="text-sm font-semibold">₹{selectedOrder.total}</p>
                  </div>
                </div>

                {Object.entries(groupItemsByCategory(selectedOrder.items)).map(([category, items]) => {
                  const config = categoryConfig[category] || categoryConfig.other;
                  const subOrderId = generateSubOrderId(category, selectedOrder.orderId);
                  const categoryTotal = calculateCategoryTotal(items);
                  
                  return (
                    <div key={category} className="bg-white rounded-xl shadow-sm overflow-hidden">
                      <div className="px-4 py-3 bg-gray-50 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <i className={`${config.icon} text-gray-500 text-sm`}></i>
                          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">{config.name}</h3>
                          <span className="text-[10px] font-mono bg-orange-600 text-white px-1.5 py-0.5 rounded font-bold">ID: {subOrderId}</span>
                        </div>
                        <button onClick={() => openInvoiceInNewPage('category', category, items)} className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                          <i className="fa-solid fa-file-invoice"></i> Invoice
                        </button>
                      </div>
                      {items.map((item, idx) => (
                        <div key={idx} className="flex gap-3 p-3 border-b last:border-0">
                          <img src={getProductImage(item)} alt={item.name} className="w-12 h-12 object-cover rounded" />
                          <div className="flex-1">
                            <p className="font-medium text-sm">{item.name}</p>
                            {item.weight && <p className="text-xs text-gray-500">Net Wt: {item.weight}</p>}
                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                            <p className="text-xs font-semibold">₹{item.price * item.quantity}</p>
                          </div>
                        </div>
                      ))}
                      <div className="px-3 py-2 bg-gray-50 flex justify-between items-center">
                        <span className="text-xs text-gray-500">Total: ₹{categoryTotal}</span>
                        {selectedOrder.status !== 'cancelled' && selectedOrder.status !== 'delivered' && (
                          <button onClick={() => handleCancelCategoryOrder(category, items, selectedOrder.orderId)} className="text-xs px-3 py-1 bg-red-600 text-white rounded">
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Subtotal</span>
                    <span>₹{calculateSubtotal(selectedOrder)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Delivery</span>
                    <span className="text-orange-600">+ ₹{calculateTotalDeliveryCharges(selectedOrder.items)}</span>
                  </div>
                  <div className="flex justify-between pt-3">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold text-green-600">₹{calculateTotalWithDelivery(selectedOrder)}</span>
                  </div>
                </div>

                {selectedOrder.status === 'delivered' && !selectedOrder.reviewSubmitted && (
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <button
                      onClick={() => handleWriteReview(selectedOrder)}
                      className="w-full py-3 bg-yellow-500 text-white rounded-lg font-medium flex items-center justify-center gap-2"
                    >
                      <i className="fa-regular fa-star"></i> Write a Review
                    </button>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <button onClick={() => openInvoiceInNewPage('full')} className="py-3 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                    <i className="fa-solid fa-file-invoice"></i> Full Invoice
                  </button>
                  {selectedOrder.status !== 'cancelled' && selectedOrder.status !== 'delivered' && (
                    <button onClick={() => handleCancelOrder(selectedOrder)} className="py-3 bg-red-600 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                      <i className="fa-solid fa-ban"></i> Cancel Order
                    </button>
                  )}
                  <button onClick={() => navigate('/contact')} className="py-3 bg-gray-600 text-white rounded-lg text-sm font-medium">
                    Need Help?
                  </button>
                  <button onClick={handleBackToList} className="py-3 bg-gray-600 text-white rounded-lg text-sm font-medium">
                    Back to Orders
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;