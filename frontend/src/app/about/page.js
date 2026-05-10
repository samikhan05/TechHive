"use client";
import { useState, useEffect } from "react";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function About() {
  const router = useRouter();
  
  //Navbar state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); //Mobile Menu State

  useEffect(() => {
    //Check if user is logged in
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);

    //Get Cart Count
    const cart = JSON.parse(localStorage.getItem('cart') || "[]");
    setCartCount(cart.length);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/*Navbar*/}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" 
                 onClick={() => router.push(isLoggedIn ? '/customer/products' : '/')}>
              <span className="font-extrabold text-2xl tracking-tight text-indigo-600">TechHive</span>
            </div>

            {/*Desktop menu*/}
            <div className="hidden md:flex items-center space-x-8">
              {isLoggedIn ? (
                //logged in desktop
                <>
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
                  <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full font-bold shadow-md transition transform hover:scale-105">
                    Logout
                  </button>
                </>
              ) : (
                //guest desktop
                <>
                  <Link href="/" className="text-gray-600 hover:text-indigo-600 font-medium transition">Home</Link>
                  <Link href="/about" className="text-indigo-600 font-bold transition">About</Link>
                  <Link href="/contact" className="text-gray-600 hover:text-indigo-600 font-medium transition">Contact</Link>
                  <Link href="/login" className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-md">
                    Login
                  </Link>
                </>
              )}
            </div>

            {/*mobile menu button*/}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 hover:text-indigo-600 focus:outline-none">
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* ================= MOBILE DROPDOWN MENU ================= */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 animate-fadeIn">
            <div className="px-4 pt-2 pb-4 space-y-2 flex flex-col">
              {isLoggedIn ? (
                // === LOGGED IN MOBILE ===
                <>
                  <Link href="/customer/products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                    All Products
                  </Link>
                  <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                    Contact Us
                  </Link>
                  <Link href="/customer/cart" className="px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 flex justify-between">
                    My Cart 🛒 <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2 py-1 rounded-full">{cartCount} items</span>
                  </Link>
                  <button onClick={handleLogout} className="w-full text-left block px-3 py-2 rounded-md text-base font-bold text-red-600 hover:bg-red-50 mt-2">
                    Logout
                  </button>
                </>
              ) : (
                // === GUEST MOBILE ===
                <>
                  <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                    Home
                  </Link>
                  <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-indigo-600 bg-indigo-50">
                    About
                  </Link>
                  <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                    Contact
                  </Link>
                  <Link href="/login" className="block px-3 py-2 rounded-md text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 mt-2 text-center">
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* ABOUT CONTENT        */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 animate-fadeIn">
        <div className="max-w-5xl mx-auto">
          
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-900 mb-6">About TechHive</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We are on a mission to bring the latest technology to your doorstep. 
              TechHive isn't just a store; it's a community of tech enthusiasts.
            </p>
          </div>

          {/* Grid Content: Story & Team */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-20">
            
            {/*Our Story */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-indigo-600 h-full">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-4">
                Founded at <strong>Air University</strong>, TechHive started as a semester project by our group.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                 What began as an idea to simplify tech buying grew into a full stack e-commerce platform. We believe in quality, transparency, and speed. Every product in our catalog is verified for authenticity to ensure you get the best.
              </p>
            </div>

            {/*Founders */}
            <div className="flex flex-col gap-4 h-full justify-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-2 ml-2">Meet the Founders</h3>

                {/*member1*/}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-5 hover:shadow-md transition transform hover:-translate-y-1">
                    <img 
                      src="/team/sami.jpeg" 
                      alt="M Sami Khan" 
                      className="h-16 w-16 rounded-full object-cover border-2 border-indigo-100"
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.style.display = 'none'; 
                        e.target.nextSibling.style.display = 'flex'; 
                      }}
                    />
                    <div className="hidden h-16 w-16 rounded-full bg-indigo-100 items-center justify-center text-indigo-600 font-bold text-xl">MS</div>

                    <div>
                      <h4 className="font-bold text-lg text-gray-800">M Sami Khan</h4>
                      <p className="text-sm text-gray-500 font-medium">Founder & Full Stack Dev</p>
                    </div>
                </div>

                 {/*member2*/}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-5 hover:shadow-md transition transform hover:-translate-y-1">
                    <img 
                      src="/team/saad.jpeg" 
                      alt="Muhammad Saad" 
                      className="h-16 w-16 rounded-full object-cover border-2 border-purple-100"
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden h-16 w-16 rounded-full bg-purple-100 items-center justify-center text-purple-600 font-bold text-xl">MS</div>
                    
                    <div>
                      <h4 className="font-bold text-lg text-gray-800">Muhammad Saad</h4>
                      <p className="text-sm text-gray-500 font-medium">Co-Founder & UI/UX Designer</p>
                    </div>
                </div>

                 {/*member3*/}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-5 hover:shadow-md transition transform hover:-translate-y-1">
                    <img 
                      src="/team/ahad.jpeg" 
                      alt="Abdul Ahad Sheikh" 
                      className="h-16 w-16 rounded-full object-cover border-2 border-pink-100"
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden h-16 w-16 rounded-full bg-pink-100 items-center justify-center text-pink-600 font-bold text-xl">AA</div>
                    
                    <div>
                      <h4 className="font-bold text-lg text-gray-800">Abdul Ahad Sheikh</h4>
                      <p className="text-sm text-gray-500 font-medium">Co-Founder & Backend Lead</p>
                    </div>
                </div>
            </div>

          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-4xl font-extrabold text-indigo-600 mb-2">100+</h3>
              <p className="text-gray-600 font-medium">Premium Products</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-4xl font-extrabold text-indigo-600 mb-2">500+</h3>
              <p className="text-gray-600 font-medium">Satisfied Customers</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-4xl font-extrabold text-indigo-600 mb-2">24/7</h3>
              <p className="text-gray-600 font-medium">Support Available</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}