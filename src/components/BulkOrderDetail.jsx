import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate, Link } from 'react-router-dom';
import LeftSidebar from './LeftSidebar';

const BulkOrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [loading, setLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // User data for sidebar
  const [userData, setUserData] = useState({
    name: "Rajesh Kumar",
    mobile: "9876543210",
    userId: "USR_2024_001"
  });

  // Load orders from localStorage
  useEffect(() => {
    loadOrders();
  }, []);

  // If ID is present in URL, load that specific order
  useEffect(() => {
    if (id && orders.length > 0) {
      const order = orders.find(o => o.order_id === id);
      if (order) {
        setSelectedOrder(order);
        setShowDetails(true);
      }
    }
  }, [id, orders]);

  const loadOrders = () => {
    setLoading(true);
    
    // Sample orders data - 7 orders
    const sampleOrders = [
      {
        id: 1,
        order_id: 'BULK-2025-001',
        contact_name: 'Amit Sharma',
        company_name: 'Sharma Enterprises',
        mobile: '9876543210',
        email: 'amit@sharmaenterprises.com',
        status: 'pending',
        grand_total: 25000,
        paid_amount: 0,
        order_date: '2025-03-15T10:30:00',
        delivery_date: '2025-03-25',
        items: [
          { item_name: 'Chicken Boneless', category_name: 'Chicken', quantity: 50, unit: 'kg', sell_price: 250, mrp: 300, total: 12500 },
          { item_name: 'Fish Basa', category_name: 'Fish', quantity: 30, unit: 'kg', sell_price: 350, mrp: 420, total: 10500 },
          { item_name: 'Prawns', category_name: 'Seafood', quantity: 10, unit: 'kg', sell_price: 200, mrp: 250, total: 2000 }
        ],
        address: '123, Business Park, Andheri East',
        area_name: 'Andheri East',
        city_name: 'Mumbai',
        pincode: '400069',
        gst_number: '27AABCS1234H1Z',
        delivery_instructions: 'Please deliver before 10 AM',
        transactions: []
      },
      {
        id: 2,
        order_id: 'BULK-2025-002',
        contact_name: 'Priya Patel',
        company_name: 'Patel Catering',
        mobile: '9876543211',
        email: 'priya@patelcatering.com',
        status: 'pending',
        grand_total: 18000,
        paid_amount: 0,
        order_date: '2025-03-16T14:45:00',
        delivery_date: '2025-03-28',
        items: [
          { item_name: 'Mutton Curry Cut', category_name: 'Mutton', quantity: 40, unit: 'kg', sell_price: 350, mrp: 420, total: 14000 },
          { item_name: 'Eggs', category_name: 'Eggs', quantity: 200, unit: 'pcs', sell_price: 6, mrp: 8, total: 1200 },
          { item_name: 'Chicken Curry Cut', category_name: 'Chicken', quantity: 20, unit: 'kg', sell_price: 140, mrp: 180, total: 2800 }
        ],
        address: '45, Food Street, Viman Nagar',
        area_name: 'Viman Nagar',
        city_name: 'Pune',
        pincode: '411014',
        gst_number: '27AABCS5678J2Z',
        delivery_instructions: 'Call before delivery',
        transactions: []
      },
      {
        id: 3,
        order_id: 'BULK-2025-003',
        contact_name: 'Vikram Singh',
        company_name: 'Singh Foods',
        mobile: '9876543215',
        email: 'vikram@singhfoods.com',
        status: 'processing',
        grand_total: 32000,
        paid_amount: 10000,
        order_date: '2025-03-14T09:00:00',
        delivery_date: '2025-03-26',
        items: [
          { item_name: 'Prawns Large', category_name: 'Seafood', quantity: 40, unit: 'kg', sell_price: 450, mrp: 550, total: 18000 },
          { item_name: 'Fish Surmai', category_name: 'Fish', quantity: 35, unit: 'kg', sell_price: 320, mrp: 400, total: 11200 },
          { item_name: 'Chicken Curry Cut', category_name: 'Chicken', quantity: 20, unit: 'kg', sell_price: 140, mrp: 180, total: 2800 }
        ],
        address: '78, Corporate Road, Satellite',
        area_name: 'Satellite',
        city_name: 'Ahmedabad',
        pincode: '380015',
        gst_number: '24AABCS1234K6Z',
        delivery_instructions: 'Processing in progress',
        transactions: [
          { transaction_id: 'TXN_003', amount: 10000, mode: 'ONLINE', status: 'PAID', createdat: '2025-03-14T11:30:00', payment_gateway: 'Razorpay' }
        ]
      },
      {
        id: 4,
        order_id: 'BULK-2025-004',
        contact_name: 'Rajesh Mehta',
        company_name: 'Mehta Foods',
        mobile: '9876543212',
        email: 'rajesh@mehtafoods.com',
        status: 'paid',
        grand_total: 35000,
        paid_amount: 35000,
        order_date: '2025-03-10T09:15:00',
        delivery_date: '2025-03-20',
        items: [
          { item_name: 'Fish Rohu', category_name: 'Fish', quantity: 80, unit: 'kg', sell_price: 280, mrp: 350, total: 22400 },
          { item_name: 'Chicken Leg Piece', category_name: 'Chicken', quantity: 60, unit: 'kg', sell_price: 180, mrp: 220, total: 10800 },
          { item_name: 'Prawns Medium', category_name: 'Seafood', quantity: 15, unit: 'kg', sell_price: 120, mrp: 150, total: 1800 }
        ],
        address: '789, Industrial Area, Peenya',
        area_name: 'Peenya',
        city_name: 'Bangalore',
        pincode: '560058',
        gst_number: '29AABCS9012K3Z',
        delivery_instructions: 'Keep in cold storage',
        transactions: [
          { transaction_id: 'TXN_001', amount: 35000, mode: 'ONLINE', status: 'PAID', createdat: '2025-03-10T11:30:00', payment_gateway: 'Razorpay' }
        ]
      },
      {
        id: 5,
        order_id: 'BULK-2025-005',
        contact_name: 'Sneha Reddy',
        company_name: 'Reddy Caterers',
        mobile: '9876543216',
        email: 'sneha@reddycaterers.com',
        status: 'paid',
        grand_total: 28000,
        paid_amount: 15000,
        order_date: '2025-03-13T13:30:00',
        delivery_date: '2025-03-27',
        items: [
          { item_name: 'Mutton Boneless', category_name: 'Mutton', quantity: 30, unit: 'kg', sell_price: 550, mrp: 650, total: 16500 },
          { item_name: 'Fish Pomfret', category_name: 'Fish', quantity: 25, unit: 'kg', sell_price: 350, mrp: 420, total: 8750 },
          { item_name: 'Eggs', category_name: 'Eggs', quantity: 150, unit: 'pcs', sell_price: 6, mrp: 8, total: 900 },
          { item_name: 'Chicken Tikka', category_name: 'Marinades', quantity: 10, unit: 'kg', sell_price: 185, mrp: 220, total: 1850 }
        ],
        address: '234, Restaurant Row, Jubilee Hills',
        area_name: 'Jubilee Hills',
        city_name: 'Hyderabad',
        pincode: '500033',
        gst_number: '36AABCS4567M8Z',
        delivery_instructions: 'Partial payment done, remaining to be collected',
        transactions: [
          { transaction_id: 'TXN_004', amount: 15000, mode: 'BANK_TRANSFER', status: 'PAID', createdat: '2025-03-13T15:45:00', payment_gateway: 'Bank Transfer' }
        ]
      },
      {
        id: 6,
        order_id: 'BULK-2025-006',
        contact_name: 'Sunil Kumar',
        company_name: 'Sunil Restaurant',
        mobile: '9876543213',
        email: 'sunil@sunilrestaurant.com',
        status: 'completed',
        grand_total: 42000,
        paid_amount: 42000,
        order_date: '2025-03-05T11:00:00',
        delivery_date: '2025-03-15',
        items: [
          { item_name: 'Mutton Boneless', category_name: 'Mutton', quantity: 60, unit: 'kg', sell_price: 500, mrp: 600, total: 30000 },
          { item_name: 'Fish Pomfret', category_name: 'Fish', quantity: 40, unit: 'kg', sell_price: 250, mrp: 300, total: 10000 },
          { item_name: 'Eggs', category_name: 'Eggs', quantity: 200, unit: 'pcs', sell_price: 6, mrp: 8, total: 1200 },
          { item_name: 'Chicken Lollipop', category_name: 'Chicken', quantity: 10, unit: 'kg', sell_price: 80, mrp: 100, total: 800 }
        ],
        address: '12, Main Road, T Nagar',
        area_name: 'T Nagar',
        city_name: 'Chennai',
        pincode: '600017',
        gst_number: '33AABCS3456L4Z',
        delivery_instructions: 'Delivered successfully',
        transactions: [
          { transaction_id: 'TXN_002', amount: 42000, mode: 'BANK_TRANSFER', status: 'PAID', createdat: '2025-03-05T13:45:00', payment_gateway: 'Bank Transfer' }
        ]
      },
      {
        id: 7,
        order_id: 'BULK-2025-007',
        contact_name: 'Neha Gupta',
        company_name: 'Gupta Sweets',
        mobile: '9876543214',
        email: 'neha@guptasweets.com',
        status: 'cancel',
        grand_total: 15000,
        paid_amount: 0,
        order_date: '2025-03-12T16:20:00',
        delivery_date: '2025-03-22',
        items: [
          { item_name: 'Chicken Tikka', category_name: 'Marinades', quantity: 30, unit: 'kg', sell_price: 300, mrp: 380, total: 9000 },
          { item_name: 'Fish Fingers', category_name: 'Ready To Eat', quantity: 20, unit: 'kg', sell_price: 250, mrp: 320, total: 5000 },
          { item_name: 'Eggs', category_name: 'Eggs', quantity: 100, unit: 'pcs', sell_price: 6, mrp: 8, total: 600 }
        ],
        address: '56, Market Street, Civil Lines',
        area_name: 'Civil Lines',
        city_name: 'Delhi',
        pincode: '110054',
        gst_number: '07AABCS7890M5Z',
        delivery_instructions: 'Order cancelled by customer',
        transactions: []
      }
    ];
    
    setOrders(sampleOrders);
    setLoading(false);
  };

  // Calculate statistics
  const stats = {
    total: orders.length,
    awaiting: orders.filter(o => o.status === 'pending').length,
    fulfillment: orders.filter(o => o.status === 'processing' || o.status === 'confirmed').length,
    netValue: orders.reduce((sum, o) => sum + (o.grand_total || 0), 0)
  };

  // Filter orders based on active filter
  const getFilteredOrders = () => {
    if (activeFilter === 'ALL') return orders;
    return orders.filter(order => order.status?.toUpperCase() === activeFilter);
  };

  const filteredOrders = getFilteredOrders();

  // Handle order click - show details
  const handleOrderClick = (order) => {
    setSelectedOrder(order);
    setShowDetails(true);
    setMobileMenuOpen(false);
    navigate(`/bulk-order/${order.order_id}`, { replace: true });
  };

  // Handle back to list
  const handleBackToList = () => {
    setShowDetails(false);
    setSelectedOrder(null);
    navigate('/bulk-order', { replace: true });
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    navigate('/login');
  };

  // Handle select bulk order from sidebar
  const handleSelectBulkOrder = (order) => {
    handleOrderClick(order);
    setMobileMenuOpen(false);
  };

  // Get status badge color
  const getStatusBadge = (status) => {
    const statusConfig = {
      'PENDING': { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: 'fa-clock', label: 'PENDING' },
      'PROCESSING': { bg: 'bg-blue-100', text: 'text-blue-800', icon: 'fa-spinner', label: 'PROCESSING' },
      'CONFIRMED': { bg: 'bg-green-100', text: 'text-green-800', icon: 'fa-check-circle', label: 'CONFIRMED' },
      'PAID': { bg: 'bg-emerald-100', text: 'text-emerald-800', icon: 'fa-check-double', label: 'PAID' },
      'COMPLETED': { bg: 'bg-purple-100', text: 'text-purple-800', icon: 'fa-circle-check', label: 'COMPLETED' },
      'CANCEL': { bg: 'bg-red-100', text: 'text-red-800', icon: 'fa-times-circle', label: 'CANCELLED' }
    };
    const config = statusConfig[status?.toUpperCase()] || statusConfig['PENDING'];
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider ${config.bg} ${config.text}`}>
        <i className={`fa-solid ${config.icon} text-[8px]`}></i>
        {config.label}
      </span>
    );
  };

  // Get amount status color
  const getAmountStatus = (total, paid) => {
    const remaining = (total || 0) - (paid || 0);
    if (remaining === 0) return { text: 'text-emerald-600', label: 'FULLY PAID' };
    if (paid > 0) return { text: 'text-amber-600', label: 'PARTIALLY PAID' };
    return { text: 'text-red-600', label: 'UNPAID' };
  };

  const totalPaid = selectedOrder?.paid_amount || 0;
  const grandTotal = selectedOrder?.grand_total || 0;
  const remainAmount = grandTotal - totalPaid;

  const getPaymentModeIcon = (mode) => {
    const modes = {
      ONLINE: { icon: 'fa-credit-card', color: 'text-blue-500' },
      BANK_TRANSFER: { icon: 'fa-university', color: 'text-purple-500' },
      CHEQUE: { icon: 'fa-file-invoice', color: 'text-orange-500' },
      CASH: { icon: 'fa-money-bill', color: 'text-green-500' }
    };
    return modes[mode] || { icon: 'fa-receipt', color: 'text-gray-500' };
  };

  const loadScript = (src) => new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  const processPaymentAPI = async (mode, amount, transaction_id = null) => {
    try {
      const res = await fetch('/api/multi-order/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: selectedOrder?.order_id, amount, mode, transaction_id })
      });
      if (res.ok) {
        alert('Payment Secured! Portal Updated.');
        loadOrders();
      }
    } catch (err) {
      alert('Gateway Error. Please retry.');
    } finally {
      setPaymentLoading(false);
    }
  };

  const handlePayment = async () => {
    if (remainAmount <= 0) return alert("Account is fully settled.");
    setPaymentLoading(true);
    const isLoaded = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
    if (!isLoaded) {
      alert("Financial Gateway SDK failed to reach.");
      setPaymentLoading(false);
      return;
    }
    try {
      const rzRes = await fetch("/api/razorpay/multi-order-remain", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: selectedOrder?.order_id, amount: remainAmount }),
      });
      const rzData = await rzRes.json();
      const options = {
        key: rzData.public_key,
        amount: Math.round(remainAmount * 100),
        currency: "INR",
        name: "IAMFresh Enterprise",
        description: "Bulk fulfillment settlement",
        order_id: rzData.order.id,
        handler: async (response) => await processPaymentAPI('ONLINE', remainAmount, response.razorpay_payment_id),
        prefill: { name: selectedOrder?.contact_name, contact: selectedOrder?.mobile, email: selectedOrder?.email },
        theme: { color: "#10b981" },
        modal: { ondismiss: () => setPaymentLoading(false) }
      };
      new window.Razorpay(options).open();
    } catch (e) {
      alert("Payment encryption failed");
      setPaymentLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Invoice-style Order Details Component
  const OrderDetails = ({ order }) => {
    const amountStatus = getAmountStatus(order.grand_total, order.paid_amount);
    const subtotal = order.grand_total;

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-4 md:space-y-6"
      >
        {/* Invoice-style Container */}
        <div className="bg-white rounded-2xl md:rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden print:shadow-none print:border-0">
          
          {/* Invoice Header */}
          <div className="p-4 md:p-8 border-b border-slate-100 bg-gradient-to-r from-white to-slate-50/50">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div> 
                <h2 className="text-2xl md:text-3xl font-black text-slate-900">BULK ORDER</h2>
                <p className="text-xs text-slate-500 mt-1">Order #{order.order_id}</p>
              </div>
              <div className="text-left md:text-right"> 
                <p className="text-xs text-slate-500">Event Date: {order.delivery_date ? new Date(order.delivery_date).toLocaleDateString() : 'N/A'}</p>
                <div className="mt-2">{getStatusBadge(order.status)}</div>
              </div>
            </div>
          </div>

          {/* Bill To & Payment Summary Row */}
          <div className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-slate-100">
            {/* Bill To Section */}
            <div className="space-y-3">
              <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <i className="fa-solid fa-user-tie text-blue-500 text-xs"></i>
                BILL TO
              </h3>
              <div className="space-y-2 text-sm">
                <p className="font-bold text-slate-800">{order.contact_name}</p>
                {order.company_name && <p className="text-slate-600">{order.company_name}</p>}
                <p className="text-slate-600">{order.mobile}</p>
                {order.email && <p className="text-slate-600 text-xs break-all">{order.email}</p>}
                <div className="pt-2">
                  <p className="font-semibold text-slate-800">Delivery Address</p>
                  <p className="text-slate-600 text-xs mt-1">{order.address}</p>
                  <p className="text-slate-600 text-xs">{order.area_name}, {order.city_name} - {order.pincode}</p>
                </div>
              </div>
            </div>

            {/* Payment Summary Card */}
            <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
              <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <i className="fa-solid fa-chart-line text-emerald-500 text-xs"></i>
                PAYMENT SUMMARY
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Grand Total</span>
                  <span className="font-bold text-slate-900">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Total Paid</span>
                  <span className="font-bold text-emerald-600">₹{totalPaid.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-base pt-2 border-t border-slate-200">
                  <span className="font-black text-slate-800">Outstanding</span>
                  <span className={`font-black ${remainAmount === 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    ₹{remainAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
              {remainAmount > 0 && (
                <button 
                  onClick={handlePayment} 
                  disabled={paymentLoading}
                  className="w-full mt-2 bg-emerald-500 hover:bg-emerald-400 text-[9px] font-black uppercase tracking-wider py-2 rounded-xl shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {paymentLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-shield-halved"></i> Pay ₹{remainAmount.toLocaleString('en-IN')}</>}
                </button>
              )}
              {remainAmount === 0 && (
                <div className="w-full mt-2 bg-emerald-100 text-emerald-700 text-[9px] font-black uppercase tracking-wider py-2 rounded-xl text-center flex items-center justify-center gap-2">
                  <i className="fa-solid fa-check-circle"></i>
                  Fully Settled
                </div>
              )}
            </div>
          </div>

          {/* Invoice Items Table */}
          <div className="overflow-x-auto">
            <div className="min-w-[500px]">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left p-3 md:p-4 text-[15px] font-black">Sr.No</th>
                    <th className="text-left p-3 md:p-4 text-[15px] font-black">Item Description</th>
                    <th className="text-center p-3 md:p-4 text-[15px] font-black">Qty</th>
                    <th className="text-right p-3 md:p-4 text-[15px] font-black">Unit Price</th>
                    <th className="text-right p-3 md:p-4 text-[15px] font-black">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items?.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-100">
                      <td className="p-3 md:p-4 text-sm text-slate-500">{idx + 1}</td>
                      <td className="p-3 md:p-4">
                        <p className="font-semibold text-slate-800 text-sm">{item.item_name}</p>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-wider">{item.category_name}</p>
                      </td>
                      <td className="p-3 md:p-4 text-center text-sm font-medium text-slate-700">{item.quantity} {item.unit}</td>
                      <td className="p-3 md:p-4 text-right text-sm font-medium text-slate-700">₹{item.sell_price}</td>
                      <td className="p-3 md:p-4 text-right text-sm font-bold text-emerald-600">₹{item.total?.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 border-t border-slate-200">
                  <tr>
                    <td colSpan="4" className="p-3 md:p-4 text-right font-bold text-slate-600">Subtotal</td>
                    <td className="p-3 md:p-4 text-right font-bold text-slate-900">₹{subtotal?.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td colSpan="4" className="p-3 md:p-4 text-right font-black text-slate-800 text-base">Grand Total</td>
                    <td className="p-3 md:p-4 text-right font-black text-emerald-600 text-base">₹{grandTotal?.toLocaleString('en-IN')}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>

        {/* Payment History Section */}
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="p-4 md:p-6 border-b border-slate-100">
            <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <i className="fa-solid fa-credit-card text-purple-500"></i>
              PAYMENT HISTORY
            </h3>
          </div>
          {order.transactions?.length > 0 ? (
            <div className="overflow-x-auto">
              <div className="min-w-[500px]">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="text-left p-3 md:p-4 text-[9px] font-black text-slate-400 uppercase tracking-wider">Transaction ID</th>
                      <th className="text-right p-3 md:p-4 text-[9px] font-black text-slate-400 uppercase tracking-wider">Amount</th>
                      <th className="text-left p-3 md:p-4 text-[9px] font-black text-slate-400 uppercase tracking-wider">Mode</th>
                      <th className="text-left p-3 md:p-4 text-[9px] font-black text-slate-400 uppercase tracking-wider">Date</th>
                      <th className="text-right p-3 md:p-4 text-[9px] font-black text-slate-400 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.transactions.map((t, idx) => {
                      const modeIcon = getPaymentModeIcon(t.mode);
                      return (
                        <tr key={idx} className="border-b border-slate-100">
                          <td className="p-3 md:p-4">
                            <p className="font-mono text-[10px] font-bold text-slate-800 break-all">{t.transaction_id || "N/A"}</p>
                            {t.payment_gateway && <p className="text-[8px] text-slate-400">{t.payment_gateway}</p>}
                          </td>
                          <td className="p-3 md:p-4 text-right font-bold text-slate-800">₹{t.amount?.toLocaleString('en-IN')}</td>
                          <td className="p-3 md:p-4">
                            <span className={`text-[9px] font-black uppercase tracking-widest ${modeIcon.color}`}>
                              {t.mode?.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="p-3 md:p-4 text-[10px] text-slate-500">{new Date(t.createdat).toLocaleDateString()}</td>
                          <td className="p-3 md:p-4 text-right">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest ${t.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'}`}>
                              <i className={`fa-solid ${t.status === 'PAID' ? 'fa-check-circle' : 'fa-clock'} text-[6px]`}></i>
                              {t.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="p-8 md:p-12 text-center">
              <i className="fa-solid fa-receipt text-3xl md:text-4xl text-slate-300 mb-3"></i>
              <p className="text-slate-500 text-sm">No payment transactions recorded</p>
            </div>
          )}
        </div>

        {/* Print & Navigation Buttons */}
        <div className="flex items-center justify-between pt-2 print:hidden">
          <button
            onClick={handleBackToList}
            className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition-colors"
          >
            <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100">
              <i className="fa-solid fa-arrow-left text-sm"></i>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider">Back to Orders</span>
          </button>
        </div>
      </motion.div>
    );
  };

  // Orders List Component
  const OrdersList = () => (
    <div className="space-y-4 md:space-y-6">
      {/* Registry Header */}
      <div className="mb-4 md:mb-6">
        <div className="flex items-center gap-2 md:gap-3 mb-2">
          <i className="fa-solid fa-clipboard-list text-xl md:text-2xl text-emerald-500"></i>
          <h1 className="text-lg md:text-2xl font-black text-slate-900">BULK ORDER REGISTRY</h1>
        </div>
        <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wider">MANAGE LARGE-SCALE FULFILLMENT CONTRACTS</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 md:gap-4">
        <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-1 md:mb-2">
            <i className="fa-solid fa-chart-simple text-lg md:text-2xl text-emerald-500"></i>
            <span className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">TOTAL</span>
          </div>
          <p className="text-2xl md:text-3xl font-black text-slate-900">{stats.total}</p>
        </div>
        
        <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-1 md:mb-2">
            <i className="fa-solid fa-clock text-lg md:text-2xl text-yellow-500"></i>
            <span className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">AWAITING</span>
          </div>
          <p className="text-2xl md:text-3xl font-black text-slate-900">{stats.awaiting}</p>
        </div>
        
        <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-1 md:mb-2">
            <i className="fa-solid fa-truck-fast text-lg md:text-2xl text-blue-500"></i>
            <span className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">FULFILLMENT</span>
          </div>
          <p className="text-2xl md:text-3xl font-black text-slate-900">{stats.fulfillment}</p>
        </div>
        
        <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-1 md:mb-2">
            <i className="fa-solid fa-indian-rupee-sign text-lg md:text-2xl text-green-600"></i>
            <span className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">NET VALUE</span>
          </div>
          <p className="text-base md:text-xl font-black text-slate-900">₹{stats.netValue.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-nowrap gap-1 md:gap-2 border-b border-slate-200 pb-2 md:pb-3 overflow-x-auto">
        {['ALL', 'PENDING', 'PROCESSING', 'PAID', 'COMPLETED', 'CANCEL'].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-2 md:px-4 py-1.5 md:py-2 rounded-xl text-[8px] md:text-[9px] font-black uppercase tracking-wider transition-all whitespace-nowrap ${
              activeFilter === filter
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      {filteredOrders.length > 0 ? (
        <div className="bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-sm border border-slate-100">
          <div className="overflow-x-auto">
            <div className="min-w-[500px]">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left p-3 md:p-4 text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">ORDER ID</th>
                    <th className="text-left p-3 md:p-4 text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">CUSTOMER</th>
                    <th className="text-left p-3 md:p-4 text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">DATE</th>
                    <th className="text-right p-3 md:p-4 text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">AMOUNT</th>
                    <th className="text-center p-3 md:p-4 text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">STATUS</th>
                    <th className="text-center p-3 md:p-4 text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-wider">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => {
                    const amountStatus = getAmountStatus(order.grand_total, order.paid_amount);
                    return (
                      <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => handleOrderClick(order)}>
                        <td className="p-3 md:p-4">
                          <p className="font-mono text-[10px] md:text-xs font-bold text-slate-800 break-words">{order.order_id}</p>
                        </td>
                        <td className="p-3 md:p-4">
                          <p className="font-semibold text-xs md:text-sm">{order.contact_name}</p>
                        </td>
                        <td className="p-3 md:p-4">
                          <p className="text-[10px] md:text-xs">{new Date(order.order_date).toLocaleDateString()}</p>
                        </td>
                        <td className="p-3 md:p-4 text-right">
                          <p className="font-bold text-xs md:text-sm">₹{order.grand_total?.toLocaleString('en-IN') || 0}</p>
                          <p className={`text-[7px] md:text-[8px] font-black uppercase tracking-wider ${amountStatus.text}`}>
                            {amountStatus.label}
                          </p>
                        </td>
                        <td className="p-3 md:p-4 text-center">
                          {getStatusBadge(order.status)}
                        </td>
                        <td className="p-3 md:p-4 text-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOrderClick(order);
                            }}
                            className="px-2 md:px-3 py-1 md:py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-[8px] md:text-[9px] font-black uppercase tracking-wider hover:bg-emerald-100 transition-colors"
                          >
                            <i className="fa-solid fa-eye mr-0.5 md:mr-1"></i> VIEW
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl md:rounded-2xl p-8 md:p-12 text-center border border-slate-100">
          <i className="fa-solid fa-inbox text-4xl md:text-6xl text-slate-300 mb-3 md:mb-4"></i>
          <p className="text-base md:text-lg font-bold text-slate-600">NO BULK ORDERS FOUND</p>
          <p className="text-xs md:text-sm text-slate-400 mt-2">Create your first bulk order to get started</p>
          <Link
            to="/bulk-enquiry-history"
            className="inline-block mt-4 px-4 md:px-6 py-2 bg-emerald-500 text-white rounded-xl text-xs md:text-sm font-bold"
          >
            <i className="fa-solid fa-plus mr-2"></i> Create Bulk Order
          </Link>
        </div>
      )}
    </div>
  );

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4 bg-gray-50 px-4">
      <div className="w-10 h-10 md:w-12 md:h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Loading Registry...</p>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-3 md:px-4 lg:px-8 py-3 md:py-4 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8">
          
          {/* Mobile Menu Button */}
          <div className="lg:hidden fixed bottom-4 right-4 z-50">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="bg-emerald-500 text-white p-3 rounded-full shadow-lg shadow-emerald-500/30 active:scale-95 transition-all"
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
            </button>
          </div>

          {/* Mobile Sidebar Overlay */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                  onClick={() => setMobileMenuOpen(false)}
                />
                <motion.div
                  initial={{ x: -300 }}
                  animate={{ x: 0 }}
                  exit={{ x: -300 }}
                  transition={{ type: "tween" }}
                  className="fixed left-0 top-0 bottom-0 w-72 bg-white z-40 lg:hidden shadow-2xl overflow-y-auto"
                >
                  <LeftSidebar 
                    userData={userData}
                    onLogout={handleLogout}
                    onSelectBulkOrder={handleSelectBulkOrder}
                  />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Left Sidebar - Hidden on mobile, visible on desktop */}
          <div className="hidden lg:block lg:w-80 flex-shrink-0">
            <LeftSidebar 
              userData={userData}
              onLogout={handleLogout}
              onSelectBulkOrder={handleSelectBulkOrder}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {!showDetails ? (
                <motion.div
                  key="list"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <OrdersList />
                </motion.div>
              ) : (
                <OrderDetails order={selectedOrder} />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkOrderDetail;