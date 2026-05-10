"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function Checkout() {
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [formData, setFormData] = useState({ 
    customerName: '', 
    address: '', 
    paymentMethod: 'COD',
    cardNumber: '',
    cvv: '',
    expiry: ''
  });

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || "[]");
    if (savedCart.length === 0) {
      alert("Cart is empty");
      router.push('/customer/products');
    }
    setCart(savedCart);
  }, [router]);

  const totalAmount = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    //Validation for Online Payment
    if (formData.paymentMethod === 'ONLINE') {
      
      // Card Number should be exactly 16 digits
      if (!/^\d{16}$/.test(formData.cardNumber)) {
        alert("Card number must be exactly 16 digits.");
        return;
      }

      // Expiry: MM/YY format
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiry)) {
        alert("Expiry must be in MM/YY format (e.g., 12/25).");
        return;
      }

      // CVV should be exactly 3 digits
      if (!/^\d{3}$/.test(formData.cvv)) {
        alert("CVV must be exactly 3 digits.");
        return;
      }
    }

    //Prepare Data for Backend
    const orderData = {
      customerName: formData.customerName,
      address: formData.address,
      totalAmount: totalAmount, // Send as Number
      items: cart, // Send the array directly
      paymentMethod: formData.paymentMethod
    };

    try {
      await axios.post('http://localhost:3000/orders', orderData);
      
      // Success
      localStorage.removeItem('cart'); // Clear cart
      router.push('/customer/order-success');
    } catch (err) {
      console.error(err);
      alert('Failed to place order. Check backend console.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-10 flex justify-center">
      <form onSubmit={handlePlaceOrder} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg">
        <h1 className="text-3xl font-bold mb-6 text-indigo-700">Checkout</h1>
        
        {/* Total Display */}
        <div className="mb-6 p-4 bg-indigo-50 rounded-lg flex justify-between items-center">
          <span className="text-gray-700 font-medium">Total to Pay:</span>
          <span className="text-2xl font-bold text-indigo-700">Rs {totalAmount}</span>
        </div>

        {/* Basic Info */}
        <div className="space-y-4 mb-6">
          <input type="text" placeholder="Full Name" required 
            className="w-full p-3 border rounded bg-gray-50 outline-none focus:ring-2 focus:ring-indigo-300"
            onChange={e => setFormData({...formData, customerName: e.target.value})} 
          />
          <textarea placeholder="Shipping Address" required 
            className="w-full p-3 border rounded bg-gray-50 outline-none focus:ring-2 focus:ring-indigo-300"
            onChange={e => setFormData({...formData, address: e.target.value})} 
          />
        </div>

        {/* Payment Method */}
        <div className="mb-6">
          <label className="block font-bold mb-2">Payment Method</label>
          <select 
            className="w-full p-3 border rounded"
            value={formData.paymentMethod}
            onChange={e => setFormData({...formData, paymentMethod: e.target.value})}
          >
            <option value="COD">Cash on Delivery</option>
            <option value="ONLINE">Online Payment (Card)</option>
          </select>
        </div>

        {/* Card Details */}
        {formData.paymentMethod === 'ONLINE' && (
          <div className="mb-6 p-4 border border-indigo-200 rounded bg-indigo-50 animate-fadeIn">
            <h3 className="font-bold text-gray-700 mb-3">Enter Card Details</h3>
            <div className="space-y-3">
              <input type="text" placeholder="Card Number (16 digits)" maxLength="16"
                className="w-full p-3 border rounded"
                onChange={e => setFormData({...formData, cardNumber: e.target.value})} 
              />
              <div className="flex gap-4">
                <input type="text" placeholder="MM/YY" className="w-1/2 p-3 border rounded"
                  onChange={e => setFormData({...formData, expiry: e.target.value})} 
                />
                <input type="password" placeholder="CVV" maxLength="3" className="w-1/2 p-3 border rounded"
                  onChange={e => setFormData({...formData, cvv: e.target.value})} 
                />
              </div>
            </div>
          </div>
        )}

        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transition transform hover:scale-[1.02]">
          Confirm Order
        </button>
      </form>
    </div>
  );
}