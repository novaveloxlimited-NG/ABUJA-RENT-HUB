'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Search, ChevronDown, Check, X, Loader2, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface VerificationRequest {
  _id: string;
  user: { _id: string; fullName: string; email: string; avatar?: string };
  userType: 'landlord' | 'tenant';
  documents: string[];
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

const PAGE_SIZE = 5;

export default function VerificationsPage() {
  const { admin } = useAdminAuth();
  const [requests, setRequests] = useState<VerificationRequest[]>([]);
  const [search, setSearch] = useState('');
  const [userType, setUserType] = useState('All User Types');
  const [status, setStatus] = useState('All Status');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchRequests = async () => {
    if (!admin?.token) return;
    setLoading(true);
    try {
      const res = await axios.get(`${ADMIN_API_URL}/admin/verifications`, {
        headers: { Authorization: `Bearer ${admin.token}` },
        params: {
          page, limit: PAGE_SIZE,
          search: search || undefined,
          userType: userType !== 'All User Types' ? userType.toLowerCase() : undefined,
          status: status !== 'All Status' ? status.toLowerCase() : undefined,
        },
      });
      setRequests(res.data.requests ?? res.data);
      setTotal(res.data.total ?? res.data.length);
    } catch {
      setError('Failed to load verification requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, [admin, page, userType, status]);

  const handleAction = async (id: string, action: 'approve' | 'reject') => {
    if (!admin?.token) return;
    setActionLoading(`${id}-${action}`);
    try {
      await axios.patch(
        `${ADMIN_API_URL}/admin/verifications/${id}/${action}`,
        {},
        { headers: { Authorization: `Bearer ${admin.token}` } }
      );
      setRequests(prev => prev.map(r => r._id === id ? { ...r, status: action === 'approve' ? 'approved' : 'rejected' } : r));
    } catch {
      setError(`Failed to ${action} verification.`);
    } finally {
      setActionLoading(null);
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="p-8">
      <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-1">Verification Queue</h1>
      <p className="text-[14px] font-semibold text-gray-500 mb-8">Review and verify landlord and tenant accounts.</p>

      {error && (
        <div className="mb-5 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3 text-amber-700 text-[13px] font-semibold">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetchRequests()}
            className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold w-64 focus:outline-none focus:border-[#f05a1e]"
          />
        </div>

        {[
          { value: userType, setter: setUserType, options: ['All User Types', 'Landlord', 'Tenant'] },
          { value: status, setter: setStatus, options: ['All Status', 'Pending', 'Approved', 'Rejected'] },
        ].map(({ value, setter, options }) => (
          <div key={value} className="relative">
            <select
              value={value}
              onChange={e => { setter(e.target.value); setPage(1); }}
              className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none bg-white min-w-[150px]"
            >
              {options.map(o => <option key={o}>{o}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-[2fr_1fr_2fr_1fr_1fr_200px] bg-gray-50 border-b border-gray-200 px-5 py-3">
          {['User', 'User Type', 'Submitted Document', 'Submitted On', 'Status', 'Actions'].map(h => (
            <span key={h} className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wide">{h}</span>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-14"><Loader2 size={28} className="animate-spin text-[#f05a1e]" /></div>
        ) : requests.length === 0 ? (
          <div className="text-center py-14 text-gray-400 font-semibold text-[14px]">No verification requests found.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {requests.map(req => (
              <div key={req._id} className="grid grid-cols-[2fr_1fr_2fr_1fr_1fr_200px] items-center px-5 py-4 hover:bg-gray-50/50 transition-colors">
                {/* User */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center text-white font-extrabold text-[13px] overflow-hidden flex-shrink-0">
                    {req.user?.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={req.user.avatar} alt="" className="w-full h-full object-cover" />
                    ) : req.user?.fullName?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <div className="text-[13px] font-extrabold text-black">{req.user?.fullName}</div>
                    <div className="text-[11px] font-semibold text-gray-400">{req.user?.email}</div>
                  </div>
                </div>

                {/* User type badge */}
                <span className={`inline-flex px-3 py-1 rounded-full text-[11px] font-extrabold w-fit ${req.userType === 'landlord' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                  {req.userType === 'landlord' ? 'Landlord' : 'Tenant'}
                </span>

                {/* Documents */}
                <span className="text-[12px] font-semibold text-gray-600">{req.documents?.join(', ') || '—'}</span>

                {/* Date */}
                <span className="text-[12px] font-semibold text-gray-500">
                  {new Date(req.submittedAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>

                {/* Status */}
                <span className={`inline-flex px-3 py-1 rounded-full text-[11px] font-extrabold w-fit ${
                  req.status === 'approved' ? 'bg-green-100 text-green-700' :
                  req.status === 'rejected' ? 'bg-red-100 text-red-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                </span>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAction(req._id, 'approve')}
                    disabled={req.status !== 'pending' || !!actionLoading}
                    className="flex items-center gap-1.5 bg-[#16a34a] hover:bg-[#15803d] disabled:opacity-40 text-white px-3 py-2 rounded-lg text-[12px] font-extrabold transition-colors"
                  >
                    {actionLoading === `${req._id}-approve` ? <Loader2 size={12} className="animate-spin" /> : <Check size={12} />}
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction(req._id, 'reject')}
                    disabled={req.status !== 'pending' || !!actionLoading}
                    className="flex items-center gap-1.5 bg-[#dc2626] hover:bg-[#b91c1c] disabled:opacity-40 text-white px-3 py-2 rounded-lg text-[12px] font-extrabold transition-colors"
                  >
                    {actionLoading === `${req._id}-reject` ? <Loader2 size={12} className="animate-spin" /> : <X size={12} />}
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && requests.length > 0 && (
        <div className="flex items-center justify-between mt-5 text-[13px] font-semibold text-gray-500">
          <span>Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, total)} of {total} requests</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"><ChevronLeft size={16} /></button>
            {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map(p => (
              <button key={p} type="button" onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-[13px] font-extrabold ${page === p ? 'bg-[#f05a1e] text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{p}</button>
            ))}
            <button type="button" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"><ChevronRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
