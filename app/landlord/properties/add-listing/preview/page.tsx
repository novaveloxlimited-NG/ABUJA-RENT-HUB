'use client';

import { useLandlord } from '@/app/context/LandlordContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { MapPin, BedDouble, Bath, Utensils, ShieldCheck, Car, ArrowLeft, Lock } from 'lucide-react';
import Link from 'next/link';

export default function PreviewListingPage() {
  const { draftProperty } = useLandlord();
  const router = useRouter();

  if (!draftProperty) {
    return (
      <div className="p-10 text-center">
        <p className="mb-4">No draft property found.</p>
        <button onClick={() => router.push('/landlord/properties/add-listing')} className="text-[#f05a1e] underline">
          Go back to Add Listing
        </button>
      </div>
    );
  }

  return (
    <div className="font-sans max-w-[1200px] mx-auto pb-10 bg-white">
      
      {/* Top Header */}
      <div className="flex justify-between items-center mb-8 px-4 pt-4">
        <h1 className="text-[28px] font-extrabold text-[#f05a1e] tracking-tight">Preview</h1>
        
        {/* Right side next step button (hidden here to match mockup, or we can add "Next") */}
        <button 
          onClick={() => router.push('/landlord/properties/add-listing/review')}
          className="bg-black text-white px-6 py-2 rounded-lg font-bold text-[14px] hover:bg-gray-800"
        >
          Next: Review & Submit
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Column: Details */}
        <div className="w-full lg:w-[300px] shrink-0 space-y-8 px-4">
          <h2 className="text-[22px] font-extrabold text-black leading-tight">{draftProperty.title}</h2>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <MapPin size={24} className="text-black" />
              <span className="text-[14px] font-extrabold text-black">{draftProperty.location}</span>
            </div>
            <div className="flex items-center gap-4">
              <BedDouble size={24} className="text-black" />
              <span className="text-[14px] font-extrabold text-black">{draftProperty.bedrooms} Rooms</span>
            </div>
            <div className="flex items-center gap-4">
              <Bath size={24} className="text-black" />
              <span className="text-[14px] font-extrabold text-black">3 Toilets</span>
            </div>
            <div className="flex items-center gap-4">
              <Utensils size={24} className="text-black" />
              <span className="text-[14px] font-extrabold text-black">Kitchen Cabinets</span>
            </div>
            <div className="flex items-center gap-4">
              <ShieldCheck size={24} className="text-black" />
              <span className="text-[14px] font-extrabold text-black">Gated and secure compound</span>
            </div>
            <div className="flex items-center gap-4">
              <Car size={24} className="text-black" />
              <span className="text-[14px] font-extrabold text-black">Ample parking space</span>
            </div>
          </div>

          <div className="pt-10">
            <h2 className="text-[28px] font-extrabold text-black">₦{draftProperty.rent.toLocaleString()}</h2>
          </div>
        </div>

        {/* Right Column: Title + Masonry Grid */}
        <div className="flex-1">
          
          {/* Header row in masonry area */}
          <div className="flex justify-between items-center mb-6 px-2">
            <h2 className="text-[28px] font-extrabold text-black">{draftProperty.title}</h2>
            <h2 className="text-[28px] font-extrabold text-black">₦{draftProperty.rent.toLocaleString()}</h2>
          </div>

          {/* Masonry Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            
            {/* Left Masonry Column */}
            <div className="md:col-span-2 flex flex-col gap-2">
              <div className="relative w-full h-[400px] rounded overflow-hidden">
                <Image src="/Picture 2.jpeg" alt="Exterior" fill className="object-cover" />
              </div>
              
              {/* Dark Amenities Card */}
              <div className="bg-[#2A2318] text-[#D4AF37] p-6 rounded h-full min-h-[250px] flex flex-col justify-center">
                <h3 className="text-[18px] font-extrabold mb-6 uppercase leading-tight w-[200px] text-[#E5C158]">{draftProperty.title}</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <BedDouble size={16} /> <span className="text-[12px] font-semibold text-gray-300">{draftProperty.bedrooms} Bedrooms (All En-Suite)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg> 
                    <span className="text-[12px] font-semibold text-gray-300">Spacious Living Room</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Utensils size={16} /> <span className="text-[12px] font-semibold text-gray-300">Fitted Kitchen</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bath size={16} /> <span className="text-[12px] font-semibold text-gray-300">Visitor&apos;s Toilet</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bath size={16} /> <span className="text-[12px] font-semibold text-gray-300">All Rooms Ensuite</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Car size={16} /> <span className="text-[12px] font-semibold text-gray-300">Ample Parking Space</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Lock size={16} /> <span className="text-[12px] font-semibold text-gray-300">Gated & Secured Compound</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={16} /> <span className="text-[12px] font-semibold text-gray-300">Location: {draftProperty.location}, Nigeria</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Masonry Column (3 Stacked Images) */}
            <div className="flex flex-col gap-2">
              <div className="relative w-full h-[220px] rounded overflow-hidden">
                <Image src="/Picture 3.jpeg" alt="Living Room" fill className="object-cover" />
              </div>
              <div className="relative w-full h-[220px] rounded overflow-hidden">
                <Image src="/Picture 4.jpeg" alt="Kitchen" fill className="object-cover" />
              </div>
              <div className="relative w-full h-[220px] rounded overflow-hidden bg-gray-200">
                <Image src="/Picture 2.jpeg" alt="Bedroom" fill className="object-cover" />
              </div>
            </div>

          </div>

        </div>

      </div>

      <div className="mt-10 px-4">
        <Link href="/landlord/properties/add-listing" className="inline-flex items-center justify-center p-3 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors">
          <ArrowLeft size={20} className="text-black" />
        </Link>
      </div>

    </div>
  );
}
