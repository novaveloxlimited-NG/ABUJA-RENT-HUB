import Image from 'next/image';
import { ShieldCheck, Phone, Mail } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex font-sans overflow-hidden">
      
      {/* Left Column (Image & Badges) */}
      <div className="hidden lg:block relative w-[45%] h-screen bg-gradient-to-b from-[#D4DFE5] to-[#2E5830] overflow-hidden">
        
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src="/Picture 2.jpeg" 
            alt="Building" 
            fill
            className="object-cover object-center" 
            priority
          />
        </div>



        {/* Big Logo Square */}
        <div className="absolute top-[5%] right-[5%] w-[65%] aspect-square bg-white shadow-2xl rounded-sm z-10 flex items-center justify-center p-8">
          <div className="relative w-full h-full">
            <Image 
              src="/Abuja Logo.jpeg" 
              alt="Abuja Rent Hub" 
              fill
              className="object-contain" 
            />
          </div>
        </div>

        {/* Floating Badges (Copied from Onboarding with adjusted positioning) */}
        {/* Badge 1 - Verified Landlords */}
        <div className="absolute top-[55%] right-[10%] bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-xl flex items-center gap-4 z-20">
          <div className="text-[#f05a1e] border border-[#f05a1e] rounded p-1.5 flex items-center justify-center">
            <ShieldCheck size={28} strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">Verified Landlords</h3>
            <p className="text-xs text-gray-600">100% verified for your safety</p>
          </div>
        </div>

        {/* Badge 2 - Direct Contact */}
        <div className="absolute top-[68%] left-[10%] bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-xl flex items-center gap-4 z-20">
          <div className="text-[#f05a1e] border border-[#f05a1e] rounded p-1.5 flex items-center justify-center">
            <Phone size={28} strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">Direct Contact</h3>
            <p className="text-xs text-gray-600">Talk to landlord directly</p>
          </div>
        </div>

        {/* Badge 3 - No Hidden Charges */}
        <div className="absolute bottom-[5%] right-[15%] bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-xl flex items-center gap-4 z-20">
          <div className="text-[#f05a1e] border border-[#f05a1e] rounded p-1.5 w-[42px] h-[42px] flex items-center justify-center font-bold text-2xl leading-none">
            ₦
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">No Hidden Charges</h3>
            <p className="text-xs text-gray-600">Full price transperacy</p>
          </div>
        </div>
      </div>

      {/* Right Column (Forms) */}
      <div className="flex-1 flex flex-col bg-white lg:rounded-tl-[60px] lg:rounded-bl-[60px] z-10 lg:-ml-10 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] relative overflow-y-auto min-h-screen">
        <div className="flex-1 flex flex-col pt-10 px-8 sm:px-16 lg:px-24 xl:px-32 pb-12 w-full max-w-[800px] mx-auto">
          {children}
        </div>
      </div>

    </div>
  );
}
