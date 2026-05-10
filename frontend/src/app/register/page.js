"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Mail, Lock, Eye, EyeOff, CheckCircle, XCircle, ArrowLeft } from "lucide-react";

export default function Register() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER",
  });

  const [rules, setRules] = useState({
    length: false,
    capital: false,
    number: false,
    symbol: false,
  });

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setFormData({ ...formData, password: val });
    setRules({
      length: val.length >= 8,
      capital: /[A-Z]/.test(val),
      number: /\d/.test(val),
      symbol: /[!@#$%^&*]/.test(val),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!Object.values(rules).every(Boolean)) {
      alert("Please satisfy all password requirements.");
      return;
    }

    try {
      await axios.post("http://localhost:3000/auth/register", formData);
      alert(
        formData.role === "ADMIN"
          ? "Request sent! Wait for approval."
          : "Registered successfully!"
      );
      router.push("/login");
    } catch {
      alert("Registration failed or email already exists.");
    }
  };

  const RuleItem = ({ ok, text }) => (
    <div className="flex items-center gap-2 text-sm">
      {ok ? (
        <CheckCircle size={16} className="text-green-600" />
      ) : (
        <XCircle size={16} className="text-red-500" />
      )}
      <span className={ok ? "text-green-600" : "text-gray-500"}>{text}</span>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4 relative">
      
      {/* Back to Home Button */}
      <Link href="/" className="absolute top-8 left-8 text-white flex items-center gap-2 font-semibold hover:opacity-80 transition z-10">
        <ArrowLeft size={20} /> Back to Home
      </Link>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 animate-fadeIn">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800">
            Create Account
          </h1>
          <p className="text-gray-500 mt-2">
            Join <span className="text-indigo-600 font-semibold">TechHive</span>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div className="relative">
            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Email address"
              required
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              className="w-full pl-11 pr-12 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
              onChange={handlePasswordChange}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Password Rules */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <RuleItem ok={rules.length} text="At least 8 characters" />
            <RuleItem ok={rules.capital} text="1 capital letter" />
            <RuleItem ok={rules.number} text="1 number" />
            <RuleItem ok={rules.symbol} text="1 symbol (!@#$%^&*)" />
          </div>

          {/* Role */}
          <select
            className="w-full py-3 px-4 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
            onChange={(e) =>
              setFormData({ ...formData, role: e.target.value })
            }
          >
            <option value="CUSTOMER">Customer</option>
            <option value="ADMIN">Admin</option>
          </select>

          <button className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 hover:scale-[1.01] transition">
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}