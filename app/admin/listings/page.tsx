'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Search, Filter, ChevronDown, Loader2, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface Listing {
  _id: string;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  views: number;
  images: string[];
  status: string;
  landlord: { fullName: string };
  createdAt: string;
}

const PAGE_SIZE = 10;

const BEDROOM_OPTIONS = ['All', '1', '2', '3', '4', '5+'];
const LOCATION_OPTIONS = ['All Locations', 'Wuse 2', 'Jabi', 'Kubwa', 'Asokoro', 'Lifecamp', 'Maitama', 'Garki', 'Gwarinpa'];

export default function ListingsPage() {
  const { admin } = useAdminAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [search, setSearch] = useState('');
  const [bedroom, setBedroom] = useState('All');
  const [location, setLocation] = useState('All Locations');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const fetchListings = async () => {
    if (!admin?.token) return;
    setLoading(true);
    try {
      const res = await axios.get(`${ADMIN_API_URL}/admin/listings`, {
        headers: { Authorization: `Bearer ${admin.token}` },
        params: {
          page,
          limit: PAGE_SIZE,
          search,
          bedrooms: bedroom !== 'All' ? bedroom : undefined,
          location: location !== 'All Locations' ? location : undefined,
        },
      });
      setListings(res.data.listings ?? res.data);
      setTotal(res.data.total ?? res.data.length);
    } catch {
      setError('Failed to load listings. Ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchListings(); }, [admin, page, bedroom, location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchListings();
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="p-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-[32px] font-extrabold text-black tracking-tight">Listings</h1>
          <p className="text-[14px] font-semibold text-gray-500 mt-1">Manage all property listings on the platform.</p>
        </div>
        <div className="text-[24px] font-extrabold text-black">{total > 0 ? `${total} Total` : ''}</div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3 text-amber-700 text-[13px] font-semibold">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <form onSubmit={handleSearch} className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search listings..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold w-64 focus:outline-none focus:border-[#f05a1e]"
          />
        </form>

        <div className="relative">
          <select
            value={bedroom}
            onChange={e => { setBedroom(e.target.value); setPage(1); }}
            className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e] bg-white"
          >
            {BEDROOM_OPTIONS.map(o => <option key={o} value={o}>{o === 'All' ? 'All Bedrooms' : `${o} bedroom${o !== '1' ? 's' : ''}`}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={location}
            onChange={e => { setLocation(e.target.value); setPage(1); }}
            className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e] bg-white"
          >
            {LOCATION_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 bg-[#f05a1e] text-white px-4 py-2.5 rounded-lg text-[13px] font-extrabold"
        >
          <Filter size={14} /> Filters <ChevronDown size={13} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={32} className="animate-spin text-[#f05a1e]" /></div>
      ) : listings.length === 0 ? (
        <div className="text-center py-16 text-gray-400 font-semibold text-[14px]">No listings found.</div>
      ) : (
        <>
          <div className="space-y-5">
            {listings.map(listing => (
              <div key={listing._id} className="flex items-center gap-6 border border-gray-200 rounded-xl p-4 shadow-sm bg-white hover:border-[#f05a1e]/40 transition-colors">
                {/* Image collage */}
                <div className="w-[200px] h-[150px] rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 flex gap-1">
                  {listing.images && listing.images.length > 0 ? (
                    <>
                      <div className="w-1/2 h-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="w-1/2 flex flex-col gap-1">
                        {[1, 2].map(i => (
                          <div key={i} className="h-1/2">
                            {listing.images[i] ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={listing.images[i]} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full bg-gray-200" />
                            )}
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300 text-[12px] font-semibold">No images</div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h3 className="text-[18px] font-extrabold text-black mb-1">{listing.title}</h3>
                  <p className="text-[13px] font-semibold text-gray-500 mb-2">{listing.location}</p>
                  <p className="text-[20px] font-extrabold text-black">₦{Number(listing.price).toLocaleString()}</p>
                </div>

                <div className="text-right">
                  <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-extrabold mb-2 ${
                    listing.status === 'approved' ? 'bg-green-100 text-green-700' :
                    listing.status === 'pending'  ? 'bg-orange-100 text-orange-700' :
                    listing.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-gray-100 text-gray-500'
                  }`}>{listing.status}</span>
                  <p className="text-[12px] font-semibold text-gray-400">{listing.views ?? 0} Views</p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 text-[13px] font-semibold text-gray-500">
            <span>Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, total)} of {total} listings</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50">
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
                <button key={p} type="button" onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-[13px] font-extrabold ${page === p ? 'bg-[#f05a1e] text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{p}</button>
              ))}
              <button type="button" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
