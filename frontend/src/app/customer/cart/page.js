"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Cart() {
  const router = useRouter();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart') || "[]");
    setCart(items);
  }, []);

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  return (
    <div className="min-h-screen bg-gray-100 p-10 flex items-start justify-center">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl p-8">
        
        <div className="text-center mb-8 border-b pb-4">
          <h1 className="text-3xl font-bold text-indigo-900 flex items-center justify-center gap-3">
            🛒 Your Cart
          </h1>
        </div>

        {cart.length === 0 ? (
          <p className="text-center text-gray-500 py-10">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 p-4 rounded-xl border border-gray-100 hover:shadow-md transition">
                <div className="flex items-center gap-4">
                  <img src={item.imageUrl} className="w-16 h-16 rounded-lg object-cover bg-white" alt={item.name} 
                       onError={(e) => e.target.src = 'https://via.placeholder.com/50'}/>
                  <div>
                    <h3 className="font-bold text-gray-800">{item.name}</h3>
                    <p className="text-gray-500 text-sm">Rs {item.price}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => removeItem(index)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition"
                >
                   Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {cart.length > 0 && (
          <div className="mt-8 border-t pt-6">
            <div className="flex justify-end items-center mb-6">
              <span className="text-gray-600 mr-4 text-lg">Total:</span>
              <span className="text-3xl font-bold text-indigo-900">Rs {total.toFixed(2)}</span>
            </div>
            
            <button 
              onClick={() => router.push('/customer/checkout')}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg transition transform hover:scale-[1.01]"
            >
               Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}