"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function AdminLayout({ children }) {
  const [role, setRole] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile Menu State

  useEffect(() => {
    setRole(localStorage.getItem('role') || '');
  }, []);

  return (
    <div className="flex h-screen bg-gray-100 flex-col md:flex-row">
      
      {/*mobile header*/}
      <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center">
        <span className="font-bold text-xl">TechHive Admin</span>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/*sidebar*/}
      <aside className={`
          bg-slate-900 text-white flex-col transition-all duration-300
          ${isSidebarOpen ? 'flex' : 'hidden'} md:flex 
          w-full md:w-64 
          md:h-full
      `}>
        <div className="hidden md:block p-6 text-2xl font-bold text-center border-b border-slate-700">
          TechHive Admin
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin/dashboard" className="block p-3 rounded hover:bg-slate-800" onClick={() => setIsSidebarOpen(false)}>
            📊 Dashboard
          </Link>
          
          {/*only super admin can see requests*/}
          {role === 'SUPER_ADMIN' && (
            <Link href="/admin/requests" className="block p-3 rounded hover:bg-slate-800" onClick={() => setIsSidebarOpen(false)}>
              👥 Pending Requests
            </Link>
          )}

          {/*all admins can see products and orders*/}
          <Link href="/admin/products" className="block p-3 rounded hover:bg-slate-800" onClick={() => setIsSidebarOpen(false)}>
            📦 Manage Products
          </Link>
          <Link href="/admin/orders" className="block p-3 rounded hover:bg-slate-800" onClick={() => setIsSidebarOpen(false)}>
            🚚 View Orders
          </Link>
        </nav>
        
        <div className="p-4 border-t border-slate-700">
          <Link href="/login" className="block p-2 text-center bg-red-600 rounded hover:bg-red-700 transition" 
             onClick={() => { localStorage.clear(); }}>Logout</Link>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-4 md:p-8">
        {children}
      </main>
    </div>
  );
}