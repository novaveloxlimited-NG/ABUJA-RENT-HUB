'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Search, ChevronDown, Filter, Download, MoreVertical,
  Loader2, AlertTriangle, ChevronLeft, ChevronRight, Eye
} from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface PlatformUser {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  role: 'landlord' | 'tenant';
  isVerified: boolean;
  referralCode?: string;
  referredBy?: string;
  avatar?: string;
  createdAt: string;
  isBanned: boolean;
}

interface UserStats { total: number; active: number; banned: number; unverified: number; }

const PAGE_SIZE = 10;

export default function UsersPage() {
  const { admin } = useAdminAuth();
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('All Roles');
  const [status, setStatus] = useState('All Status');
  const [verStatus, setVerStatus] = useState('Verification Status');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const fetchUsers = async () => {
    if (!admin?.token) return;
    setLoading(true);
    try {
      const [usersRes, statsRes] = await Promise.allSettled([
        axios.get(`${ADMIN_API_URL}/admin/users`, {
          headers: { Authorization: `Bearer ${admin.token}` },
          params: {
            page, limit: PAGE_SIZE,
            search: search || undefined,
            role: role !== 'All Roles' ? role.toLowerCase() : undefined,
            status: status !== 'All Status' ? status.toLowerCase() : undefined,
            verified: verStatus !== 'Verification Status' ? (verStatus === 'Verified' ? 'true' : 'false') : undefined,
          },
        }),
        axios.get(`${ADMIN_API_URL}/admin/users/stats`, { headers: { Authorization: `Bearer ${admin.token}` } }),
      ]);
      if (usersRes.status === 'fulfilled') {
        setUsers(usersRes.value.data.users ?? usersRes.value.data);
        setTotal(usersRes.value.data.total ?? usersRes.value.data.length);
      }
      if (statsRes.status === 'fulfilled') setStats(statsRes.value.data);
      if (usersRes.status === 'rejected') setError('Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, [admin, page, role, status, verStatus]);

  const handleBan = async (userId: string, isBanned: boolean) => {
    if (!admin?.token) return;
    setActionLoading(userId);
    try {
      await axios.patch(
        `${ADMIN_API_URL}/admin/users/${userId}/${isBanned ? 'unban' : 'ban'}`,
        {},
        { headers: { Authorization: `Bearer ${admin.token}` } }
      );
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, isBanned: !isBanned } : u));
    } catch {
      setError('Action failed. Please try again.');
    } finally {
      setActionLoading(null);
      setOpenMenu(null);
    }
  };

  const handleExport = async () => {
    if (!admin?.token) return;
    try {
      const res = await axios.get(`${ADMIN_API_URL}/admin/users/export`, {
        headers: { Authorization: `Bearer ${admin.token}` },
        responseType: 'blob',
      });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'users-export.csv';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError('Export failed.');
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="p-8">
      <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-8">User Management</h1>

      {error && (
        <div className="mb-5 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3 text-amber-700 text-[13px] font-semibold">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Users',       value: stats.total,      sub: 'View all Users',              color: 'text-black'  },
            { label: 'Active Users',      value: stats.active,     sub: `${((stats.active / stats.total) * 100).toFixed(1)}% of total users`, color: 'text-green-600' },
            { label: 'Banned Users',      value: stats.banned,     sub: `${((stats.banned / stats.total) * 100).toFixed(1)}% of total users`, color: 'text-red-500'   },
            { label: 'Unverified Users',  value: stats.unverified, sub: `${((stats.unverified / stats.total) * 100).toFixed(1)}% of total users`, color: 'text-orange-500' },
          ].map(({ label, value, sub, color }) => (
            <div key={label} className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white">
              <p className="text-[13px] font-bold text-gray-500 mb-2">{label}</p>
              <p className={`text-[28px] font-extrabold ${color}`}>{value?.toLocaleString()}</p>
              <p className="text-[11px] font-semibold text-gray-400 mt-1">{sub}</p>
            </div>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search user by name, email or Phone number..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && fetchUsers()}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e]"
            />
          </div>

          {[
            { value: role, setter: setRole, options: ['All Roles', 'Landlord', 'Tenant'] },
            { value: status, setter: setStatus, options: ['All Status', 'Active', 'Banned'] },
            { value: verStatus, setter: setVerStatus, options: ['Verification Status', 'Verified', 'Unverified'] },
          ].map(({ value, setter, options }) => (
            <div key={value} className="relative">
              <select
                value={value}
                onChange={e => { setter(e.target.value); setPage(1); }}
                className="appearance-none pl-3 pr-7 py-2.5 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none bg-white"
              >
                {options.map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          ))}

          <button type="button" className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2.5 text-[13px] font-bold text-gray-600 hover:bg-gray-50">
            <Filter size={14} /> Filter
          </button>
          <button type="button" onClick={handleExport} className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2.5 text-[13px] font-bold text-gray-600 hover:bg-gray-50">
            <Download size={14} /> Export
          </button>
        </div>

        {/* Table */}
        <div className="mt-5">
          <div className="grid grid-cols-[2fr_2fr_2fr_1fr_1fr_1fr_120px_120px_40px] border-b border-gray-200 pb-2 px-2">
            {['User', 'Email', 'Referral (Code/Name)', 'Verification', 'Role', 'Number', 'View', 'Actions', ''].map(h => (
              <span key={h} className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wide">{h}</span>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-[#f05a1e]" /></div>
          ) : users.length === 0 ? (
            <div className="text-center py-12 text-gray-400 font-semibold text-[14px]">No users found.</div>
          ) : (
            <div className="divide-y divide-gray-100">
              {users.map(user => (
                <div key={user._id} className="grid grid-cols-[2fr_2fr_2fr_1fr_1fr_1fr_120px_120px_40px] items-center py-4 px-2 hover:bg-gray-50/50 transition-colors">
                  {/* User */}
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-white font-extrabold text-[13px] flex-shrink-0 overflow-hidden">
                      {user.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={user.avatar} alt={user.fullName} className="w-full h-full object-cover" />
                      ) : user.fullName?.[0]?.toUpperCase()}
                    </div>
                    <span className="text-[13px] font-extrabold text-black truncate">{user.fullName}</span>
                  </div>
                  <span className="text-[12px] font-semibold text-gray-500 truncate">{user.email}</span>
                  <span className="text-[12px] font-semibold text-gray-500">{user.referralCode || '—'}{user.referredBy ? `/${user.referredBy}` : ''}</span>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold w-fit ${user.isVerified ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {user.isVerified ? 'Verified' : 'Unverified'}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold w-fit ${user.role === 'landlord' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                    {user.role === 'landlord' ? 'Landlord' : 'Tenant'}
                  </span>
                  <span className="text-[12px] font-semibold text-gray-500">{user.phone || '—'}</span>
                  <button type="button" className="flex items-center gap-1.5 border border-gray-300 rounded-lg px-3 py-1.5 text-[12px] font-bold text-gray-600 hover:bg-gray-50 w-fit">
                    <Eye size={13} /> View User
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBan(user._id, user.isBanned)}
                    disabled={actionLoading === user._id}
                    className={`flex items-center gap-1.5 border rounded-lg px-3 py-1.5 text-[12px] font-bold w-fit transition-colors disabled:opacity-50 ${user.isBanned ? 'border-green-300 text-green-700 hover:bg-green-50' : 'border-red-300 text-red-600 hover:bg-red-50'}`}
                  >
                    {actionLoading === user._id ? <Loader2 size={12} className="animate-spin" /> : null}
                    {user.isBanned ? 'Unban User' : 'Ban User'}
                  </button>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenMenu(openMenu === user._id ? null : user._id)}
                      className="p-1 rounded hover:bg-gray-100"
                    >
                      <MoreVertical size={16} className="text-gray-400" />
                    </button>
                    {openMenu === user._id && (
                      <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
                        <button type="button" className="w-full px-4 py-2.5 text-left text-[12px] font-bold text-gray-700 hover:bg-gray-50">View Profile</button>
                        <button type="button" className="w-full px-4 py-2.5 text-left text-[12px] font-bold text-gray-700 hover:bg-gray-50">Send Message</button>
                        <button type="button" className="w-full px-4 py-2.5 text-left text-[12px] font-bold text-red-600 hover:bg-red-50">Delete Account</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {!loading && users.length > 0 && (
        <div className="flex items-center justify-between text-[13px] font-semibold text-gray-500">
          <span>Showing 1 to {users.length} of {total.toLocaleString()} Users</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50">
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map(p => (
              <button key={p} type="button" onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg text-[13px] font-extrabold ${page === p ? 'bg-[#f05a1e] text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{p}</button>
            ))}
            {totalPages > 3 && <span className="text-gray-400">...</span>}
            {totalPages > 3 && (
              <button type="button" onClick={() => setPage(totalPages)} className={`w-8 h-8 rounded-lg text-[13px] font-extrabold ${page === totalPages ? 'bg-[#f05a1e] text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{totalPages}</button>
            )}
            <button type="button" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
