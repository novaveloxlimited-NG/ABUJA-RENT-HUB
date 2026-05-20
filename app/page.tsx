'use client';

import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext';

export default function SplashPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    // If already logged in, skip straight to their dashboard
    if (!loading && user) {
      router.replace(user.role === 'landlord' ? '/landlord/dashboard' : '/tenant/dashboard');
      return;
    }
    // Otherwise proceed to onboarding after 6 seconds
    if (!loading) {
      const timer = setTimeout(() => {
        router.push('/onboarding');
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [router, user, loading]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans overflow-hidden">
      
      {/* Top Split Area */}
      <div className="flex w-full h-[calc(100vh-120px)]">
        
        {/* Left Side: White Background, Centered Content */}
        <div className="w-1/2 h-full bg-white flex flex-col items-center justify-center relative">
          <div className="flex flex-col items-center justify-center text-center max-w-lg px-8">
            
            {/* Logo */}
            <div className="relative w-[380px] h-[190px] mb-8">
              <Image 
                src="/Abuja Logo.jpeg" 
                alt="Abuja Rent Hub" 
                fill
                className="object-contain" 
                priority
              />
            </div>

            {/* Text */}
            <h1 className="text-xl md:text-[22px] font-bold text-black mb-3 tracking-wide">
              Find Verified Apartments in Abuja
            </h1>
            <p className="text-[12px] md:text-[13px] font-semibold text-gray-800 tracking-wide">
              <span className="text-[#f05a1e]">No agents. No Fraud.</span> Just direct contact with verified landlords.
            </p>

            {/* Loading Bar */}
            <div className="mt-16 w-full flex flex-col items-center">
              <div className="flex w-[200px] h-[4px] bg-[#e0e0e0] overflow-hidden rounded-full">
                <div 
                  className="h-full bg-[#f05a1e]" 
                  style={{ animation: 'loadingBar 6s ease-in-out forwards' }}
                ></div>
              </div>
              <style>{`
                @keyframes loadingBar {
                  0% { width: 0%; }
                  30% { width: 40%; }
                  70% { width: 75%; }
                  100% { width: 100%; }
                }
              `}</style>
              <p className="text-[11px] font-bold text-gray-800 mt-4 tracking-wider uppercase">
                Loading your perfect home
              </p>
            </div>

          </div>
        </div>

        {/* Right Side: Image and Orange Curve */}
        <div className="w-1/2 h-full relative overflow-hidden bg-[#E2EAEF]">
          <div className="absolute inset-0">
            <Image 
              src="/Picture 1.jpeg" 
              alt="Cityscape" 
              fill
              className="object-cover object-center" 
              priority
            />
          </div>
          
          {/* Orange Curve at bottom */}
          <div className="absolute bottom-[-15%] left-[-15%] w-[130%] h-[35%] bg-[#f05a1e] rounded-t-[100%]"></div>
        </div>
      </div>

      {/* Bottom Gray Bar spanning full width */}
      <div className="h-[120px] w-full bg-[#f4f2f1] flex items-center justify-around px-8 xl:px-24 2xl:px-48 z-10">
        
        {/* Badge 1 */}
        <div className="flex items-center gap-4">
          <div className="w-[60px] h-[60px] rounded-full border border-gray-400 bg-transparent flex items-center justify-center text-[#f05a1e]">
            <ShieldCheck size={28} strokeWidth={1} />
          </div>
          <div className="flex flex-col">
            <span className="text-[16px] font-bold text-black tracking-tight">Verified Landlords</span>
            <span className="text-[11px] font-bold text-gray-800 mt-1">100% verified for your safety</span>
          </div>
        </div>

        {/* Badge 2 */}
        <div className="flex items-center gap-4">
          <div className="w-[60px] h-[60px] rounded-full border border-gray-400 bg-transparent flex items-center justify-center text-[#f05a1e] font-bold text-3xl">
            ₦
          </div>
          <div className="flex flex-col">
            <span className="text-[16px] font-bold text-black tracking-tight">No Hidden Charges</span>
            <span className="text-[11px] font-bold text-gray-800 mt-1">Full price transperacy</span>
          </div>
        </div>

        {/* Badge 3 */}
        <div className="flex items-center gap-4">
          <div className="w-[60px] h-[60px] rounded-full border border-gray-400 bg-transparent flex items-center justify-center">
            {/* Empty circle per the mock */}
          </div>
          <div className="flex flex-col">
            <span className="text-[16px] font-bold text-black tracking-tight">Direct Contact</span>
            <span className="text-[11px] font-bold text-gray-800 mt-1">Talk to landlord directly</span>
          </div>
        </div>

      </div>

    </div>
  );
}
