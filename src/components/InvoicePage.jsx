// InvoicePage.js - with GST below delivery slot time and aligned colons
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const InvoicePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [invoiceHtml, setInvoiceHtml] = useState('');
  const [invoiceTitle, setInvoiceTitle] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const { invoiceType, orderData, category, items } = location.state || {};
    
    if (!orderData) {
      navigate('/orders');
      return;
    }

    if (invoiceType === 'full') {
      const html = generateMainInvoiceHTML(orderData);
      setInvoiceHtml(html);
      setInvoiceTitle(`Invoice - ${orderData.orderId}`);
    } else if (invoiceType === 'category' && category && items) {
      const html = generateCategoryInvoiceHTML(category, items, orderData.orderId, orderData);
      const config = categoryConfig[category] || categoryConfig.other;
      setInvoiceHtml(html);
      setInvoiceTitle(`${config.name} Invoice - ${orderData.orderId}`);
    }
    
    setIsLoading(false);
  }, [location, navigate]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const blob = new Blob([invoiceHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${invoiceTitle.toLowerCase().replace(/\s+/g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading invoice...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <i className="fa-solid fa-arrow-left text-gray-600"></i>
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{invoiceTitle}</h1>
                <p className="text-sm text-gray-500">iamFRESH • Premium Quality Meats</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
              >
                <i className="fa-solid fa-print"></i>
                <span className="hidden sm:inline">Print</span>
              </button>
              <button
                onClick={handleDownload}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2"
              >
                <i className="fa-solid fa-download"></i>
                <span className="hidden sm:inline">Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <iframe
            srcDoc={invoiceHtml}
            title="Invoice"
            className="w-full min-h-[80vh] border-0"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            style={{ background: 'white' }}
          />
        </div>
      </div>
    </div>
  );
};

const categoryConfig = {
  fish: { name: 'FISH', deliveryCharge: 60, icon: 'fa-solid fa-fish', vendor: 'Fish Express', color: 'blue', gstRate: 5 },
  chicken: { name: 'CHICKEN', deliveryCharge: 60, icon: 'fa-solid fa-drumstick-bite', vendor: 'Chicken Delivery', color: 'orange', gstRate: 5 },
  mutton: { name: 'MUTTON', deliveryCharge: 60, icon: 'fa-solid fa-cow', vendor: 'Mutton Masters', color: 'red', gstRate: 5 },
  eggs: { name: 'EGGS', deliveryCharge: 60, icon: 'fa-solid fa-egg', vendor: 'Eggs Fresh', color: 'yellow', gstRate: 5 },
  marinades: { name: 'MARINADES', deliveryCharge: 60, icon: 'fa-solid fa-utensils', vendor: 'Marinades Pro', color: 'purple', gstRate: 12 },
  ready_to_eat: { name: 'READY TO EAT', deliveryCharge: 60, icon: 'fa-solid fa-bowl-food', vendor: 'Quick Meals', color: 'green', gstRate: 12 },
  other: { name: 'OTHER ITEMS', deliveryCharge: 60, icon: 'fa-solid fa-box', vendor: 'Express Delivery', color: 'gray', gstRate: 18 }
};

const generateSubOrderId = (category, mainOrderId) => {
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

const calculateCategorySubtotal = (items) => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

const calculateCategoryDeliveryCharge = (items) => {
  const subtotal = calculateCategorySubtotal(items);
  return subtotal >= 2000 ? 0 : 60;
};

const calculateCategoryGST = (items, gstRate) => {
  const subtotal = calculateCategorySubtotal(items);
  return (subtotal * gstRate) / 100;
};

const calculateCategoryTotal = (items, gstRate) => {
  const subtotal = calculateCategorySubtotal(items);
  const deliveryCharge = calculateCategoryDeliveryCharge(items);
  const gst = calculateCategoryGST(items, gstRate);
  return subtotal + deliveryCharge + gst;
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

const generateCategoryInvoiceHTML = (category, items, mainOrderId, orderData) => {
  const config = categoryConfig[category] || categoryConfig.other;
  const subOrderId = generateSubOrderId(category, mainOrderId);
  const categorySubtotal = calculateCategorySubtotal(items);
  const deliveryCharge = calculateCategoryDeliveryCharge(items);
  const isFreeDelivery = deliveryCharge === 0;
  const gstAmount = calculateCategoryGST(items, config.gstRate);
  const categoryTotal = calculateCategoryTotal(items, config.gstRate);
  const orderDate = formatFullDate(orderData.orderDate);
  const deliveryDate = orderData.deliveryDate;
  const timeSlot = orderData.deliveryTimeSlot || '10:00 AM - 12:00 PM';
  
  const userData = orderData.userData || {};
  const shippingAddress = orderData.shippingAddress || '';
  const userMobile = orderData.userMobile || userData.mobile || '';
  const userEmail = userData.email || '';
  const gstNumber = '27AAKCI2345F1ZR';

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice - ${config.name} | ${subOrderId}</title>
      <meta charset="UTF-8">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; 
          background: white; 
          padding: 40px; 
          color: #1e293b;
        }
        .invoice-container { 
          max-width: 1000px; 
          margin: 0 auto; 
          background: white; 
          border-radius: 20px; 
          box-shadow: 0 20px 35px -10px rgba(0,0,0,0.15); 
          overflow: hidden; 
          border: 2px solid #334155;
        }
        .invoice-header { 
          background: linear-gradient(135deg, #fef9e6 0%, #fff5e6 100%);
          padding: 30px 35px; 
          border-bottom: 1px solid #eef2ff;
          text-align: center;
        }
        .logo-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          margin-bottom: 15px;
          cursor: pointer;
        }
        .logo-text {
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -0.5px;
        }
        .logo-i {
          color: #dc2626;
          display: inline-block;
          transition: all 0.3s ease;
        }
        .logo-am {
          color: #1f2937;
          font-weight: 700;
        }
        .logo-fresh {
          color: #22c55e;
          display: inline-block;
          transition: all 0.3s ease;
        }
        .logo-container:hover .logo-i {
          transform: scale(1.1) rotate(-5deg);
          display: inline-block;
        }
        .logo-container:hover .logo-fresh {
          transform: scale(1.1) rotate(5deg);
          display: inline-block;
        }
        .tagline {
          font-size: 14px;
          color: #64748b;
          margin-top: 5px;
          font-family: 'Outfit', sans-serif;
        }
        .invoice-header h1 { 
          font-size: 28px; 
          margin: 20px 0 8px 0; 
          font-weight: 700; 
          color: #1e293b;
        }
        .invoice-header p { 
          font-size: 14px; 
          color: #64748b;
        }
        .invoice-body { padding: 35px; }
        .two-column-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px; border-bottom: 1px solid #eef2ff; padding-bottom: 25px; }
        .left-side { background: #f8fafc; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; }
        .info-section { padding: 20px; border-bottom: 1px solid #e2e8f0; }
        .info-section:last-child { border-bottom: none; }
        .info-section h3 { 
          font-size: 14px; 
          font-weight: 700; 
          color: #0f3b2c; 
          margin-bottom: 16px; 
          border-left: 3px solid #f97316; 
          padding-left: 12px;
          font-family: 'Outfit', sans-serif;
        }
        .info-row { display: flex; margin-bottom: 12px; font-size: 14px; align-items: baseline; }
        .info-label { width: 110px; font-weight: 600; color: #475569; }
        .info-value { flex: 1; color: #1e293b; font-weight: 500; }
        .right-side { background: #ffffff; border-radius: 16px; padding: 20px; border: 1px solid #e2e8f0; }
        .invoice-details .label { 
          font-size: 12px; 
          font-weight: 600; 
          color: #64748b; 
          text-transform: uppercase; 
          margin-bottom: 6px;
        }
        .invoice-details .invoice-no { 
          font-size: 28px; 
          font-weight: 800; 
          color: #dc2626; 
          font-family: monospace; 
          margin-bottom: 24px;
        }
        .detail-item { margin-bottom: 16px; display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dashed #eef2ff; }
        .detail-label { font-size: 13px; font-weight: 500; color: #64748b; width: 130px; }
        .detail-value { font-size: 14px; font-weight: 600; color: #1e293b; flex: 1; text-align: right; }
        .items-table { width: 100%; border-collapse: collapse; margin-bottom: 30px; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; }
        .items-table th { background: #f1f5f9; padding: 14px 16px; text-align: left; font-size: 13px; font-weight: 700; border-bottom: 2px solid #cbd5e1; }
        .items-table td { padding: 14px 16px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
        .items-table .amount { text-align: right; }
        .category-badge { display: inline-block; padding: 2px 8px; background: #eef2ff; border-radius: 12px; font-size: 11px; margin-left: 8px; }
        .total-section { margin-top: 25px; padding-top: 25px; border-top: 2px solid #eef2ff; text-align: right; }
        .total-row { display: flex; justify-content: flex-end; gap: 40px; margin-bottom: 12px; }
        .grand-total { font-size: 24px; font-weight: 800; color: #dc2626; margin-top: 8px; }
        .footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #eef2ff; }
        @media print { 
          body { padding: 0; background: white; }
          .no-print { display: none; }
        }
      </style>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
      <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=Outfit:wght@100..900&display=swap" rel="stylesheet" />
    </head>
    <body>
      <div class="invoice-container">
        <div class="invoice-header">
          <div class="logo-container">
            <span class="logo-text">
              <span class="logo-i">i</span>
              <span class="logo-am">am</span>
              <span class="logo-fresh">FRESH</span>
            </span>
          </div>
          <div class="tagline">Freshness Delivered Daily</div>
          <h1>${config.name.toUpperCase()} INVOICE</h1>
          <p>Premium Quality ${config.name}</p>
        </div>
        <div class="invoice-body">
          <div class="two-column-layout">
            <div class="left-side">
              <div class="info-section">
                <h3><i class="fa-solid fa-credit-card"></i> Payment Mode</h3>
                <div class="info-row">
                  <div class="info-label">Payment Mode :</div>
                  <div class="info-value">${orderData.paymentMode === 'COD' ? 'Cash on Delivery' : orderData.paymentMode || 'Cash on Delivery'}</div>
                </div>
              </div>
              <div class="info-section">
                <h3><i class="fa-solid fa-location-dot"></i> Delivery Address</h3>
                <div class="info-row">
                  <div class="info-label">Name :</div>
                  <div class="info-value">${orderData.userData?.name || shippingAddress?.split(',')[0] || 'Customer'}</div>
                </div>
                <div class="info-row">
                  <div class="info-label">Address :</div>
                  <div class="info-value">${shippingAddress}</div>
                </div>
                <div class="info-row">
                  <div class="info-label">Mobile No. :</div>
                  <div class="info-value">+91 ${userMobile}</div>
                </div>
                <div class="info-row">
                  <div class="info-label">Email Id :</div>
                  <div class="info-value">${userEmail || 'iamfresh@gmail.com'}</div>
                </div>
              </div>
            </div>
            <div class="right-side">
              <div class="invoice-details">
                <div class="label"><i class="fa-regular fa-file-lines"></i> SUB INVOICE NO</div>
                <div class="invoice-no">${subOrderId}</div>
                <div class="detail-item">
                  <div class="detail-label">ORDER DATE :</div>
                  <div class="detail-value">${orderDate}</div>
                </div>
                <div class="detail-item">
                  <div class="detail-label">DELIVERY DATE :</div>
                  <div class="detail-value">${deliveryDate}</div>
                </div>
                <div class="detail-item">
                  <div class="detail-label">DELIVERY SLOT TIME :</div>
                  <div class="detail-value">${timeSlot}</div>
                </div>
                <div class="detail-item">
                  <div class="detail-label">GST NO :</div>
                  <div class="detail-value">${gstNumber}</div>
                </div>
              </div>
            </div>
          </div>
          
          <table class="items-table">
            <thead>
              <tr>
                <th>Sl. No.</th>
                <th>Item Description</th>
                <th>Gross Weight</th>
                <th>Net Weight</th>
                <th>Quantity</th>
                <th>Unit Price (₹)</th>
                <th class="amount">Total (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((item, index) => {
                const grossWeight = item.grossWeight || item.weight || `${item.quantity} ${item.unit || 'kg'}`;
                const netWeight = item.netWeight || item.weight || `${item.quantity} ${item.unit || 'kg'}`;
                return `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${item.name}<span class="category-badge">${config.name}</span></td>
                    <td>${grossWeight}</td>
                    <td>${netWeight}</td>
                    <td>${item.quantity}</td>
                    <td>₹${item.price}</td>
                    <td class="amount">₹${item.price * item.quantity}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
          
          <div class="total-section">
            <div class="total-row">
              <span>Subtotal :</span>
              <span>₹${categorySubtotal}</span>
            </div>
            <div class="total-row">
              <span>Delivery Charge :</span>
              <span>${isFreeDelivery ? 'FREE' : `₹${deliveryCharge}`}</span>
            </div>
            <div class="total-row">
              <span>GST (${config.gstRate}%) :</span>
              <span>₹${gstAmount.toFixed(2)}</span>
            </div>
            <div class="total-row">
              <span class="grand-total">Total Amount :</span>
              <span class="grand-total">₹${categoryTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <div class="footer">
          <p><i class="fa-regular fa-heart"></i> Thank you for choosing iamFRESH! <i class="fa-regular fa-heart"></i></p>
          <p>For support: iamfresh@gmail.com | +91 7507231555</p>
          <p style="margin-top: 8px; font-size: 10px;">This is a computer generated invoice and does not require signature.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

const generateMainInvoiceHTML = (orderData) => {
  const mainOrderId = orderData.orderId;
  const orderDate = formatFullDate(orderData.orderDate);
  const deliveryDate = orderData.deliveryDate;
  const timeSlot = orderData.deliveryTimeSlot || '10:00 AM - 12:00 PM';
  const subtotal = calculateSubtotal(orderData.items);
  const deliveryCharges = calculateTotalDeliveryCharges(orderData.items);
  
  // Calculate total GST
  const itemsByCategory = groupItemsByCategory(orderData.items);
  let totalGST = 0;
  
  Object.entries(itemsByCategory).forEach(([category, items]) => {
    const config = categoryConfig[category] || categoryConfig.other;
    const categorySubtotal = calculateCategorySubtotal(items);
    const categoryGST = (categorySubtotal * config.gstRate) / 100;
    totalGST += categoryGST;
  });
  
  const grandTotal = subtotal + deliveryCharges + totalGST;
  
  const userData = orderData.userData || {};
  const shippingAddress = orderData.shippingAddress || '';
  const userMobile = orderData.userMobile || userData.mobile || '';
  const userEmail = userData.email || '';
  const gstNumber = '27AAKCI2345F1ZR';

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice | ${mainOrderId}</title>
      <meta charset="UTF-8">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; 
          background: white; 
          padding: 40px; 
          color: #1e293b;
        }
        .invoice-container { 
          max-width: 1000px; 
          margin: 0 auto; 
          background: white; 
          border-radius: 20px; 
          box-shadow: 0 20px 35px -10px rgba(0,0,0,0.15); 
          overflow: hidden; 
          border: 2px solid #334155;
        }
        .invoice-header { 
          background: linear-gradient(135deg, #fef9e6 0%, #fff5e6 100%);
          padding: 30px 35px; 
          border-bottom: 1px solid #eef2ff;
          text-align: center;
        }
        .logo-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          margin-bottom: 15px;
          cursor: pointer;
        }
        .logo-text {
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -0.5px;
        }
        .logo-i {
          color: #dc2626;
          display: inline-block;
          transition: all 0.3s ease;
        }
        .logo-am {
          color: #1f2937;
          font-weight: 700;
        }
        .logo-fresh {
          color: #22c55e;
          display: inline-block;
          transition: all 0.3s ease;
        }
        .logo-container:hover .logo-i {
          transform: scale(1.1) rotate(-5deg);
          display: inline-block;
        }
        .logo-container:hover .logo-fresh {
          transform: scale(1.1) rotate(5deg);
          display: inline-block;
        }
        .tagline {
          font-size: 14px;
          color: #64748b;
          margin-top: 5px;
          font-family: 'Outfit', sans-serif;
        }
        .invoice-header h1 { 
          font-size: 28px; 
          margin: 20px 0 8px 0; 
          font-weight: 700; 
          color: #1e293b;
        }
        .invoice-header p { 
          font-size: 14px; 
          color: #64748b;
        }
        .invoice-body { padding: 35px; }
        .two-column-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px; border-bottom: 1px solid #eef2ff; padding-bottom: 25px; }
        .left-side { background: #f8fafc; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; }
        .info-section { padding: 20px; border-bottom: 1px solid #e2e8f0; }
        .info-section:last-child { border-bottom: none; }
        .info-section h3 { 
          font-size: 14px; 
          font-weight: 700; 
          color: #0f3b2c; 
          margin-bottom: 16px; 
          border-left: 3px solid #f97316; 
          padding-left: 12px;
          font-family: 'Outfit', sans-serif;
        }
        .info-row { display: flex; margin-bottom: 12px; font-size: 14px; align-items: baseline; }
        .info-label { width: 110px; font-weight: 600; color: #475569; }
        .info-value { flex: 1; color: #1e293b; font-weight: 500; }
        .right-side { background: #ffffff; border-radius: 16px; padding: 20px; border: 1px solid #e2e8f0; }
        .invoice-details .label { 
          font-size: 12px; 
          font-weight: 600; 
          color: #64748b; 
          text-transform: uppercase; 
          margin-bottom: 6px;
        }
        .invoice-details .invoice-no { 
          font-size: 28px; 
          font-weight: 800; 
          color: #dc2626; 
          font-family: monospace; 
          margin-bottom: 24px;
        }
        .detail-item { margin-bottom: 16px; display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dashed #eef2ff; }
        .detail-label { font-size: 13px; font-weight: 500; color: #64748b; width: 130px; }
        .detail-value { font-size: 14px; font-weight: 600; color: #1e293b; flex: 1; text-align: right; }
        .items-table { width: 100%; border-collapse: collapse; margin-bottom: 30px; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; }
        .items-table th { background: #f1f5f9; padding: 14px 16px; text-align: left; font-size: 13px; font-weight: 700; border-bottom: 2px solid #cbd5e1; }
        .items-table td { padding: 14px 16px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
        .items-table .amount { text-align: right; }
        .category-badge { display: inline-block; padding: 2px 8px; background: #eef2ff; border-radius: 12px; font-size: 11px; margin-left: 8px; }
        .total-section { margin-top: 25px; padding-top: 25px; border-top: 2px solid #eef2ff; text-align: right; }
        .total-row { display: flex; justify-content: flex-end; gap: 40px; margin-bottom: 12px; }
        .grand-total { font-size: 24px; font-weight: 800; color: #dc2626; margin-top: 8px; }
        .footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #eef2ff; }
        @media print { 
          body { padding: 0; background: white; }
        }
      </style>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
      <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=Outfit:wght@100..900&display=swap" rel="stylesheet" />
    </head>
    <body>
      <div class="invoice-container">
        <div class="invoice-header">
          <div class="logo-container">
            <span class="logo-text">
              <span class="logo-i">i</span>
              <span class="logo-am">am</span>
              <span class="logo-fresh">FRESH</span>
            </span>
          </div>
          <div class="tagline">Freshness Delivered Daily</div>
          <h1>TAX INVOICE</h1>
          <p>Premium Quality Meats & Fresh Produce</p>
        </div>
        <div class="invoice-body">
          <div class="two-column-layout">
            <div class="left-side">
              <div class="info-section">
                <h3><i class="fa-solid fa-credit-card"></i> Payment Mode</h3>
                <div class="info-row">
                  <div class="info-label">Payment Mode :</div>
                  <div class="info-value">${orderData.paymentMode === 'COD' ? 'Cash on Delivery' : orderData.paymentMode || 'Cash on Delivery'}</div>
                </div>
              </div>
              <div class="info-section">
                <h3><i class="fa-solid fa-location-dot"></i> Delivery Address</h3>
                <div class="info-row">
                  <div class="info-label">Name :</div>
                  <div class="info-value">${orderData.userData?.name || shippingAddress?.split(',')[0] || 'Customer'}</div>
                </div>
                <div class="info-row">
                  <div class="info-label">Address :</div>
                  <div class="info-value">${shippingAddress}</div>
                </div>
                <div class="info-row">
                  <div class="info-label">Mobile No. :</div>
                  <div class="info-value">+91 ${userMobile}</div>
                </div>
                <div class="info-row">
                  <div class="info-label">Email Id :</div>
                  <div class="info-value">${userEmail || 'iamfresh@gmail.com'}</div>
                </div>
              </div>
            </div>
            <div class="right-side">
              <div class="invoice-details">
                <div class="label"><i class="fa-regular fa-file-lines"></i> INVOICE NO</div>
                <div class="invoice-no">${mainOrderId}</div>
                <div class="detail-item">
                  <div class="detail-label">ORDER DATE :</div>
                  <div class="detail-value">${orderDate}</div>
                </div>
                <div class="detail-item">
                  <div class="detail-label">DELIVERY DATE :</div>
                  <div class="detail-value">${deliveryDate}</div>
                </div>
                <div class="detail-item">
                  <div class="detail-label">DELIVERY SLOT TIME :</div>
                  <div class="detail-value">${timeSlot}</div>
                </div>
                <div class="detail-item">
                  <div class="detail-label">GST NO :</div>
                  <div class="detail-value">${gstNumber}</div>
                </div>
              </div>
            </div>
          </div>
          
          <table class="items-table">
            <thead>
              <tr>
                <th>Sl. No.</th>
                <th>Item Description</th>
                <th>Gross Weight</th>
                <th>Net Weight</th>
                <th>Quantity</th>
                <th>Unit Price (₹)</th>
                <th class="amount">Total (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${orderData.items.map((item, index) => {
                const categoryName = categoryConfig[item.category?.toLowerCase()]?.name || '';
                const grossWeight = item.grossWeight || item.weight || `${item.quantity} ${item.unit || 'kg'}`;
                const netWeight = item.netWeight || item.weight || `${item.quantity} ${item.unit || 'kg'}`;
                return `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${item.name}${categoryName ? `<span class="category-badge">${categoryName}</span>` : ''}</td>
                    <td>${grossWeight}</td>
                    <td>${netWeight}</td>
                    <td>${item.quantity}</td>
                    <td>₹${item.price}</td>
                    <td class="amount">₹${item.price * item.quantity}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
          
          <div class="total-section">
            <div class="total-row">
              <span>Subtotal :</span>
              <span>₹${subtotal}</span>
            </div>
            <div class="total-row">
              <span>Delivery Charges :</span>
              <span>₹${deliveryCharges}</span>
            </div>
            <div class="total-row">
              <span>GST (Included) :</span>
              <span>₹${totalGST.toFixed(2)}</span>
            </div>
            <div class="total-row">
              <span class="grand-total">Grand Total :</span>
              <span class="grand-total">₹${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <div class="footer">
          <p><i class="fa-regular fa-heart"></i> Thank you for shopping with iamFRESH! <i class="fa-regular fa-heart"></i></p>
          <p>Contact: iamfresh@gmail.com | +91 7507231555</p>
          <p style="margin-top: 8px;">This is a computer generated invoice. For queries, please reach out to our support team.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

const calculateSubtotal = (items) => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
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

const calculateTotalDeliveryCharges = (items) => {
  const groups = groupItemsByCategory(items);
  let totalDelivery = 0;
  Object.values(groups).forEach(categoryItems => {
    totalDelivery += calculateCategoryDeliveryCharge(categoryItems);
  });
  return totalDelivery;
};

export default InvoicePage;