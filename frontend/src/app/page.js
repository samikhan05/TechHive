"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleShopNow = () => {
    const token = localStorage.getItem("token");
    const isValidToken = token && token !== "null" && token !== "undefined";

    if (isValidToken) {
      router.push("/customer/products");
    } else {
      router.push("/register");
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-950 text-white">

      {/*navbar*/}
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <div className="text-2xl font-extrabold tracking-tight text-indigo-400 flex items-center gap-2">
               TechHive
            </div>

            {/* Desktop Navigation*/}
            <div className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
              <Link href="/customer/products" className="hover:text-indigo-400 transition">Products</Link>
              <Link href="/about" className="hover:text-indigo-400 transition">About</Link>
              <Link href="/contact" className="hover:text-indigo-400 transition">Contact</Link>
              <Link 
                href="/login" 
                className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-full text-white font-semibold transition shadow-md hover:shadow-indigo-500/30"
              >
                Login
              </Link>
            </div>

            {/* Mobile Menu Button*/}
            <button 
              className="md:hidden text-gray-300 hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Dropdown Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden flex flex-col gap-4 pt-4 pb-2 border-t border-white/10 mt-4 animate-fadeIn">
              <Link href="/customer/products" className="text-gray-300 hover:text-indigo-400 py-2">Products</Link>
              <Link href="/about" className="text-gray-300 hover:text-indigo-400 py-2">About</Link>
              <Link href="/contact" className="text-gray-300 hover:text-indigo-400 py-2">Contact</Link>
              <Link href="/login" className="bg-indigo-600 text-center py-2 rounded-lg font-bold text-white">Login</Link>
            </div>
          )}
        </div>
      </nav>

      {/*hero section*/}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden px-4">

        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-35"></div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-black"></div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl text-center px-4 py-12 md:px-6 md:py-16 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl mx-4">

          <span className="inline-block mb-4 md:mb-6 px-4 py-2 text-xs md:text-sm font-semibold tracking-wide rounded-full bg-indigo-500/10 text-indigo-400">
            Smart Tech Store
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Upgrade Your Life with{" "}
            <span className="block md:inline mt-2 md:mt-0 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              TechHive
            </span>
          </h1>

          <p className="text-base md:text-xl text-gray-300 mb-8 md:mb-10 leading-relaxed max-w-2xl mx-auto">
            Shop the latest gadgets, accessories, and cutting-edge technology.
            Everything you need to stay connected, productive, and ahead.
          </p>

          {/* CTA Button */}
          <button
            onClick={handleShopNow}
            className="group bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 px-8 md:px-12 py-3 md:py-4 rounded-full text-base md:text-lg font-bold shadow-xl transition transform hover:scale-105 flex items-center gap-3 mx-auto"
          >
            Shop Now
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}