import Image from 'next/image';
import Link from 'next/link';
import { Search, MapPin, BedDouble, Bath, Home as HomeIcon, Building } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
      {/* Header */}
      <header className="flex items-center justify-between px-6 lg:px-12 xl:px-20 py-6 bg-white z-50 relative">
        <div className="flex items-center">
          {/* Logo */}
          <div className="relative w-32 h-14">
            <Image 
              src="/Abuja Logo.jpeg" 
              alt="Abuja Rent Hub" 
              fill
              className="object-contain object-left" 
            />
          </div>
        </div>
        
        <nav className="hidden lg:flex flex-1 justify-center items-center gap-10 xl:gap-14 font-semibold text-black text-[15px]">
          <Link href="#" className="hover:text-[#f05a1e] transition-colors">Home</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors">Listing</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors">How it Works</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors">About Us</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors whitespace-nowrap">Contact</Link>
        </nav>

        <div className="hidden sm:flex items-center gap-4 text-sm font-semibold">
          <Link href="/login" className="px-6 py-2.5 border border-[#f05a1e] text-black rounded hover:bg-orange-50 transition-colors">
            Sign In
          </Link>
          <Link href="/signup" className="px-6 py-2.5 bg-[#f05a1e] text-white rounded hover:bg-[#d84e18] transition-colors">
            Sign Up
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative pt-8 pb-40">
        <div className="flex flex-col lg:flex-row px-6 lg:px-12 xl:px-20 max-w-[1600px] mx-auto relative">
          
          {/* Left Hero Content */}
          <div className="w-full lg:w-[45%] xl:w-[40%] pt-12 lg:pt-20 z-10 relative">
            <h1 className="text-[50px] lg:text-[64px] xl:text-[72px] font-extrabold text-black leading-[1.1] tracking-tight mb-6">
              Find Your Perfect <br />
              <span className="text-[#f05a1e]">Home in Abuja</span>
            </h1>
            <p className="text-[15px] font-semibold text-gray-800 mb-12 max-w-[420px] leading-relaxed">
              Browse / Upload verified properties,connect with trusted landlord and rent with confidence
            </p>

            {/* Floating Property Card */}
            <div className="w-[340px] bg-white rounded-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] p-3 border border-gray-100 relative">
              <div className="relative w-full h-[180px] rounded-lg overflow-hidden mb-4">
                <Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" />
                <div className="absolute top-3 right-3 bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold px-3 py-1.5 rounded-md">
                  Featured
                </div>
              </div>
              <h3 className="font-bold text-[15px] text-black mb-2">2 Bedroom Apartment</h3>
              <div className="flex items-center text-gray-600 text-[13px] font-medium mb-3">
                <MapPin size={14} className="mr-1" /> Wuse 2,Abuja
              </div>
              <div className="font-extrabold text-[15px] text-black mb-4">₦5,500,000/ year</div>
              
              <div className="flex items-center gap-6 border-t border-gray-100 pt-3 text-[13px] text-gray-700 font-semibold">
                <div className="flex items-center gap-1.5"><BedDouble size={16} /> 2 beds</div>
                <div className="flex items-center gap-1.5"><Bath size={16} /> 3 toilets</div>
              </div>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="w-full lg:w-[55%] xl:w-[60%] h-[500px] lg:h-[700px] relative mt-12 lg:mt-0 lg:absolute lg:right-0 lg:top-0">
            <div className="relative w-full h-full lg:rounded-l-[40px] overflow-hidden">
              <Image src="/Picture 3.jpeg" alt="Living Room Interior" fill className="object-cover object-center" priority />
            </div>
          </div>

        </div>

        {/* Floating Search Bar */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-[120px] lg:-bottom-[45px] z-30 w-[90%] max-w-[1200px] bg-white rounded-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] border border-gray-100 p-6 flex flex-col md:flex-row items-end md:items-center gap-4 lg:gap-6">
          
          <div className="flex-1 w-full">
            <label className="block text-[14px] font-extrabold text-black mb-2">Location</label>
            <div className="relative border border-gray-300 rounded p-3.5 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-gray-700">
                <MapPin size={16} className="text-gray-400" /> Wuse 2,Abuja
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>

          <div className="flex-1 w-full">
            <label className="block text-[14px] font-extrabold text-black mb-2">Property Type</label>
            <div className="relative border border-gray-300 rounded p-3.5 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-gray-700">
                Any Type
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>

          <div className="flex-1 w-full">
            <label className="block text-[14px] font-extrabold text-black mb-2">Min Price</label>
            <div className="relative border border-gray-300 rounded p-3.5 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-gray-700">
                800,000
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>

          <div className="flex-1 w-full">
            <label className="block text-[14px] font-extrabold text-black mb-2">Max Price</label>
            <div className="relative border border-gray-300 rounded p-3.5 flex items-center justify-between cursor-pointer hover:border-gray-400 transition-colors">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-gray-700">
                2,000,0000
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>

          <button className="bg-[#f05a1e] hover:bg-[#d84e18] text-white px-8 py-3.5 rounded font-extrabold text-[15px] flex items-center justify-center gap-2 w-full md:w-auto md:min-w-[200px] h-[52px] shadow-md">
            <Search size={18} strokeWidth={2.5} /> Search Properties
          </button>

        </div>
      </main>

      {/* Bottom Action Cards */}
      <section className="px-6 lg:px-12 xl:px-20 max-w-[1400px] mx-auto pt-40 pb-20">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          
          {/* Tenant Card */}
          <div className="bg-white flex flex-col sm:flex-row items-center gap-8 lg:pr-12">
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
                <h2 className="text-[32px] font-extrabold text-black tracking-tight">I&apos;m looking to rent</h2>
                <HomeIcon size={26} className="text-black" />
              </div>
              <p className="text-[14px] font-semibold text-gray-600 mb-8">Find your next home from our verified listings</p>
              <Link href="/tenant/dashboard" className="inline-block bg-black text-white px-8 py-4 rounded font-extrabold text-[15px] hover:bg-gray-800 transition-colors shadow-lg">
                Browse Properties
              </Link>
            </div>
            <div className="w-[180px] h-[180px] bg-green-50 rounded-2xl flex items-center justify-center overflow-hidden relative shadow-sm">
               {/* using Picture 2 as placeholder since we don&apos;t have the illustration assets */}
               <div className="absolute inset-0 flex items-center justify-center p-4">
                 <p className="text-xs text-center text-gray-400 font-bold">Tenant Illustration Placeholder</p>
               </div>
            </div>
          </div>

          {/* Landlord Card */}
          <div className="bg-white flex flex-col sm:flex-row items-center gap-8 lg:pl-12">
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
                <h2 className="text-[32px] font-extrabold text-black tracking-tight">I&apos;m a Landlord</h2>
                <Building size={26} className="text-black" />
              </div>
              <p className="text-[14px] font-semibold text-gray-600 mb-8">List your property and find verified tenants</p>
              <Link href="/landlord/dashboard" className="inline-block bg-[#f05a1e] text-white px-8 py-4 rounded font-extrabold text-[15px] hover:bg-[#d84e18] transition-colors shadow-lg shadow-orange-500/30">
                List Properties
              </Link>
            </div>
            <div className="w-[180px] h-[180px] bg-orange-50 rounded-2xl flex items-center justify-center overflow-hidden relative shadow-sm">
               {/* using Picture 3 as placeholder since we don&apos;t have the illustration assets */}
               <div className="absolute inset-0 flex items-center justify-center p-4">
                 <p className="text-xs text-center text-gray-400 font-bold">Landlord Illustration Placeholder</p>
               </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
