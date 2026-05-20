'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { ArrowLeft, Check, X, Loader2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface ListingDetail {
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
  landlord: {
    _id: string;
    fullName: string;
    email: string;
    phone: string;
    createdAt: string;
    isPhoneVerified?: boolean;
    isEmailVerified?: boolean;
    isIdVerified?: boolean;
    isAddressVerified?: boolean;
  };
  createdAt: string;
}

export default function ListingReviewPage() {
  const { id } = useParams<{ id: string }>();
  const { admin } = useAdminAuth();
  const router = useRouter();
  const [listing, setListing] = useState<ListingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [noteSaved, setNoteSaved] = useState(false);
  const [actionLoading, setActionLoading] = useState<'approve' | 'reject' | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (!admin?.token) return;
    axios.get(`${ADMIN_API_URL}/admin/listings/${id}`, {
      headers: { Authorization: `Bearer ${admin.token}` },
    }).then(res => setListing(res.data))
      .catch(() => setError('Failed to load listing details.'))
      .finally(() => setLoading(false));
  }, [admin, id]);

  const handleAction = async (action: 'approve' | 'reject') => {
    if (!admin?.token) return;
    setActionLoading(action);
    try {
      await axios.patch(
        `${ADMIN_API_URL}/admin/listings/${id}/${action}`,
        { note },
        { headers: { Authorization: `Bearer ${admin.token}` } }
      );
      router.push('/admin/pending-listings');
    } catch {
      setError(`Failed to ${action} listing. Please try again.`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleSaveNote = async () => {
    if (!admin?.token || !note.trim()) return;
    setSavingNote(true);
    try {
      await axios.post(
        `${ADMIN_API_URL}/admin/listings/${id}/note`,
        { note },
        { headers: { Authorization: `Bearer ${admin.token}` } }
      );
      setNoteSaved(true);
      setTimeout(() => setNoteSaved(false), 3000);
    } catch {
      // Note save failed silently — note is still captured for approve/reject
    } finally {
      setSavingNote(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 size={32} className="animate-spin text-[#f05a1e]" /></div>;
  }

  if (!listing) {
    return (
      <div className="p-8">
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-[13px] font-semibold flex items-center gap-2">
          <AlertTriangle size={18} /> {error || 'Listing not found.'}
        </div>
      </div>
    );
  }

  const verifications = [
    { label: 'Phone',              verified: listing.landlord?.isPhoneVerified   },
    { label: 'Email Address',      verified: listing.landlord?.isEmailVerified   },
    { label: 'NIN Verification',   verified: listing.landlord?.isIdVerified      },
    { label: 'Address Verification', verified: listing.landlord?.isAddressVerified },
  ];

  const fields = [
    { label: 'Property Title', value: listing.title       },
    { label: 'Property Type',  value: listing.type        },
    { label: 'Location',       value: listing.location    },
    { label: 'Price',          value: `₦${Number(listing.price).toLocaleString()}/year` },
    { label: 'Bedroom',        value: String(listing.bedrooms)  },
    { label: 'Bathroom',       value: String(listing.bathrooms) },
    { label: 'Furnishing',     value: listing.furnishing  },
    { label: 'Description',    value: listing.description },
  ];

  return (
    <div className="p-8">
      {/* Back */}
      <Link href="/admin/pending-listings" className="inline-flex items-center gap-2 text-[13px] font-bold text-gray-600 hover:text-black mb-6 transition-colors">
        <ArrowLeft size={16} /> Back to Pending Listings
      </Link>

      {/* Title + action buttons */}
      <div className="flex items-start justify-between mb-2">
        <div>
          <h1 className="text-[30px] font-extrabold text-black tracking-tight">Listing Review</h1>
          <p className="text-[13px] font-semibold text-gray-500 mt-1">Review listing details and verify information before approval</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleAction('approve')}
            disabled={!!actionLoading}
            className="flex items-center gap-2 bg-[#16a34a] hover:bg-[#15803d] disabled:opacity-60 text-white px-5 py-2.5 rounded-lg text-[13px] font-extrabold transition-colors"
          >
            {actionLoading === 'approve' ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
            Approve Listing
          </button>
          <button
            type="button"
            onClick={() => handleAction('reject')}
            disabled={!!actionLoading}
            className="flex items-center gap-2 bg-[#dc2626] hover:bg-[#b91c1c] disabled:opacity-60 text-white px-5 py-2.5 rounded-lg text-[13px] font-extrabold transition-colors"
          >
            {actionLoading === 'reject' ? <Loader2 size={15} className="animate-spin" /> : <X size={15} />}
            Reject Listing
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-[13px] font-semibold flex items-center gap-2">
          <AlertTriangle size={16} /> {error}
        </div>
      )}

      {/* Property Details */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm mb-6">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-[16px] font-extrabold text-black">Property Details</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {fields.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[220px_1fr] px-6 py-3.5">
              <span className="text-[13px] font-semibold text-gray-400">{label}</span>
              <span className="text-[13px] font-semibold text-black">{value || '—'}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Property Photos */}
      {listing.images && listing.images.length > 0 && (
        <div className="mb-6">
          <h2 className="text-[16px] font-extrabold text-black mb-3">Property Photos</h2>
          <div className="flex gap-3 flex-wrap">
            {listing.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedImage(i)}
                className={`w-[180px] h-[130px] rounded-xl overflow-hidden border-2 transition-colors ${selectedImage === i ? 'border-[#f05a1e]' : 'border-transparent'}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bottom 3-column section */}
      <div className="grid grid-cols-3 gap-5">
        {/* Landlord Info */}
        <div className="border border-gray-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-[14px] font-extrabold text-black mb-4">Landlord Information</h3>
          <div className="space-y-2.5">
            {[
              { label: 'Name',         value: listing.landlord?.fullName },
              { label: 'Phone',        value: listing.landlord?.phone    },
              { label: 'Email',        value: listing.landlord?.email    },
              { label: 'Member Since', value: listing.landlord?.createdAt ? new Date(listing.landlord.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' }) : '—' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-[13px]">
                <span className="font-semibold text-gray-400">{label}</span>
                <span className="font-semibold text-black text-right">{value || '—'}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Status */}
        <div className="border border-gray-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-[14px] font-extrabold text-black mb-4">Verification Status</h3>
          <div className="space-y-3">
            {verifications.map(({ label, verified }) => (
              <div key={label} className="flex items-center justify-between text-[13px]">
                <span className="font-semibold text-gray-600">{label}</span>
                <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold ${verified ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {verified && <CheckCircle2 size={12} />}
                  {verified ? 'Verified' : 'Unverified'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Admin Notes */}
        <div className="border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col">
          <h3 className="text-[14px] font-extrabold text-black mb-3">Admin Notes</h3>
          <textarea
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Add note (Optional)"
            rows={5}
            className="flex-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-[13px] font-semibold text-black placeholder:text-gray-300 focus:outline-none focus:border-[#f05a1e] resize-none"
          />
          <button
            type="button"
            onClick={handleSaveNote}
            disabled={savingNote || !note.trim()}
            className="mt-3 w-full border-2 border-[#16a34a] text-[#16a34a] hover:bg-green-50 disabled:opacity-50 rounded-lg py-2.5 text-[13px] font-extrabold transition-colors flex items-center justify-center gap-2"
          >
            {savingNote ? <Loader2 size={14} className="animate-spin" /> : noteSaved ? <Check size={14} /> : null}
            {noteSaved ? 'Saved!' : 'Save Note'}
          </button>
        </div>
      </div>
    </div>
  );
}
