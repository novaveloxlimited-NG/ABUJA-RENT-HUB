'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Search, ChevronDown, Calendar, Loader2, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface Payment {
  _id: string;
  transactionId: string;
  user: { _id: string; fullName: string };
  type: string;
  amount: number;
  status: 'paid' | 'failed' | 'refunded' | 'pending';
  createdAt: string;
}

const PAGE_SIZE = 5;

const STATUS_STYLES: Record<string, string> = {
  paid:     'bg-green-100 text-green-700',
  failed:   'bg-red-100 text-red-700',
  refunded: 'bg-blue-100 text-blue-700',
  pending:  'bg-orange-100 text-orange-700',
};

export default function PaymentPage() {
  const { admin } = useAdminAuth();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All Status');
  const [type, setType] = useState('All Types');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPayments = async () => {
    if (!admin?.token) return;
    setLoading(true);
    try {
      const res = await axios.get(`${ADMIN_API_URL}/admin/payments`, {
        headers: { Authorization: `Bearer ${admin.token}` },
        params: {
          page, limit: PAGE_SIZE,
          search: search || undefined,
          status: status !== 'All Status' ? status.toLowerCase() : undefined,
          type: type !== 'All Types' ? type : undefined,
          startDate: startDate || undefined,
          endDate: endDate || undefined,
        },
      });
      setPayments(res.data.payments ?? res.data);
      setTotal(res.data.total ?? res.data.length);
    } catch {
      setError('Failed to load payments. Ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPayments(); }, [admin, page, status, type]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="p-8">
      <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-1">Payments</h1>
      <p className="text-[14px] font-semibold text-gray-500 mb-8">View and manage payments received.</p>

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
            placeholder="Search .."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetchPayments()}
            className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold w-56 focus:outline-none focus:border-[#f05a1e]"
          />
        </div>

        {[
          { value: status, setter: setStatus, options: ['All Status', 'Paid', 'Failed', 'Refunded', 'Pending'] },
          { value: type,   setter: setType,   options: ['All Types', 'View Request', 'Subscription', 'Refund'] },
        ].map(({ value, setter, options }) => (
          <div key={value} className="relative">
            <select
              value={value}
              onChange={e => { setter(e.target.value); setPage(1); }}
              className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none bg-white"
            >
              {options.map(o => <option key={o}>{o}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        ))}

        {/* Date range */}
        <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5">
          <Calendar size={14} className="text-gray-400" />
          <input
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="text-[13px] font-semibold text-gray-600 focus:outline-none"
          />
          <span className="text-gray-400 text-[13px]">-</span>
          <input
            type="date"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
            className="text-[13px] font-semibold text-gray-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-[1.5fr_2fr_1.5fr_1fr_1fr_2fr] border-b border-gray-200 bg-gray-50 px-5 py-3">
          {['Transaction ID', 'User', 'Type', 'Amount(₦)', 'Status', 'Date'].map(h => (
            <span key={h} className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wide">{h}</span>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-14"><Loader2 size={28} className="animate-spin text-[#f05a1e]" /></div>
        ) : payments.length === 0 ? (
          <div className="text-center py-14 text-gray-400 font-semibold text-[14px]">No payments found.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {payments.map(payment => (
              <div key={payment._id} className="grid grid-cols-[1.5fr_2fr_1.5fr_1fr_1fr_2fr] items-center px-5 py-4 hover:bg-gray-50/50 transition-colors">
                <span className="text-[13px] font-extrabold text-black">{payment.transactionId}</span>
                <span className="text-[13px] font-semibold text-gray-700">{payment.user?.fullName || '—'}</span>
                <span className="text-[13px] font-semibold text-gray-600">{payment.type}</span>
                <span className="text-[13px] font-extrabold text-black">₦{Number(payment.amount).toLocaleString()}</span>
                <span className={`inline-flex px-3 py-1 rounded-full text-[11px] font-extrabold w-fit ${STATUS_STYLES[payment.status] ?? 'bg-gray-100 text-gray-500'}`}>
                  {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                </span>
                <span className="text-[12px] font-semibold text-gray-500">
                  {new Date(payment.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                  {' '}
                  {new Date(payment.createdAt).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && payments.length > 0 && (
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
