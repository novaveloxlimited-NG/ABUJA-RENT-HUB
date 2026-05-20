'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Search, Heart, MapPin, ChevronDown } from 'lucide-react';
import { useAppContext } from '@/app/context/AppContext';

export default function ListingsPage() {
  const { properties, savedPropertyIds, toggleSavedProperty } = useAppContext();

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans">
      
      {/* Header */}
      <header className="flex items-center justify-between px-6 lg:px-12 xl:px-20 py-4 bg-white border-b border-gray-100 z-50 sticky top-0">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link href="/home" className="relative w-28 h-12">
            <Image src="/Abuja Logo.jpeg" alt="Abuja Rent Hub" fill className="object-contain object-left" />
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex relative w-[300px] xl:w-[400px]">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by location, estate or property..." 
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#f05a1e] text-[13px] bg-gray-50"
            />
          </div>
        </div>
        
        <nav className="hidden lg:flex flex-1 justify-center items-center gap-8 font-semibold text-black text-[14px]">
          <Link href="/listings" className="text-[#f05a1e] border-b-2 border-[#f05a1e] pb-1">Listings</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors pb-1">How it Works</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors pb-1">About Us</Link>
          <Link href="#" className="hover:text-[#f05a1e] transition-colors pb-1">Contact</Link>
        </nav>

        <div className="flex items-center gap-6">
          <Link href="/tenant/saved" className="flex items-center gap-2 text-gray-700 font-bold text-[14px] hover:text-[#f05a1e] transition-colors">
            <Heart size={20} className={savedPropertyIds.length > 0 ? "fill-[#f05a1e] text-[#f05a1e]" : ""} /> 
            Saved
          </Link>
          <Link href="/login" className="flex items-center gap-2 text-gray-700 font-bold text-[14px]">
            <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center bg-gray-50">
              <span className="text-gray-500 text-xs text-center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
            </div>
            <ChevronDown size={14} />
          </Link>
        </div>
      </header>

      <main className="px-6 lg:px-12 xl:px-20 py-10 max-w-[1400px] mx-auto">
        
        {/* Page Title & Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight">Find Your Next Home in Abuja</h1>
            <p className="text-[14px] font-medium text-gray-600">Verified properties. No agents. No fraud.</p>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <span className="text-[14px] font-semibold text-gray-600">Sort by:</span>
            <div className="border border-gray-300 rounded px-4 py-2 bg-white flex items-center gap-2 cursor-pointer text-[14px] font-bold">
              Newest First <ChevronDown size={14} />
            </div>
          </div>
        </div>

        {/* Filters Box */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-10 flex flex-wrap gap-6 items-end">
          <div className="flex-1 min-w-[150px]">
            <label className="block text-[13px] font-extrabold text-black mb-2">Location</label>
            <div className="relative border border-gray-300 rounded p-2.5 flex items-center justify-between bg-white cursor-pointer">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-gray-700">
                <MapPin size={14} className="text-gray-400" /> All Locations
              </div>
              <ChevronDown size={14} className="text-gray-500" />
            </div>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-[13px] font-extrabold text-black mb-2">Property Type</label>
            <div className="relative border border-gray-300 rounded p-2.5 flex items-center justify-between bg-white cursor-pointer">
              <span className="text-[13px] font-semibold text-gray-700">All Types</span>
              <ChevronDown size={14} className="text-gray-500" />
            </div>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-[13px] font-extrabold text-black mb-2">Price Range</label>
            <div className="relative border border-gray-300 rounded p-2.5 flex items-center justify-between bg-white cursor-pointer">
              <span className="text-[13px] font-semibold text-gray-700">Any Price</span>
              <ChevronDown size={14} className="text-gray-500" />
            </div>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label className="block text-[13px] font-extrabold text-black mb-2">Bedrooms</label>
            <div className="relative border border-gray-300 rounded p-2.5 flex items-center justify-between bg-white cursor-pointer">
              <span className="text-[13px] font-semibold text-gray-700">Any</span>
              <ChevronDown size={14} className="text-gray-500" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-[13px] font-bold text-gray-500 hover:text-black transition-colors">Clear Filters</button>
            <button className="bg-[#f05a1e] text-white px-6 py-2.5 rounded text-[13px] font-extrabold hover:bg-[#d84e18] transition-colors shadow-sm">
              Apply Filters
            </button>
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map(property => {
            const isSaved = savedPropertyIds.includes(property.id);
            return (
              <div key={property.id} className="bg-gray-200/50 rounded-xl overflow-hidden border border-gray-100 group">
                <Link href={`/listings/${property.id}`} className="block relative h-[220px] w-full overflow-hidden cursor-pointer">
                  <Image src={property.images[0] || '/Picture 2.jpeg'} alt={property.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded flex items-center gap-1.5 shadow-sm">
                    <div className="w-3.5 h-3.5 rounded-full border border-green-500 flex items-center justify-center">
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <span className="text-[12px] font-extrabold text-black">Verified</span>
                  </div>
                </Link>
                <div className="p-5 bg-gray-200/50 flex justify-between items-start relative">
                  <div>
                    <div className="text-[20px] font-extrabold text-black mb-1">₦{property.rent.toLocaleString()}/year</div>
                    <div className="text-[13px] font-semibold text-gray-700">{property.title}</div>
                    <div className="text-[12px] font-medium text-gray-500">{property.location}, Abuja</div>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      toggleSavedProperty(property.id);
                    }}
                    className="absolute right-5 -top-5 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                  >
                    <Heart size={18} className={isSaved ? "fill-[#f05a1e] text-[#f05a1e]" : "text-gray-400"} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </main>
    </div>
  );
}
