"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalOrders: 0, totalProducts: 0, pendingAdmins: 0, totalSales: 0 });
  const [admins, setAdmins] = useState([]);
  const [role, setRole] = useState('');

  useEffect(() => {
    setRole(localStorage.getItem('role'));
    fetchStats();
    if (localStorage.getItem('role') === 'SUPER_ADMIN') {
      fetchAdmins();
    }
  }, []);

  const fetchStats = () => {
    axios.get('http://localhost:3000/admin/stats').then(res => setStats(res.data));
  };

  const fetchAdmins = () => {
    axios.get('http://localhost:3000/admin/users').then(res => setAdmins(res.data));
  };

  const deleteAdmin = async (id) => {
    if (confirm("Are you sure you want to remove this Admin?")) {
      await axios.delete(`http://localhost:3000/admin/users/${id}`);
      fetchAdmins();
    }
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
          <h2 className="text-gray-500 text-sm font-medium uppercase">Total Sales</h2>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Rs {stats.totalSales}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
          <h2 className="text-gray-500 text-sm font-medium uppercase">Total Orders</h2>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{stats.totalOrders}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
          <h2 className="text-gray-500 text-sm font-medium uppercase">Total Products</h2>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{stats.totalProducts}</p>
        </div>
        {role === 'SUPER_ADMIN' && (
           <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
             <h2 className="text-gray-500 text-sm font-medium uppercase">Pending Requests</h2>
             <p className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{stats.pendingAdmins}</p>
           </div>
        )}
      </div>

      {/* Manage Admins Table */}
      {role === 'SUPER_ADMIN' && (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Manage Admins</h2>
          
          <div className="overflow-x-auto">
            {/* I moved the comment outside the table to fix the error */}
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="p-4 font-semibold text-gray-600">Name</th>
                  <th className="p-4 font-semibold text-gray-600">Email</th>
                  <th className="p-4 font-semibold text-gray-600">Status</th>
                  <th className="p-4 font-semibold text-gray-600">Action</th>
                </tr>
              </thead>
              <tbody>
                {admins.map(admin => (
                  <tr key={admin.id} className="border-b hover:bg-gray-50 transition">
                    <td className="p-4 font-medium text-gray-800">{admin.name}</td>
                    <td className="p-4 text-gray-600">{admin.email}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${admin.status==='APPROVED'?'bg-green-100 text-green-700':'bg-yellow-100 text-yellow-800'}`}>
                        {admin.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={() => deleteAdmin(admin.id)} 
                        className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition text-xs md:text-sm shadow-md hover:shadow-lg"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {admins.length === 0 && (
            <p className="text-center text-gray-500 py-6">No other admins found.</p>
          )}
        </div>
      )}
    </div>
  );
}