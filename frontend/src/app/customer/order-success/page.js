"use client";
import Link from 'next/link';

export default function OrderSuccess() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md w-full animate-fadeIn">
        
        {/* Header Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-indigo-900 mb-2">Checkout</h1>
        <p className="text-gray-500 mb-8 font-medium">Your order has been placed successfully!</p>

        <Link href="/customer/products" 
           className="block w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 rounded-xl font-bold shadow-lg transition transform hover:scale-105"
        >
           Continue Shopping
        </Link>
      </div>
    </div>
  );
}