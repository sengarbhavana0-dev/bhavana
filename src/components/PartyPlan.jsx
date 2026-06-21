import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddressPage = ({ 
  showAddressPage, 
  setShowAddressPage, 
  items, 
  newAddress, 
  setNewAddress, 
  isLoading, 
  handleSaveAddressAndProceed, 
  resetAddressForm,
  states,
  getTotalQuantity
}) => {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const formRef = useRef(null);

  if (!showAddressPage) return null;

  const validateField = (field, value) => {
    switch(field) {
      case 'name': return !value.trim() ? 'Full name is required' : '';
      case 'line1': return !value.trim() ? 'Address line is required' : '';
      case 'state': return !value ? 'Please select a state' : '';
      case 'pincode': return !/^\d{6}$/.test(value) ? 'Enter valid 6-digit pincode' : '';
      case 'phone': return !/^\d{10}$/.test(value) ? 'Enter valid 10-digit mobile number' : '';
      default: return '';
    }
  };

  const handleFieldChange = (field, value) => {
    setNewAddress(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors(prev => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    setErrors(prev => ({ ...prev, [field]: validateField(field, newAddress[field]) }));
  };

  const formatAddressForDisplay = () => {
    if (!newAddress.name && !newAddress.line1) return null;
    return (
      <div className="space-y-3">
        {newAddress.name && (
          <div className="flex items-start gap-3 p-2 hover:bg-green-50/50 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <span className="text-gray-700 font-medium">{newAddress.name}</span>
          </div>
        )}
        {newAddress.line1 && (
          <div className="flex items-start gap-3 p-2 hover:bg-green-50/50 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <div>
              <span className="text-gray-700">{newAddress.line1}</span>
              {newAddress.line2 && <span className="text-gray-500 text-sm block mt-0.5">{newAddress.line2}</span>}
            </div>
          </div>
        )}
        {newAddress.state && (
          <div className="flex items-start gap-3 p-2 hover:bg-green-50/50 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="text-gray-700">
              {newAddress.state}
              {newAddress.pincode && <span className="text-gray-500 text-sm block mt-0.5">Pin Code: {newAddress.pincode}</span>}
            </span>
          </div>
        )}
        {newAddress.phone && (
          <div className="flex items-start gap-3 p-2 hover:bg-green-50/50 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <span className="text-gray-700">Mobile: {newAddress.phone}</span>
              {newAddress.alternatePhone && <span className="text-gray-500 text-sm block">Alt: {newAddress.alternatePhone}</span>}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-white z-[1000] overflow-y-auto"
    >
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100"> 
        <div className="sticky top-0 bg-gradient-to-r from-green-700 to-green-800 px-4 sm:px-6 py-5 shadow-xl z-10">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Complete Your Order
              </h3>
              <p className="text-green-100 text-sm mt-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></span>
                Enter delivery details to proceed
              </p>
            </div>
            <button
              onClick={() => {
                setShowAddressPage(false);
                resetAddressForm();
                setErrors({});
                setTouched({});
              }}
              className="text-white/80 hover:text-white transition p-2 rounded-full hover:bg-white/10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
 
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Order Summary & Filled Address */}
            <div className="space-y-6">
              {/* Order Summary Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 px-6 py-4 border-b border-orange-100">
                  <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Order Summary
                    <span className="ml-auto text-sm font-normal text-gray-500 bg-white px-2 py-0.5 rounded-full">
                      {items.length} item{items.length !== 1 ? 's' : ''}
                    </span>
                  </h4>
                </div>
                <div className="p-6 max-h-[400px] overflow-y-auto custom-scrollbar">
                  <div className="space-y-3">
                    {items.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-xl hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-lg">
                            {item.category === 'chicken' ? '🍗' : item.category === 'mutton' ? '🍖' : item.category === 'fish' ? '🐟' : item.category === 'eggs' ? '🥚' : '🍢'}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-semibold text-gray-800 capitalize text-sm">
                                {item.category}
                              </span>
                              <span className="text-gray-400 text-xs">•</span>
                              <span className="text-gray-600 text-sm">{item.product}</span>
                            </div>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-orange-600 bg-orange-50 px-3 py-1.5 rounded-full">
                          {item.quantity}
                        </span>
                      </motion.div>
                    ))}
                    {items.length === 0 && (
                      <div className="text-center py-12">
                        <div className="text-6xl mb-4">🍽️</div>
                        <p className="text-gray-400 font-medium">No products added yet.</p>
                        <p className="text-gray-400 text-sm mt-1">Please add items from the party plan form.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
 
              <div className="hidden lg:block">
                {formatAddressForDisplay() && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden border-l-4 border-green-500"
                  >
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4">
                      <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Delivery Address Preview
                      </h4>
                    </div>
                    <div className="p-6">
                      {formatAddressForDisplay()}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
 
            <div className="space-y-6">
              <div ref={formRef} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 border-b border-green-100">
                  <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Fill Delivery Address
                  </h4>
                </div>
                
                <div className="p-6">
                  <div className="space-y-5"> 
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Enter full name"
                        value={newAddress.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        className={`w-full border-2 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all ${
                          errors.name && touched.name ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                        }`}
                      />
                      {errors.name && touched.name && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Address Line 1 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="House number, street name"
                        value={newAddress.line1}
                        onChange={(e) => handleFieldChange('line1', e.target.value)}
                        onBlur={() => handleBlur('line1')}
                        className={`w-full border-2 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all ${
                          errors.line1 && touched.line1 ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                        }`}
                      />
                      {errors.line1 && touched.line1 && (
                        <p className="text-red-500 text-xs mt-1">{errors.line1}</p>
                      )}
                    </div> 
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Address Line 2 <span className="text-gray-400 text-xs">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Apartment, suite, etc."
                        value={newAddress.line2}
                        onChange={(e) => setNewAddress({ ...newAddress, line2: e.target.value })}
                        className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all hover:border-gray-300"
                      />
                    </div>
 
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        State <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={newAddress.state}
                        onChange={(e) => handleFieldChange('state', e.target.value)}
                        onBlur={() => handleBlur('state')}
                        className={`w-full border-2 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all bg-white ${
                          errors.state && touched.state ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <option value="">Select State</option>
                        {states.map((state, index) => (
                          <option key={index} value={state}>{state}</option>
                        ))}
                      </select>
                      {errors.state && touched.state && (
                        <p className="text-red-500 text-xs mt-1">{errors.state}</p>
                      )}
                    </div>
 
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Pincode <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="6-digit"
                          maxLength="6"
                          value={newAddress.pincode}
                          onChange={(e) => handleFieldChange('pincode', e.target.value.replace(/\D/g, ''))}
                          onBlur={() => handleBlur('pincode')}
                          className={`w-full border-2 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all ${
                            errors.pincode && touched.pincode ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                          }`}
                        />
                        {errors.pincode && touched.pincode && (
                          <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Phone <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          placeholder="10-digit"
                          maxLength="10"
                          value={newAddress.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value.replace(/\D/g, ''))}
                          onBlur={() => handleBlur('phone')}
                          className={`w-full border-2 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all ${
                            errors.phone && touched.phone ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'
                          }`}
                        />
                        {errors.phone && touched.phone && (
                          <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                        )}
                      </div>
                    </div>
 
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Alternate Phone <span className="text-gray-400 text-xs">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="Alternate number"
                        maxLength="10"
                        value={newAddress.alternatePhone}
                        onChange={(e) => setNewAddress({
                          ...newAddress,
                          alternatePhone: e.target.value.replace(/\D/g, '')
                        })}
                        className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all hover:border-gray-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
 
              <div className="lg:hidden">
                {formatAddressForDisplay() && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden border-l-4 border-green-500"
                  >
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4">
                      <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Delivery Address Preview
                      </h4>
                    </div>
                    <div className="p-6">
                      {formatAddressForDisplay()}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
 
          <div className="max-w-7xl mx-auto mt-8">
            <div className="flex gap-4 justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setShowAddressPage(false);
                  resetAddressForm();
                  setErrors({});
                  setTouched({});
                }}
                className="px-8 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-all text-gray-700 font-semibold"
              >
                Back to Menu
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveAddressAndProceed}
                disabled={isLoading || items.length === 0}
                className="px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center gap-2 shadow-md"
              >
                {isLoading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Enquiry
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
 
const PartyPlan = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedQuantity, setSelectedQuantity] = useState('');
  const [customQuantity, setCustomQuantity] = useState('');
  const [showCustomQuantity, setShowCustomQuantity] = useState(false);
  const [items, setItems] = useState([]);
  const [showAddressPage, setShowAddressPage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userMobile, setUserMobile] = useState('');
  const fileInputRef = useRef(null);
  const [newAddress, setNewAddress] = useState({
    name: '',
    line1: '',
    line2: '',
    state: '',
    pincode: '',
    phone: '',
    alternatePhone: ''
  });
  const [products] = useState({
    chicken: ['Chicken Curry Cut', 'Chicken Boneless', 'Chicken Breast', 'Chicken Lollipop', 'Chicken Drumstick', 'Chicken Thigh', 'Chicken Wings', 'Whole Chicken'],
    mutton: ['Mutton Curry Cut', 'Mutton Boneless', 'Mutton Chops', 'Mutton Keema', 'Mutton Biryani Cut', 'Mutton Leg', 'Mutton Shoulder'],
    fish: ['Rohu', 'Catla', 'Pomfret', 'Tilapia', 'Prawns', 'Salmon', 'Mackerel', 'Sardines'],
    eggs: ['Farm Fresh Eggs - Tray (30 pcs)', 'Organic Eggs - Tray (30 pcs)', 'Free Range Eggs - Tray (30 pcs)', 'Country Eggs - Tray (30 pcs)'],
    marinated: ['Tandoori Chicken', 'Chicken Tikka', 'Haryali Chicken', 'Malai Tikka', 'Fish Tikka', 'Prawns Tikka', 'Mutton Seekh Kebab', 'Chicken Seekh Kebab']
  });

  const states = useMemo(() => [
    "Maharashtra", "Delhi", "Karnataka", "Gujarat", "Madhya Pradesh",
    "Rajasthan", "Uttar Pradesh", "Tamil Nadu", "Telangana", "Punjab",
    "Kerala", "West Bengal", "Bihar", "Odisha", "Assam", "Haryana",
    "Jammu & Kashmir", "Uttarakhand", "Himachal Pradesh", "Goa"
  ], []);

  useEffect(() => {
    loadUserMobile();
  }, []);

  const loadUserMobile = () => {
    const mobile = localStorage.getItem('userMobile');
    if (mobile) {
      setUserMobile(mobile);
      setNewAddress(prev => ({ ...prev, phone: mobile }));
    }
  };

  useEffect(() => {
    if (selectedCategory && products[selectedCategory]) {
      setSelectedProduct('');
    }
  }, [selectedCategory, products]);

  const resetAddressForm = useCallback(() => {
    setNewAddress({
      name: '',
      line1: '',
      line2: '',
      state: '',
      pincode: '',
      phone: userMobile,
      alternatePhone: ''
    });
  }, [userMobile]);

  const handleQuantityChange = useCallback((e) => {
    const value = e.target.value;
    setSelectedQuantity(value);
    if (value === 'custom') {
      setShowCustomQuantity(true);
    } else {
      setShowCustomQuantity(false);
      setCustomQuantity('');
    }
  }, []);

  const addItem = useCallback(() => {
    if (!selectedCategory || !selectedProduct) {
      Swal.fire({
        title: 'Missing Information',
        text: 'Please select category and product',
        icon: 'warning',
        confirmButtonColor: '#f97316',
        confirmButtonText: 'OK',
        background: '#fff',
        customClass: { popup: 'animate__animated animate__shakeX' }
      });
      return;
    }

    let quantity = selectedQuantity;
    if (selectedQuantity === 'custom') {
      if (!customQuantity || parseFloat(customQuantity) < 5.1) {
        Swal.fire({
          title: 'Invalid Quantity',
          text: 'Please enter quantity greater than 5 kg',
          icon: 'error',
          confirmButtonColor: '#f97316',
          confirmButtonText: 'OK',
          background: '#fff',
        });
        return;
      }
      quantity = `${customQuantity} Kg`;
    } else if (!selectedQuantity) {
      Swal.fire({
        title: 'Missing Information',
        text: 'Please select quantity',
        icon: 'warning',
        confirmButtonColor: '#f97316',
        confirmButtonText: 'OK',
        background: '#fff',
      });
      return;
    }

    const newItem = {
      category: selectedCategory,
      product: selectedProduct,
      quantity: quantity,
      id: Date.now()
    };

    setItems([...items, newItem]);
    
    toast.success('🎉 Item added successfully!', {
      position: "top-right",
      autoClose: 2000,
      theme: "light",
    });

    setSelectedCategory('');
    setSelectedProduct('');
    setSelectedQuantity('');
    setCustomQuantity('');
    setShowCustomQuantity(false);
  }, [selectedCategory, selectedProduct, selectedQuantity, customQuantity, items]);

  const removeItem = useCallback((index) => {
    Swal.fire({
      title: 'Remove Item?',
      text: 'Do you want to remove this item from your party plan?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#f97316',
      confirmButtonText: 'Yes, remove',
      cancelButtonText: 'Cancel',
      background: '#fff',
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedItems = items.filter((_, i) => i !== index);
        setItems(updatedItems);
        
        Swal.fire({
          title: 'Removed!',
          text: 'Item removed successfully!',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
          background: '#fff',
        });
      }
    });
  }, [items]);

  const validateAddressForm = useCallback(() => {
    if (!newAddress.name.trim()) {
      toast.error('Please enter your full name');
      return false;
    }
    if (!newAddress.line1.trim()) {
      toast.error('Please enter address line 1');
      return false;
    }
    if (!newAddress.state) {
      toast.error('Please select state');
      return false;
    }
    if (!newAddress.pincode || !/^\d{6}$/.test(newAddress.pincode)) {
      toast.error('Please enter a valid 6-digit pincode');
      return false;
    }
    if (!newAddress.phone || !/^\d{10}$/.test(newAddress.phone)) {
      toast.error('Please enter a valid 10-digit mobile number');
      return false;
    }
    return true;
  }, [newAddress]);

  const generateEnquiryId = useCallback(() => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `ENQ-${timestamp}-${random}`;
  }, []);

  const getUniqueCategories = useCallback(() => {
    return [...new Set(items.map(item => item.category))];
  }, [items]);

  const formatCategoryName = useCallback((category) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  }, []);

  const getTotalQuantity = useCallback(() => {
    return items.reduce((sum, item) => {
      const quantityNum = parseFloat(item.quantity.replace(' Kg', ''));
      return sum + quantityNum;
    }, 0).toFixed(1);
  }, [items]);

  const handleSaveAddressAndProceed = useCallback(() => {
    if (!validateAddressForm()) return;

    setIsLoading(true);
    
    const loadingToast = toast.loading('Submitting your party plan enquiry...', {
      position: "top-right",
      theme: "light",
    });
    
    setTimeout(() => {
      const totalQuantity = getTotalQuantity();
      const uniqueCategories = getUniqueCategories();
      
      let categoryNames = '';
      if (uniqueCategories.length === 1) {
        categoryNames = formatCategoryName(uniqueCategories[0]);
      } else if (uniqueCategories.length === 2) {
        categoryNames = `${formatCategoryName(uniqueCategories[0])} & ${formatCategoryName(uniqueCategories[1])}`;
      } else {
        categoryNames = `${formatCategoryName(uniqueCategories[0])}, ${formatCategoryName(uniqueCategories[1])} & ${formatCategoryName(uniqueCategories[2])}`;
      }
      
      const formattedProductName = `${categoryNames} (Party Plan)`;

      const enquiryId = generateEnquiryId();
      const enquiry = {
        id: enquiryId,
        timestamp: new Date().toISOString(),
        status: 'pending',
        name: newAddress.name,
        email: localStorage.getItem('userEmail') || 'customer@example.com',
        phone: newAddress.phone,
        contactPerson: newAddress.name,
        deliveryDate: new Date().toISOString(),
        address: `${newAddress.line1}, ${newAddress.line2 ? newAddress.line2 + ', ' : ''}${newAddress.state} - ${newAddress.pincode}`,
        product: {
          name: formattedProductName,
          price: 0,
          unit: 'kg',
          image: 'https://via.placeholder.com/100?text=Party+Plan'
        },
        productName: formattedProductName,
        quantity: totalQuantity,
        items: items,
        categories: uniqueCategories,
        addressDetails: newAddress,
        isPartyPlan: true
      };
      
      localStorage.setItem('partyPlanItems', JSON.stringify(items));
      
      const existingEnquiries = JSON.parse(localStorage.getItem('bulkEnquiries')) || [];
      existingEnquiries.push(enquiry);
      localStorage.setItem('bulkEnquiries', JSON.stringify(existingEnquiries));
      
      localStorage.setItem('currentEnquiry', JSON.stringify(enquiry));
      
      setIsLoading(false);
      setShowAddressPage(false);
      
      toast.dismiss(loadingToast);
      
      Swal.fire({
        title: 'Enquiry Submitted!',
        html: `
          <div class="text-left">
            <p class="mb-2">Your party plan enquiry has been submitted successfully!</p>
            <div class="bg-green-50 p-3 rounded-lg mt-3">
              <p class="text-sm font-semibold text-green-800">Enquiry ID: ${enquiryId}</p>
              <p class="text-xs text-green-600 mt-1">Our team will contact you soon</p>
            </div>
          </div>
        `,
        icon: 'success',
        confirmButtonColor: '#f97316',
        confirmButtonText: 'Great!',
        background: '#fff',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((result) => {
        if (result.isConfirmed) {
          resetAddressForm();
          setItems([]);
          
          navigate('/thank-you', {
            state: {
              orderId: enquiryId,
              orderData: {
                inquiryId: enquiryId,
                eventType: categoryNames,
                eventDate: new Date().toISOString(),
                orderId: enquiryId,
                items: items,
                totalQuantity: totalQuantity,
                address: enquiry.address
              },
              orderType: 'party-plan',
              transactionStatus: 'success'
            }
          });
        }
      });
    }, 500);
  }, [validateAddressForm, getTotalQuantity, getUniqueCategories, formatCategoryName, generateEnquiryId, newAddress, items, navigate, resetAddressForm]);

  const getCategoryIcon = useCallback((category) => {
    switch(category) {
      case 'chicken': return '🍗';
      case 'mutton': return '🍖';
      case 'fish': return '🐟';
      case 'eggs': return '🥚';
      case 'marinated': return '🍢';
      default: return '📦';
    }
  }, []);

  const containerVariants = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }), []);

  const itemVariants = useMemo(() => ({
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, type: 'spring', stiffness: 100 }
    }
  }), []);

  return (
    <>
      <style>
        {`
          .Toastify__toast-container { z-index: 999999 !important; }
          .Toastify__toast { z-index: 999999 !important; }
          .swal2-container { z-index: 999999 !important; }
          .swal2-popup { z-index: 999999 !important; }
          .swal2-backdrop { z-index: 999998 !important; }
          .fixed.inset-0.bg-white { z-index: 1000 !important; }
          select, .dropdown-menu { z-index: 9999 !important; }
          
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #d1d5db;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #9ca3af;
          }
          
          .progress-bar {
            transition: width 0.3s ease;
          }
        `}
      </style>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ top: '70px', zIndex: 999999 }}
      />

      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100"
      > 
        <div className="relative w-full h-64 md:h-80 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&h=400&fit=crop"
            alt="Fresh Meat and Seafood Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
              <div className="text-white">
                <h1 className="text-3xl md:text-5xl font-bold mb-2">Party Orders</h1>
                <p className="text-lg md:text-xl text-white/90">Fresh • Premium • Delivered to Your Doorstep</p>
              </div>
            </div>
          </div>
        </div>
 
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-2">
          <div className="w-full bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 text-center">
              <h2 className="text-xl md:text-2xl font-bold text-white flex items-center justify-center gap-3">
                <span>🎉 Create Your Party Menu</span>
                <span className="text-sm bg-white/20 px-3 py-1 rounded-full">Bulk Order</span>
              </h2>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 gap-8"> 
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"> 
            <div className="flex flex-col h-full">
              <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl overflow-hidden flex-1 flex flex-col"> 
                <div className="p-6 flex-1 flex flex-col"> 
                  <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Category <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={selectedCategory}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="w-full px-4 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-gray-700"
                        >
                          <option value="">Select Category</option>
                          <option value="chicken">🍗 Chicken</option>
                          <option value="mutton">🍖 Mutton</option>
                          <option value="fish">🐟 Fish</option>
                          <option value="eggs">🥚 Eggs</option>
                          <option value="marinated">🍢 Marinated</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Product <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={selectedProduct}
                          onChange={(e) => setSelectedProduct(e.target.value)}
                          disabled={!selectedCategory}
                          className={`w-full px-4 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${
                            !selectedCategory ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          <option value="">Select Product</option>
                          {selectedCategory && products[selectedCategory]?.map((product, index) => (
                            <option key={index} value={product}>{product}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Quantity <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={selectedQuantity}
                          onChange={handleQuantityChange}
                          className="w-full px-4 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                        >
                          <option value="">Select Qty</option>
                          <option value="1 Kg">1 Kg</option>
                          <option value="2 Kg">2 Kg</option>
                          <option value="5 Kg">5 Kg</option>
                          <option value="custom">5+ Kg (Custom)</option>
                        </select>
                      </div>
                    </div>

                    <AnimatePresence>
                      {showCustomQuantity && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-4"
                        >
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Custom Quantity (kg) <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="number"
                            min="5.1"
                            step="0.1"
                            value={customQuantity}
                            onChange={(e) => setCustomQuantity(e.target.value)}
                            placeholder="Enter quantity (min 5.1 kg)"
                            className="w-full px-4 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          />
                          <p className="text-xs text-gray-400 mt-1">Minimum order quantity for custom is 5.1 kg</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-6">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={addItem}
                      className="w-full py-3 rounded-xl font-semibold text-white transition-all shadow-md bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                    >
                      ➕ Add to Party Menu
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Party Menu */}
            <div className="flex flex-col h-full">
              <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl overflow-hidden flex-1 flex flex-col">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/30 flex-shrink-0">
                  <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <span>📋 Party Menu</span>
                    <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                      {items.length} item{items.length !== 1 ? 's' : ''}
                    </span>
                  </h2>
                  {items.length > 0 && (
                    <button
                      onClick={() => {
                        Swal.fire({
                          title: 'Clear All Items?',
                          text: 'This will remove all items from your party menu.',
                          icon: 'warning',
                          showCancelButton: true,
                          confirmButtonColor: '#d33',
                          cancelButtonColor: '#f97316',
                          confirmButtonText: 'Yes, clear all',
                          cancelButtonText: 'Cancel'
                        }).then((result) => {
                          if (result.isConfirmed) {
                            setItems([]);
                            toast.info('All items cleared');
                          }
                        });
                      }}
                      className="text-sm text-red-500 hover:text-red-700 transition-colors"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                <div className="p-6 flex-1 overflow-y-auto custom-scrollbar min-h-[300px]">
                  {items.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-12"
                    >
                      <div className="text-6xl mb-4">🍽️</div>
                      <p className="text-gray-400 font-medium">No items added yet</p>
                      <p className="text-gray-400 text-sm mt-1">Start building your party menu above</p>
                    </motion.div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Sr No
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Category
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Product Name
                            </th>
                            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Quantity
                            </th>
                            <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                           </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          <AnimatePresence>
                            {items.map((item, index) => (
                              <motion.tr
                                key={item.id}
                                variants={{
                                  hidden: { opacity: 0, x: -20 },
                                  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
                                  exit: { opacity: 0, x: 20, transition: { duration: 0.2 } }
                                }}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                layout
                                className="hover:bg-gray-50 transition-colors"
                              >
                                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                  {index + 1}
                                 </td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm">
                                  <span className="capitalize">{item.category}</span>
                                 </td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-800">
                                  {item.product}
                                 </td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                    {item.quantity}
                                  </span>
                                 </td>
                                <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                                  <button
                                    onClick={() => removeItem(index)}
                                    className="text-red-600 hover:text-red-900 transition-colors"
                                  >
                                    Remove
                                  </button>
                                 </td>
                              </motion.tr>
                            ))}
                          </AnimatePresence>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="p-6 pt-0 flex-shrink-0">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (items.length === 0) {
                        Swal.fire({
                          title: 'No Items Added',
                          text: 'Please add at least one product to continue',
                          icon: 'warning',
                          confirmButtonColor: '#f97316',
                          confirmButtonText: 'OK',
                          background: '#fff',
                        });
                        return;
                      }
                      setShowAddressPage(true);
                    }}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl hover:from-green-700 hover:to-green-800 transition-all font-bold shadow-lg flex items-center justify-center gap-3 text-lg"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Submit Party Plan Enquiry
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
 
          <motion.div variants={itemVariants} className="hidden md:block w-full bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 md:p-8">
              <div className="mb-6">
                <div className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                  PARTY ORDER
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Party Orders
                </h1>
              </div>

              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Hosting a party? Let Reines handle all your premium meat, seafood, eggs, and marinated 
                  delicacies with our bulk party order service. No matter how much you require, we will 
                  deliver it fresh and directly to your doorstep.
                </p>
                <p>
                  Need bulk orders? No worries! Reines is here to provide premium quality products, 
                  delivered at your convenience without delay. Place your bulk order, and we will 
                  ensure it arrives exactly when you need it.
                </p>
                <p>
                  With Reines Safe Chicken, you can serve your guests the safest and tastiest meals, 
                  making every gathering special. Our commitment to quality means you get fresh, tender, 
                  and healthy products with extreme care.
                </p>
                <p className="font-semibold text-gray-800">
                  Treat yourself and your loved ones to better quality meat, seafood, and eggs delivered 
                  fresh, fast, and with the highest safety standards. Place your order today and make 
                  your party menu truly unforgettable with{' '}
                  <span className="text-orange-600">Reines Safe Chicken</span>.
                </p>
              </div>

              <div className="mt-8 p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-gray-700 font-medium">+91 9072 102 202</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:iamfresh@gmail.com" className="text-orange-600 hover:text-orange-700">
                    iamfresh@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <AddressPage 
        showAddressPage={showAddressPage}
        setShowAddressPage={setShowAddressPage}
        items={items}
        newAddress={newAddress}
        setNewAddress={setNewAddress}
        isLoading={isLoading}
        handleSaveAddressAndProceed={handleSaveAddressAndProceed}
        resetAddressForm={resetAddressForm}
        states={states}
        getTotalQuantity={getTotalQuantity}
      />
    </>
  );
};

export default PartyPlan;