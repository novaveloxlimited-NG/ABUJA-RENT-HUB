'use client';

import Link from 'next/link';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { signIn } from 'next-auth/react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'google' | 'apple' | null>(null);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Failed to login. Check your email and password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'apple') => {
    setOauthLoading(provider);
    setError('');
    try {
      // After OAuth, NextAuth redirects to /oauth-callback where role is picked
      await signIn(provider, { callbackUrl: '/oauth-callback' });
    } catch {
      setError(`Failed to sign in with ${provider}. Please try again.`);
      setOauthLoading(null);
    }
  };

  const inputClass = 'w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20 text-[15px] font-semibold text-black placeholder:text-gray-400 placeholder:font-medium';

  return (
    <>
      {/* Top right */}
      <div className="flex justify-end items-center gap-4 text-sm font-medium mb-10">
        <span className="text-gray-700">Don&apos;t have an account?</span>
        <Link href="/signup" className="px-6 py-2 border border-[#f05a1e] text-black rounded font-semibold hover:bg-orange-50 transition-colors">
          Sign Up
        </Link>
      </div>

      <div className="max-w-[480px] w-full mx-auto flex-1 flex flex-col justify-center">
        <h1 className="text-4xl md:text-[42px] font-extrabold text-black mb-3 tracking-tight">Welcome back!</h1>
        <p className="text-gray-900 text-[15px] mb-10 font-semibold">Login to your account to continue</p>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div className="text-red-600 text-[13px] font-bold bg-red-50 border border-red-200 p-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[13px] font-extrabold text-black block">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[13px] font-extrabold text-black block">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className={`${inputClass} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} strokeWidth={1.5} /> : <Eye size={20} strokeWidth={1.5} />}
              </button>
            </div>
            <div className="text-right pt-1">
              <Link href="#" className="text-[13px] font-bold text-red-600 hover:text-red-700 hover:underline">
                Forgot Password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-[#f05a1e] text-white font-bold text-xl rounded hover:bg-[#d84e18] transition-colors mt-2 shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? <><Loader2 size={20} className="animate-spin" /> Logging in...</> : 'Log In'}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-8">
          <div className="flex-1 border-t border-[#f05a1e]"></div>
          <span className="px-4 text-[13px] font-bold text-gray-900">Or continue with</span>
          <div className="flex-1 border-t border-[#f05a1e]"></div>
        </div>

        {/* OAuth Buttons */}
        <div className="grid grid-cols-2 gap-4">
          {/* Google */}
          <button
            onClick={() => handleOAuth('google')}
            disabled={!!oauthLoading}
            className="flex items-center justify-center gap-2 py-3.5 border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:border-gray-300 transition-all text-[13px] font-extrabold text-black disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {oauthLoading === 'google' ? (
              <Loader2 size={18} className="animate-spin text-gray-500" />
            ) : (
              <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            )}
            Continue with Google
          </button>

          {/* Apple */}
          <button
            onClick={() => handleOAuth('apple')}
            disabled={!!oauthLoading}
            className="flex items-center justify-center gap-2 py-3.5 border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:border-gray-300 transition-all text-[13px] font-extrabold text-black disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {oauthLoading === 'apple' ? (
              <Loader2 size={18} className="animate-spin text-gray-500" />
            ) : (
              <svg viewBox="0 0 814 1000" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.5-165.9-112.9c-69.6-87.3-124.4-217.2-124.4-340.7 0-235.4 155.1-360.1 307.2-360.1 79.9 0 146.4 52.2 196.5 52.2 47.8 0 122.3-55.4 214.1-55.4zm-126.8-199.4c36.5-43.8 63-104.8 63-165.9 0-8.3-.6-16.6-2-24.3-59.4 2.3-131.3 39.5-173.7 87.1-33.5 38.2-63 103.2-63 165.2 0 9 1.4 18 2 20.9 3.5.6 9 1.4 14.5 1.4 53.8 0 120.9-35.3 159.2-84.4z"/>
              </svg>
            )}
            Continue with Apple
          </button>
        </div>

        <div className="text-center mt-10 text-[15px] font-bold text-gray-900">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-[#f05a1e] hover:underline ml-1">Sign Up</Link>
        </div>
      </div>
    </>
  );
}
