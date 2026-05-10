"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:3000/orders');
      // Sort by newest first
      const sorted = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setOrders(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    if (!confirm(`Mark order #${id} as ${newStatus}?`)) return;
    try {
      await axios.patch(`http://localhost:3000/orders/${id}`, { status: newStatus });
      fetchOrders(); // Refresh UI
    } catch (err) {
      alert("Failed to update status");
    }
  };

  // Filter Logic
  const filteredOrders = orders.filter(order => {
    const nameMatch = order.customerName?.toLowerCase().includes(search.toLowerCase());
    const statusMatch = statusFilter === 'All' || order.status === statusFilter;
    return nameMatch && statusMatch;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 flex justify-center">
      <div className="bg-white w-full max-w-6xl rounded-2xl shadow-lg p-5 md:p-8 h-fit">
        <h1 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-6 md:mb-8">Manage Orders</h1>

        {/* Responsive Grid for Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input 
            type="text" 
            placeholder="Search Customer..." 
            className="p-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            onChange={(e) => setSearch(e.target.value)}
          />
          <select 
            className="p-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Delivered">Delivered</option>
            <option value="Canceled">Canceled</option>
          </select>
        </div>

        {/* Scrollable Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-indigo-600 text-white text-sm uppercase tracking-wide">
                <th className="p-4 rounded-tl-lg">#</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4 rounded-tr-lg">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="p-4 text-gray-500 font-mono text-sm">{order.id}</td>
                  <td className="p-4 font-bold text-gray-800">{order.customerName}</td>
                  <td className="p-4 font-semibold text-gray-700">Rs {order.totalAmount}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                      ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                        order.status === 'Canceled' ? 'bg-red-100 text-red-700' : 
                        'bg-yellow-100 text-yellow-700'}`}>
                      {order.status || 'Pending'}
                    </span>
                  </td>
                  <td className="p-4">
                    <select 
                      className="border border-gray-300 p-2 rounded text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer hover:border-indigo-400 transition"
                      value={order.status || 'Pending'}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Canceled">Canceled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No orders found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}