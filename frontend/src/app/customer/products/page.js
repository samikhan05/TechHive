"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Search, Filter, ShoppingCart, Loader2 } from 'lucide-react';

export default function CustomerProducts() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); //Loading State
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All Categories');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true); // Start loading
      const res = await axios.get('http://localhost:3000/products');
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products", err);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const addToCart = (product) => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/register');
      return;
    }
    
    //Get existing cart
    const cart = JSON.parse(localStorage.getItem('cart') || "[]");
    
    //Add new product
    cart.push(product);
    
    //Save back to storage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    window.dispatchEvent(new Event("cartUpdated"));

    alert(`${product.name} added to cart!`);
  };

  // Filter Logic
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All Categories' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All Categories', ...new Set(products.map(p => p.category))];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-8">
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto bg-white p-5 md:p-6 rounded-2xl shadow-sm mb-8 border border-gray-100">
        <h1 className="text-2xl md:text-3xl font-extrabold text-indigo-900 mb-6 flex items-center gap-2">
          Explore Products
        </h1>
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search product..." 
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white transition"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select 
              className="w-full md:w-64 pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white appearance-none cursor-pointer"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* 2. LOADING STATE UI */}
      {loading ? (
        <div className="flex flex-col items-center justify-center h-64">
          <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
          <p className="text-gray-500 font-medium">Loading products...</p>
        </div>
      ) : (
        <>
          {/* Product Grid */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden border border-gray-100">
                <div 
                  className="h-56 w-full p-6 bg-gray-50 flex items-center justify-center cursor-pointer relative overflow-hidden"
                  onClick={() => router.push(`/customer/products/${product.id}`)}
                >
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => e.target.src = 'https://via.placeholder.com/300?text=No+Image'}
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="mb-4">
                    <span className="text-xs font-bold text-indigo-500 bg-indigo-50 px-2 py-1 rounded-full uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-800 mt-2 line-clamp-1 group-hover:text-indigo-600 transition">
                      {product.name}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <p className="text-xl font-extrabold text-gray-900">
                      Rs {product.price}
                    </p>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="bg-indigo-600 text-white p-3 rounded-full hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-500/40 active:scale-95"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/*if state is empty like no products*/}
          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-400 font-semibold">No products found</p>
              <p className="text-gray-500">Try adjusting your search or category.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}