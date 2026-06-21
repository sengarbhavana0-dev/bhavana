import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import LeftSidebar from './LeftSidebar';

const WriteReviewPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [userData, setUserData] = useState({});
  const [order, setOrder] = useState(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadUserData();
    loadOrderFromState();
  }, []);

  const loadUserData = () => {
    const user = JSON.parse(localStorage.getItem('freshUser')) || {};
    const mobile = localStorage.getItem('userMobile');
    setUserData({ ...user, mobile: mobile || user.mobile });
  };

  const loadOrderFromState = () => {
    // Get order from navigation state or URL params
    const orderToReview = location.state?.orderToReview;
    const orderId = new URLSearchParams(location.search).get('orderId');
    
    if (orderToReview && orderToReview.status === 'delivered') {
      // Check if review already exists
      if (orderToReview.reviewSubmitted) {
        Swal.fire({
          title: 'Review Already Submitted',
          text: 'You have already reviewed this order. You cannot submit another review.',
          icon: 'info',
          confirmButtonColor: '#f97316',
          confirmButtonText: 'Go to Orders',
          background: '#fff',
        }).then(() => {
          navigate('/orders');
        });
        setLoading(false);
        return;
      }
      setOrder(orderToReview);
    } else if (orderId) {
      // Fetch order from localStorage
      const allOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
      const foundOrder = allOrders.find(o => o.orderId === orderId);
      if (foundOrder && foundOrder.status === 'delivered') {
        if (foundOrder.reviewSubmitted) {
          Swal.fire({
            title: 'Review Already Submitted',
            text: 'You have already reviewed this order. You cannot submit another review.',
            icon: 'info',
            confirmButtonColor: '#f97316',
            confirmButtonText: 'Go to Orders',
            background: '#fff',
          }).then(() => {
            navigate('/orders');
          });
          setLoading(false);
          return;
        }
        setOrder(foundOrder);
      } else {
        Swal.fire({
          title: 'Invalid Order',
          text: 'Order not found or cannot be reviewed',
          icon: 'error',
          confirmButtonColor: '#f97316',
          background: '#fff',
        }).then(() => {
          navigate('/orders');
        });
      }
    } else {
      Swal.fire({
        title: 'No Order Selected',
        text: 'Please select an order to review',
        icon: 'info',
        confirmButtonColor: '#f97316',
        confirmButtonText: 'Go to Orders',
        background: '#fff',
      }).then(() => {
        navigate('/orders');
      });
    }
    setLoading(false);
  };

  const handleSubmitReview = async () => {
    if (rating === 0) {
      Swal.fire({
        title: 'Rating Required',
        text: 'Please select a rating for your order',
        icon: 'warning',
        confirmButtonColor: '#f97316',
        background: '#fff',
      });
      return;
    }

    if (!reviewText.trim()) {
      Swal.fire({
        title: 'Review Required',
        text: 'Please write your review',
        icon: 'warning',
        confirmButtonColor: '#f97316',
        background: '#fff',
      });
      return;
    }

    setSubmitting(true);

    try {
      const allOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
      const updatedOrders = allOrders.map(o => {
        if (o.id === order.id) {
          return { 
            ...o, 
            reviewSubmitted: true, 
            rating: rating, 
            reviewText: reviewText,
            reviewDate: new Date().toISOString()
          };
        }
        return o;
      });
      
      localStorage.setItem('freshOrders', JSON.stringify(updatedOrders));
      window.dispatchEvent(new Event('orderUpdated'));
      
      Swal.fire({
        title: 'Review Submitted!',
        text: 'Thank you for your valuable feedback!',
        icon: 'success',
        confirmButtonColor: '#f97316',
        confirmButtonText: 'OK',
        background: '#fff',
      }).then(() => {
        navigate('/orders');
      });
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: 'Failed to submit review. Please try again.',
        icon: 'error',
        confirmButtonColor: '#f97316',
        background: '#fff',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const getProductImage = (item) => {
    if (item.image) return item.image;
    const categoryImages = {
      fish: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=100',
      chicken: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=100',
      mutton: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=100',
      eggs: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=100',
      marinades: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=100',
      'ready-to-eat': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100',
    };
    return categoryImages[item.category?.toLowerCase()] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100';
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
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('freshUser');
        localStorage.removeItem('userMobile');
        window.dispatchEvent(new Event('loginStatusChanged'));
        navigate('/');
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Layout */}
      <div className="hidden lg:flex max-w-7xl mx-auto px-4 py-8 gap-6">
        <LeftSidebar userData={userData} onLogout={handleLogout} />
        
        <div className="flex-1 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-8 text-white">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl font-bold mb-2">Write a Review</h1>
                  <p className="text-orange-100">Share your experience with this order</p>
                </div>
                <button
                  onClick={() => navigate('/orders')}
                  className="text-white hover:text-gray-200 transition"
                >
                  <i className="fa-solid fa-times text-xl"></i>
                </button>
              </div>
            </div>

            {/* Order Info */}
            <div className="border-b border-gray-100 px-6 py-4 bg-gray-50">
              <div className="flex justify-between items-center flex-wrap gap-3">
                <div>
                  <p className="text-xs text-gray-500">Order ID</p>
                  <p className="text-lg font-bold text-red-600 font-mono">{order.orderId}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Delivery Date</p>
                  <p className="text-sm font-semibold text-gray-700">{order.deliveryDate}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Total Amount</p>
                  <p className="text-lg font-bold text-green-600">₹{order.total}</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="border-b border-gray-100 px-6 py-4">
              <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <i className="fa-solid fa-receipt text-green-600"></i>
                Order Items
              </h2>
              <div className="space-y-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-center">
                    <img 
                      src={getProductImage(item)} 
                      alt={item.name} 
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">{item.name}</p>
                      {item.weight && <p className="text-xs text-gray-500">Net Wt: {item.weight}</p>}
                      <p className="text-xs text-gray-500">Qty: {item.quantity} × ₹{item.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-800">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rating Section */}
            <div className="border-b border-gray-100 px-6 py-6">
              <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <i className="fa-regular fa-star text-yellow-500"></i>
                Rate Your Experience
              </h2>
              <div className="flex justify-center gap-3 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    className="text-5xl transition-transform hover:scale-110"
                  >
                    <i 
                      className={`fa-${(hoverRating || rating) >= star ? 'solid' : 'regular'} fa-star ${
                        (hoverRating || rating) >= star ? 'text-yellow-500' : 'text-gray-300'
                      }`}
                    ></i>
                  </button>
                ))}
              </div>
              <p className="text-center text-sm text-gray-500 mt-2">
                {rating === 1 && "😞 Poor - Very dissatisfied"}
                {rating === 2 && "🙁 Fair - Below expectations"}
                {rating === 3 && "😐 Good - Met expectations"}
                {rating === 4 && "😊 Very Good - Exceeded expectations"}
                {rating === 5 && "🤩 Excellent - Outstanding experience!"}
                {rating === 0 && "Click on a star to rate"}
              </p>
            </div>

            {/* Review Text Section */}
            <div className="border-b border-gray-100 px-6 py-6">
              <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <i className="fa-solid fa-pen text-blue-500"></i>
                Write Your Review
              </h2>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share details about your experience with the product quality, delivery, packaging, etc..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition resize-none"
                rows="6"
              ></textarea>
              <p className="text-xs text-gray-400 mt-2">
                <i className="fa-regular fa-comment-dots"></i> Minimum 10 characters
              </p>
            </div>

            {/* Tips Section */}
            <div className="bg-blue-50 px-6 py-4">
              <div className="flex items-start gap-3">
                <i className="fa-solid fa-lightbulb text-yellow-500 text-xl"></i>
                <div>
                  <p className="text-sm font-semibold text-gray-700">Tips for writing a great review</p>
                  <ul className="text-xs text-gray-600 mt-1 space-y-1">
                    <li>• Be specific about what you liked or didn't like</li>
                    <li>• Mention product quality, freshness, and packaging</li>
                    <li>• Share about delivery experience and timeliness</li>
                    <li>• Your feedback helps us improve!</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="px-6 py-6 flex gap-3">
              <button
                onClick={handleSubmitReview}
                disabled={submitting}
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <i className="fa-regular fa-paper-plane"></i>
                    Submit Review
                  </>
                )}
              </button>
              <button
                onClick={() => navigate('/orders')}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden">
        <div className="py-4 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 px-4 py-6 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-xl font-bold">Write a Review</h1>
                    <p className="text-sm text-orange-100 mt-1">Share your experience</p>
                  </div>
                  <button onClick={() => navigate('/orders')} className="text-white">
                    <i className="fa-solid fa-times text-xl"></i>
                  </button>
                </div>
              </div>

              <div className="p-4">
                <div className="mb-4">
                  <p className="text-xs text-gray-500">Order ID</p>
                  <p className="text-sm font-bold text-red-600 font-mono">{order.orderId}</p>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-600 mb-2">Order Items</p>
                  {order.items.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <img src={getProductImage(item)} alt={item.name} className="w-10 h-10 object-cover rounded" />
                      <div className="flex-1">
                        <p className="text-xs font-medium">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-xs font-semibold">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-800 mb-3 text-center">Rate your order</p>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="text-3xl"
                      >
                        <i className={`fa-${rating >= star ? 'solid' : 'regular'} fa-star ${rating >= star ? 'text-yellow-500' : 'text-gray-300'}`}></i>
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Write your review..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-sm mb-4"
                  rows="4"
                ></textarea>

                <div className="flex gap-2">
                  <button
                    onClick={handleSubmitReview}
                    disabled={submitting}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg font-semibold text-sm"
                  >
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                  <button
                    onClick={() => navigate('/orders')}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WriteReviewPage;