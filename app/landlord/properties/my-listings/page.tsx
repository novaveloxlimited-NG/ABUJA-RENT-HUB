'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Home, Users, Eye, ChevronDown, PenLine } from 'lucide-react';
import { useLandlord } from '@/app/context/LandlordContext';

export default function MyListingsPage() {
  const { properties, stats } = useLandlord();

  return (
    <div>
      {/* Header Area */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight">
            My Listings
          </h1>
          <p className="text-[14px] font-bold text-black">
            Manage and track all your listings in one place
          </p>
        </div>
        <Link href="/landlord/properties/add-listing" className="bg-[#f05a1e] hover:bg-[#d84e18] text-white px-6 py-3 rounded font-extrabold text-[15px] transition-colors shadow-md">
          + Add listings
        </Link>
      </div>

      {/* Stats and Sort Row */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-12">
          
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <Home size={20} className="text-[#f05a1e]" />
              <span className="text-[13px] font-bold text-[#f05a1e]">Total Properties</span>
            </div>
            <span className="text-[32px] font-extrabold text-black">{stats.totalProperties}</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <Users size={20} className="text-black" />
              <span className="text-[13px] font-bold text-black">Occupied</span>
            </div>
            <span className="text-[32px] font-extrabold text-black">{stats.occupied}</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <Eye size={20} className="text-gray-500" />
              <span className="text-[13px] font-bold text-black">Viewed</span>
            </div>
            <span className="text-[32px] font-extrabold text-black">{stats.viewed}</span>
          </div>

        </div>

        <div className="flex items-center gap-2 text-[14px] font-bold text-black cursor-pointer">
          Sort by : newest <ChevronDown size={16} />
        </div>
      </div>

      {/* Properties List Container */}
      <div className="border border-gray-200 rounded-xl bg-white p-8">
        <h2 className="text-[28px] font-extrabold text-black mb-8">My Properties</h2>
        
        <div className="space-y-10">
          {properties.map((property) => (
            <div key={property.id} className="flex items-center justify-between border-b border-gray-100 pb-8 last:border-0 last:pb-0">
              <div className="flex gap-8">
                {/* Collage */}
                <div className="w-[200px] h-[160px] rounded-lg overflow-hidden flex gap-1 relative shrink-0">
                  <div className="w-1/2 relative h-full">
                    <Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" />
                  </div>
                  <div className="w-1/2 flex flex-col gap-1">
                    <div className="h-1/2 relative">
                      <Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" />
                    </div>
                    <div className="h-1/2 flex gap-1">
                      <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                      <div className="w-1/3 relative"><Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" /></div>
                      <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                    </div>
                  </div>
                </div>
                
                {/* Details */}
                <div className="flex flex-col justify-center">
                  <h3 className="text-[18px] font-extrabold text-black mb-2">{property.title}</h3>
                  <p className="text-[13px] font-bold text-black mb-2">{property.location}</p>
                  <p className="text-[13px] font-bold text-black mb-3">{property.status}</p>
                  <p className="text-[20px] font-extrabold text-black">₦{property.rent.toLocaleString()}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-12">
                <div className="bg-[#E68A35] text-white px-8 py-2 rounded font-bold text-[14px]">
                  {property.status}
                </div>
                <div className="flex items-center gap-8">
                  <button className="text-[14px] font-bold text-black hover:text-[#f05a1e]">Preview</button>
                  <button className="flex items-center gap-2 text-[14px] font-bold text-black hover:text-[#f05a1e]">
                    <PenLine size={16} /> Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
