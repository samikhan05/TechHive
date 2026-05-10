"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', price: '', category: '', imageUrl: '' });

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    const res = await axios.get('http://localhost:3000/products');
    setProducts(res.data);
  };

  const handleEditClick = (product) => {
    setEditingId(product.id);
    setForm({ ...product });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.patch(`http://localhost:3000/products/${editingId}`, form);
        alert('Product Updated!');
        setEditingId(null);
      } else {
        await axios.post('http://localhost:3000/products', form);
        alert('Product Added!');
      }
      setForm({ name: '', description: '', price: '', category: '', imageUrl: '' });
      fetchProducts();
    } catch (err) { alert('Error saving product'); }
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this product?")) {
      await axios.delete(`http://localhost:3000/products/${id}`);
      fetchProducts();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8"> {/* Responsive Padding */}
      
      {/* Add or Edit Form Card */}
      <div className="max-w-7xl mx-auto bg-white p-5 md:p-8 rounded-xl shadow-sm mb-10 border border-gray-100">
        <h2 className="text-xl font-bold text-indigo-900 mb-6 border-b pb-2">
          {editingId ? 'Edit Product' : 'Add New Product'}
        </h2>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <input className="p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Product Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input className="p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Price (Rs)" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
          <input className="p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Image URL" value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} required />
          <input className="p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} required />
          
          <textarea className="md:col-span-2 p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none h-24" placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
          
          <div className="md:col-span-2 flex flex-col md:flex-row gap-3">
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition shadow-md w-full md:w-auto">
              {editingId ? 'Update Product' : 'Add Product'}
            </button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', description: '', price: '', category: '', imageUrl: '' }); }} className="bg-gray-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-600 transition shadow-md w-full md:w-auto">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Admin Product Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center text-center border border-gray-100 hover:shadow-lg transition">
            <div className="w-32 h-32 mb-4 rounded-lg overflow-hidden">
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain" onError={(e) => e.target.src = 'https://via.placeholder.com/150'} />
            </div>
            
            <h3 className="font-bold text-gray-800 mb-1">{product.name}</h3>
            <p className="text-indigo-600 font-bold mb-4">Rs {product.price}</p>
            
            <div className="mt-auto flex gap-2 w-full">
              <button onClick={() => handleEditClick(product)} className="flex-1 bg-blue-500 text-white py-2 rounded-lg font-bold hover:bg-blue-600 transition text-sm">
                  Edit
              </button>
              <button onClick={() => handleDelete(product.id)} className="flex-1 bg-red-500 text-white py-2 rounded-lg font-bold hover:bg-red-600 transition text-sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}