'use client';

import { useLandlord } from '@/app/context/LandlordContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { MapPin, BedDouble, Bath, Utensils, ShieldCheck, Car, Lock, Edit3 } from 'lucide-react';
import axios from 'axios';
import { useAuth, API_URL } from '@/app/context/AuthContext';
import { useState } from 'react';

export default function ReviewListingPage() {
  const { draftProperty, addProperty, setDraftProperty } = useLandlord();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleSubmit = async () => {
    if (!user?.token) return;
    
    setIsSubmitting(true);
    try {
      await axios.post(`${API_URL}/properties`, draftProperty, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      // Clear the draft
      setDraftProperty(null);
      // Navigate to listings dashboard
      router.push('/landlord/properties/my-listings');
    } catch (error) {
      console.error('Failed to submit property', error);
      alert('Failed to submit property. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-sans max-w-[1200px] mx-auto pb-10 bg-white">
      
      {/* Top Header */}
      <div className="flex justify-between items-center mb-8 px-4 pt-4">
        <h1 className="text-[28px] font-extrabold text-black tracking-tight">Review and Submit</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Column: Details */}
        <div className="w-full lg:w-[300px] shrink-0 space-y-8 px-4">
          <h2 className="text-[22px] font-extrabold text-black leading-tight">{draftProperty.title}</h2>
          
          <div className="space-y-6 pb-6 border-b border-gray-100">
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

          <div className="pt-2">
            <h2 className="text-[28px] font-extrabold text-[#f05a1e]">₦{draftProperty.rent.toLocaleString()}</h2>
          </div>

          {/* Review Details added in this step */}
          <div className="pt-4 space-y-6">
            <div>
              <h4 className="text-[14px] font-extrabold text-black mb-2">Viewing Days and time</h4>
              <p className="text-[13px] font-medium text-gray-700 leading-relaxed">
                Sundays and Tuesdays/<br/>
                10am-5pm
              </p>
            </div>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-8">
            {/* Left: Cover image */}
            <div className="md:col-span-2 flex flex-col gap-2">
              <div className="relative w-full h-[400px] rounded overflow-hidden bg-gray-100">
                {draftProperty.images && draftProperty.images[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={draftProperty.images[0]} alt="Cover" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-[14px] font-semibold">No cover image</div>
                )}
              </div>
              {/* Dark Amenities Card */}
              <div className="bg-[#2A2318] text-[#D4AF37] p-6 rounded min-h-[200px] flex flex-col justify-center">
                <h3 className="text-[18px] font-extrabold mb-4 uppercase text-[#E5C158]">{draftProperty.title}</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3"><BedDouble size={16} /><span className="text-[12px] font-semibold text-gray-300">{draftProperty.bedrooms} Bedrooms</span></div>
                  {draftProperty.amenities?.map((a, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <ShieldCheck size={16} /><span className="text-[12px] font-semibold text-gray-300">{a}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-3"><MapPin size={16} /><span className="text-[12px] font-semibold text-gray-300">{draftProperty.location}, Abuja</span></div>
                </div>
              </div>
            </div>

            {/* Right: Additional images */}
            <div className="flex flex-col gap-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="relative w-full h-[220px] rounded overflow-hidden bg-gray-100">
                  {draftProperty.images?.[i] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={draftProperty.images[i]} alt={`img-${i}`} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300 text-[12px]">No image</div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Area: Description & Action Buttons */}
      <div className="mt-4 px-4 flex flex-col md:flex-row gap-8 items-end">
        <div className="flex-1 w-full max-w-[500px]">
          <label className="block text-[14px] font-extrabold text-black mb-2">Brief description of the property</label>
          <textarea 
            readOnly
            className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none text-[13px] font-medium text-gray-600 resize-none h-[100px]"
            defaultValue="Located in a secured estate, with bore hole, and gate compound"
          />
        </div>

        <div className="flex gap-4 ml-auto">
          <button 
            onClick={() => router.push('/landlord/properties/add-listing')}
            className="px-8 py-3.5 bg-white border border-[#f05a1e] text-[#f05a1e] rounded font-extrabold text-[15px] hover:bg-orange-50 flex items-center justify-center gap-2 min-w-[150px]"
          >
            <Edit3 size={18} /> Edit
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-10 py-3.5 bg-[#f05a1e] text-white rounded font-extrabold text-[16px] hover:bg-[#d84e18] shadow-sm min-w-[150px] disabled:bg-opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </div>

    </div>
  );
}
