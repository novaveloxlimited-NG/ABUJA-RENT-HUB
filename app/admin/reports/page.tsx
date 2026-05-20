'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Search, ChevronDown, Download, Info, Loader2, AlertTriangle, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface Report {
  _id: string;
  reporter: { _id: string; fullName: string; email: string; role: string; avatar?: string };
  reportId: string;
  type: string;
  property?: string;
  status: 'open' | 'under_review' | 'investigating' | 'resolved' | 'closed';
  riskLevel: 'high' | 'medium' | 'low';
  createdAt: string;
}

interface ReportStats { total: number; open: number; underReview: number; investigating: number; resolvedClosed: number; }

const PAGE_SIZE = 5;

const STATUS_STYLES: Record<string, string> = {
  open:         'bg-orange-100 text-orange-700',
  under_review: 'bg-yellow-100 text-yellow-700',
  investigating:'bg-blue-100 text-blue-700',
  resolved:     'bg-green-100 text-green-700',
  closed:       'bg-gray-100 text-gray-500',
};

const RISK_STYLES: Record<string, string> = {
  high:   'bg-red-100 text-red-700',
  medium: 'bg-orange-100 text-orange-700',
  low:    'bg-green-100 text-green-700',
};

export default function ReportsPage() {
  const { admin } = useAdminAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [stats, setStats] = useState<ReportStats | null>(null);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('All Roles');
  const [status, setStatus] = useState('All Status');
  const [verStatus, setVerStatus] = useState('Verification Status');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchReports = async () => {
    if (!admin?.token) return;
    setLoading(true);
    try {
      const [reportsRes, statsRes] = await Promise.allSettled([
        axios.get(`${ADMIN_API_URL}/admin/reports`, {
          headers: { Authorization: `Bearer ${admin.token}` },
          params: { page, limit: PAGE_SIZE, search: search || undefined },
        }),
        axios.get(`${ADMIN_API_URL}/admin/reports/stats`, { headers: { Authorization: `Bearer ${admin.token}` } }),
      ]);
      if (reportsRes.status === 'fulfilled') {
        setReports(reportsRes.value.data.reports ?? reportsRes.value.data);
        setTotal(reportsRes.value.data.total ?? reportsRes.value.data.length);
      }
      if (statsRes.status === 'fulfilled') setStats(statsRes.value.data);
      if (reportsRes.status === 'rejected') setError('Failed to load reports.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReports(); }, [admin, page]);

  const handleExport = async () => {
    if (!admin?.token) return;
    try {
      const res = await axios.get(`${ADMIN_API_URL}/admin/reports/export`, {
        headers: { Authorization: `Bearer ${admin.token}` },
        responseType: 'blob',
      });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url; a.download = 'reports-export.csv'; a.click();
      URL.revokeObjectURL(url);
    } catch { setError('Export failed.'); }
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const statCards = stats ? [
    { label: `Total Reports ${stats.total}`, active: true  },
    { label: `Open (${stats.open})`,                active: false },
    { label: `Under Review (${stats.underReview})`, active: false },
    { label: `Investigating (${stats.investigating})`, active: false },
    { label: `Resolved/ Closed (${stats.resolvedClosed})`, active: false },
  ] : [];

  return (
    <div className="p-8">
      <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-6">Report/Complaints</h1>

      {error && (
        <div className="mb-5 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3 text-amber-700 text-[13px] font-semibold">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {/* Status tabs */}
      {stats && (
        <div className="flex items-center gap-3 mb-8 flex-wrap">
          {statCards.map(({ label, active }) => (
            <div key={label} className={`px-5 py-2.5 rounded-lg text-[13px] font-extrabold border-2 ${active ? 'border-[#f05a1e] text-[#f05a1e]' : 'border-transparent text-black'}`}>
              {label}
            </div>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white">
        <div className="flex items-center gap-3 flex-wrap mb-5">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search user by name, email or Phone number..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && fetchReports()}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e]"
            />
          </div>
          {[
            { value: role, setter: setRole, options: ['All Roles', 'Landlord', 'Tenant'] },
            { value: status, setter: setStatus, options: ['All Status', 'Open', 'Under Review', 'Investigating', 'Resolved', 'Closed'] },
            { value: verStatus, setter: setVerStatus, options: ['Verification Status', 'Verified', 'Unverified'] },
          ].map(({ value, setter, options }) => (
            <div key={value} className="relative">
              <select value={value} onChange={e => setter(e.target.value)} className="appearance-none pl-3 pr-7 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none bg-white">
                {options.map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          ))}
          <button type="button" className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2.5 text-[13px] font-bold text-gray-600 hover:bg-gray-50"><Filter size={14} /> Filter</button>
          <button type="button" onClick={handleExport} className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2.5 text-[13px] font-bold text-gray-600 hover:bg-gray-50"><Download size={14} /> Export</button>
        </div>

        {/* Table */}
        <div className="grid grid-cols-[2fr_2fr_1.5fr_1.5fr_1fr_1fr_1fr_40px] border-b border-gray-200 pb-2 px-2">
          {['User', 'Email', 'Report ID', 'Type', 'Role', 'Property', 'Status', 'Risk'].map(h => (
            <span key={h} className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wide">{h}</span>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-[#f05a1e]" /></div>
        ) : reports.length === 0 ? (
          <div className="text-center py-12 text-gray-400 font-semibold text-[14px]">No reports found.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {reports.map(report => (
              <div key={report._id} className="grid grid-cols-[2fr_2fr_1.5fr_1.5fr_1fr_1fr_1fr_40px] items-center py-4 px-2 hover:bg-gray-50/50">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center text-white font-extrabold text-[12px] flex-shrink-0 overflow-hidden">
                    {report.reporter?.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={report.reporter.avatar} alt="" className="w-full h-full object-cover" />
                    ) : report.reporter?.fullName?.[0]?.toUpperCase()}
                  </div>
                  <span className="text-[13px] font-extrabold text-black truncate">{report.reporter?.fullName}</span>
                </div>
                <span className="text-[12px] font-semibold text-gray-500 truncate">{report.reporter?.email}</span>
                <span className="text-[12px] font-semibold text-gray-600">{report.reportId}</span>
                <span className="inline-flex px-2.5 py-1 rounded-full border border-gray-300 text-[11px] font-extrabold w-fit text-gray-600">{report.type}</span>
                <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-extrabold w-fit ${report.reporter?.role === 'landlord' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                  {report.reporter?.role}
                </span>
                <span className="text-[12px] font-semibold text-gray-500 truncate">{report.property || '—'}</span>
                <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-extrabold w-fit ${STATUS_STYLES[report.status] ?? 'bg-gray-100 text-gray-500'}`}>
                  {report.status.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                </span>
                <div className="flex items-center gap-1">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-extrabold ${RISK_STYLES[report.riskLevel] ?? 'bg-gray-100 text-gray-500'}`}>
                    {report.riskLevel.charAt(0).toUpperCase() + report.riskLevel.slice(1)}
                  </span>
                  <button type="button" aria-label="View details" className="text-gray-400 hover:text-gray-600"><Info size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && reports.length > 0 && (
        <div className="flex items-center justify-between mt-5 text-[13px] font-semibold text-gray-500">
          <span>Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, total)} of {total} Reports</span>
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
