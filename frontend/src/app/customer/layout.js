"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function CustomerLayout({ children }) {
  const router = useRouter();
  const [cartCount, setCartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  //Authorization State which is Default to false
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    //Check Login immediately
    const token = localStorage.getItem('token');
    
    if (!token) {
      //if no token redirect immediately and keep isAuthorized false
      router.push('/register'); 
    } else {
      // If token exists, allow the page to show
      setIsAuthorized(true);
      
      // Update cart count only if logged in
      const cart = JSON.parse(localStorage.getItem('cart') || "[]");
      setCartCount(cart.length);
    }
    
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || "[]");
      setCartCount(cart.length);
    };

    window.addEventListener("cartUpdated", updateCartCount);
    return () => window.removeEventListener("cartUpdated", updateCartCount);
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  if (!isAuthorized) {
    return null; 
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => router.push('/customer/products')}>
              <span className="font-extrabold text-2xl tracking-tight text-indigo-600">TechHive</span>
            </div>

            {/*desktop menu*/}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/customer/products" className="text-gray-600 hover:text-indigo-600 font-medium transition">
                All Products
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-indigo-600 font-medium transition">
                Contact Us
              </Link>
              <Link href="/customer/cart" className="relative text-gray-600 hover:text-indigo-600 font-medium transition">
                My Cart 🛒
                <span className="absolute -top-2 -right-3 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              </Link>
              <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full font-bold shadow-md transition transform hover:scale-105">
                Logout
              </button>
            </div>

            {/*mobile menu button*/}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 hover:text-indigo-600 focus:outline-none">
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/*mobile dropdown*/}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 animate-fadeIn">
            <div className="px-4 pt-2 pb-4 space-y-2 flex flex-col">
              <Link href="/customer/products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                All Products
              </Link>
              <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                Contact Us
              </Link>
              <Link href="/customer/cart" className="px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 flex justify-between">
                My Cart 🛒 <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2 py-1 rounded-full">{cartCount} items</span>
              </Link>
              <button onClick={handleLogout} className="w-full text-center block px-3 py-3 rounded-lg text-base font-bold text-white bg-red-600 hover:bg-red-700 mt-2">
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}