import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const BulkEnquiry = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    deliveryDate: '',
    city: '',
    area: '',
    address: '',
    contactPerson: '',
    quantity: '10'
  });
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  
  // Get product data from navigation state
  const productData = location.state?.product || null;
  
  const [product, setProduct] = useState({
    id: productData?.id || 'fish_catla_1',
    name: productData?.name || 'Fresh Catla Cut (With Head)',
    price: productData?.price || 350,
    weight: productData?.weight || 'Net Wt. 500 Gm',
    image: productData?.image || 'https://iamfresh.in/resources/assets/image/product/06012022041558.jpg',
    unit: productData?.unit || 'kg'
  });

  // Cities and Areas Data
  const cities = [
    'Nagpur',
    'Mumbai', 
    'Pune',
    'Delhi',
    'Bangalore',
    'Chennai',
    'Kolkata',
    'Hyderabad',
    'Ahmedabad',
    'Jaipur',
    'Lucknow',
    'Indore'
  ];

  const areas = {
    'Nagpur': ['Sadar', 'Dharampeth', 'Civil Lines', 'Ramdaspeth', 'Laxmi Nagar', 'Manish Nagar', 'Hingna', 'Koradi', 'Jaripatka', 'Itwari'],
    'Mumbai': ['Andheri', 'Bandra', 'Dadar', 'Juhu', 'Powai', 'Colaba', 'Worli', 'Malad', 'Borivali', 'Goregaon'],
    'Pune': ['Koregaon Park', 'Hinjewadi', 'Viman Nagar', 'Kothrud', 'Deccan Gymkhana', 'Shivajinagar', 'Camp', 'Hadapsar'],
    'Delhi': ['Connaught Place', 'Karol Bagh', 'Lajpat Nagar', 'South Extension', 'Hauz Khas', 'Dwarka', 'Rohini', 'Saket'],
    'Bangalore': ['Indiranagar', 'Koramangala', 'Whitefield', 'MG Road', 'Jayanagar', 'Electronic City', 'Marathahalli', 'Hebbal'],
    'Chennai': ['T Nagar', 'Adyar', 'Anna Nagar', 'Velachery', 'OMR', 'Porur', 'Tambaram', 'Guindy'],
    'Kolkata': ['Park Street', 'Salt Lake', 'New Town', 'Howrah', 'Dum Dum', 'Jadavpur', 'Gariahat', 'Barrackpore'],
    'Hyderabad': ['Banjara Hills', 'Jubilee Hills', 'Gachibowli', 'Hitech City', 'Madhapur', 'Kukatpally', 'Secunderabad'],
    'Ahmedabad': ['Navrangpura', 'Vastrapur', 'Satellite', 'Bodakdev', 'Maninagar', 'Paldi', 'Prahlad Nagar'],
    'Jaipur': ['C Scheme', 'Vaishali Nagar', 'Malviya Nagar', 'Mansarovar', 'Jawahar Nagar', 'Civil Lines', 'Tonk Road'],
    'Lucknow': ['Hazratganj', 'Gomti Nagar', 'Indira Nagar', 'Aliganj', 'Charbagh', 'Aminabad', 'Alambagh'],
    'Indore': ['Vijay Nagar', 'Palasia', 'Sapna Sangeeta', 'Rajendra Nagar', 'Rau', 'Scheme No. 78', 'LIG Colony']
  };

  // Function to generate unique enquiry ID
  const generateEnquiryId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `BULK${timestamp.toString().slice(-8)}${random}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCityChange = (e) => {
    const city = e.target.value;
    setFormData(prev => ({
      ...prev,
      city: city,
      area: '' // Reset area when city changes
    }));
  };

  const handleQuantityChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      quantity: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.deliveryDate || !formData.city || !formData.area || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }
    
    // Create new enquiry object
    const newEnquiry = {
      id: generateEnquiryId(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      deliveryDate: formData.deliveryDate,
      city: formData.city,
      area: formData.area,
      address: formData.address,
      contactPerson: formData.contactPerson,
      quantity: formData.quantity,
      product: product,
      timestamp: new Date().toISOString(),
      status: 'pending',
      responses: []
    };
    
    // Get existing enquiries from localStorage
    const existingEnquiries = JSON.parse(localStorage.getItem('bulkEnquiries')) || [];
    
    // Add new enquiry to the list
    const updatedEnquiries = [newEnquiry, ...existingEnquiries];
    
    // Save back to localStorage
    localStorage.setItem('bulkEnquiries', JSON.stringify(updatedEnquiries));
    
    console.log('Bulk Enquiry Submitted:', newEnquiry);
    
    alert('Enquiry submitted successfully! We will contact you soon.');
    
    // Redirect to enquiry history after 2 seconds
    setTimeout(() => {
      navigate('/bulk-enquiry-history');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section - Smaller Height */}
      <div className="relative bg-gradient-to-r from-orange-600 to-orange-800 text-white py-6 md:py-8">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-2">
              <i className="fa-solid fa-truck-fast text-xl"></i>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1">Bulk Enquiry</h1>
            <p className="text-sm md:text-base max-w-2xl mx-auto">
              Get special pricing and dedicated support for bulk orders
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-8 md:py-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Product Details Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <i className="fa-solid fa-fish text-white text-sm"></i>
                  Product Details
                </h2>
              </div>
              
              <div className="p-5">
                {/* Product Image */}
                <div className="relative mb-5 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover rounded-xl shadow-lg"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=Fresh+Catla+Fish';
                    }}
                  />
                  {/* Badge */}
                  <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold shadow-md">
                    <i className="fa-solid fa-tag mr-1 text-xs"></i> Bulk Order
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/60 text-white px-2 py-0.5 rounded-full text-xs font-semibold backdrop-blur-sm">
                    <i className="fa-solid fa-weight-scale mr-1 text-xs"></i> Min. 10 kg
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="border-b border-gray-200 pb-3">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{product.name}</h3>
                    <div className="flex items-center gap-3 text-xs">
                      <div className="flex items-center gap-1 text-gray-600">
                        <i className="fa-solid fa-weight-scale text-orange-500 text-xs"></i>
                        <span>{product.weight}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <i className="fa-solid fa-box text-orange-500 text-xs"></i>
                        <span>{product.unit}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-700 text-sm flex items-center gap-2">
                        <i className="fa-solid fa-tag text-orange-500 text-xs"></i>
                        Pricing
                      </h4>
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-600">₹{product.price}</p>
                        <p className="text-xs text-gray-500">per {product.unit}</p>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-3 mb-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">Regular Price (1-9 units):</span>
                        <span className="font-semibold">₹{product.price} / {product.unit}</span>
                      </div>
                      <div className="flex items-center justify-between mt-1 text-green-700 font-semibold text-sm">
                        <span>Bulk Price (10+ units):</span>
                        <span className="text-base">Get Special Discount!</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700 text-sm mb-1 flex items-center gap-2">
                      <i className="fa-solid fa-circle-info text-orange-500 text-xs"></i>
                      About This Product
                    </h4>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      A quintessential fish of every Bengali household, Catla is a versatile fish. 
                      One of the most distinguished species of carp, it is renowned for its unique 
                      taste and tender meat. The catla is an essential source of proteins, and also 
                      supplies amino acids, minerals, vitamin A and vitamin D.
                    </p>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-3 mt-2">
                    <h4 className="font-semibold text-orange-800 text-sm mb-1 flex items-center gap-2">
                      <i className="fa-solid fa-gift text-xs"></i>
                      Bulk Order Benefits
                    </h4>
                    <ul className="text-xs text-gray-700 space-y-1">
                      <li className="flex items-center gap-2">
                        <i className="fa-solid fa-check-circle text-green-500 text-xs"></i>
                        <span>Special discounted pricing on 10+ units</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <i className="fa-solid fa-check-circle text-green-500 text-xs"></i>
                        <span>Priority delivery and handling</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <i className="fa-solid fa-check-circle text-green-500 text-xs"></i>
                        <span>Dedicated account manager support</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <i className="fa-solid fa-check-circle text-green-500 text-xs"></i>
                        <span>Customized packaging options available</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Enquiry Form Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <i className="fa-solid fa-envelope text-sm"></i>
                  Bulk Enquiry Form
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Quantity Required <span className="text-orange-500">*</span>
                    </label>
                    <select
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleQuantityChange}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                    >
                      <option value="10">10 {product.unit}s</option>
                      <option value="15">15 {product.unit}s</option>
                      <option value="20">20 {product.unit}s</option>
                      <option value="25">25 {product.unit}s</option>
                      <option value="50">50 {product.unit}s</option>
                      <option value="100">100+ {product.unit}s (Custom)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Delivery Date <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="deliveryDate"
                      value={formData.deliveryDate}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Full Name <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Email <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Phone Number <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                      placeholder="+91 9876543210"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Contact Person (Optional)
                  </label>
                  <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                    placeholder="Alternate contact person"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      City <span className="text-orange-500">*</span>
                    </label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleCityChange}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                      required
                    >
                      <option value="">Select your city</option>
                      {cities.map((city, index) => (
                        <option key={index} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Area / Locality <span className="text-orange-500">*</span>
                    </label>
                    <select
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                      disabled={!formData.city}
                      required
                    >
                      <option value="">{formData.city ? 'Select your area' : 'Select city first'}</option>
                      {formData.city && areas[formData.city]?.map((area, index) => (
                        <option key={index} value={area}>{area}</option>
                      ))}
                    </select>
                    {formData.city && !areas[formData.city] && (
                      <p className="text-xs text-orange-500 mt-1">Areas for this city coming soon. Please select other city or contact support.</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Full Address <span className="text-orange-500">*</span>
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="2"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition resize-none"
                    placeholder="Enter your complete address with pincode"
                    required
                  ></textarea>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <i className="fa-solid fa-info-circle text-orange-500 text-xs mt-0.5"></i>
                    <p className="text-xs text-gray-600">
                      By submitting this form, you agree to our terms and conditions. 
                      Our team will contact you within 24 hours with the best bulk pricing and delivery options.
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-700 text-white py-2.5 rounded-lg font-semibold hover:from-orange-700 hover:to-orange-800 transition-all duration-300 transform hover:scale-[1.02] shadow-lg text-sm"
                >
                  <i className="fa-solid fa-paper-plane mr-2"></i>
                  Submit Enquiry
                </button>
              </form>
            </motion.div>
          </div>

          {/* Additional Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 bg-white rounded-2xl shadow-lg p-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="text-center">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <i className="fa-solid fa-tag text-orange-600 text-base"></i>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">Best Bulk Prices</h3>
                <p className="text-xs text-gray-600">Get exclusive discounts on bulk orders. Volume-based pricing available.</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <i className="fa-solid fa-truck-fast text-orange-600 text-base"></i>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">Free Delivery</h3>
                <p className="text-xs text-gray-600">Free delivery on bulk orders. Special logistics for large quantities.</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <i className="fa-solid fa-headset text-orange-600 text-base"></i>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">24/7 Support</h3>
                <p className="text-xs text-gray-600">Dedicated account manager for bulk orders. Call us for instant assistance.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default BulkEnquiry;