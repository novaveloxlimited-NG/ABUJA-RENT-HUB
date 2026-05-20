'use client';

import Link from 'next/link';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { signIn } from 'next-auth/react';

export default function SignUpPage() {
  const [role, setRole] = useState<'tenant' | 'landlord'>('tenant');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'google' | 'apple' | null>(null);
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await register(fullName, email, password, role);
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'apple') => {
    setOauthLoading(provider);
    setError('');
    try {
      await signIn(provider, { callbackUrl: '/oauth-callback' });
    } catch {
      setError(`Failed to sign up with ${provider}. Please try again.`);
      setOauthLoading(null);
    }
  };


  return (
    <>
      {/* Top right header link */}
      <div className="flex justify-end items-center gap-4 text-sm font-medium mb-8">
        <span className="text-gray-700">Already have an account?</span>
        <Link href="/login" className="px-6 py-2 border border-[#f05a1e] text-black rounded font-semibold hover:bg-orange-50 transition-colors">
          Login
        </Link>
      </div>

      <div className="max-w-[500px] w-full mx-auto flex-1 flex flex-col justify-center pb-8">
        <h1 className="text-4xl md:text-[40px] font-extrabold text-black mb-3 tracking-tight">Create your account</h1>
        <p className="text-gray-900 text-[15px] mb-8 font-semibold">Join thousands of Nigerians finding their perfect homes.</p>

        {/* Role Toggle Tabs */}
        <div className="flex justify-between items-center text-[15px] font-bold mb-8">
          <button 
            onClick={() => setRole('tenant')}
            className={`pb-1 transition-all border-b-2 ${role === 'tenant' ? 'text-black border-[#f05a1e]' : 'text-gray-600 font-semibold border-transparent hover:text-black hover:border-gray-400'}`}
          >
            I&apos;m a Tenant
          </button>
          <button 
            onClick={() => setRole('landlord')}
            className={`pb-1 transition-all border-b-2 ${role === 'landlord' ? 'text-black border-[#f05a1e]' : 'text-gray-600 font-semibold border-transparent hover:text-black hover:border-gray-400'}`}
          >
            I&apos;m a Landlord
          </button>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {error && <div className="text-red-500 text-sm font-bold bg-red-50 p-3 rounded">{error}</div>}
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="space-y-1.5 flex-1">
              <label className="text-[13px] font-extrabold text-black block">Full Name</label>
              <input 
                type="text" 
                placeholder="Enter your full name" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20 text-[15px] font-semibold text-black placeholder:text-gray-400 placeholder:font-medium"
              />
            </div>
            <div className="space-y-1.5 flex-1">
              <label className="text-[13px] font-extrabold text-black block">Email address</label>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20 text-[15px] font-semibold text-black placeholder:text-gray-400 placeholder:font-medium"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[13px] font-extrabold text-black block">NIN ( National Identification Number)</label>
              <span className="text-[11px] font-semibold text-green-600">Your information is secure</span>
            </div>
            <input 
              type="text" 
              placeholder="Enter your 11-digit NIN" 
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20 text-[15px] font-semibold text-black placeholder:text-gray-400 placeholder:font-medium"
            />
            <p className="text-[11.5px] font-medium text-gray-700">We use your NIN to verify your identity and keep the platform safe.</p>
          </div>

          <div className="space-y-1.5 relative">
            <label className="text-[13px] font-extrabold text-black block">Create Password</label>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'} 
                placeholder="Enter Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20 text-[15px] font-semibold text-black placeholder:text-gray-400 placeholder:font-medium pr-12"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} strokeWidth={1.5} /> : <Eye size={20} strokeWidth={1.5} />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-extrabold text-black block">Referral Code( Optional)</label>
            <input 
              type="text" 
              placeholder="Enter Referral Code" 
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20 text-[15px] font-semibold text-black placeholder:text-gray-400 placeholder:font-medium"
            />
          </div>

          {/* Info Box */}
          <div className="p-4 border border-gray-200 rounded-md bg-white mt-4">
            <h4 className="text-[13px] font-extrabold text-black mb-1.5">Why do we need your NIN?</h4>
            <p className="text-xs text-black leading-relaxed font-medium">
              Your NIN helps us verify your identity, prevent fraud and ensure a safe rental experience for everyone.
            </p>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-4 bg-[#f05a1e] text-white font-bold text-xl rounded hover:bg-[#d84e18] transition-colors shadow-md mt-8 disabled:bg-opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? <><Loader2 size={20} className="animate-spin" /> Creating Account...</> : 'Create Account'}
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

        <div className="text-center mt-8 text-[13px] font-bold text-gray-900">
          By creating an account, you agree to our <Link href="#" className="text-red-600 hover:text-red-700 hover:underline">Terms of use</Link> and <Link href="#" className="text-red-600 hover:text-red-700 hover:underline">Privacy Policy</Link>.
        </div>
      </div>
    </>
  );
}
