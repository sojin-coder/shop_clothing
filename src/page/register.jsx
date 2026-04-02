import React from 'react';
import { User, Mail, Lock, Chrome, Facebook, ArrowRight } from 'lucide-react';

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-10 mt-[-50px]">
      {/* Main Container */}
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-[40px] overflow-hidden shadow-2xl">
        
        {/* Left Side: Image Section */}
        <div className="w-full md:w-1/2 h-64 md:h-auto relative">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
            alt="Store Interior" 
            className="w-full h-full object-cover"
          />
          {/* Overlay to soften the image if needed */}
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* Right Side: Register Form */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-black text-center mb-8 uppercase tracking-tight">
            Register
          </h2>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {/* Full Name */}
            <div className="relative">
              <input
                type="text"
                placeholder="Full name"
                className="w-full border border-gray-400 rounded-sm py-2 px-3 text-sm focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-400 rounded-sm py-2 px-3 text-sm focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full border border-gray-400 rounded-sm py-2 px-3 text-sm focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type="password"
                placeholder="Confirm password"
                className="w-full border border-gray-400 rounded-sm py-2 px-3 text-sm focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Join Now Button */}
            <button className="w-full bg-black text-white py-2.5 text-sm font-medium hover:bg-gray-800 transition-colors mt-2">
              Join now
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-xs text-gray-500 font-medium">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Social Register */}
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center gap-3 bg-[#e0e0e0] py-2.5 rounded-sm hover:bg-gray-300 transition-colors text-sm font-medium text-gray-700">
              <Chrome size={18} className="text-red-500" /> Register With Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 bg-black py-2.5 rounded-sm hover:bg-gray-900 transition-colors text-sm font-medium text-white">
              <Facebook size={18} className="text-blue-500 fill-blue-500" /> Register With Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;