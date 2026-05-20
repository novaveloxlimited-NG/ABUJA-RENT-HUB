'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { Search, Loader2, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface PendingListing {
  _id: string;
  title: string;
  type: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  furnishing: string;
  description: string;
  images: string[];
  status: string;
  landlord: { _id: string; fullName: string; email: string; phone: string; createdAt: string };
  createdAt: string;
}

const PAGE_SIZE = 10;

export default function PendingListingsPage() {
  const { admin } = useAdminAuth();
  const [listings, setListings] = useState<PendingListing[]>([]);
  const [filtered, setFiltered] = useState<PendingListing[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchListings = async () => {
    if (!admin?.token) return;
    setLoading(true);
    try {
      const res = await axios.get(`${ADMIN_API_URL}/admin/listings/pending`, {
        headers: { Authorization: `Bearer ${admin.token}` },
        params: { page, limit: PAGE_SIZE, search },
      });
      setListings(res.data.listings ?? res.data);
      setTotal(res.data.total ?? res.data.length);
    } catch {
      setError('Failed to load pending listings. Ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchListings(); }, [admin, page]);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(q ? listings.filter(l =>
      l.title?.toLowerCase().includes(q) ||
      l.location?.toLowerCase().includes(q) ||
      l.landlord?.fullName?.toLowerCase().includes(q)
    ) : listings);
  }, [search, listings]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="p-8">
      <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-1">Pending Listings</h1>
      <p className="text-[14px] font-semibold text-gray-500 mb-8">Review and approve property listings submitted by landlords.</p>

      {error && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3 text-amber-700 text-[13px] font-semibold">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {/* Search */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title, location or landlord..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e]"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={32} className="animate-spin text-[#f05a1e]" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400 font-semibold text-[14px]">No pending listings found.</div>
      ) : (
        <>
          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            {/* Table header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_140px] bg-gray-50 border-b border-gray-200 px-5 py-3">
              {['Property', 'Type', 'Location', 'Price', 'Submitted', 'Actions'].map(h => (
                <span key={h} className="text-[12px] font-extrabold text-gray-500 uppercase tracking-wide">{h}</span>
              ))}
            </div>

            {filtered.map((listing, i) => (
              <div
                key={listing._id}
                className={`grid grid-cols-[2fr_1fr_1fr_1fr_1fr_140px] items-center px-5 py-4 border-b border-gray-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
              >
                <div>
                  <div className="text-[13px] font-extrabold text-black">{listing.title || 'Untitled'}</div>
                  <div className="text-[11px] font-semibold text-gray-400 mt-0.5">{listing.landlord?.fullName}</div>
                </div>
                <span className="text-[13px] font-semibold text-gray-600">{listing.type || '—'}</span>
                <span className="text-[13px] font-semibold text-gray-600">{listing.location}</span>
                <span className="text-[13px] font-extrabold text-black">₦{Number(listing.price).toLocaleString()}</span>
                <span className="text-[12px] font-semibold text-gray-400">
                  {new Date(listing.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                <Link
                  href={`/admin/pending-listings/${listing._id}`}
                  className="inline-flex items-center justify-center bg-[#f05a1e] hover:bg-[#d84e18] text-white text-[12px] font-extrabold px-4 py-2 rounded-lg transition-colors"
                >
                  Review
                </Link>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-5 text-[13px] font-semibold text-gray-500">
            <span>Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, total)} of {total} listings</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-lg text-[13px] font-extrabold transition-colors ${page === p ? 'bg-[#f05a1e] text-white' : 'border border-gray-200 hover:bg-gray-50 text-gray-600'}`}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
