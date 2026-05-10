"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useRouter } from 'next/navigation';
import { use } from 'react'; 

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/products').then(res => {
      // Finding product locally for simplicity
      const found = res.data.find(p => p.id == id);
      setProduct(found);
    });
  }, [id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || "[]");
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };

  if (!product) return <div className="p-10 text-center">Loading Details...</div>;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl max-w-5xl mx-auto mt-10 animate-fadeIn">
      <button onClick={() => router.back()} className="mb-6 text-gray-500 hover:text-indigo-600 font-medium">
        ← Back to Shop
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Full Image Display */}
        <div className="relative h-96 w-full">
           <img 
             src={product.imageUrl} 
             alt={product.name} 
             className="w-full h-full object-contain rounded-xl border border-gray-100 bg-gray-50"
             onError={(e) => { e.target.src = "https://via.placeholder.com/400?text=No+Image"; }} 
           />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <span className="text-indigo-600 font-bold tracking-wide uppercase text-sm mb-2">{product.category}</span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-3xl text-green-600 font-bold mb-6">Rs {product.price}</p>
          
          <div className="bg-gray-50 p-4 rounded-lg mb-8 border-l-4 border-indigo-500">
            <h3 className="font-bold text-gray-700 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description || "No description provided for this product."}
            </p>
          </div>

          <button 
            onClick={addToCart} 
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-lg py-4 rounded-xl font-bold shadow-lg transition transform hover:scale-[1.02]"
          >
            Add to Cart 
          </button>
        </div>
      </div>
    </div>
  );
}