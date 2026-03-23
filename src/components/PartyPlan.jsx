import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CitiesAndSearches from './CitiesAndSearches';

const PartyPlan = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedQuantity, setSelectedQuantity] = useState('');
  const [customQuantity, setCustomQuantity] = useState('');
  const [showCustomQuantity, setShowCustomQuantity] = useState(false);
  const [items, setItems] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [products, setProducts] = useState({
    chicken: ['Chicken Curry Cut', 'Chicken Boneless', 'Chicken Breast', 'Chicken Lollipop', 'Chicken Drumstick'],
    mutton: ['Mutton Curry Cut', 'Mutton Boneless', 'Mutton Chops', 'Mutton Keema', 'Mutton Biryani Cut'],
    fish: ['Rohu', 'Catla', 'Pomfret', 'Tilapia', 'Prawns', 'Salmon']
  });

  // Update products when category changes
  useEffect(() => {
    if (selectedCategory && products[selectedCategory]) {
      setSelectedProduct('');
    }
  }, [selectedCategory]);

  // Handle quantity selection
  const handleQuantityChange = (e) => {
    const value = e.target.value;
    setSelectedQuantity(value);
    if (value === 'custom') {
      setShowCustomQuantity(true);
    } else {
      setShowCustomQuantity(false);
      setCustomQuantity('');
    }
  };

  // Add or update item
  const addItem = () => {
    if (!selectedCategory || !selectedProduct) {
      alert('Please select category and product');
      return;
    }

    let quantity = selectedQuantity;
    if (selectedQuantity === 'custom') {
      if (!customQuantity || parseFloat(customQuantity) < 5.1) {
        alert('Please enter quantity greater than 5 kg');
        return;
      }
      quantity = `${customQuantity} Kg`;
    } else if (!selectedQuantity) {
      alert('Please select quantity');
      return;
    }

    const newItem = {
      category: selectedCategory,
      product: selectedProduct,
      quantity: quantity,
      id: Date.now()
    };

    if (editIndex !== null) {
      // Update existing item
      const updatedItems = [...items];
      updatedItems[editIndex] = newItem;
      setItems(updatedItems);
      setEditIndex(null);
      document.getElementById('editModeIndicator')?.classList.add('hidden');
    } else {
      // Add new item
      setItems([...items, newItem]);
    }

    // Reset form
    setSelectedCategory('');
    setSelectedProduct('');
    setSelectedQuantity('');
    setCustomQuantity('');
    setShowCustomQuantity(false);
  };

  // Edit item
  const editItem = (index) => {
    const item = items[index];
    setSelectedCategory(item.category);
    setSelectedProduct(item.product);
    const quantityValue = item.quantity.replace(' Kg', '');
    if (quantityValue.includes('.')) {
      setSelectedQuantity('custom');
      setShowCustomQuantity(true);
      setCustomQuantity(quantityValue);
    } else {
      setSelectedQuantity(`${quantityValue} Kg`);
      setShowCustomQuantity(false);
      setCustomQuantity('');
    }
    setEditIndex(index);
    document.getElementById('editModeIndicator')?.classList.remove('hidden');
  };

  // Remove item
  const removeItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
    if (editIndex === index) {
      setEditIndex(null);
      setSelectedCategory('');
      setSelectedProduct('');
      setSelectedQuantity('');
      setCustomQuantity('');
      setShowCustomQuantity(false);
      document.getElementById('editModeIndicator')?.classList.add('hidden');
    }
  };

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 }
    },
    exit: {
      opacity: 0,
      x: 20,
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-white text-gray-900 font-[Inter] min-h-screen"
    >
      {/* Party Plan Container */}
      <motion.div variants={itemVariants} className="bg-black text-white m-6 p-6 rounded-lg">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-3xl font-semibold mb-6"
        >
          Party Plan
        </motion.h1>

        <motion.div variants={itemVariants} className="border border-gray-600 p-6 rounded-lg">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-3 py-1 text-lg mb-4 border border-gray-600 rounded"
          >
            Select Product
          </motion.h2>

          <div className="flex flex-wrap gap-4 items-center">
            {/* Category Select */}
            <motion.select
              whileHover={{ scale: 1.02 }}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-black text-white border border-gray-500 px-4 py-2 rounded cursor-pointer focus:outline-none focus:border-red-500 transition-colors"
            >
              <option value="">Select Category</option>
              <option value="chicken">Chicken</option>
              <option value="mutton">Mutton</option>
              <option value="fish">Fish</option>
            </motion.select>

            {/* Product Select */}
            <motion.select
              whileHover={{ scale: 1.02 }}
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              disabled={!selectedCategory}
              className={`bg-black text-white border border-gray-500 px-4 py-2 rounded cursor-pointer focus:outline-none focus:border-red-500 transition-colors ${
                !selectedCategory ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <option value="">Select Product</option>
              {selectedCategory && products[selectedCategory]?.map((product, index) => (
                <option key={index} value={product}>{product}</option>
              ))}
            </motion.select>

            {/* Quantity Select */}
            <motion.select
              whileHover={{ scale: 1.02 }}
              value={selectedQuantity}
              onChange={handleQuantityChange}
              className="bg-black text-white border border-gray-500 px-4 py-2 rounded cursor-pointer focus:outline-none focus:border-red-500 transition-colors"
            >
              <option value="">Select Quantity (in Kg)</option>
              <option value="1 Kg">1 Kg</option>
              <option value="2 Kg">2 Kg</option>
              <option value="5 Kg">5 Kg</option>
              <option value="custom">5+ Kg (Custom)</option>
            </motion.select>

            {/* Custom Quantity Input */}
            <AnimatePresence>
              {showCustomQuantity && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full mt-2"
                >
                  <input
                    type="number"
                    id="customQuantity"
                    min="5.1"
                    step="0.1"
                    value={customQuantity}
                    onChange={(e) => setCustomQuantity(e.target.value)}
                    placeholder="Enter quantity (min 5.1 kg)"
                    className="bg-black text-white border border-gray-500 px-4 py-2 rounded w-full md:w-64 focus:outline-none focus:border-red-500"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Add/Update Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={addItem}
              className="bg-red-500 px-5 py-2 rounded hover:bg-red-600 transition-colors"
            >
              {editIndex !== null ? 'Update' : 'Add'}
            </motion.button>

            {/* Edit Mode Indicator */}
            {editIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-yellow-400 mt-2 w-full"
              >
                Editing item...
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Added Products List */}
        <motion.div variants={itemVariants} className="mt-6">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block px-3 py-1 text-lg mb-4 border border-gray-600 rounded"
          >
            Added Products ({items.length})
          </motion.h2>
          
          <div id="list">
            {items.length === 0 ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-gray-400 text-center py-8"
              >
                No products added yet. Add your party items above.
              </motion.p>
            ) : (
              <motion.div className="space-y-3">
                <AnimatePresence>
                  {items.map((item, index) => (
                    <motion.div
                      key={item.id}
                      variants={listItemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      className="flex justify-between items-center bg-gray-900 p-4 rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex-1">
                        <span className="font-semibold capitalize">{item.category}</span>
                        <span className="mx-2">•</span>
                        <span>{item.product}</span>
                        <span className="mx-2">•</span>
                        <span className="text-gray-400">{item.quantity}</span>
                      </div>
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => editItem(index)}
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <i className="fa-solid fa-pen"></i>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeItem(index)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          <i className="fa-solid fa-trash"></i>
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Next Button */}
        <motion.div 
          variants={itemVariants}
          className="flex justify-end mt-6"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (items.length === 0) {
                alert('Please add at least one product');
                return;
              }
              console.log('Proceed with items:', items);
              // Add navigation logic here
            }}
            className="bg-green-500 px-6 py-2 rounded hover:bg-green-600 transition-colors"
          >
            Next
          </motion.button>
        </motion.div>
      </motion.div>
      <CitiesAndSearches/>
    </motion.div>
    
  );
};

export default PartyPlan;