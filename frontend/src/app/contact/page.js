"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react'; 

export default function Contact() {
  const router = useRouter();
  
  //navbar state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); //Mobile Menu State

  //from state
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await axios.post("http://localhost:3000/contact", form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      
      {/*navbar*/}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" 
                 onClick={() => router.push(isLoggedIn ? '/customer/products' : '/')}>
              <span className="font-extrabold text-2xl tracking-tight text-indigo-600">TechHive</span>
            </div>

            {/*desktop menu*/}
            <div className="hidden md:flex items-center space-x-8">
              {isLoggedIn ? (
                //logged in laptop
                <>
                  <Link href="/customer/products" className="text-gray-600 hover:text-indigo-600 font-medium transition">
                    All Products
                  </Link>
                  <Link href="/contact" className="text-indigo-600 font-bold transition">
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
                  <Link href="/about" className="text-gray-600 hover:text-indigo-600 font-medium transition">About</Link>
                  <Link href="/contact" className="text-indigo-600 font-bold transition">Contact</Link>
                  <Link href="/login" className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-md">
                    Login
                  </Link>
                </>
              )}
            </div>

            {/*mobile menu button which is only visible on mobile*/}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 hover:text-indigo-600 focus:outline-none">
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/*mobile dropdown menu*/}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 animate-fadeIn">
            <div className="px-4 pt-2 pb-4 space-y-2 flex flex-col">
              {isLoggedIn ? (
                //logged in mobile
                <>
                  <Link href="/customer/products" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                    All Products
                  </Link>
                  <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-indigo-600 bg-indigo-50">
                    Contact Us
                  </Link>
                  <Link href="/customer/cart" className="flex px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 justify-between">
                    My Cart 🛒 <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2 py-1 rounded-full">{cartCount} items</span>
                  </Link>
                  <button onClick={handleLogout} className="w-full text-left block px-3 py-2 rounded-md text-base font-bold text-red-600 hover:bg-red-50 mt-2">
                    Logout
                  </button>
                </>
              ) : (
                //guest mobile
                <>
                  <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                    Home
                  </Link>
                  <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                    About
                  </Link>
                  <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-indigo-600 bg-indigo-50">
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

      {/*contact content*/}
      <div className="py-16 px-4 sm:px-6 lg:px-8 animate-fadeIn">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Questions about our products or orders? Our team is ready to assist you.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800 mb-8">
              Send Us a Message
            </h2>

            {status === "success" && (
              <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-6 border border-green-200">
                ✅ Your message has been sent successfully.
              </div>
            )}

            {status === "error" && (
              <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 border border-red-200">
                ❌ Failed to send message. Please check your internet or try again.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows="5"
                  className="w-full px-4 py-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Write your message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button
                disabled={status === "sending"}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg shadow-md transition transform hover:scale-[1.02]"
              >
                {status === "sending" ? "Sending..." : "Submit Message"}
              </button>
            </form>
          </div>

          {/* Info + Socials + Map */}
          <div className="space-y-8">
            
            {/* Contact Info */}
            <div className="bg-gray-900 text-white p-10 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-semibold mb-8">
                Contact Information
              </h2>

              <div className="space-y-4 text-gray-300">
                <p><strong className="text-white">Address:</strong> Air University, E-9, Islamabad</p>
                <p><strong className="text-white">Email:</strong> contact@techhive.com</p>
                <p><strong className="text-white">Phone:</strong> +92 333 5129342</p>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 mt-10">
                <a
                  href="https://github.com/samikhan05" 
                  target="_blank"
                  className="p-3 rounded-full bg-white/10 hover:bg-indigo-600 transition flex items-center justify-center"
                >
                  <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/sami-khan-9002802a2" 
                  target="_blank"
                  className="p-3 rounded-full bg-white/10 hover:bg-indigo-600 transition flex items-center justify-center"
                >
                   <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a
                  href="https://instagram.com/sami.khann_" 
                  target="_blank"
                  className="p-3 rounded-full bg-white/10 hover:bg-indigo-600 transition flex items-center justify-center"
                >
                   <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>

            {/*Air University Location*/}
            <div className="bg-white p-2 rounded-2xl shadow-lg h-[380px] overflow-hidden">
              <iframe
                title="Air University Location"
                src="https://www.google.com/maps?q=33.71481,73.02380&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl object-cover"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}