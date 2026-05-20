'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, BedDouble, Bath, Square, ChevronDown, AlignJustify, LayoutGrid } from 'lucide-react';
import { useAppContext } from '@/app/context/AppContext';
import { useState } from 'react';

export default function SavedListingsPage() {
  const { properties, savedPropertyIds, toggleSavedProperty } = useAppContext();
  
  const [filterLocation, setFilterLocation] = useState('All Locations');
  const [filterType, setFilterType] = useState('All Types');
  const [filterPrice, setFilterPrice] = useState('Any Price');
  const [filterBeds, setFilterBeds] = useState('Any');

  const savedProperties = properties.filter(p => {
    if (!savedPropertyIds.includes(p.id)) return false;
    
    // Location Filter
    if (filterLocation !== 'All Locations' && !p.location.toLowerCase().includes(filterLocation.toLowerCase())) return false;
    
    // Type Filter
    if (filterType !== 'All Types') {
      const pTitle = p.title.toLowerCase();
      const fType = filterType.toLowerCase();
      if (!pTitle.includes(fType)) return false;
    }
    
    // Price Filter
    if (filterPrice !== 'Any Price') {
      if (filterPrice === 'Under ₦1M' && p.rent >= 1000000) return false;
      if (filterPrice === '₦1M - ₦3M' && (p.rent < 1000000 || p.rent > 3000000)) return false;
      if (filterPrice === '₦3M - ₦5M' && (p.rent < 3000000 || p.rent > 5000000)) return false;
      if (filterPrice === 'Above ₦5M' && p.rent <= 5000000) return false;
    }
    
    // Beds Filter
    if (filterBeds !== 'Any') {
      if (filterBeds === '5+' && parseInt(p.bedrooms) < 5) return false;
      if (filterBeds !== '5+' && p.bedrooms !== filterBeds) return false;
    }
    
    return true;
  });

  return (
    <div>
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 pb-6 border-b border-gray-200">
        <div>
          <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight">Saved Listings</h1>
          <p className="text-[14px] font-medium text-gray-500">Properties you&apos;ve saved to review later.</p>
        </div>
        
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-bold text-gray-600">Sort by:</span>
            <div className="border border-gray-300 rounded px-3 py-1.5 bg-white flex items-center gap-2 cursor-pointer text-[13px] font-extrabold text-black">
              Newest <ChevronDown size={14} />
            </div>
          </div>
          
          <div className="flex bg-gray-100 rounded p-1 border border-gray-200">
            <button className="bg-orange-100 text-[#f05a1e] p-1.5 rounded shadow-sm">
              <LayoutGrid size={16} />
            </button>
            <button className="text-gray-400 p-1.5 rounded hover:bg-gray-200">
              <AlignJustify size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Mini Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        
        <div className="flex-1 min-w-[140px]">
          <label className="block text-[12px] font-bold text-black mb-1">Location</label>
          <div className="relative border border-gray-300 rounded bg-white text-[13px] font-semibold text-gray-700">
            <select 
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="w-full appearance-none px-3 py-2 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="All Locations">All Locations</option>
              <option value="Wuse">Wuse</option>
              <option value="Maitama">Maitama</option>
              <option value="Asokoro">Asokoro</option>
              <option value="Garki">Garki</option>
              <option value="Jabi">Jabi</option>
              <option value="Gwarinpa">Gwarinpa</option>
              <option value="Utako">Utako</option>
              <option value="Guzape">Guzape</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex-1 min-w-[140px]">
          <label className="block text-[12px] font-bold text-black mb-1">Property Type</label>
          <div className="relative border border-gray-300 rounded bg-white text-[13px] font-semibold text-gray-700">
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full appearance-none px-3 py-2 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="All Types">All Types</option>
              <option value="Apartment">Apartment</option>
              <option value="Duplex">Duplex</option>
              <option value="House">House</option>
              <option value="Studio">Studio</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex-1 min-w-[140px]">
          <label className="block text-[12px] font-bold text-black mb-1">Price Range</label>
          <div className="relative border border-gray-300 rounded bg-white text-[13px] font-semibold text-gray-700">
            <select 
              value={filterPrice}
              onChange={(e) => setFilterPrice(e.target.value)}
              className="w-full appearance-none px-3 py-2 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="Any Price">Any Price</option>
              <option value="Under ₦1M">Under ₦1M</option>
              <option value="₦1M - ₦3M">₦1M - ₦3M</option>
              <option value="₦3M - ₦5M">₦3M - ₦5M</option>
              <option value="Above ₦5M">Above ₦5M</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex-1 min-w-[140px]">
          <label className="block text-[12px] font-bold text-black mb-1">Bedrooms</label>
          <div className="relative border border-gray-300 rounded bg-white text-[13px] font-semibold text-gray-700">
            <select 
              value={filterBeds}
              onChange={(e) => setFilterBeds(e.target.value)}
              className="w-full appearance-none px-3 py-2 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="Any">Any</option>
              <option value="1">1 Bedroom</option>
              <option value="2">2 Bedrooms</option>
              <option value="3">3 Bedrooms</option>
              <option value="4">4 Bedrooms</option>
              <option value="5+">5+ Bedrooms</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex-1 min-w-[140px] flex items-end">
          <button className="w-full border border-gray-300 rounded px-3 py-2 flex items-center justify-between bg-white text-[13px] font-extrabold text-black cursor-pointer hover:bg-gray-50">
            More Filters <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
          </button>
        </div>
      </div>

      {/* Properties Grid */}
      {savedProperties.length === 0 ? (
        <div className="text-center py-20 bg-white border border-gray-200 rounded-xl">
          <Heart size={48} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-[18px] font-extrabold text-black mb-2">No saved listings yet</h2>
          <p className="text-[14px] text-gray-500 mb-6">Properties you heart will show up here.</p>
          <Link href="/listings" className="bg-[#f05a1e] text-white px-6 py-2.5 rounded font-extrabold text-[13px] hover:bg-[#d84e18]">
            Browse Listings
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProperties.map(property => (
            <div key={property.id} className="bg-white rounded-xl overflow-hidden border border-gray-200 group flex flex-col">
              
              <Link href={`/listings/${property.id}`} className="block relative h-[200px] w-full overflow-hidden cursor-pointer shrink-0">
                <Image src={property.images[0] || '/Picture 2.jpeg'} alt={property.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    toggleSavedProperty(property.id);
                  }}
                  className="absolute top-4 right-4 w-8 h-8 rounded bg-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                >
                  <Heart size={16} className="fill-[#f05a1e] text-[#f05a1e]" />
                </button>
              </Link>
              
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[15px] font-extrabold text-black mb-1 line-clamp-1">{property.title}</h3>
                  <div className="text-[12px] font-medium text-gray-500 mb-2">{property.location}, Abuja</div>
                  <div className="text-[20px] font-extrabold text-[#f05a1e] mb-4">₦{property.rent.toLocaleString()}/year</div>
                  
                  <div className="flex items-center gap-4 text-[12px] font-semibold text-gray-600 mb-4">
                    <div className="flex items-center gap-1.5"><BedDouble size={14} /> {property.bedrooms} Beds</div>
                    <div className="flex items-center gap-1.5"><Bath size={14} /> {property.bedrooms} Baths</div>
                    <div className="flex items-center gap-1.5"><Square size={14} /> 120 Sqm</div>
                  </div>
                </div>

                <div className="bg-[#E8F5E9] text-[#2E7D32] text-center py-2 rounded text-[14px] font-extrabold">
                  Verified
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
