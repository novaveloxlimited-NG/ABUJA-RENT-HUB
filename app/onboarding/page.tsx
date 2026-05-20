import Image from 'next/image';
import { ArrowRight, ShieldCheck, Phone } from 'lucide-react';
import Link from 'next/link';

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans overflow-hidden">
      {/* Navbar */}
      <header className="flex items-center px-6 lg:px-10 xl:px-16 py-6 absolute top-0 w-full lg:w-[85%] xl:w-[80%] z-30">
        <div className="flex items-center">
          {/* Logo */}
          <div className="relative w-28 h-14">
            <Image 
              src="/Abuja Logo.jpeg" 
              alt="Abuja Rent Hub" 
              fill
              className="object-contain object-left" 
            />
          </div>
        </div>
        
        <nav className="hidden lg:flex flex-1 justify-center items-center gap-6 xl:gap-10 font-semibold text-black text-[15px] px-4">
          <Link href="#" className="hover:text-[#f05a1e] transition-colors">Home</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors">Listing</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors">How it Works</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors">About Us</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors whitespace-nowrap">Contact</Link>
        </nav>

        <div className="hidden sm:flex items-center gap-3 xl:gap-4 text-sm font-semibold ml-auto">
          <Link href="/login" className="px-5 py-2 xl:px-6 xl:py-2.5 border border-[#f05a1e] text-black rounded hover:bg-orange-50 transition-colors">
            Sign In
          </Link>
          <Link href="/signup" className="px-5 py-2 xl:px-6 xl:py-2.5 bg-[#f05a1e] text-white rounded hover:bg-[#d84e18] transition-colors">
            Sign Up
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex relative pt-[120px]">
        {/* Left Content */}
        <div className="w-full lg:w-[48%] flex flex-col justify-center px-6 lg:px-16 z-20 pb-20">
          <h2 className="text-[#f05a1e] font-bold text-sm tracking-widest mb-6 uppercase">
            Welcome to Abuja Rent Hub
          </h2>
          
          <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-extrabold text-black leading-[1.1] mb-2 tracking-tight">
            Find. Connect. Move In.
          </h1>
          <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-extrabold text-black leading-[1.1] mb-12 tracking-tight">
            The <span className="text-[#f05a1e]">Smart</span> Way.
          </h1>
          
          <div>
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#f05a1e] text-white font-semibold rounded hover:bg-[#d84e18] transition-colors text-base shadow-lg shadow-orange-500/30">
              Get Started <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Right Content / Image Side */}
        <div className="hidden lg:block absolute top-0 right-0 w-[55%] h-full">
          {/* Background Shape */}
          <div className="absolute top-0 right-0 w-full h-[100%] bg-[#92BFC9] rounded-tl-[100px] overflow-hidden">
            {/* The Building Image */}
            <div className="relative w-full h-full">
              <Image 
                src="/Picture 2.jpeg" 
                alt="Building" 
                fill
                className="object-cover object-center scale-105" 
                priority
              />
            </div>
          </div>

          {/* Skip Button */}
          <div className="absolute top-[30px] right-8 z-30">
            <Link href="/signup" className="flex items-center gap-2 px-5 py-2 bg-white text-gray-800 font-semibold rounded hover:bg-gray-50 transition-colors shadow-md text-sm">
              Skip <ArrowRight size={16} />
            </Link>
          </div>

          {/* Floating Badges */}
          {/* Badge 1 - Verified Landlords */}
          <div className="absolute top-[20%] left-[25%] bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-xl flex items-center gap-4 z-20">
            <div className="text-[#f05a1e] border border-[#f05a1e] rounded p-1.5 flex items-center justify-center">
              <ShieldCheck size={28} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Verified Landlords</h3>
              <p className="text-xs text-gray-600">100% verified for your safety</p>
            </div>
          </div>

          {/* Badge 2 - Direct Contact */}
          <div className="absolute top-[52%] left-[3%] bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-xl flex items-center gap-4 z-20">
            <div className="text-[#f05a1e] border border-[#f05a1e] rounded p-1.5 flex items-center justify-center">
              <Phone size={28} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Direct Contact</h3>
              <p className="text-xs text-gray-600">Talk to landlord directly</p>
            </div>
          </div>

          {/* Badge 3 - No Hidden Charges */}
          <div className="absolute bottom-[15%] left-[35%] bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-xl flex items-center gap-4 z-20">
            <div className="text-[#f05a1e] border border-[#f05a1e] rounded p-1.5 w-[42px] h-[42px] flex items-center justify-center font-bold text-2xl leading-none">
              ₦
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">No Hidden Charges</h3>
              <p className="text-xs text-gray-600">Full price transperacy</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}