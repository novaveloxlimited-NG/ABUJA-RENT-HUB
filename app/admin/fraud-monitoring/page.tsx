'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Download, MoreVertical, Loader2, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface FraudCase {
  _id: string;
  user: { _id: string; fullName: string; email: string; phone: string; avatar?: string };
  activityId: string;
  type: string;
  riskLevel: 'high' | 'medium' | 'low';
  status: 'under_review' | 'investigating' | 'resolved';
  dateDetected: string;
}

interface FraudStats { high: number; medium: number; low: number; total: number; }

const PAGE_SIZE = 5;

const RISK_STYLES: Record<string, string> = {
  high:   'bg-red-500 text-white',
  medium: 'bg-orange-400 text-white',
  low:    'bg-green-500 text-white',
};

const STATUS_STYLES: Record<string, string> = {
  under_review:  'text-orange-500',
  investigating: 'text-blue-600',
  resolved:      'text-green-600',
};

export default function FraudMonitoringPage() {
  const { admin } = useAdminAuth();
  const [cases, setCases] = useState<FraudCase[]>([]);
  const [stats, setStats] = useState<FraudStats | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchData = async () => {
    if (!admin?.token) return;
    setLoading(true);
    try {
      const [casesRes, statsRes] = await Promise.allSettled([
        axios.get(`${ADMIN_API_URL}/admin/fraud`, {
          headers: { Authorization: `Bearer ${admin.token}` },
          params: { page, limit: PAGE_SIZE },
        }),
        axios.get(`${ADMIN_API_URL}/admin/fraud/stats`, { headers: { Authorization: `Bearer ${admin.token}` } }),
      ]);
      if (casesRes.status === 'fulfilled') {
        setCases(casesRes.value.data.cases ?? casesRes.value.data);
        setTotal(casesRes.value.data.total ?? casesRes.value.data.length);
      }
      if (statsRes.status === 'fulfilled') setStats(statsRes.value.data);
      if (casesRes.status === 'rejected') setError('Failed to load fraud data. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [admin, page]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    if (!admin?.token) return;
    setActionLoading(id);
    try {
      await axios.patch(`${ADMIN_API_URL}/admin/fraud/${id}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${admin.token}` },
      });
      setCases(prev => prev.map(c => c._id === id ? { ...c, status: newStatus as FraudCase['status'] } : c));
    } catch {
      setError('Failed to update status.');
    } finally {
      setActionLoading(null);
      setOpenMenu(null);
    }
  };

  const handleExport = async () => {
    if (!admin?.token) return;
    try {
      const res = await axios.get(`${ADMIN_API_URL}/admin/fraud/export`, {
        headers: { Authorization: `Bearer ${admin.token}` },
        responseType: 'blob',
      });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url; a.download = 'fraud-report.csv'; a.click();
      URL.revokeObjectURL(url);
    } catch { setError('Export failed.'); }
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="p-8">
      <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-1">Fraud Monitoring</h1>
      <p className="text-[14px] font-semibold text-gray-500 mb-8">Track and manage suspicious activities</p>

      {error && (
        <div className="mb-5 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3 text-amber-700 text-[13px] font-semibold">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'High Risk',     value: stats.high,   icon: '🚩', color: 'text-red-600'   },
            { label: 'Medium Risk',   value: stats.medium, icon: '😟', color: 'text-orange-500' },
            { label: 'Low Risk',      value: stats.low,    icon: '✓',  color: 'text-green-600'  },
            { label: 'Total Flagged', value: stats.total,  icon: '📋', color: 'text-black'      },
          ].map(({ label, value, icon, color }) => (
            <div key={label} className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white">
              <div className="flex items-center gap-2 mb-2">
                <span>{icon}</span>
                <p className="text-[13px] font-bold text-gray-500">{label}</p>
              </div>
              <p className={`text-[28px] font-extrabold ${color}`}>{value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="flex items-center justify-end px-5 py-3 border-b border-gray-100">
          <button type="button" onClick={handleExport} className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 text-[13px] font-bold text-gray-600 hover:bg-gray-50">
            <Download size={14} /> Export Report
          </button>
        </div>

        <div className="grid grid-cols-[2fr_2fr_1.5fr_1.5fr_1fr_1fr_1fr_40px] border-b border-gray-200 px-5 py-3 bg-gray-50">
          {['User', 'Email', 'Activity ID', 'Type', 'Risk Level', 'Number', 'Date Detected', 'Actions'].map(h => (
            <span key={h} className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wide">{h}</span>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-14"><Loader2 size={28} className="animate-spin text-[#f05a1e]" /></div>
        ) : cases.length === 0 ? (
          <div className="text-center py-14 text-gray-400 font-semibold text-[14px]">No fraud cases found.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {cases.map(c => (
              <div key={c._id} className="grid grid-cols-[2fr_2fr_1.5fr_1.5fr_1fr_1fr_1fr_40px] items-center px-5 py-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center text-white font-extrabold text-[12px] overflow-hidden flex-shrink-0">
                    {c.user?.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.user.avatar} alt="" className="w-full h-full object-cover" />
                    ) : c.user?.fullName?.[0]?.toUpperCase()}
                  </div>
                  <span className="text-[13px] font-extrabold text-black truncate">{c.user?.fullName}</span>
                </div>
                <span className="text-[12px] font-semibold text-gray-500 truncate">{c.user?.email}</span>
                <span className="text-[12px] font-semibold text-gray-600">{c.activityId}</span>
                <span className="inline-flex px-2.5 py-1 rounded-full border border-gray-300 text-[11px] font-extrabold w-fit text-gray-600">{c.type}</span>
                <span className={`inline-flex px-3 py-1 rounded-full text-[11px] font-extrabold w-fit ${RISK_STYLES[c.riskLevel]}`}>
                  {c.riskLevel.charAt(0).toUpperCase() + c.riskLevel.slice(1)}
                </span>
                <span className="text-[12px] font-semibold text-gray-500">{c.user?.phone || '—'}</span>
                <div className="flex items-center gap-1 text-[12px] font-semibold text-gray-500">
                  <span className="text-gray-400">⊙</span>
                  {new Date(c.dateDetected).toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })}
                </div>
                <div className="relative flex items-center gap-2">
                  <span className={`text-[12px] font-extrabold ${STATUS_STYLES[c.status] ?? 'text-gray-500'}`}>
                    {c.status.replace('_', ' ').replace(/\b\w/g, ch => ch.toUpperCase())}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpenMenu(openMenu === c._id ? null : c._id)}
                    className="p-1 rounded hover:bg-gray-100"
                    aria-label="More options"
                  >
                    <MoreVertical size={15} className="text-gray-400" />
                  </button>
                  {openMenu === c._id && (
                    <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
                      {['under_review', 'investigating', 'resolved'].map(s => (
                        <button
                          key={s}
                          type="button"
                          disabled={c.status === s || actionLoading === c._id}
                          onClick={() => handleStatusChange(c._id, s)}
                          className="w-full px-4 py-2.5 text-left text-[12px] font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-40"
                        >
                          {actionLoading === c._id ? <Loader2 size={12} className="animate-spin inline mr-1" /> : null}
                          {s.replace('_', ' ').replace(/\b\w/g, ch => ch.toUpperCase())}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && cases.length > 0 && (
        <div className="flex items-center justify-between mt-5 text-[13px] font-semibold text-gray-500">
          <span>Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, total)} of {total} Flagged Users</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"><ChevronLeft size={16} /></button>
            {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map(p => (
              <button key={p} type="button" onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-[13px] font-extrabold ${page === p ? 'bg-[#f05a1e] text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{p}</button>
            ))}
            {totalPages > 3 && <span className="text-gray-400">...</span>}
            {totalPages > 3 && <button type="button" onClick={() => setPage(totalPages)} className="w-8 h-8 rounded-lg text-[13px] font-extrabold border border-gray-200 text-gray-600 hover:bg-gray-50">{totalPages}</button>}
            <button type="button" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"><ChevronRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
