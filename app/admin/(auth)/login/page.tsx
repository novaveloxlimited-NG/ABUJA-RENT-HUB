'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAdminAuth } from '@/app/admin/context/AdminAuthContext';

export default function AdminLoginPage() {
  const { login } = useAdminAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Panel */}
      <div className="hidden md:flex w-[55%] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#9ec5c8] via-[#6aabb0] to-[#3d7a6e]" />
        <div className="absolute top-8 left-8 z-10 bg-white rounded-lg p-3 shadow-lg">
          <div className="relative w-32 h-14">
            <Image src="/Abuja Logo.jpeg" alt="Abuja Rent Hub" fill className="object-contain object-left" />
          </div>
        </div>
        {/* Building image */}
        <div className="absolute bottom-0 left-0 right-0 h-[80%]">
          <Image
            src="/Picture 1.jpeg"
            alt="Building"
            fill
            className="object-cover object-center"
            onError={() => {}}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#3d7a6e]/60 to-transparent" />
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col justify-center px-10 md:px-16 lg:px-20 bg-white">
        {/* Top right sign-up link */}
        <div className="absolute top-6 right-8 flex items-center gap-3">
          <span className="text-[13px] font-semibold text-gray-600">Don&apos;t have an account?</span>
          <Link
            href="/signup"
            className="border border-[#f05a1e] text-[#f05a1e] px-5 py-2 rounded text-[13px] font-bold hover:bg-orange-50 transition-colors"
          >
            Sign Up
          </Link>
        </div>

        <div className="max-w-[440px] w-full">
          <h1 className="text-[34px] font-extrabold text-black mb-2 tracking-tight">Welcome back !</h1>
          <p className="text-[14px] font-semibold text-gray-500 mb-10">Login to your account to continue</p>

          {error && (
            <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-lg text-[13px] font-semibold text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[14px] font-bold text-black mb-2">Email</label>
              <input
                type="text"
                placeholder="Enter your 11-digit NIN / Email Address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3.5 text-[14px] font-semibold text-black placeholder:text-gray-400 focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20 transition-colors"
              />
            </div>

            <div>
              <label className="block text-[14px] font-bold text-black mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3.5 pr-12 text-[14px] font-semibold text-black placeholder:text-gray-400 focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <div className="flex justify-end mt-2">
                <button type="button" className="text-[13px] font-bold text-[#f05a1e] hover:underline">
                  Forgot Password?
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#f05a1e] hover:bg-[#d84e18] disabled:opacity-70 text-white py-4 rounded-lg text-[16px] font-extrabold transition-colors flex items-center justify-center gap-2 shadow-md mt-2"
            >
              {loading && <Loader2 size={18} className="animate-spin" />}
              Log In
            </button>
          </form>

          <p className="text-center mt-6 text-[13px] font-semibold text-gray-600">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-[#f05a1e] font-bold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
