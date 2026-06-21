import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2';
import LeftSidebar from './LeftSidebar';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
 
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const AddressBook = () => {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [userMobile, setUserMobile] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
   
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [locationStatus, setLocationStatus] = useState('idle');
  const [detectionProgress, setDetectionProgress] = useState(0);
   
  const mapContainerRef = useRef(null);
  const editMapContainerRef = useRef(null);
  const [mapInstance, setMapInstance] = useState(null);
  const [markerInstance, setMarkerInstance] = useState(null);
  const [editMapInstance, setEditMapInstance] = useState(null);
  const [editMarkerInstance, setEditMarkerInstance] = useState(null);
  const [currentLocation, setCurrentLocation] = useState({ lat: 21.1458, lng: 79.0882 });
  const [editCurrentLocation, setEditCurrentLocation] = useState({ lat: 21.1458, lng: 79.0882 });
  
  const [newAddress, setNewAddress] = useState({
    name: '',
    line1: '',
    line2: '',
    area: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    alternatePhone: '',
    addressType: 'home'
  });

  const states = [
    "Maharashtra", "Delhi", "Karnataka", "Gujarat", "Madhya Pradesh",
    "Rajasthan", "Uttar Pradesh", "Tamil Nadu", "Telangana", "Punjab"
  ];

  const cities = {
    Maharashtra: ["Nagpur", "Wardha", "Mumbai", "Pune", "Nashik", "Amravati"],
    Delhi: ["New Delhi", "Dwarka", "Rohini"],
    Karnataka: ["Bangalore", "Mysore"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
    "Madhya Pradesh": ["Indore", "Bhopal"],
    Rajasthan: ["Jaipur", "Udaipur"],
    "Uttar Pradesh": ["Lucknow", "Noida"],
    "Tamil Nadu": ["Chennai", "Coimbatore"],
    Telangana: ["Hyderabad"],
    Punjab: ["Ludhiana", "Amritsar"]
  };

  const areas = {
    "Nagpur": ["Sadar", "Dharampeth", "Civil Lines", "Ramdaspeth", "Laxmi Nagar", "Manish Nagar", "Hingna", "Koradi", "Jaripatka", "Itwari"],
    "Wardha": ["Civil Lines", "Gandhi Nagar", "Sewagram", "Nalwadi", "Dattapur"],
    "Mumbai": ["Andheri", "Bandra", "Dadar", "Juhu", "Powai", "Colaba", "Worli", "Malad", "Borivali"],
    "Pune": ["Koregaon Park", "Hinjewadi", "Viman Nagar", "Kothrud", "Deccan Gymkhana", "Shivajinagar"],
    "Nashik": ["Panchavati", "College Road", "Gangapur Road", "Satpur", "Ambad"],
    "Amravati": ["Rajapeth", "Badnera", "Camp Area", "Civil Lines"],
    "New Delhi": ["Connaught Place", "Karol Bagh", "Lajpat Nagar", "South Extension", "Hauz Khas"],
    "Dwarka": ["Sector 1-24", "Sector 12", "Sector 10", "Sector 6"],
    "Rohini": ["Sector 1-28", "Sector 9", "Sector 11"],
    "Bangalore": ["Indiranagar", "Koramangala", "Whitefield", "MG Road", "Jayanagar", "Electronic City"],
    "Mysore": ["Gokulam", "Vijay Nagar", "Kuvempunagar", "Jayanagar"],
    "Ahmedabad": ["Navrangpura", "Vastrapur", "Satellite", "Bodakdev", "Maninagar"],
    "Surat": ["Vesu", "Adajan", "City Light", "Piplod", "Varachha"],
    "Vadodara": ["Alkapuri", "Gotri", "Manjalpur", "Akota", "Fatehgunj"],
    "Indore": ["Vijay Nagar", "Palasia", "Sapna Sangeeta", "Rajendra Nagar", "Rau"],
    "Bhopal": ["Arera Colony", "MP Nagar", "BHEL", "Shahpura", "Kolar"],
    "Jaipur": ["C Scheme", "Vaishali Nagar", "Malviya Nagar", "Mansarovar", "Jawahar Nagar"],
    "Udaipur": ["City Palace Road", "Sector 11", "Bhopalpura", "Ambavgarh"],
    "Lucknow": ["Hazratganj", "Gomti Nagar", "Indira Nagar", "Aliganj", "Charbagh"],
    "Noida": ["Sector 18", "Sector 62", "Sector 50", "Sector 15", "Sector 16"],
    "Chennai": ["T Nagar", "Adyar", "Anna Nagar", "Velachery", "OMR"],
    "Coimbatore": ["RS Puram", "Gandhipuram", "Peelamedu", "Saravanampatti"],
    "Hyderabad": ["Banjara Hills", "Jubilee Hills", "Gachibowli", "Hitech City", "Madhapur"],
    "Ludhiana": ["Model Town", "Civil Lines", "Ferozepur Road", "Pakhowal Road"],
    "Amritsar": ["Hall Bazaar", "Ranjit Avenue", "Mall Road", "Lawrence Road"]
  };

  const [userData, setUserData] = useState({});
 
  useEffect(() => {
    let interval;
    if (isDetectingLocation) {
      interval = setInterval(() => {
        setDetectionProgress(prev => {
          if (prev >= 90) return 90;
          return prev + 10;
        });
      }, 200);
    } else {
      setDetectionProgress(0);
    }
    return () => clearInterval(interval);
  }, [isDetectingLocation]);

  const reverseGeocodeAndFillForm = async (lat, lng, isEdit = false) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
        {
          headers: {
            'Accept-Language': 'en',
          },
        }
      );
      const data = await response.json();
      
      if (data && data.address) {
        const addr = data.address;
        const city = addr.city || addr.town || addr.village || addr.municipality || '';
        const state = addr.state || '';
        const pincode = addr.postcode || '';
        const road = addr.road || '';
        const houseNumber = addr.house_number || '';
        const suburb = addr.suburb || addr.neighbourhood || '';
        
        let line1 = houseNumber ? `${houseNumber}, ${road}` : road;
        if (!line1.trim()) line1 = suburb;
        
        if (!isEdit) {
          setNewAddress(prev => ({
            ...prev,
            line1: line1 || prev.line1,
            city: city,
            state: state,
            pincode: pincode,
            area: suburb || prev.area
          }));
        } else {
          setEditingAddress(prev => ({
            ...prev,
            line1: line1 || prev.line1,
            city: city || prev.city,
            state: state || prev.state,
            pincode: pincode || prev.pincode,
            area: suburb || prev.area
          }));
        }
        return true;
      }
      return false;
    } catch (err) {
      console.error("Reverse geocoding error", err);
      return false;
    }
  };

  const detectCurrentLocation = async (isEdit = false) => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser", {
        icon: "🌍",
        style: { background: '#fee2e2', color: '#991b1b' }
      });
      return;
    }

    setIsDetectingLocation(true);
    setLocationStatus('detecting');

    const loadingToast = toast.loading("Detecting your location...", {
      position: "top-right",
      style: { background: '#f0fdf4', color: '#166534', borderRadius: '12px' }
    });

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        toast.update(loadingToast, {
          render: "Getting address details...",
          isLoading: true,
        });
        
        const success = await reverseGeocodeAndFillForm(latitude, longitude, isEdit);
        
        if (!isEdit) {
          if (mapInstance && markerInstance) {
            mapInstance.setView([latitude, longitude], 16);
            markerInstance.setLatLng([latitude, longitude]);
          }
          setCurrentLocation({ lat: latitude, lng: longitude });
        } else {
          if (editMapInstance && editMarkerInstance) {
            editMapInstance.setView([latitude, longitude], 16);
            editMarkerInstance.setLatLng([latitude, longitude]);
          }
          setEditCurrentLocation({ lat: latitude, lng: longitude });
        }
        
        if (success) {
          toast.update(loadingToast, {
            render: "Location detected successfully!",
            type: "success",
            isLoading: false,
            autoClose: 2000,
            icon: "✅"
          });
          setLocationStatus('success');
          setTimeout(() => setLocationStatus('idle'), 2000);
        } else {
          toast.update(loadingToast, {
            render: "Couldn't fetch address details",
            type: "warning",
            isLoading: false,
            autoClose: 3000,
          });
          setLocationStatus('error');
          setTimeout(() => setLocationStatus('idle'), 2000);
        }
        
        setIsDetectingLocation(false);
      },
      (error) => {
        setIsDetectingLocation(false);
        setLocationStatus('error');
        
        let errorMessage = "Unable to fetch your location";
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied. Please enable in settings.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location unavailable. Check your GPS.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out. Try again.";
            break;
        }
        
        toast.update(loadingToast, {
          render: errorMessage,
          type: "error",
          isLoading: false,
          autoClose: 4000,
          icon: "⚠️"
        });
        
        setTimeout(() => setLocationStatus('idle'), 2000);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  };
 
  useEffect(() => {
    if (showAddModal && mapContainerRef.current && !mapInstance) {
      const map = L.map(mapContainerRef.current, {
        attributionControl: false
      }).setView([currentLocation.lat, currentLocation.lng], 14);
      
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);
      
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: '<div style="background-color: #10b981; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>',
        iconSize: [12, 12],
        iconAnchor: [6, 6]
      });
      
      const marker = L.marker([currentLocation.lat, currentLocation.lng], { draggable: true, icon: customIcon }).addTo(map);
      
      marker.on('dragend', async (e) => {
        const pos = marker.getLatLng();
        const loadingToast = toast.loading("Updating address...", { position: "top-right" });
        await reverseGeocodeAndFillForm(pos.lat, pos.lng, false);
        toast.update(loadingToast, {
          render: "Address updated!",
          type: "success",
          isLoading: false,
          autoClose: 1500,
        });
      });
      
      setMapInstance(map);
      setMarkerInstance(marker);
    }
    
    return () => {
      if (mapInstance && !showAddModal) {
        mapInstance.remove();
        setMapInstance(null);
        setMarkerInstance(null);
      }
    };
  }, [showAddModal]);

  useEffect(() => {
    if (showEditModal && editingAddress && editMapContainerRef.current && !editMapInstance) {
      let lat = 21.1458, lng = 79.0882;
      
      if (editingAddress.lat && editingAddress.lng) {
        lat = editingAddress.lat;
        lng = editingAddress.lng;
        setEditCurrentLocation({ lat, lng });
      }
      
      const map = L.map(editMapContainerRef.current, {
        attributionControl: false
      }).setView([lat, lng], 14);
      
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(map);
      
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: '<div style="background-color: #10b981; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>',
        iconSize: [12, 12],
        iconAnchor: [6, 6]
      });
      
      const marker = L.marker([lat, lng], { draggable: true, icon: customIcon }).addTo(map);
      
      marker.on('dragend', async (e) => {
        const pos = marker.getLatLng();
        const loadingToast = toast.loading("Updating address...", { position: "top-right" });
        await reverseGeocodeAndFillForm(pos.lat, pos.lng, true);
        toast.update(loadingToast, {
          render: "Address updated!",
          type: "success",
          isLoading: false,
          autoClose: 1500,
        });
      });
      
      setEditMapInstance(map);
      setEditMarkerInstance(marker);
    }
    
    return () => {
      if (editMapInstance && !showEditModal) {
        editMapInstance.remove();
        setEditMapInstance(null);
        setEditMarkerInstance(null);
      }
    };
  }, [showEditModal, editingAddress]);

  useEffect(() => {
    loadAddresses();
    loadUserData();
    loadUserMobile();
  }, []);

  const loadAddresses = () => {
    const savedAddresses = JSON.parse(localStorage.getItem('freshAddresses')) || [];
    setAddresses(savedAddresses);
  };

  const loadUserData = () => {
    const user = JSON.parse(localStorage.getItem('freshUser')) || {};
    const mobile = localStorage.getItem('userMobile');
    setUserData({ ...user, mobile: mobile || user.mobile });
  };

  const loadUserMobile = () => {
    const mobile = localStorage.getItem('userMobile');
    if (mobile) {
      setUserMobile(mobile);
      setNewAddress(prev => ({ ...prev, phone: mobile }));
    }
  };

  const showValidationError = (message) => {
    toast.error(message, {
      position: "top-right",
      autoClose: 3000,
      icon: "⚠️",
      style: { borderRadius: '12px' }
    });
  };

  const validateForm = (address, isEdit = false) => {
    if (!address.name.trim()) {
      showValidationError('Please enter your full name');
      return false;
    }
    if (!address.line1.trim()) {
      showValidationError('Please enter address line 1');
      return false;
    }
    if (!address.area) {
      showValidationError('Please select area/locality');
      return false;
    }
    if (!address.city) {
      showValidationError('Please select city');
      return false;
    }
    if (!address.pincode || !/^\d{6}$/.test(address.pincode)) {
      showValidationError('Please enter a valid 6-digit pincode');
      return false;
    }
    if (!address.phone || !/^\d{10}$/.test(address.phone)) {
      showValidationError('Please enter a valid 10-digit mobile number');
      return false;
    }
    return true;
  };

  const handleSaveAddress = async () => {
    if (!validateForm(newAddress)) return;

    setIsLoading(true);
    
    setTimeout(() => {
      const address = {
        ...newAddress,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        isDefault: addresses.length === 0,
        lat: currentLocation.lat,
        lng: currentLocation.lng
      };

      const updatedAddresses = [...addresses, address];
      localStorage.setItem('freshAddresses', JSON.stringify(updatedAddresses));
      setAddresses(updatedAddresses);
      setShowAddModal(false);
      resetForm();
      
      Swal.fire({
        title: 'Success!',
        text: 'Address saved successfully!',
        icon: 'success',
        confirmButtonColor: '#10b981',
        timer: 2000,
        showConfirmButton: false,
        background: '#ffffff',
        customClass: {
          popup: 'rounded-2xl'
        }
      });
      
      setIsLoading(false);
    }, 500);
  };

  const handleEditAddress = async () => {
    if (!validateForm(editingAddress, true)) return;

    setIsLoading(true);
    
    setTimeout(() => {
      const updatedAddresses = addresses.map(addr =>
        addr.id === editingAddress.id 
          ? { ...editingAddress, lat: editCurrentLocation.lat, lng: editCurrentLocation.lng }
          : addr
      );
      
      localStorage.setItem('freshAddresses', JSON.stringify(updatedAddresses));
      setAddresses(updatedAddresses);
      setShowEditModal(false);
      setEditingAddress(null);
      
      Swal.fire({
        title: 'Updated!',
        text: 'Address updated successfully!',
        icon: 'success',
        confirmButtonColor: '#10b981',
        timer: 2000,
        showConfirmButton: false,
        background: '#ffffff',
        customClass: {
          popup: 'rounded-2xl'
        }
      });
      
      setIsLoading(false);
    }, 500);
  };

  const handleDeleteAddress = (id, addressName) => {
    Swal.fire({
      title: 'Delete Address?',
      html: `Are you sure you want to delete <strong>${addressName}</strong>?<br>This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      background: '#ffffff',
      customClass: {
        popup: 'rounded-2xl'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedAddresses = addresses.filter(addr => addr.id !== id);
        localStorage.setItem('freshAddresses', JSON.stringify(updatedAddresses));
        setAddresses(updatedAddresses);
        
        Swal.fire({
          title: 'Deleted!',
          text: 'Address has been deleted.',
          icon: 'success',
          confirmButtonColor: '#10b981',
          timer: 1500,
          showConfirmButton: false,
          background: '#ffffff',
          customClass: {
            popup: 'rounded-2xl'
          }
        });
      }
    });
  };

  const setDefaultAddress = (id, addressName) => {
    Swal.fire({
      title: 'Set as Default?',
      text: `Make ${addressName} your default delivery address?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, set as default',
      cancelButtonText: 'Cancel',
      background: '#ffffff',
      customClass: {
        popup: 'rounded-2xl'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedAddresses = addresses.map(addr => ({
          ...addr,
          isDefault: addr.id === id
        }));
        
        localStorage.setItem('freshAddresses', JSON.stringify(updatedAddresses));
        setAddresses(updatedAddresses);
        
        toast.success('Default address updated!', {
          position: "top-right",
          autoClose: 2000,
          icon: "📍",
          style: { borderRadius: '12px', background: '#f0fdf4', color: '#166534' }
        });
      }
    });
  };

  const resetForm = () => {
    setNewAddress({
      name: '',
      line1: '',
      line2: '',
      area: '',
      city: '',
      state: '',
      pincode: '',
      phone: userMobile,
      alternatePhone: '',
      addressType: 'home'
    });
    
    if (mapInstance && markerInstance) {
      mapInstance.setView([21.1458, 79.0882], 14);
      markerInstance.setLatLng([21.1458, 79.0882]);
    }
    setCurrentLocation({ lat: 21.1458, lng: 79.0882 });
  };

  const openEditModal = (address) => {
    setEditingAddress({ ...address });
    setEditCurrentLocation({ 
      lat: address.lat || 21.1458, 
      lng: address.lng || 79.0882 
    });
    setShowEditModal(true);
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, logout',
      cancelButtonText: 'Cancel',
      background: '#ffffff',
      customClass: {
        popup: 'rounded-2xl'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('freshUser');
        localStorage.removeItem('userMobile');
        window.dispatchEvent(new Event('loginStatusChanged'));
        navigate('/');
        
        toast.info('You have been logged out', {
          position: "top-right",
          autoClose: 2000,
          icon: "👋",
          style: { borderRadius: '12px' }
        });
      }
    });
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 300 }
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      transition: { duration: 0.2 }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  // Professional Location Button Component (with original green color)
  const ProfessionalLocationButton = ({ onLocationDetect }) => (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onLocationDetect}
      disabled={isDetectingLocation}
      className="w-full relative overflow-hidden bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-70"
    >
      <div className="flex items-center justify-center gap-3">
        {isDetectingLocation ? (
          <>
            <div className="relative">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
            </div>
            <div className="flex flex-col items-start">
              <span className="font-medium">Detecting location...</span>
              <div className="w-32 h-1 bg-white/20 rounded-full mt-1 overflow-hidden">
                <motion.div 
                  className="h-full bg-white rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${detectionProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </>
        ) : locationStatus === 'success' ? (
          <>
            <i className="fa-solid fa-check-circle text-xl"></i>
            <span className="font-medium">Location Detected!</span>
          </>
        ) : locationStatus === 'error' ? (
          <>
            <i className="fa-solid fa-location-crosshairs text-xl"></i>
            <span className="font-medium">Try Again</span>
          </>
        ) : (
          <>
            <i className="fa-solid fa-location-dot text-xl"></i>
            <span className="font-medium">📍 Use my current location</span>
            <i className="fa-solid fa-chevron-right text-sm opacity-75"></i>
          </>
        )}
      </div>
    </motion.button>
  );

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      
      <style>
        {`
          .custom-marker {
            background: transparent;
            border: none;
          }
          /* Hide Leaflet attribution completely */
          .leaflet-control-attribution {
            display: none !important;
          }
          .leaflet-bottom.leaflet-right {
            display: none !important;
          }
          input:focus, select:focus, textarea:focus {
            outline: none;
          }
          ::-webkit-scrollbar {
            width: 6px;
          }
          ::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          ::-webkit-scrollbar-thumb {
            background: #10b981;
            border-radius: 10px;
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
        style={{ zIndex: 99999 }}
        toastStyle={{ borderRadius: '12px' }}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100" style={{ fontFamily: "'Inter', sans-serif" }}>
        {/* Desktop Layout */}
        <div className="hidden lg:flex max-w-7xl mx-auto px-4 py-8 gap-6">
          <LeftSidebar userData={userData} onLogout={handleLogout} />

          <div className="flex-1"> 
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Address Book
                  </h1>
                  <p className="text-gray-500 mt-1" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 400 }}>Manage your delivery addresses</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAddModal(true)}
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                >
                  <i className="fa-solid fa-plus"></i>
                  Add New Address
                </motion.button>
              </div>
            </motion.div>
 
            {addresses.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl shadow-xl p-16 text-center"
              >
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-green-50 to-green-100 rounded-full flex items-center justify-center mb-6">
                    <i className="fa-solid fa-location-dot text-5xl text-green-500"></i>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-700 mb-2" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>No Addresses Yet</h3>
                  <p className="text-gray-500 mb-8 max-w-md" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Add your first delivery address to start shopping and get your orders delivered smoothly.
                  </p>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
                    style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                  >
                    <i className="fa-solid fa-plus"></i>
                    Add Your First Address
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {addresses.map((address, index) => (
                  <motion.div
                    key={address.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -2, boxShadow: '0 20px 25px -12px rgba(0,0,0,0.1)' }}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
                    onMouseEnter={() => setSelectedAddressId(address.id)}
                    onMouseLeave={() => setSelectedAddressId(null)}
                  >
                    <div className="p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-lg" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                              {address.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold text-gray-800 text-base" style={{ fontFamily: "'Poppins', sans-serif', fontWeight: 700" }}>{address.name}</h3>
                              {address.isDefault && (
                                <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-2 py-0.5 rounded-md text-xs font-semibold shadow-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                  <i className="fa-solid fa-check-circle mr-1"></i> Default
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 flex-wrap" style={{ fontFamily: "'Inter', sans-serif" }}>
                              <span>{address.line1}</span>
                              {address.line2 && <span>, {address.line2}</span>}
                              {address.area && <span>, {address.area}</span>}
                              <span>, {address.city}</span>
                              {address.state && <span>, {address.state}</span>}
                              <span>- {address.pincode}</span>
                              <span className="mx-1">•</span>
                              <span><i className="fa-solid fa-phone text-green-500 text-xs mr-1"></i>+91 {address.phone}</span>
                              {address.alternatePhone && (
                                <>
                                  <span className="mx-1">•</span>
                                  <span><i className="fa-solid fa-phone text-green-500 text-xs mr-1"></i>+91 {address.alternatePhone}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          {!address.isDefault && (
                            <button
                              onClick={() => setDefaultAddress(address.id, address.name)}
                              className="text-sm text-green-600 hover:text-green-700 hover:bg-green-50 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                              style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                            >
                              <i className="fa-regular fa-star mr-1"></i>
                              Default
                            </button>
                          )}
                          <button
                            onClick={() => openEditModal(address)}
                            className="text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                          >
                            <i className="fa-regular fa-pen-to-square mr-1"></i>
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteAddress(address.id, address.name)}
                            className="text-sm text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                          >
                            <i className="fa-regular fa-trash-can mr-1"></i>
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile view*/}
        <div className="lg:hidden px-4 py-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: "'Playfair Display', serif" }}>Address Book</h1>
              <p className="text-gray-500 text-sm mt-1" style={{ fontFamily: "'Poppins', sans-serif" }}>Manage delivery addresses</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-md"
              style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
            >
              <i className="fa-solid fa-plus text-sm"></i>
              Add
            </button>
          </div>

          {addresses.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <i className="fa-solid fa-location-dot text-4xl text-gray-400 mb-3"></i>
              <h3 className="text-lg font-semibold text-gray-700 mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>No Addresses</h3>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-green-600 text-white px-6 py-2 rounded-lg mt-2"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Add New Address
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {addresses.map((address) => (
                <div key={address.id} className="bg-white rounded-xl shadow-sm p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <h3 className="font-semibold text-gray-800" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>{address.name}</h3>
                        {address.isDefault && (
                          <span className="text-xs text-green-600" style={{ fontFamily: "'Inter', sans-serif" }}>• Default</span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600 space-y-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                        <p className="flex flex-wrap gap-1">
                          <span>{address.line1}</span>
                          {address.line2 && <span>, {address.line2}</span>}
                          {address.area && <span>, {address.area}</span>}
                          <span>, {address.city}</span>
                          <span>- {address.pincode}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <i className="fa-solid fa-phone text-green-500 text-xs"></i>
                          +91 {address.phone}
                        </p>
                        {address.alternatePhone && (
                          <p className="flex items-center gap-2">
                            <i className="fa-solid fa-phone text-green-500 text-xs"></i>
                            +91 {address.alternatePhone}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      <button onClick={() => openEditModal(address)} className="text-blue-600 p-2">
                        <i className="fa-regular fa-pen-to-square"></i>
                      </button>
                      <button onClick={() => handleDeleteAddress(address.id, address.name)} className="text-red-600 p-2">
                        <i className="fa-regular fa-trash-can"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
 
        <AnimatePresence>
          {showAddModal && (
            <>
              <motion.div
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[10000]"
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
              />
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-2xl w-[90%] max-w-md z-[10001] max-h-[90vh] overflow-y-auto"
              >
                <div className="sticky top-0 bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 rounded-t-3xl z-10">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Add New Address</h3>
                    <button
                      onClick={() => {
                        setShowAddModal(false);
                        resetForm();
                      }}
                      className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition"
                    >
                      <i className="fa-solid fa-xmark text-white"></i>
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  {/* Professional Location Button */}
                  <ProfessionalLocationButton onLocationDetect={() => detectCurrentLocation(false)} />

                  {/* Map */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}>
                      <i className="fa-solid fa-map-pin text-green-500 mr-1"></i> Pin Your Location on Map
                    </label>
                    <div 
                      ref={mapContainerRef} 
                      className="w-full h-56 rounded-xl overflow-hidden border border-gray-200"
                    />
                  </div>
 
                  <div className="flex gap-3">
                    {['home', 'work', 'other'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setNewAddress({ ...newAddress, addressType: type })}
                        className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                          newAddress.addressType === type
                            ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-md'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <i className={`fa-solid ${
                          type === 'home' ? 'fa-house' : type === 'work' ? 'fa-briefcase' : 'fa-location-dot'
                        } mr-2 text-xs`}></i>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>

                  {/* Form */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter full name"
                      value={newAddress.name}
                      onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      Address Line 1 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="House number, street name"
                      value={newAddress.line1}
                      onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      Address Line 2
                    </label>
                    <input
                      type="text"
                      placeholder="Apartment, suite, etc. (optional)"
                      value={newAddress.line2}
                      onChange={(e) => setNewAddress({ ...newAddress, line2: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        State <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={newAddress.state}
                        onChange={(e) => setNewAddress({
                          ...newAddress,
                          state: e.target.value,
                          city: "",
                          area: ""
                        })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        <option value="">Select State</option>
                        {states.map((state, index) => (
                          <option key={index} value={state}>{state}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        City <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={newAddress.city}
                        onChange={(e) => setNewAddress({
                          ...newAddress,
                          city: e.target.value,
                          area: ""
                        })}
                        disabled={!newAddress.state}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed bg-gray-50"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        <option value="">{newAddress.state ? 'Select City' : 'Select state first'}</option>
                        {newAddress.state && cities[newAddress.state]?.map((city, index) => (
                          <option key={index} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      Area / Locality <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={newAddress.area}
                      onChange={(e) => setNewAddress({ ...newAddress, area: e.target.value })}
                      disabled={!newAddress.city}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition disabled:bg-gray-100 disabled:cursor-not-allowed bg-gray-50"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      <option value="">{newAddress.city ? 'Select Area' : 'Select city first'}</option>
                      {newAddress.city && areas[newAddress.city]?.map((area, index) => (
                        <option key={index} value={area}>{area}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        Pincode <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="6-digit pincode"
                        maxLength="6"
                        value={newAddress.pincode}
                        onChange={(e) => setNewAddress({
                          ...newAddress,
                          pincode: e.target.value.replace(/\D/g, '')
                        })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="10-digit mobile"
                        maxLength="10"
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress({
                          ...newAddress,
                          phone: e.target.value.replace(/\D/g, '')
                        })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      Alternate Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="Alternate number (optional)"
                      maxLength="10"
                      value={newAddress.alternatePhone}
                      onChange={(e) => setNewAddress({
                        ...newAddress,
                        alternatePhone: e.target.value.replace(/\D/g, '')
                      })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-gray-50"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleSaveAddress}
                      disabled={isLoading}
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                      style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
                    >
                      {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : 'Save Address'}
                    </button>
                    <button
                      onClick={() => {
                        setShowAddModal(false);
                        resetForm();
                      }}
                      className="flex-1 border border-gray-200 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
 
        <AnimatePresence>
          {showEditModal && editingAddress && (
            <>
              <motion.div
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[10000]"
                onClick={() => {
                  setShowEditModal(false);
                  setEditingAddress(null);
                }}
              />
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-2xl w-[90%] max-w-md z-[10001] max-h-[90vh] overflow-y-auto"
              >
                <div className="sticky top-0 bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 rounded-t-3xl">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Edit Address</h3>
                    <button
                      onClick={() => {
                        setShowEditModal(false);
                        setEditingAddress(null);
                      }}
                      className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition"
                    >
                      <i className="fa-solid fa-xmark text-white"></i>
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <ProfessionalLocationButton onLocationDetect={() => detectCurrentLocation(true)} />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <i className="fa-solid fa-map-pin text-green-500 mr-1"></i> Pin Your Location on Map
                    </label>
                    <div ref={editMapContainerRef} className="w-full h-56 rounded-xl overflow-hidden border border-gray-200" />
                  </div>

                  <div className="flex gap-3">
                    {['home', 'work', 'other'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setEditingAddress({ ...editingAddress, addressType: type })}
                        className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                          editingAddress.addressType === type
                            ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-md'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <i className={`fa-solid ${
                          type === 'home' ? 'fa-house' : type === 'work' ? 'fa-briefcase' : 'fa-location-dot'
                        } mr-2 text-xs`}></i>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={editingAddress.name}
                      onChange={(e) => setEditingAddress({ ...editingAddress, name: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-gray-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1 *</label>
                    <input
                      type="text"
                      value={editingAddress.line1}
                      onChange={(e) => setEditingAddress({ ...editingAddress, line1: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-gray-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 2</label>
                    <input
                      type="text"
                      value={editingAddress.line2 || ''}
                      onChange={(e) => setEditingAddress({ ...editingAddress, line2: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-gray-50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                      <select
                        value={editingAddress.state}
                        onChange={(e) => setEditingAddress({
                          ...editingAddress,
                          state: e.target.value,
                          city: "",
                          area: ""
                        })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-gray-50"
                      >
                        <option value="">Select State</option>
                        {states.map((state, index) => (
                          <option key={index} value={state}>{state}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                      <select
                        value={editingAddress.city}
                        onChange={(e) => setEditingAddress({
                          ...editingAddress,
                          city: e.target.value,
                          area: ""
                        })}
                        disabled={!editingAddress.state}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none disabled:bg-gray-100 bg-gray-50"
                      >
                        <option value="">{editingAddress.state ? 'Select City' : 'Select state first'}</option>
                        {editingAddress.state && cities[editingAddress.state]?.map((city, index) => (
                          <option key={index} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Area / Locality *</label>
                    <select
                      value={editingAddress.area}
                      onChange={(e) => setEditingAddress({ ...editingAddress, area: e.target.value })}
                      disabled={!editingAddress.city}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none disabled:bg-gray-100 bg-gray-50"
                    >
                      <option value="">{editingAddress.city ? 'Select Area' : 'Select city first'}</option>
                      {editingAddress.city && areas[editingAddress.city]?.map((area, index) => (
                        <option key={index} value={area}>{area}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Pincode *</label>
                      <input
                        type="text"
                        maxLength="6"
                        value={editingAddress.pincode}
                        onChange={(e) => setEditingAddress({
                          ...editingAddress,
                          pincode: e.target.value.replace(/\D/g, '')
                        })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-gray-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                      <input
                        type="tel"
                        maxLength="10"
                        value={editingAddress.phone}
                        onChange={(e) => setEditingAddress({
                          ...editingAddress,
                          phone: e.target.value.replace(/\D/g, '')
                        })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-gray-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Alternate Phone</label>
                    <input
                      type="tel"
                      maxLength="10"
                      value={editingAddress.alternatePhone || ''}
                      onChange={(e) => setEditingAddress({
                        ...editingAddress,
                        alternatePhone: e.target.value.replace(/\D/g, '')
                      })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-gray-50"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleEditAddress}
                      disabled={isLoading}
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                    >
                      {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : 'Update Address'}
                    </button>
                    <button
                      onClick={() => {
                        setShowEditModal(false);
                        setEditingAddress(null);
                      }}
                      className="flex-1 border border-gray-200 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default AddressBook;