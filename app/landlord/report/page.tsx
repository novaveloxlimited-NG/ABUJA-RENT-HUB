'use client';

import Image from 'next/image';
import { Home, Users, Eye, FileText } from 'lucide-react';
import { useLandlord } from '@/app/context/LandlordContext';

export default function ReportsPage() {
  const { stats } = useLandlord();

  return (
    <div>
      {/* Header Area */}
      <div className="flex items-end justify-between mb-8">
        <h1 className="text-[32px] font-extrabold text-black tracking-tight">
          Reports
        </h1>
        <span className="text-[14px] font-extrabold text-black">
          April 1-April 30, 2026
        </span>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-10 shadow-sm">
        
        {/* Top Stats */}
        <div className="flex justify-between items-center px-4 mb-16">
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

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <FileText size={18} className="text-gray-500" />
              <span className="text-[13px] font-bold text-black">New view Request</span>
            </div>
            <span className="text-[32px] font-extrabold text-black">{stats.newViewRequests}</span>
          </div>
        </div>

        {/* Bottom Split Section */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left: Request and Activity Summary */}
          <div className="flex-1">
            <h3 className="text-[18px] font-extrabold text-black mb-10">Request and Activity Summary</h3>
            
            <div className="space-y-10">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-extrabold text-black">Inspection Request</span>
                <span className="text-[14px] font-extrabold text-black">25</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-extrabold text-black">House Occupied after Viewing</span>
                <span className="text-[14px] font-extrabold text-black">6</span>
              </div>
            </div>
          </div>

          {/* Right: Most Requested Property */}
          <div className="w-[400px] flex flex-col items-center shrink-0">
            <h3 className="text-[16px] font-extrabold text-black mb-6 text-center">Most Requested Property</h3>
            
            {/* Collage */}
            <div className="w-[320px] h-[260px] rounded-xl overflow-hidden flex gap-1 relative mb-6">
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
            <div className="text-center w-full">
              <h4 className="text-[20px] font-extrabold text-black mb-2">3 Bedrooms Apartment</h4>
              <div className="flex items-center justify-between px-4 mb-6">
                <span className="text-[14px] font-semibold text-black">Jabi</span>
                <span className="text-[14px] font-semibold text-black">10 View Requests</span>
              </div>
              <div className="text-[24px] font-extrabold text-black">
                ₦3,000,000
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
