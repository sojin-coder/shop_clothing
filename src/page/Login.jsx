import React from 'react';
import { Store, Mail, Lock, LogIn, Github, Chrome, Facebook } from 'lucide-react';
import { Link } from "react-router-dom";

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-10 font-sans mt-[-50px]">
      {/* Main Card Container */}
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-black rounded-[40px] overflow-hidden shadow-2xl border border-gray-800">
        
        {/* Left Side: Brand Section */}
        <div className="w-full md:w-1/2 bg-[#2d2d2d] flex flex-col items-center justify-center p-12 text-white">
          <div className="mb-6 bg-white/5 p-8 rounded-3xl">
             {/* ប្រើ Store icon ពី lucide-react */}
             <Store size={100} strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-black tracking-[0.2em] uppercase">
            Supermarket
          </h1>
        </div>

        {/* Right Side: Login Form Section */}
        <div className="w-full md:w-1/2 bg-black p-8 md:p-16 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back!</h2>
            <p className="text-gray-400 text-sm">
              Sign in to Continue. <br />
              Don't have an account yet?{' '}
              <Link to="/register" className="text-gray-300 underline decoration-gray-600 hover:text-white transition-colors">
                Create account
              </Link>
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {/* Email Input */}
            <div>
              <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2 font-semibold" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  className="w-full bg-transparent border border-gray-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-all"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2 font-semibold" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full bg-transparent border border-gray-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-all"
                placeholder="••••••••"
              />
              <div className="text-right mt-2">
                <a href="#" className="text-xs text-gray-500 hover:text-white transition-colors">
                  Forgot Password?
                </a>
              </div>
            </div>

            {/* Login Button */}
            <button className="w-full bg-white text-black font-bold py-3.5 rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 mt-4">
              Login <LogIn size={18} />
            </button>
          </form>

          {/* Social Logins */}
          <div className="flex flex-col sm:flex-row gap-3 mt-10">
            <button className="flex-1 flex items-center justify-center gap-2 border border-gray-800 rounded-xl py-2.5 px-4 text-[13px] text-gray-300 hover:bg-white/5 transition-colors">
              <Chrome size={16} /> Login With Google
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 border border-gray-800 rounded-xl py-2.5 px-4 text-[13px] text-gray-300 hover:bg-white/5 transition-colors">
              <Facebook size={16} /> Login With Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;