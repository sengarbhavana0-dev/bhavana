// utils/deliveredOrdersHelper.js

// Category display names and delivery charges
export const categoryConfig = {
  fish: { name: 'FISH', deliveryCharge: 60, icon: 'fa-solid fa-fish', vendor: 'Fish Express', color: 'blue' },
  chicken: { name: 'CHICKEN', deliveryCharge: 60, icon: 'fa-solid fa-drumstick-bite', vendor: 'Chicken Delivery', color: 'orange' },
  mutton: { name: 'MUTTON', deliveryCharge: 60, icon: 'fa-solid fa-cow', vendor: 'Mutton Masters', color: 'red' },
  eggs: { name: 'EGGS', deliveryCharge: 60, icon: 'fa-solid fa-egg', vendor: 'Eggs Fresh', color: 'yellow' },
  marinades: { name: 'MARINADES', deliveryCharge: 60, icon: 'fa-solid fa-utensils', vendor: 'Marinades Pro', color: 'purple' },
  ready_to_eat: { name: 'READY TO EAT', deliveryCharge: 60, icon: 'fa-solid fa-bowl-food', vendor: 'Quick Meals', color: 'green' },
  other: { name: 'OTHER ITEMS', deliveryCharge: 60, icon: 'fa-solid fa-box', vendor: 'Express Delivery', color: 'gray' }
};

// Fake products for generating delivered orders
const fakeProducts = [
  { name: 'Fresh Chicken (Boneless)', price: 350, weight: '500 Gm', category: 'chicken', image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=100&h=100&fit=crop' },
  { name: 'Premium Mutton Curry Cut', price: 650, weight: '500 Gm', category: 'mutton', image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=100&h=100&fit=crop' },
  { name: 'Fresh Pomfret Fish', price: 450, weight: '500 Gm', category: 'fish', image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=100&h=100&fit=crop' },
  { name: 'Organic Eggs (6 pcs)', price: 60, weight: '6 pcs', category: 'eggs', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=100&h=100&fit=crop' },
  { name: 'Tandoori Marinade', price: 120, weight: '200 Gm', category: 'marinades', image: 'https://images.unsplash.com/photo-1569058242567-5e51d4ecf4fe?w=100&h=100&fit=crop' },
  { name: 'Ready to Eat Biryani', price: 250, weight: '400 Gm', category: 'ready_to_eat', image: 'https://images.unsplash.com/photo-1563379091339-03b21ed4a610?w=100&h=100&fit=crop' }
];

/**
 * Generate fake delivered orders for a user
 * @param {Array} userOrders - Existing user orders
 * @param {number} count - Number of fake orders to generate (default: 3)
 * @returns {Array} Array of fake delivered orders
 */
export const generateFakeDeliveredOrders = (userOrders, count = 3) => {
  const fakeOrders = [];
  const today = new Date();
  
  for (let i = 1; i <= count; i++) {
    const deliveryDate = new Date();
    deliveryDate.setDate(today.getDate() - (i * 3));
    
    const randomItems = [];
    const numItems = Math.floor(Math.random() * 3) + 2;
    
    for (let j = 0; j < numItems; j++) {
      const randomProduct = fakeProducts[Math.floor(Math.random() * fakeProducts.length)];
      const quantity = Math.floor(Math.random() * 3) + 1;
      
      randomItems.push({
        id: `fake_${i}_${j}_${Date.now()}`,
        name: randomProduct.name,
        price: randomProduct.price,
        quantity: quantity,
        image: randomProduct.image,
        category: randomProduct.category,
        weight: randomProduct.weight,
        itemTotal: randomProduct.price * quantity
      });
    }
    
    const subtotal = randomItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryCharge = subtotal >= 2000 ? 0 : 60;
    const total = subtotal + deliveryCharge;
    
    fakeOrders.push({
      id: `fake_delivered_${Date.now()}_${i}_${Math.random()}`,
      orderId: `FRD${Math.floor(Math.random() * 100000)}-${new Date().getTime().toString().slice(-6)}`,
      orderDate: deliveryDate.toISOString(),
      deliveryDate: deliveryDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      area: 'Andheri East',
      total: total,
      subtotal: subtotal,
      paymentMode: 'COD',
      status: 'delivered',
      items: randomItems,
      shippingAddress: '123, Sample Address, Andheri East, Mumbai - 400069',
      landmark: 'Near Metro Station',
      pincode: '400069',
      city: 'Mumbai',
      state: 'Maharashtra',
      userMobile: null,
      deliveryTimeSlot: '10:00 AM To 12:00 PM',
      estimatedDelivery: deliveryDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
      tracking: {
        currentStatus: 'delivered',
        estimatedDelivery: deliveryDate.toISOString(),
        updates: [
          { status: 'order_placed', date: deliveryDate.toISOString(), description: 'Order has been placed successfully' },
          { status: 'processing', date: deliveryDate.toISOString(), description: 'Order is being processed' },
          { status: 'shipped', date: new Date(deliveryDate.getTime() - 86400000).toISOString(), description: 'Order has been shipped' },
          { status: 'delivered', date: deliveryDate.toISOString(), description: 'Order has been delivered successfully' }
        ]
      },
      reviewSubmitted: i === 1 ? true : false,
      rating: i === 1 ? 4 : null,
      reviewText: i === 1 ? 'Great quality products! Will order again.' : null
    });
  }
  
  return fakeOrders;
};

/**
 * Merge real orders with fake delivered orders
 */
export const mergeOrdersWithFakeDelivered = (userOrders, userMobile) => {
  const fakeDeliveredOrders = generateFakeDeliveredOrders(userOrders);
  
  fakeDeliveredOrders.forEach(order => {
    order.userMobile = userMobile;
  });
  
  const mergedOrders = [...userOrders, ...fakeDeliveredOrders];
  const sortedOrders = mergedOrders.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
  
  return sortedOrders;
};

/**
 * FORCED VERSION - Always adds 3 delivered orders
 */
export const initializeFakeOrdersForUser = (userMobile) => {
  if (!userMobile) {
    console.log('❌ No userMobile provided');
    return;
  }
  
  console.log('🚀 FORCE initializing fake orders for user:', userMobile);
  
  // Get existing orders
  let existingOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
  
  // Remove any existing fake orders for THIS USER
  const cleanedOrders = existingOrders.filter(order => {
    return !(order.userMobile === userMobile && 
      (order.id?.toString().includes('fake_delivered') || 
       order.id?.toString().includes('test_delivered')));
  });
  
  console.log(`📊 Removed old fake orders. Remaining orders: ${cleanedOrders.length}`);
  
  // Create 3 new delivered orders
  const fakeOrders = [];
  const today = new Date();
  
  for (let i = 1; i <= 3; i++) {
    const deliveryDate = new Date();
    deliveryDate.setDate(today.getDate() - (i * 3));
    
    fakeOrders.push({
      id: `fake_delivered_${Date.now()}_${i}_${Math.random()}`,
      orderId: `FRD${Math.floor(Math.random() * 10000)}-${String(i).padStart(2, '0')}`,
      orderDate: deliveryDate.toISOString(),
      deliveryDate: deliveryDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      total: 450 + (i * 50),
      subtotal: 400 + (i * 50),
      paymentMode: 'COD',
      status: 'delivered',
      items: [
        { 
          name: i === 1 ? 'Fresh Chicken (Boneless)' : i === 2 ? 'Premium Mutton Curry Cut' : 'Fresh Pomfret Fish', 
          price: i === 1 ? 350 : i === 2 ? 650 : 450, 
          quantity: 1,
          category: i === 1 ? 'chicken' : i === 2 ? 'mutton' : 'fish',
          image: i === 1 ? 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=100&h=100&fit=crop' : i === 2 ? 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=100&h=100&fit=crop' : 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=100&h=100&fit=crop'
        },
        { 
          name: 'Organic Eggs (6 pcs)', 
          price: 60, 
          quantity: 1,
          category: 'eggs',
          image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=100&h=100&fit=crop'
        }
      ],
      userMobile: userMobile,
      shippingAddress: '123, Sample Address, Andheri East, Mumbai - 400069',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400069',
      deliveryTimeSlot: '10:00 AM To 12:00 PM'
    });
  }
  
  // Save to localStorage
  const allOrders = [...cleanedOrders, ...fakeOrders];
  localStorage.setItem('freshOrders', JSON.stringify(allOrders));
  
  console.log(`✅ FORCE ADDED ${fakeOrders.length} delivered orders for user: ${userMobile}`);
  console.log(`📊 Total orders now: ${allOrders.length}`);
  
  // Dispatch multiple events to ensure UI updates
  window.dispatchEvent(new Event('orderUpdated'));
  window.dispatchEvent(new Event('loginStatusChanged'));
  
  // Force storage event
  const storageEvent = new StorageEvent('storage', {
    key: 'freshOrders',
    newValue: JSON.stringify(allOrders),
    oldValue: JSON.stringify(existingOrders),
    storageArea: localStorage
  });
  window.dispatchEvent(storageEvent);
  
  // Second event after delay
  setTimeout(() => {
    window.dispatchEvent(new Event('orderUpdated'));
    console.log('🔄 Second orderUpdated event dispatched');
  }, 100);
  
  return fakeOrders.length;
};

/**
 * Get product image based on item name
 */
export const getProductImage = (item) => {
  if (item.image) return item.image;
  const name = item.name.toLowerCase();
  if (name.includes('prawn') || name.includes('fish')) {
    return 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=100&h=100&fit=crop';
  } else if (name.includes('chicken')) {
    return 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=100&h=100&fit=crop';
  } else if (name.includes('mutton')) {
    return 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=100&h=100&fit=crop';
  } else if (name.includes('egg')) {
    return 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=100&h=100&fit=crop';
  }
  return 'https://via.placeholder.com/80?text=Product';
};

/**
 * Generate sub-order ID for category
 */
export const generateSubOrderId = (category, mainOrderId) => {
  const categoryCode = {
    fish: 'F',
    chicken: 'C',
    mutton: 'M',
    eggs: 'E',
    marinades: 'MR',
    ready_to_eat: 'RE',
    other: 'O'
  };
  const code = categoryCode[category] || 'O';
  const randomNum = Math.floor(Math.random() * 100);
  return `${mainOrderId}-${code}${randomNum.toString().padStart(2, '0')}`;
};

/**
 * Get order counts for dashboard/sidebar
 */
export const getUserOrderCounts = (userMobile) => {
  const allOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
  const userOrders = allOrders.filter(order => order.userMobile === userMobile);
  
  const counts = {
    all: userOrders.length,
    processing: userOrders.filter(order => order.status === 'processing').length,
    delivered: userOrders.filter(order => order.status === 'delivered').length,
    cancelled: userOrders.filter(order => order.status === 'cancelled').length
  };
  
  console.log('📊 Order counts for user:', userMobile, counts);
  return counts;
};

/**
 * Refresh orders for a user
 */
export const refreshUserOrders = (userMobile) => {
  if (!userMobile) return;
  
  const allOrders = JSON.parse(localStorage.getItem('freshOrders')) || [];
  const userRealOrders = allOrders.filter(order => 
    order.userMobile === userMobile && 
    !order.id?.toString().includes('fake_delivered')
  );
  
  const mergedOrders = mergeOrdersWithFakeDelivered(userRealOrders, userMobile);
  
  const otherUsersOrders = allOrders.filter(order => order.userMobile !== userMobile);
  const finalOrders = [...otherUsersOrders, ...mergedOrders];
  
  localStorage.setItem('freshOrders', JSON.stringify(finalOrders));
  window.dispatchEvent(new Event('orderUpdated'));
  
  console.log(`🔄 Refreshed orders for user: ${userMobile}`);
  return finalOrders;
};

/**
 * Get total order count for a user
 */
export const getUserTotalOrderCount = (userMobile) => {
  const counts = getUserOrderCounts(userMobile);
  return counts.all;
};

/**
 * Get delivered order count for a user
 */
export const getUserDeliveredOrderCount = (userMobile) => {
  const counts = getUserOrderCounts(userMobile);
  return counts.delivered;
};

/**
 * Get processing order count for a user
 */
export const getUserProcessingOrderCount = (userMobile) => {
  const counts = getUserOrderCounts(userMobile);
  return counts.processing;
};

/**
 * Get cancelled order count for a user
 */
export const getUserCancelledOrderCount = (userMobile) => {
  const counts = getUserOrderCounts(userMobile);
  return counts.cancelled;
};