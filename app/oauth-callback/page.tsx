'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext';
import axios from 'axios';
import { API_URL } from '@/app/context/AuthContext';
import { Home, User, Loader2 } from 'lucide-react';

export default function OAuthCallbackPage() {
  const { data: session, status } = useSession();
  const { setUser } = useAuth() as any;
  const router = useRouter();
  const [step, setStep] = useState<'loading' | 'choose-role' | 'done'>('loading');
  const [role, setRole] = useState<'tenant' | 'landlord'>('tenant');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session?.user?.email) {
      router.replace('/login');
      return;
    }
    setStep('choose-role');
  }, [session, status, router]);

  const handleContinue = async () => {
    if (!session?.user) return;
    setSubmitting(true);
    try {
      const res = await axios.post(`${API_URL}/auth/oauth`, {
        email: session.user.email,
        fullName: session.user.name,
        provider: (session as any).provider || 'google',
        role,
      });

      const userData = {
        ...res.data,
        token: res.data.token,
      };

      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      if (userData.role === 'landlord') {
        router.replace('/landlord/dashboard');
      } else {
        router.replace('/tenant/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
      setSubmitting(false);
    }
  };

  if (step === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <Loader2 size={40} className="animate-spin text-[#f05a1e] mx-auto mb-4" />
          <p className="text-[15px] font-bold text-gray-700">Signing you in...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] p-6">
      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-[480px]">
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">👋</div>
          <h1 className="text-[28px] font-extrabold text-black mb-2">
            Welcome, {session?.user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-[14px] font-medium text-gray-600">
            Just one more step — are you a tenant or a landlord?
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-[13px] font-bold p-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => setRole('tenant')}
            className={`flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all ${
              role === 'tenant'
                ? 'border-[#f05a1e] bg-orange-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <User size={32} className={role === 'tenant' ? 'text-[#f05a1e]' : 'text-gray-400'} />
            <span className="text-[14px] font-extrabold text-black">I&apos;m a Tenant</span>
            <span className="text-[11px] font-medium text-gray-500 text-center">Looking for a property to rent</span>
          </button>

          <button
            onClick={() => setRole('landlord')}
            className={`flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all ${
              role === 'landlord'
                ? 'border-[#f05a1e] bg-orange-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Home size={32} className={role === 'landlord' ? 'text-[#f05a1e]' : 'text-gray-400'} />
            <span className="text-[14px] font-extrabold text-black">I&apos;m a Landlord</span>
            <span className="text-[11px] font-medium text-gray-500 text-center">I have a property to list</span>
          </button>
        </div>

        <button
          onClick={handleContinue}
          disabled={submitting}
          className="w-full py-4 bg-[#f05a1e] text-white font-extrabold text-[16px] rounded-xl hover:bg-[#d84e18] transition-colors shadow-md disabled:opacity-70 flex items-center justify-center gap-2"
        >
          {submitting ? <><Loader2 size={20} className="animate-spin" /> Setting up...</> : 'Continue →'}
        </button>
      </div>
    </div>
  );
}
