import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

const Checkout = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDeliveryDate, setSelectedDeliveryDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [userData, setUserData] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
    phone: ''
  });

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Function to handle step changes with scroll to top
  const handleStepChange = (step) => {
    setCurrentStep(step);
    scrollToTop();
  };

  // Generate next 3 delivery dates (including today if available)
  const getDeliveryDates = () => {
    const dates = [];
    const today = new Date();
    const currentHour = today.getHours();
    
    // Check if we can deliver today (before 6 PM)
    const canDeliverToday = currentHour < 18; // 6 PM cutoff
    
    // Start from today if delivery is possible, otherwise start from tomorrow
    let startDay = 0;
    if (!canDeliverToday) {
      startDay = 1;
    }
    
    for (let i = startDay; i <= startDay + 2; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const deliveryDates = getDeliveryDates();

  // Check if a time slot is available for a given date
  const isTimeSlotAvailable = (slot, date) => {
    if (!date) return true;
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    
    if (!isToday) {
      return true; // All time slots available for future dates
    }
    
    // For today, check if the time slot has passed
    const currentHour = today.getHours();
    const currentMinute = today.getMinutes();
    const currentTimeInMinutes = currentHour * 60 + currentMinute;
    
    // Parse slot end time
    const [endHour, endMinute] = slot.end.split(':').map(Number);
    const slotEndTimeInMinutes = endHour * 60 + endMinute;
    
    // Slot is available only if it hasn't ended yet
    return slotEndTimeInMinutes > currentTimeInMinutes;
  };

  const timeSlots = [
    { id: '10-12', label: '10:00 AM To 12:00 PM', start: '10:00', end: '12:00' },
    { id: '12-2', label: '12:00 PM To 2:00 PM', start: '12:00', end: '14:00' },
    { id: '2-4', label: '2:00 PM To 4:00 PM', start: '14:00', end: '16:00' },
    { id: '4-6', label: '4:00 PM To 6:00 PM', start: '16:00', end: '18:00' },
    { id: '7-9', label: '7:00 PM To 9:00 PM', start: '19:00', end: '21:00' }
  ];

  // Format date for display
  const formatDate = (date) => {
    if (!date) return '';
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  // Check if date is today
  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  // Get delivery cutoff time message
  const getCutoffMessage = () => {
    const today = new Date();
    const currentHour = today.getHours();
    if (currentHour < 18) {
      const remainingHours = 18 - currentHour;
      return `Order within ${remainingHours} hour${remainingHours > 1 ? 's' : ''} for delivery today!`;
    }
    return null;
  };

  // Function to parse weight value from string
  const parseWeightValue = (weightStr) => {
    if (!weightStr) return null;
    const match = weightStr.match(/(\d+(?:\.\d+)?)\s*(Kg|kg|Gm|gm|Gram)/);
    if (match) {
      const value = parseFloat(match[1]);
      const unit = match[2].toLowerCase();
      return { value, unit: unit === 'kg' ? 'kg' : 'gm' };
    }
    return null;
  };

  // Function to calculate net weight based on quantity
  const calculateNetWeight = (item) => {
    if (!item.weight) return null;
    const parsed = parseWeightValue(item.weight);
    if (!parsed) return item.weight;
    
    let totalWeight = parsed.value * (item.quantity || 1);
    let unit = parsed.unit;
    
    // Convert to appropriate unit
    if (unit === 'gm' && totalWeight >= 1000) {
      totalWeight = totalWeight / 1000;
      unit = 'kg';
      return `${totalWeight.toFixed(2)} Kg`;
    } else if (unit === 'gm') {
      return `${totalWeight} Gm`;
    } else if (unit === 'kg') {
      return `${totalWeight.toFixed(2)} Kg`;
    }
    return `${totalWeight} ${unit === 'gm' ? 'Gm' : 'Kg'}`;
  };

  // Function to get the original weight display
  const getOriginalWeight = (item) => {
    return item.weight || 'Net Wt: 500 Gm';
  };

  // Function to handle bulk enquiry redirect
  const redirectToBulkEnquiry = (itemName) => {
    Swal.fire({
      title: 'Bulk Enquiry Required',
      text: `For quantities above 10 of ${itemName}, please contact us for bulk pricing and delivery.`,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#15803d',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Go to Bulk Enquiry',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        navigate('/bulk-enquiry', { 
          state: { 
            productName: itemName,
            requestedQuantity: 11
          } 
        });
      }
    });
  };

  // Load user data
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('freshUser'));
    const mobile = localStorage.getItem('userMobile');
    if (mobile && user) {
      setUserData(user);
    }
  }, []);

  // Load cart items and addresses
  useEffect(() => {
    loadCartItems();
    loadAddresses();
    // Set default delivery date and time slot
    if (deliveryDates.length > 0) {
      setSelectedDeliveryDate(deliveryDates[0]);
    }
  }, []);

  // Set default time slot when delivery date changes
  useEffect(() => {
    if (selectedDeliveryDate && timeSlots.length > 0) {
      const firstAvailableSlot = timeSlots.find(slot => 
        isTimeSlotAvailable(slot, selectedDeliveryDate)
      );
      if (firstAvailableSlot) {
        setSelectedTimeSlot(firstAvailableSlot);
      }
    }
  }, [selectedDeliveryDate]);

  const loadCartItems = () => {
    const cart = JSON.parse(localStorage.getItem('freshCart')) || [];
    setCartItems(cart);
  };

  const loadAddresses = () => {
    const savedAddresses = JSON.parse(localStorage.getItem('freshAddresses')) || [];
    setAddresses(savedAddresses);
    // Set default address if available
    if (savedAddresses.length > 0) {
      setSelectedAddress(savedAddresses[0]);
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  };

  const calculateDeliveryFee = () => {
    const subtotal = calculateSubtotal();
    // Free delivery for orders ₹2000 and above, otherwise ₹60
    return subtotal >= 2000 ? 0 : 60;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateDeliveryFee();
  };

  const handleRemoveItem = async (index, itemName) => {
    const result = await Swal.fire({
      title: 'Remove Item?',
      text: `Are you sure you want to remove ${itemName} from your cart?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, remove it',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      const updatedCart = cartItems.filter((_, i) => i !== index);
      localStorage.setItem('freshCart', JSON.stringify(updatedCart));
      setCartItems(updatedCart);
      window.dispatchEvent(new Event('cartUpdated'));
      
      Swal.fire({
        title: 'Removed!',
        text: `${itemName} has been removed from your cart.`,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      });
    }
  };

  const handleUpdateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    
    const item = cartItems[index];
    
    // Check if quantity exceeds 10
    if (newQuantity > 10) {
      redirectToBulkEnquiry(item.name);
      return;
    }
    
    const updatedCart = [...cartItems];
    updatedCart[index].quantity = newQuantity;
    localStorage.setItem('freshCart', JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleSaveAddress = async () => {
    if (!newAddress.name || !newAddress.line1 || !newAddress.city || !newAddress.pincode || !newAddress.phone) {
      Swal.fire({
        title: 'Missing Fields',
        text: 'Please fill in all required fields',
        icon: 'warning',
        confirmButtonColor: '#15803d',
        confirmButtonText: 'OK'
      });
      return;
    }

    const address = {
      ...newAddress,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };

    const updatedAddresses = [...addresses, address];
    localStorage.setItem('freshAddresses', JSON.stringify(updatedAddresses));
    setAddresses(updatedAddresses);
    setSelectedAddress(address);
    setShowAddressModal(false);
    resetAddressForm();
    
    Swal.fire({
      title: 'Address Saved!',
      text: 'Your new address has been added successfully.',
      icon: 'success',
      timer: 2000,
      showConfirmButton: false
    });
  };

  const resetAddressForm = () => {
    setNewAddress({
      name: '',
      line1: '',
      line2: '',
      city: '',
      state: '',
      pincode: '',
      phone: ''
    });
  };

  const handleProceedToPayment = () => {
    if (!selectedAddress) {
      Swal.fire({
        title: 'Address Required',
        text: 'Please select a shipping address before proceeding',
        icon: 'warning',
        confirmButtonColor: '#15803d',
        confirmButtonText: 'OK'
      });
      return;
    }
    if (!selectedDeliveryDate) {
      Swal.fire({
        title: 'Delivery Date Required',
        text: 'Please select a delivery date before proceeding',
        icon: 'warning',
        confirmButtonColor: '#15803d',
        confirmButtonText: 'OK'
      });
      return;
    }
    if (!selectedTimeSlot) {
      Swal.fire({
        title: 'Time Slot Required',
        text: 'Please select a delivery time slot before proceeding',
        icon: 'warning',
        confirmButtonColor: '#15803d',
        confirmButtonText: 'OK'
      });
      return;
    }
    handleStepChange(4);
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      Swal.fire({
        title: 'Address Required',
        text: 'Please select a shipping address',
        icon: 'warning',
        confirmButtonColor: '#15803d',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!selectedDeliveryDate) {
      Swal.fire({
        title: 'Delivery Date Required',
        text: 'Please select a delivery date',
        icon: 'warning',
        confirmButtonColor: '#15803d',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!selectedTimeSlot) {
      Swal.fire({
        title: 'Time Slot Required',
        text: 'Please select a delivery time slot',
        icon: 'warning',
        confirmButtonColor: '#15803d',
        confirmButtonText: 'OK'
      });
      return;
    }

    // Show confirmation dialog before placing order
    const result = await Swal.fire({
      title: 'Confirm Order',
      html: `
        <div class="text-left">
          <p><strong>Total Amount:</strong> ₹${calculateTotal()}</p>
          <p><strong>Payment Method:</strong> ${paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'card' ? 'Card Payment' : 'UPI Payment'}</p>
          <p><strong>Delivery Date:</strong> ${formatDate(selectedDeliveryDate)}</p>
          <p><strong>Time Slot:</strong> ${selectedTimeSlot.label}</p>
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#15803d',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Place Order',
      cancelButtonText: 'Cancel'
    });

    if (!result.isConfirmed) return;

    // Show loading
    Swal.fire({
      title: 'Processing...',
      text: 'Please wait while we process your order',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    const userMobile = localStorage.getItem('userMobile');
    const user = JSON.parse(localStorage.getItem('freshUser'));

    // Generate order ID
    const orderId = `ORD${Math.floor(Math.random() * 1000000)}-${Date.now().toString().slice(-6)}`;

    // Create order object with all details
    const order = {
      id: Date.now(),
      orderId: orderId,
      orderDate: new Date().toISOString(),
      deliveryDate: selectedDeliveryDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric'
      }).replace(/\//g, '-'),
      area: selectedAddress.city,
      total: calculateTotal(),
      subtotal: calculateSubtotal(),
      paymentMode: paymentMethod === 'cod' ? 'COD' : paymentMethod === 'card' ? 'Card' : 'UPI',
      status: 'processing',
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity || 1,
        image: item.image,
        weight: item.weight || '500 Gm',
        category: item.category || 'other',
        itemTotal: item.price * (item.quantity || 1)
      })),
      shippingAddress: `${selectedAddress.line1}${selectedAddress.line2 ? ', ' + selectedAddress.line2 : ''}, ${selectedAddress.city}${selectedAddress.state ? ', ' + selectedAddress.state : ''} - ${selectedAddress.pincode}`,
      landmark: selectedAddress.landmark || '',
      pincode: selectedAddress.pincode,
      city: selectedAddress.city,
      state: selectedAddress.state || 'Maharashtra',
      userMobile: userMobile,
      userData: user,
      deliveryTimeSlot: selectedTimeSlot.label,
      estimatedDelivery: formatDate(selectedDeliveryDate),
      tracking: {
        currentStatus: 'processing',
        estimatedDelivery: selectedDeliveryDate.toISOString(),
        updates: [
          {
            status: 'order_placed',
            date: new Date().toISOString(),
            description: 'Order has been placed successfully'
          },
          {
            status: 'processing',
            date: new Date().toISOString(),
            description: 'Order is being processed'
          }
        ]
      }
    };

    // Simulate API delay
    setTimeout(() => {
      // Save order to localStorage
      const existingOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
      existingOrders.push(order);
      localStorage.setItem('freshOrders', JSON.stringify(existingOrders));

      // Dispatch event to update navbar
      window.dispatchEvent(new CustomEvent('ordersUpdated'));

      // Clear cart
      localStorage.removeItem('freshCart');
      setCartItems([]);
      window.dispatchEvent(new Event('cartUpdated'));

      Swal.close();

      // Navigate to thank you page with order data
      navigate('/thank-you', { 
        state: { 
          orderId: orderId,
          estimatedDelivery: formatDate(selectedDeliveryDate),
          selectedTimeSlot: selectedTimeSlot,
          orderData: order
        } 
      });
    }, 1500);
  };

  const handleContinueShopping = () => {
    navigate('/');
  };

  const steps = [
    { number: 1, name: 'Cart', icon: 'fa-solid fa-cart-shopping' },
    { number: 2, name: 'Shipping', icon: 'fa-solid fa-location-dot' },
    { number: 3, name: 'Delivery', icon: 'fa-solid fa-truck' },
    { number: 4, name: 'Payment', icon: 'fa-solid fa-credit-card' },
    { number: 5, name: 'Confirmation', icon: 'fa-solid fa-check-circle' }
  ];

  const subtotal = calculateSubtotal();
  const deliveryFee = calculateDeliveryFee();

  // Mobile step indicator component
  const MobileStepIndicator = () => {
    return (
      <div className="mb-6 px-4 md:hidden">
        <div className="flex justify-between items-center">
          {steps.map((step, index) => (
            <div key={step.number} className="flex-1 text-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 ${
                currentStep >= step.number 
                  ? 'bg-green-700 text-white' 
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {currentStep > step.number ? (
                  <i className="fa-solid fa-check text-xs"></i>
                ) : (
                  <i className={`${step.icon} text-xs`}></i>
                )}
              </div>
              <span className={`text-[10px] font-medium ${
                currentStep >= step.number ? 'text-green-700' : 'text-gray-500'
              }`}>
                {step.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Payment Method Component
  const PaymentMethodComponent = () => (
    <div className="space-y-3">
      {/* Cash on Delivery */}
      <div
        className={`border rounded-lg p-4 cursor-pointer transition-all ${
          paymentMethod === 'cod'
            ? 'border-green-500 bg-green-50'
            : 'border-gray-200 hover:border-green-300'
        }`}
        onClick={() => setPaymentMethod('cod')}
      >
        <div className="flex items-center gap-3">
          <input
            type="radio"
            checked={paymentMethod === 'cod'}
            onChange={() => setPaymentMethod('cod')}
          />
          <div className="flex-1">
            <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>Cash on Delivery</p>
            <p className="text-sm text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>Pay when you receive</p>
          </div>
          <i className="fa-solid fa-money-bill-wave text-2xl text-gray-400"></i>
        </div>
      </div>

      {/* Card Payment */}
      <div
        className={`border rounded-lg p-4 cursor-pointer transition-all ${
          paymentMethod === 'card'
            ? 'border-green-500 bg-green-50'
            : 'border-gray-200 hover:border-green-300'
        }`}
        onClick={() => setPaymentMethod('card')}
      >
        <div className="flex items-center gap-3">
          <input
            type="radio"
            checked={paymentMethod === 'card'}
            onChange={() => setPaymentMethod('card')}
          />
          <div className="flex-1">
            <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>Card Payment</p>
            <p className="text-sm text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>Pay securely with card</p>
          </div>
          <div className="flex gap-1">
            <i className="fa-brands fa-cc-visa text-2xl text-blue-600"></i>
            <i className="fa-brands fa-cc-mastercard text-2xl text-orange-600"></i>
          </div>
        </div>
      </div>

      {/* UPI Payment */}
      <div
        className={`border rounded-lg p-4 cursor-pointer transition-all ${
          paymentMethod === 'upi'
            ? 'border-green-500 bg-green-50'
            : 'border-gray-200 hover:border-green-300'
        }`}
        onClick={() => setPaymentMethod('upi')}
      >
        <div className="flex items-center gap-3">
          <input
            type="radio"
            checked={paymentMethod === 'upi'}
            onChange={() => setPaymentMethod('upi')}
          />
          <div className="flex-1">
            <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>UPI Payment</p>
            <p className="text-sm text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>Pay using Google Pay, PhonePe, etc.</p>
          </div>
          <div className="flex gap-1">
            <i className="fa-brands fa-google-pay text-2xl text-blue-600"></i>
            <i className="fa-brands fa-amazon-pay text-2xl text-orange-600"></i>
          </div>
        </div>
      </div>
    </div>
  );

  // Card Payment Form Component
  const CardPaymentForm = () => (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Card Number</label>
          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Expiry Date</label>
            <input
              type="text"
              placeholder="MM/YY"
              className="w-full border rounded-lg px-3 py-2 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>CVV</label>
            <input
              type="password"
              placeholder="123"
              className="w-full border rounded-lg px-3 py-2 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Name on Card</label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>
      </div>
    </div>
  );

  // UPI Payment Form Component
  const UPIPaymentForm = () => (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>UPI ID</label>
          <input
            type="text"
            placeholder="username@okhdfcbank"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white border rounded-lg p-2 text-center cursor-pointer hover:border-green-500 transition">
            <i className="fa-brands fa-google-pay text-xl text-blue-600"></i>
            <p className="text-xs mt-1">Google Pay</p>
          </div>
          <div className="bg-white border rounded-lg p-2 text-center cursor-pointer hover:border-green-500 transition">
            <i className="fa-brands fa-amazon-pay text-xl text-orange-600"></i>
            <p className="text-xs mt-1">PhonePe</p>
          </div>
          <div className="bg-white border rounded-lg p-2 text-center cursor-pointer hover:border-green-500 transition">
            <i className="fa-solid fa-qrcode text-xl text-gray-600"></i>
            <p className="text-xs mt-1">QR Code</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      {/* Font Awesome */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      
      <div className="min-h-screen bg-gray-50 py-8" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Checkout Steps - Desktop */}
          <div className="hidden md:block mb-8">
            <div className="flex justify-between items-center">
              {steps.map((step, index) => (
                <div key={step.number} className="flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                      currentStep >= step.number 
                        ? 'bg-green-700 text-white' 
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {currentStep > step.number ? (
                        <i className="fa-solid fa-check text-sm"></i>
                      ) : (
                        <i className={`${step.icon} text-sm`}></i>
                      )}
                    </div>
                    <span className={`text-sm font-medium ${
                      currentStep >= step.number ? 'text-green-700' : 'text-gray-500'
                    }`} style={{ fontFamily: "'Poppins', sans-serif" }}>
                      {step.name}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`hidden md:block h-0.5 w-full mt-4 ${
                      currentStep > step.number ? 'bg-green-700' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Checkout Steps - Mobile */}
          <MobileStepIndicator />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Form Steps */}
            <div className="lg:col-span-2">
              {/* Cart Items - Step 1 */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Shopping Cart</h2>
                  {cartItems.length === 0 ? (
                    <div className="text-center py-12">
                      <i className="fa-solid fa-cart-shopping text-5xl text-gray-300 mb-4"></i>
                      <p className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>Your cart is empty</p>
                      <button
                        onClick={handleContinueShopping}
                        className="mt-4 bg-green-700 text-white px-6 py-2 rounded-lg"
                        style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                      >
                        Continue Shopping
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cartItems.map((item, index) => (
                        <div key={index} className="flex gap-4 py-4 border-b">
                          <div className="flex flex-col items-center">
                            <img
                              src={item.image || 'https://via.placeholder.com/80'}
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded-lg mb-2"
                              onError={(e) => e.target.src = 'https://via.placeholder.com/80'}
                            />
                            <button
                              onClick={() => handleRemoveItem(index, item.name)}
                              className="text-red-600 text-xs hover:text-red-700 flex items-center gap-1"
                              style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                              <i className="fa-solid fa-trash-can text-xs"></i>
                              <span>Remove</span>
                            </button>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>{item.name}</h3>
                            <div className="mt-1">
                              <p className="text-sm text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                                {getOriginalWeight(item)}
                              </p>
                              {(item.quantity || 1) > 1 && (
                                <p className="text-xs text-green-600 mt-1 font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                  <i className="fa-solid fa-weight-hanging mr-1"></i>
                                  Total: {calculateNetWeight(item)}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-green-700" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>
                              ₹{item.price * (item.quantity || 1)}
                            </p>
                            <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                              ₹{item.price} each
                            </p>
                            <div className="mt-2">
                              <div className="flex items-center gap-2 bg-green-600 rounded-md px-2 py-1">
                                <button
                                  onClick={() => handleUpdateQuantity(index, (item.quantity || 1) - 1)}
                                  className="text-white font-bold text-base w-6 h-6 flex items-center justify-center hover:bg-green-700 rounded transition-colors"
                                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                                >
                                  −
                                </button>
                                <span className="text-white text-sm font-semibold min-w-[30px] text-center" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>
                                  {item.quantity || 1}
                                </span>
                                <button
                                  onClick={() => handleUpdateQuantity(index, (item.quantity || 1) + 1)}
                                  className="text-white font-bold text-base w-6 h-6 flex items-center justify-center hover:bg-green-700 rounded transition-colors"
                                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {cartItems.length > 0 && (
                    <div className="mt-6 flex justify-end">
                      <button
                        onClick={() => handleStepChange(2)}
                        className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition"
                        style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                      >
                        Proceed to Shipping
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Shipping Address - Step 2 */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Shipping Address</h2>
                    <button
                      onClick={() => setShowAddressModal(true)}
                      className="text-green-700 text-sm hover:underline"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      + Add New Address
                    </button>
                  </div>

                  {addresses.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>No addresses saved</p>
                      <button
                        onClick={() => setShowAddressModal(true)}
                        className="mt-2 text-green-700 text-sm hover:underline"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        Add your first address
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {addresses.map((address) => (
                        <div
                          key={address.id}
                          className={`border rounded-lg p-4 cursor-pointer transition-all ${
                            selectedAddress?.id === address.id
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 hover:border-green-300'
                          }`}
                          onClick={() => setSelectedAddress(address)}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="radio"
                              checked={selectedAddress?.id === address.id}
                              onChange={() => setSelectedAddress(address)}
                              className="mt-1"
                            />
                            <div className="flex-1">
                              <p className="font-medium" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>{address.name}</p>
                              <p className="text-sm text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>{address.line1}</p>
                              {address.line2 && <p className="text-sm text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>{address.line2}</p>}
                              <p className="text-sm text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                                {address.city}{address.state ? `, ${address.state}` : ''} - {address.pincode}
                              </p>
                              <p className="text-sm text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>Phone: +91 {address.phone}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex justify-between mt-6">
                    <button
                      onClick={() => handleStepChange(1)}
                      className="px-6 py-2 border rounded-lg hover:bg-gray-50 transition"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      Back
                    </button>
                    <button
                      onClick={() => handleStepChange(3)}
                      disabled={!selectedAddress}
                      className={`px-6 py-2 rounded-lg transition ${
                        selectedAddress
                          ? 'bg-green-700 text-white hover:bg-green-800'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                    >
                      Next
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Delivery Options - Step 3 */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {/* Delivery Date Selection */}
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Delivery Date</h2>
                    {getCutoffMessage() && (
                      <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg text-orange-700 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                        <i className="fa-solid fa-clock mr-2"></i>
                        {getCutoffMessage()}
                      </div>
                    )}
                    <div className="grid grid-cols-3 gap-3">
                      {deliveryDates.map((date, index) => {
                        const isSelected = selectedDeliveryDate && 
                          selectedDeliveryDate.toDateString() === date.toDateString();
                        const todayFlag = isToday(date);
                        return (
                          <button
                            key={index}
                            onClick={() => setSelectedDeliveryDate(date)}
                            className={`p-4 rounded-lg border-2 transition-all ${
                              isSelected
                                ? 'border-green-500 bg-green-50 text-green-700'
                                : 'border-gray-200 hover:border-green-300 text-gray-700'
                            }`}
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                          >
                            <div className="text-center">
                              <div className="font-semibold">
                                {todayFlag ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' })}
                              </div>
                              <div className="text-sm mt-1">
                                {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </div>
                              {todayFlag && (
                                <div className="text-xs text-green-600 mt-1">
                                  <i className="fa-solid fa-bolt"></i> Express
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Delivery Time Slot Selection */}
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Delivery Time Slot</h2>
                    {selectedDeliveryDate && isToday(selectedDeliveryDate) && (
                      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                        <i className="fa-solid fa-info-circle mr-2"></i>
                        Time slots that have passed are disabled
                      </div>
                    )}
                    <div className="grid grid-cols-3 gap-3">
                      {timeSlots.map((slot) => {
                        const isAvailable = isTimeSlotAvailable(slot, selectedDeliveryDate);
                        const isSelected = selectedTimeSlot?.id === slot.id;
                        return (
                          <button
                            key={slot.id}
                            onClick={() => isAvailable && setSelectedTimeSlot(slot)}
                            disabled={!isAvailable}
                            className={`p-3 rounded-lg border-2 transition-all ${
                              isSelected && isAvailable
                                ? 'border-green-500 bg-green-50 text-green-700'
                                : !isAvailable
                                ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'border-gray-200 hover:border-green-300 text-gray-700'
                            }`}
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                          >
                            <div className="text-center">
                              <span className="text-sm font-medium">{slot.label}</span>
                              {!isAvailable && (
                                <div className="text-xs mt-1 text-red-500">
                                  Not Available
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button
                      onClick={() => handleStepChange(2)}
                      className="px-6 py-2 border rounded-lg hover:bg-gray-50 transition"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      Back
                    </button>
                    <button
                      onClick={handleProceedToPayment}
                      disabled={!selectedDeliveryDate || !selectedTimeSlot}
                      className={`px-6 py-2 rounded-lg transition ${
                        selectedDeliveryDate && selectedTimeSlot
                          ? 'bg-green-700 text-white hover:bg-green-800'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                    >
                      Proceed to Payment
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Payment Method - Step 4 */}
              {currentStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Payment Method</h2>
                  
                  {/* Payment Options */}
                  <PaymentMethodComponent />

                  {/* Card Payment Form */}
                  {paymentMethod === 'card' && <CardPaymentForm />}

                  {/* UPI Payment Form */}
                  {paymentMethod === 'upi' && <UPIPaymentForm />}

                  <div className="flex justify-between mt-6">
                    <button
                      onClick={() => handleStepChange(3)}
                      className="px-6 py-2 border rounded-lg hover:bg-gray-50 transition"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition"
                      style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                    >
                      Place Order
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Order Summary</h2>
                
                <div className="space-y-3 mb-4 max-h-[400px] overflow-y-auto">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <div>
                        <span style={{ fontFamily: "'Poppins', sans-serif" }}>{item.name} x {item.quantity || 1}</span>
                        <div className="text-xs text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>
                          {getOriginalWeight(item)}
                          {(item.quantity || 1) > 1 && (
                            <div className="text-green-600">Total: {calculateNetWeight(item)}</div>
                          )}
                        </div>
                      </div>
                      <span className="font-medium" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}>₹{item.price * (item.quantity || 1)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>Subtotal</span>
                    <span style={{ fontFamily: "'Montserrat', sans-serif" }}>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>Delivery Fee</span>
                    <span className={deliveryFee === 0 ? 'text-green-600 font-medium' : 'text-gray-700'} style={{ fontFamily: "'Montserrat', sans-serif" }}>
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  
                  {/* Show selected delivery info in summary */}
                  {selectedDeliveryDate && selectedTimeSlot && currentStep >= 3 && (
                    <div className="mt-3 pt-3 border-t">
                      <p className="text-xs text-gray-500 mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                        <i className="fa-regular fa-calendar mr-1"></i> Delivery
                      </p>
                      <p className="text-sm font-medium text-gray-700" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        {formatDate(selectedDeliveryDate)}
                      </p>
                      <p className="text-xs font-medium text-gray-700 mt-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        {selectedTimeSlot.label}
                      </p>
                    </div>
                  )}
                  
                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between font-bold text-lg">
                      <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800 }}>Total</span>
                      <span className="text-green-700" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}>₹{subtotal + deliveryFee}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add Address Modal */}
        <AnimatePresence>
          {showAddressModal && (
            <>
              <motion.div
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 },
                  exit: { opacity: 0 }
                }}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed inset-0 bg-black/50 z-[10000]"
                onClick={() => setShowAddressModal(false)}
              />
              <motion.div
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { type: 'spring', damping: 20 }
                  },
                  exit: {
                    opacity: 0,
                    scale: 0.9,
                    transition: { duration: 0.2 }
                  }
                }}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl p-6 max-w-md w-[95%] z-[10001] max-h-[90vh] overflow-y-auto"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Add New Address</h3>
                  <button 
                    onClick={() => setShowAddressModal(false)} 
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Full Name *</label>
                    <input
                      type="text"
                      placeholder="Enter full name"
                      value={newAddress.name}
                      onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Address Line 1 *</label>
                    <input
                      type="text"
                      placeholder="House number, street name"
                      value={newAddress.line1}
                      onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Address Line 2</label>
                    <input
                      type="text"
                      placeholder="Apartment, suite, etc. (optional)"
                      value={newAddress.line2}
                      onChange={(e) => setNewAddress({ ...newAddress, line2: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>City *</label>
                      <input
                        type="text"
                        placeholder="City"
                        value={newAddress.city}
                        onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>State</label>
                      <input
                        type="text"
                        placeholder="State"
                        value={newAddress.state}
                        onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Pincode *</label>
                      <input
                        type="text"
                        placeholder="Pincode"
                        maxLength="6"
                        value={newAddress.pincode}
                        onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value.replace(/\D/g, '') })}
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Phone Number *</label>
                      <input
                        type="tel"
                        placeholder="Mobile number"
                        maxLength="10"
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value.replace(/\D/g, '') })}
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={handleSaveAddress}
                    className="flex-1 bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition"
                    style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                  >
                    Save Address
                  </button>
                  <button
                    onClick={() => setShowAddressModal(false)}
                    className="flex-1 border py-2 rounded-lg hover:bg-gray-50 transition"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Checkout;