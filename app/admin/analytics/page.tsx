'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line
} from 'recharts';
import { Calendar, Loader2, AlertTriangle } from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface AnalyticsStats { totalUsers: number; totalListings: number; totalRevenue: number; }
interface UserDataPoint   { date: string; users: number; }
interface ListingDataPoint { date: string; listings: number; }
interface ListingStatus   { approved: number; pending: number; inactive: number; rejected: number; total: number; }
interface LocationRow     { location: string; listings: number; views: number; }
interface Activities      { pendingListings: number; verificationRequests: number; inspectionRequests: number; reports: number; refundRequests: number; }

const LISTING_COLORS = ['#16a34a', '#f97316', '#6b7280', '#dc2626'];

export default function AnalyticsPage() {
  const { admin } = useAdminAuth();
  const [stats, setStats] = useState<AnalyticsStats | null>(null);
  const [userData, setUserData] = useState<UserDataPoint[]>([]);
  const [listingData, setListingData] = useState<ListingDataPoint[]>([]);
  const [listingStatus, setListingStatus] = useState<ListingStatus | null>(null);
  const [topLocations, setTopLocations] = useState<LocationRow[]>([]);
  const [activities, setActivities] = useState<Activities | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!admin?.token) return;
    const headers = { Authorization: `Bearer ${admin.token}` };

    const fetchAll = async () => {
      try {
        const [statsRes, userRes, listingRes, statusRes, locRes, actRes] = await Promise.allSettled([
          axios.get(`${ADMIN_API_URL}/admin/analytics/stats`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/analytics/users`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/analytics/listings`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/analytics/listing-status`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/analytics/top-locations`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/analytics/activities`, { headers }),
        ]);

        if (statsRes.status === 'fulfilled') setStats(statsRes.value.data);
        if (userRes.status === 'fulfilled') setUserData(userRes.value.data);
        if (listingRes.status === 'fulfilled') setListingData(listingRes.value.data);
        if (statusRes.status === 'fulfilled') setListingStatus(statusRes.value.data);
        if (locRes.status === 'fulfilled') setTopLocations(locRes.value.data);
        if (actRes.status === 'fulfilled') setActivities(actRes.value.data);

        const allFailed = [statsRes, userRes, listingRes, statusRes, locRes, actRes].every(r => r.status === 'rejected');
        if (allFailed) setError('Cannot connect to server. Backend may be offline.');
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [admin]);

  const pieData = listingStatus ? [
    { name: `Approved (${Math.round((listingStatus.approved / listingStatus.total) * 100)}%)`, value: listingStatus.approved },
    { name: `Pending (${Math.round((listingStatus.pending / listingStatus.total) * 100)}%)`,   value: listingStatus.pending  },
    { name: `Inactive (${Math.round((listingStatus.inactive / listingStatus.total) * 100)}%)`, value: listingStatus.inactive },
    { name: `Rejected (${Math.round((listingStatus.rejected / listingStatus.total) * 100)}%)`, value: listingStatus.rejected },
  ] : [];

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 size={36} className="animate-spin text-[#f05a1e]" /></div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-1">Analytics Overview</h1>
      <p className="text-[14px] font-semibold text-gray-500 mb-8">Overview of platform performance.</p>

      {error && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3 text-amber-700 text-[13px] font-semibold">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {/* Top stat cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Users',    value: stats?.totalUsers?.toLocaleString(),    icon: '👥' },
          { label: 'Listings', value: stats?.totalListings?.toLocaleString(), icon: '🏠' },
          { label: 'Revenue',  value: stats?.totalRevenue ? `₦${Number(stats.totalRevenue).toLocaleString()}` : '—', icon: '💳' },
        ].map(({ label, value, icon }) => (
          <div key={label} className="border border-gray-200 rounded-xl p-6 shadow-sm bg-white flex items-center gap-4">
            <span className="text-3xl">{icon}</span>
            <div>
              <p className="text-[13px] font-bold text-gray-500">{label}</p>
              <p className="text-[26px] font-extrabold text-black mt-0.5">{value ?? '—'}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Users chart */}
        <div className="col-span-2 border border-gray-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[16px] font-extrabold text-black">Users Overview</h2>
            <button type="button" className="flex items-center gap-1 border border-gray-200 rounded-lg px-3 py-1.5 text-[12px] font-bold text-gray-600">
              <Calendar size={13} /> This Month
            </button>
          </div>
          {userData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={userData}>
                <XAxis dataKey="date" tick={{ fontSize: 10, fontWeight: 600 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="users" fill="#3b5bdb" radius={[3, 3, 0, 0]} />
                <Line type="monotone" dataKey="users" stroke="#1a1a1a" dot={false} strokeWidth={2} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-gray-300 text-[13px] font-semibold">No user data available</div>
          )}
        </div>

        {/* Listing Status donut */}
        <div className="border border-gray-200 rounded-xl p-6 shadow-sm bg-white flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[16px] font-extrabold text-black">Listing Status</h2>
            <button type="button" className="flex items-center gap-1 border border-gray-200 rounded-lg px-3 py-1.5 text-[12px] font-bold text-gray-600">
              <Calendar size={13} /> This Month
            </button>
          </div>
          {listingStatus ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value">
                  {pieData.map((_, i) => <Cell key={i} fill={LISTING_COLORS[i]} />)}
                </Pie>
                <text x="50%" y="46%" textAnchor="middle" dominantBaseline="middle" fontSize={11} fontWeight={800} fill="#000">Total listing</text>
                <text x="50%" y="57%" textAnchor="middle" dominantBaseline="middle" fontSize={16} fontWeight={900} fill="#000">{listingStatus.total}</text>
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontWeight: 600 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-300 text-[13px] font-semibold">No data</div>
          )}
        </div>
      </div>

      {/* Bottom row: Listing chart + Right sidebar */}
      <div className="grid grid-cols-3 gap-6">
        {/* Listing overview chart */}
        <div className="col-span-2 border border-gray-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[16px] font-extrabold text-black">Listing Overview</h2>
            <button type="button" className="flex items-center gap-1 border border-gray-200 rounded-lg px-3 py-1.5 text-[12px] font-bold text-gray-600">
              <Calendar size={13} /> This Month
            </button>
          </div>
          {listingData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={listingData}>
                <XAxis dataKey="date" tick={{ fontSize: 10, fontWeight: 600 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="listings" fill="#3b5bdb" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[220px] flex items-center justify-center text-gray-300 text-[13px] font-semibold">No listing data available</div>
          )}
        </div>

        {/* Right column: Activities + Top Locations */}
        <div className="space-y-4">
          {/* Activities */}
          {activities && (
            <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white">
              <h2 className="text-[14px] font-extrabold text-black mb-3">Activities</h2>
              <ul className="space-y-2">
                {[
                  { label: 'Pending Listings',      value: activities.pendingListings       },
                  { label: 'Verification Request',  value: activities.verificationRequests  },
                  { label: 'Inspection Request',    value: activities.inspectionRequests    },
                  { label: 'Report',                value: activities.reports               },
                  { label: 'Refund Request',        value: activities.refundRequests        },
                ].map(({ label, value }) => (
                  <li key={label} className="flex items-center justify-between text-[13px] font-semibold">
                    <span className="text-gray-600">{label}</span>
                    <span className="font-extrabold text-[#f05a1e]">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Top Performing Locations */}
          {topLocations.length > 0 && (
            <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white">
              <h2 className="text-[14px] font-extrabold text-black mb-3">Top Performing Locations</h2>
              <div className="grid grid-cols-3 text-[11px] font-extrabold text-gray-400 uppercase tracking-wide mb-2">
                <span>Locations</span><span className="text-center">Listings</span><span className="text-right">Views</span>
              </div>
              <div className="space-y-2">
                {topLocations.slice(0, 5).map(loc => (
                  <div key={loc.location} className="grid grid-cols-3 text-[13px] font-semibold border-b border-gray-100 pb-2 last:border-0">
                    <span className="text-gray-700">{loc.location}</span>
                    <span className="text-center text-black font-extrabold">{loc.listings}</span>
                    <span className="text-right text-black font-extrabold">{loc.views?.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
