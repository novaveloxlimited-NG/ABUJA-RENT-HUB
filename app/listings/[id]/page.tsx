'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Heart, Share2, ChevronLeft, ChevronRight, BedDouble, Bath, Square, Layers, ShieldCheck, Calendar, CheckCircle2, Phone, Mail, ChevronDown } from 'lucide-react';
import { useAppContext } from '@/app/context/AppContext';

export default function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { properties, savedPropertyIds, toggleSavedProperty } = useAppContext();
  
  const property = properties.find(p => p.id === id);
  const isSaved = property ? savedPropertyIds.includes(property.id) : false;

  if (!property) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-white font-sans pb-20">
      
      {/* Header (Simplified) */}
      <header className="flex items-center justify-between px-6 lg:px-12 xl:px-20 py-4 bg-white border-b border-gray-100 sticky top-0 z-50">
        <Link href="/home" className="relative w-28 h-12">
          <Image src="/Abuja Logo.jpeg" alt="Abuja Rent Hub" fill className="object-contain object-left" />
        </Link>
        <Link href="/listings" className="text-gray-600 font-bold hover:text-[#f05a1e] transition-colors flex items-center gap-1">
          <ChevronLeft size={16} /> Back to Listings
        </Link>
      </header>

      <main className="px-6 lg:px-12 xl:px-20 max-w-[1400px] mx-auto mt-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[14px] font-semibold text-gray-500 mb-6">
          <Link href="/home" className="hover:text-black">Home</Link>
          <ChevronRight size={14} />
          <Link href="/listings" className="hover:text-black">Listings</Link>
          <ChevronRight size={14} />
          <span className="text-black">Property Details</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Images & Details */}
          <div className="flex-1">
            
            {/* Main Image */}
            <div className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden mb-4">
              <Image src={property.images[0] || '/Picture 3.jpeg'} alt={property.title} fill className="object-cover" />
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded flex items-center gap-1.5 shadow-sm">
                <div className="w-3.5 h-3.5 rounded-full border border-green-500 flex items-center justify-center">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span className="text-[12px] font-extrabold text-black">Verified</span>
              </div>
              
              {/* Image Controls Mock */}
              <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors">
                <ChevronLeft size={20} className="text-black" />
              </button>
              <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors">
                <ChevronRight size={20} className="text-black" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4 mb-8">
              <div className="relative w-32 h-20 rounded-lg overflow-hidden border-2 border-[#f05a1e]">
                <Image src={property.images[0] || '/Picture 3.jpeg'} alt="Thumb 1" fill className="object-cover" />
              </div>
            </div>

            {/* Title & Actions */}
            <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 pb-8 border-b border-gray-200">
              <div>
                <h1 className="text-[28px] font-extrabold text-black mb-2">{property.title}</h1>
                <div className="flex items-center gap-4 text-[14px] font-medium text-gray-600 mb-6">
                  <span>{property.location}, Abuja</span>
                  <a href="#" className="text-[#f05a1e] font-bold hover:underline">View on map</a>
                </div>
                
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2 text-gray-700 font-semibold"><BedDouble size={20} /> {property.bedrooms} Bedrooms</div>
                  <div className="flex items-center gap-2 text-gray-700 font-semibold"><Bath size={20} /> {property.bedrooms} Bathrooms</div>
                  <div className="flex items-center gap-2 text-gray-700 font-semibold"><Square size={20} /> 150 Sqm</div>
                  <div className="flex items-center gap-2 text-gray-700 font-semibold"><Layers size={20} /> 2nd Floor</div>
                </div>
              </div>
              
              <div className="flex items-center gap-6 mt-6 md:mt-0">
                <button 
                  onClick={() => toggleSavedProperty(property.id)} 
                  className="flex items-center gap-2 font-bold text-[14px] text-gray-700 hover:text-black transition-colors"
                >
                  <Heart size={20} className={isSaved ? "fill-[#f05a1e] text-[#f05a1e]" : ""} /> {isSaved ? 'Saved' : 'Save'}
                </button>
                <button className="flex items-center gap-2 font-bold text-[14px] text-gray-700 hover:text-black transition-colors">
                  <Share2 size={20} /> Share
                </button>
              </div>
            </div>

            {/* About Property */}
            <div className="border border-gray-200 rounded-xl p-8 mb-8">
              <h2 className="text-[18px] font-extrabold text-black mb-4">About this property</h2>
              <p className="text-[14px] font-medium text-gray-600 leading-relaxed mb-4">
                This spacious {property.bedrooms}-bedroom is located in a secure estate in {property.location}. It features a modern fitted kitchen, ample parking space, 24/7 security, and a constant water supply. Perfect for families and professionals.
              </p>
              <button className="text-[#f05a1e] font-bold text-[14px] flex items-center gap-1 hover:underline">
                Show more <ChevronDown size={16} />
              </button>
            </div>

            {/* Amenities */}
            <div className="mb-8">
              <h2 className="text-[18px] font-extrabold text-black mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: ShieldCheck, label: '24/7 Security' },
                  { icon: Square, label: 'Parking Space' }, // using Square as placeholder
                  { icon: CheckCircle2, label: 'Constant Water' }, // placeholder
                  { icon: Bath, label: 'Fitted Kitchen' },
                  { icon: Heart, label: 'Tarred Road' },
                  { icon: CheckCircle2, label: 'Stable Electricity' }
                ].map((item, i) => (
                  <div key={i} className="border border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center gap-2 text-center">
                    <item.icon size={24} className="text-gray-500" />
                    <span className="text-[13px] font-semibold text-gray-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Sidebar */}
          <div className="w-full lg:w-[380px] shrink-0">
            <div className="sticky top-24 space-y-6">
              
              {/* Pricing Card */}
              <div className="border border-gray-200 rounded-xl p-6 text-center">
                <div className="text-[28px] font-extrabold text-black mb-1">₦{property.rent.toLocaleString()}/year</div>
                <div className="text-[13px] font-medium text-gray-500 mb-6">Service Charge: ₦250,000/year</div>
                
                <button className="w-full bg-[#f05a1e] text-white py-3.5 rounded-lg text-[15px] font-extrabold hover:bg-[#d84e18] transition-colors mb-4 shadow-sm">
                  Request Inspection
                </button>
                <button className="w-full border-2 border-[#f05a1e] text-[#f05a1e] py-3.5 rounded-lg text-[15px] font-extrabold hover:bg-orange-50 transition-colors flex items-center justify-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  Chat with Landlord
                </button>
              </div>

              {/* Landlord Card */}
              <div className="border border-gray-200 rounded-xl p-6">
                <h3 className="text-[16px] font-extrabold text-black mb-4">Listed by</h3>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-full overflow-hidden relative">
                    <Image src="/Picture 3.jpeg" alt="Landlord" fill className="object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-[16px] font-extrabold text-black">
                      David Adamu <ShieldCheck size={16} className="text-blue-500" />
                    </div>
                    <div className="text-[12px] font-semibold text-green-600">Verified Landlord</div>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 text-[14px] font-semibold text-gray-700">
                    <Phone size={18} /> 08123456789
                  </div>
                  <div className="flex items-center gap-3 text-[14px] font-semibold text-gray-700">
                    <Mail size={18} /> david.adamu@email.com
                  </div>
                </div>

                <div className="bg-green-100 rounded-lg p-3 text-center text-[12px] font-bold text-green-800 flex items-center justify-center gap-2">
                  All Landlords are verified. <span className="font-medium">No agents</span>
                </div>
              </div>

              {/* Property Details List */}
              <div className="border border-gray-200 rounded-xl p-6">
                <h3 className="text-[16px] font-extrabold text-black mb-6">Property Details</h3>
                <div className="space-y-4">
                  {[
                    { icon: HomeIcon, label: 'Property Type', value: property.type || 'Apartment' },
                    { icon: ShieldCheck, label: 'Purpose', value: 'Rent' },
                    { icon: Layers, label: 'Furnishing', value: 'Furnished' },
                    { icon: Square, label: 'Property ID', value: `ARH-2024-${property.id.slice(0,4).toUpperCase()}` },
                    { icon: Calendar, label: 'Added on', value: 'May 14, 2026' },
                    { icon: CheckCircle2, label: 'Availability', value: 'Available' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-[13px] font-semibold text-gray-600">
                        <item.icon size={16} /> {item.label}
                      </div>
                      <span className="text-[13px] font-medium text-gray-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

// Temporary icon to avoid importing Home
function HomeIcon(props: React.SVGProps<SVGSVGElement>) {
  return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
}
