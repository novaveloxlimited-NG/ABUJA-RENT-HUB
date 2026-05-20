'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Home, Users, Eye, Star, MessageSquare, Play, Loader2 } from 'lucide-react';
import { useLandlord } from '@/app/context/LandlordContext';
import { useAuth, API_URL } from '@/app/context/AuthContext';
import { useState, useEffect } from 'react';
import axios from 'axios';

interface TenantRequest {
  _id: string;
  tenant: { fullName: string; email: string };
  property: { title: string; location: string };
  status: string;
  createdAt: string;
}

interface Review {
  _id: string;
  tenantName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function DashboardPage() {
  const { properties, stats } = useLandlord();
  const { user } = useAuth();
  const [inspections, setInspections] = useState<TenantRequest[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingInspections, setLoadingInspections] = useState(true);

  useEffect(() => {
    if (!user?.token) return;
    // Fetch real inspection requests for this landlord's properties
    axios.get(`${API_URL}/inspections/landlord`, {
      headers: { Authorization: `Bearer ${user.token}` },
    }).then(res => setInspections(res.data)).catch(() => {}).finally(() => setLoadingInspections(false));

    // Fetch reviews for this landlord's properties
    axios.get(`${API_URL}/reviews/landlord`, {
      headers: { Authorization: `Bearer ${user.token}` },
    }).then(res => setReviews(res.data)).catch(() => {});
  }, [user]);

  return (
    <div>
      {/* Header Area */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight">
            Welcome back, {user ? user.fullName.split(' ')[0] : 'Landlord'}! <span className="inline-block animate-bounce">👋</span>
          </h1>
          <p className="text-[14px] font-bold text-gray-800">
            Here is what is happening with your property today
          </p>
        </div>
        <Link href="/landlord/properties/add-listing" className="bg-[#f05a1e] hover:bg-[#d84e18] text-white px-6 py-3 rounded font-extrabold text-[15px] transition-colors shadow-md">
          + Add listings
        </Link>
      </div>

      {/* Stats Grid — 3 cards only */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col items-center text-center">
          <p className="text-[13px] font-bold text-black mb-3">Total Properties</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E65C00] flex items-center justify-center text-white">
              <Home size={22} strokeWidth={2.5} />
            </div>
            <span className="text-[32px] font-extrabold text-black">{stats.totalProperties}</span>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col items-center text-center">
          <p className="text-[13px] font-bold text-black mb-3">Occupied</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#4A1515] flex items-center justify-center text-white">
              <Users size={22} strokeWidth={2.5} />
            </div>
            <span className="text-[32px] font-extrabold text-black">{stats.occupied}</span>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col items-center text-center">
          <p className="text-[13px] font-bold text-black mb-3">Total Views</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white">
              <Eye size={22} strokeWidth={2.5} />
            </div>
            <span className="text-[32px] font-extrabold text-black">{stats.viewed}</span>
          </div>
        </div>
      </div>

      {/* Tenant Inspection Requests — live from DB */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[22px] font-extrabold text-black">Tenant Requests</h2>
          <Link href="/landlord/inspection" className="text-[#f05a1e] text-[13px] font-bold hover:underline">View All</Link>
        </div>
        {loadingInspections ? (
          <div className="flex justify-center py-8"><Loader2 size={28} className="animate-spin text-[#f05a1e]" /></div>
        ) : inspections.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
            <MessageSquare size={32} className="mx-auto text-gray-300 mb-2" />
            <p className="text-[14px] font-semibold text-gray-500">No inspection requests yet.</p>
            <p className="text-[12px] text-gray-400 mt-1">They will appear here when tenants submit requests.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {inspections.slice(0, 5).map(req => (
              <div key={req._id} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f05a1e] to-orange-300 flex items-center justify-center text-white font-extrabold text-[15px]">
                    {req.tenant?.fullName?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div>
                    <div className="text-[14px] font-extrabold text-black">{req.tenant?.fullName || 'Unknown Tenant'}</div>
                    <div className="text-[12px] font-medium text-gray-500">{(req.property as any)?.title || 'Property'} · {(req.property as any)?.location}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-[11px] font-medium text-gray-400">{new Date(req.createdAt).toLocaleDateString()}</div>
                  <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold ${
                    req.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    req.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>{req.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Live Reviews */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[22px] font-extrabold text-black">Tenant Reviews</h2>
          <div className="flex items-center gap-1 text-[#f05a1e]">
            {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
            <span className="text-[13px] font-extrabold ml-1">{reviews.length > 0 ? (reviews.reduce((a,r) => a + r.rating, 0) / reviews.length).toFixed(1) : '--'}</span>
          </div>
        </div>
        {reviews.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
            <Star size={32} className="mx-auto text-gray-300 mb-2" />
            <p className="text-[14px] font-semibold text-gray-500">No reviews yet.</p>
            <p className="text-[12px] text-gray-400 mt-1">Reviews from tenants will appear here in real time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.slice(0, 6).map(rev => (
              <div key={rev._id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f05a1e] to-orange-300 flex items-center justify-center text-white font-extrabold text-[12px]">
                      {rev.tenantName?.[0]?.toUpperCase() || 'T'}
                    </div>
                    <span className="text-[13px] font-extrabold text-black">{rev.tenantName}</span>
                  </div>
                  <div className="flex">
                    {[1,2,3,4,5].map(s => <Star key={s} size={12} className={s <= rev.rating ? 'text-[#f05a1e] fill-[#f05a1e]' : 'text-gray-300'} />)}
                  </div>
                </div>
                <p className="text-[13px] font-medium text-gray-600 leading-relaxed">{rev.comment}</p>
                <p className="text-[11px] text-gray-400 mt-2">{new Date(rev.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Properties Section */}
      <h2 className="text-[28px] font-extrabold text-black mb-6">My Properties</h2>
      
      <div className="grid grid-cols-2 gap-x-8 gap-y-12">
        {properties.map((property) => (
          <div key={property.id} className="flex gap-6">
            {/* Image Gallery / Cover */}
            <div className="w-[280px] h-[220px] rounded-xl overflow-hidden relative shrink-0 bg-gray-100 flex items-center justify-center border border-gray-100 shadow-sm">
              {property.images && property.images.length > 0 ? (
                <div className="w-full h-full flex gap-1">
                  <div className="w-1/2 relative h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="w-1/2 flex flex-col gap-1">
                    <div className="h-1/2 relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={property.images[1] || property.images[0]} alt="Extra" className="w-full h-full object-cover" />
                    </div>
                    <div className="h-1/2 flex gap-1">
                      {[2, 3, 4].map((idx) => (
                        <div key={idx} className="w-1/3 h-full bg-gray-200 relative overflow-hidden">
                          {property.images[idx] && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={property.images[idx]} alt="Grid item" className="w-full h-full object-cover" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center text-gray-400 font-bold text-[13px]">
                  <Home size={32} strokeWidth={1.5} className="mb-1" />
                  No images
                </div>
              )}
              
              <div className="absolute right-4 bottom-4">
                <button className="w-10 h-10 bg-[#f05a1e] hover:bg-[#d84e18] rounded-full flex items-center justify-center text-white shadow-lg transition-colors">
                  <Play fill="currentColor" size={16} />
                </button>
              </div>
            </div>
            {/* Details */}
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-[20px] font-extrabold text-black mb-3">{property.title}</h3>
              <p className="text-[15px] font-bold text-black mb-3">{property.location}</p>
              <p className="text-[15px] font-bold text-black mb-4">{property.status}</p>
              <p className="text-[22px] font-extrabold text-black">₦{property.rent.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
