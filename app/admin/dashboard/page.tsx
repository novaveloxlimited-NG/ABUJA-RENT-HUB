'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import {
  Users, Home, ShieldCheck, Eye, CreditCard, Flag,
  Calendar, Loader2, AlertTriangle
} from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

interface DashboardStats {
  totalUsers: number;
  totalListings: number;
  totalVerifications: number;
  totalInspections: number;
  totalRevenue: number;
  totalReports: number;
}

interface RevenueDataPoint { date: string; revenue: number; }
interface ListingOverview { approved: number; pending: number; inactive: number; rejected: number; total: number; }
interface ReportSummary { fakeListings: number; harassment: number; rudeBehaviour: number; paymentFraud: number; otherIssues: number; }
interface Activity { text: string; createdAt: string; }
interface PendingApprovals { listings: number; verifications: number; inspections: number; reports: number; refunds: number; }

const LISTING_COLORS = ['#16a34a', '#f97316', '#6b7280', '#dc2626'];

export default function AdminDashboard() {
  const { admin } = useAdminAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [revenueData, setRevenueData] = useState<RevenueDataPoint[]>([]);
  const [listingOverview, setListingOverview] = useState<ListingOverview | null>(null);
  const [reportSummary, setReportSummary] = useState<ReportSummary | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<PendingApprovals | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!admin?.token) return;
    const headers = { Authorization: `Bearer ${admin.token}` };

    const fetchAll = async () => {
      try {
        const [statsRes, revenueRes, listingRes, reportRes, activityRes, pendingRes] = await Promise.allSettled([
          axios.get(`${ADMIN_API_URL}/admin/dashboard/stats`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/dashboard/revenue`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/dashboard/listing-overview`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/dashboard/report-summary`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/dashboard/activities`, { headers }),
          axios.get(`${ADMIN_API_URL}/admin/dashboard/pending-approvals`, { headers }),
        ]);

        if (statsRes.status === 'fulfilled') setStats(statsRes.value.data);
        if (revenueRes.status === 'fulfilled') setRevenueData(revenueRes.value.data);
        if (listingRes.status === 'fulfilled') setListingOverview(listingRes.value.data);
        if (reportRes.status === 'fulfilled') setReportSummary(reportRes.value.data);
        if (activityRes.status === 'fulfilled') setActivities(activityRes.value.data);
        if (pendingRes.status === 'fulfilled') setPendingApprovals(pendingRes.value.data);

        const allFailed = [statsRes, revenueRes, listingRes, reportRes, activityRes, pendingRes].every(r => r.status === 'rejected');
        if (allFailed) setError('Could not connect to server. Please ensure the backend is running.');
      } catch {
        setError('Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [admin]);

  const statCards = [
    { label: 'Users',         value: stats?.totalUsers,         icon: Users,     },
    { label: 'Listings',      value: stats?.totalListings,      icon: Home,      },
    { label: 'Verifications', value: stats?.totalVerifications, icon: ShieldCheck },
    { label: 'Inspections',   value: stats?.totalInspections,   icon: Eye,       },
    { label: 'Revenue',       value: stats?.totalRevenue ? `₦${Number(stats.totalRevenue).toLocaleString()}` : undefined, icon: CreditCard },
    { label: 'Reports',       value: stats?.totalReports,       icon: Flag,      },
  ];

  const pieData = listingOverview ? [
    { name: `Approved (${Math.round((listingOverview.approved / listingOverview.total) * 100)}%)`, value: listingOverview.approved },
    { name: `Pending (${Math.round((listingOverview.pending / listingOverview.total) * 100)}%)`,   value: listingOverview.pending  },
    { name: `Inactive (${Math.round((listingOverview.inactive / listingOverview.total) * 100)}%)`, value: listingOverview.inactive },
    { name: `Rejected (${Math.round((listingOverview.rejected / listingOverview.total) * 100)}%)`, value: listingOverview.rejected },
  ] : [];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 size={36} className="animate-spin text-[#f05a1e]" />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-[32px] font-extrabold text-black tracking-tight">Dashboard</h1>
        <p className="text-[14px] font-semibold text-gray-500 mt-1">Welcome, here is what is happening on your platform today.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-3 text-amber-700 text-[13px] font-semibold">
          <AlertTriangle size={18} />
          {error}
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="border border-gray-200 rounded-xl p-4 flex flex-col gap-2 shadow-sm bg-white">
            <div className="flex items-center gap-2 text-[12px] font-bold text-gray-500">
              <Icon size={15} />
              {label}
            </div>
            <div className="text-[22px] font-extrabold text-black">
              {value !== undefined ? value : <span className="text-gray-300">—</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Revenue chart */}
        <div className="col-span-2 border border-gray-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-[16px] font-extrabold text-black">Revenue Overview</h2>
              <p className="text-[12px] font-semibold text-gray-400">Track revenue on the platform</p>
            </div>
            <button type="button" className="flex items-center gap-1 border border-gray-200 rounded-lg px-3 py-1.5 text-[12px] font-bold text-gray-600">
              <Calendar size={13} /> This Month
            </button>
          </div>

          {revenueData.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-[11px] font-semibold text-gray-400">Total Revenue (This Month)</div>
                <div className="text-[16px] font-extrabold text-black mt-1">
                  ₦{revenueData.reduce((s, d) => s + d.revenue, 0).toLocaleString()}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-[11px] font-semibold text-gray-400">Total Transactions</div>
                <div className="text-[16px] font-extrabold text-black mt-1">{revenueData.length}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-[11px] font-semibold text-gray-400">Average Payment</div>
                <div className="text-[16px] font-extrabold text-black mt-1">
                  ₦{revenueData.length ? Math.round(revenueData.reduce((s, d) => s + d.revenue, 0) / revenueData.length).toLocaleString() : 0}
                </div>
              </div>
            </div>
          )}

          {revenueData.length > 0 ? (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={revenueData}>
                <XAxis dataKey="date" tick={{ fontSize: 10, fontWeight: 600 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip formatter={(v) => `₦${Number(v).toLocaleString()}`} />
                <Bar dataKey="revenue" fill="#f05a1e" radius={[3, 3, 0, 0]} />
                <Line type="monotone" dataKey="revenue" stroke="#1a1a1a" dot={false} strokeWidth={2} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[180px] flex items-center justify-center text-gray-300 text-[13px] font-semibold">No revenue data available</div>
          )}
        </div>

        {/* Listing Overview donut */}
        <div className="border border-gray-200 rounded-xl p-6 shadow-sm bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[16px] font-extrabold text-black">Listing Overview</h2>
            <button type="button" className="flex items-center gap-1 border border-gray-200 rounded-lg px-3 py-1.5 text-[12px] font-bold text-gray-600">
              <Calendar size={13} /> This Month
            </button>
          </div>
          {listingOverview ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value">
                  {pieData.map((_, i) => <Cell key={i} fill={LISTING_COLORS[i]} />)}
                </Pie>
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fontSize={13} fontWeight={800} fill="#000">
                  Total listing
                </text>
                <text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle" fontSize={15} fontWeight={900} fill="#000">
                  {listingOverview.total}
                </text>
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontWeight: 600 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-gray-300 text-[13px] font-semibold">No data</div>
          )}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="border border-gray-200 rounded-xl p-6 shadow-sm bg-white">
          <h2 className="text-[16px] font-extrabold text-black mb-4">Recent Activities</h2>
          {activities.length > 0 ? (
            <ul className="space-y-3">
              {activities.slice(0, 6).map((a, i) => (
                <li key={i} className="text-[13px] font-semibold text-gray-700 border-b border-gray-100 pb-2 last:border-0">{a.text}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] text-gray-400 font-semibold">No recent activities.</p>
          )}
        </div>

        {/* Pending Approvals */}
        <div className="border border-gray-200 rounded-xl p-6 shadow-sm bg-white">
          <h2 className="text-[16px] font-extrabold text-black mb-4">Pending Approvals</h2>
          {pendingApprovals ? (
            <ul className="space-y-3">
              {[
                { label: 'Pending Listings',    value: pendingApprovals.listings,      href: '/admin/pending-listings' },
                { label: 'Verification Request', value: pendingApprovals.verifications, href: '/admin/verifications'     },
                { label: 'Inspection Request',  value: pendingApprovals.inspections,   href: '/admin/users'             },
                { label: 'Report',              value: pendingApprovals.reports,       href: '/admin/reports'           },
                { label: 'Refund Request',      value: pendingApprovals.refunds,       href: '/admin/payment'           },
              ].map(({ label, value, href }) => (
                <li key={label} className="flex items-center justify-between text-[13px] font-semibold border-b border-gray-100 pb-2 last:border-0">
                  <Link href={href} className="text-gray-700 hover:text-[#f05a1e] transition-colors">{label}</Link>
                  <span className="font-extrabold text-[#f05a1e]">{value}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] text-gray-400 font-semibold">No pending data.</p>
          )}
        </div>

        {/* Quick Actions + Report Summary */}
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-xl p-6 shadow-sm bg-white">
            <h2 className="text-[16px] font-extrabold text-black mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Approve Listings',    href: '/admin/pending-listings' },
                { label: 'Verification Queue',  href: '/admin/verifications'    },
                { label: 'View Reports',        href: '/admin/reports'          },
                { label: 'User Management',     href: '/admin/users'            },
                { label: 'Fraud Monitoring',    href: '/admin/fraud-monitoring' },
                { label: 'Send Announcement',   href: '/admin/messages'         },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-[12px] font-bold text-gray-700 hover:bg-orange-50 hover:border-[#f05a1e] hover:text-[#f05a1e] transition-colors text-center"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {reportSummary && (
            <div className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white">
              <h2 className="text-[14px] font-extrabold text-black mb-3">Report Summary</h2>
              <ul className="space-y-2">
                {[
                  { label: 'Fake Listings',    value: reportSummary.fakeListings   },
                  { label: 'Harassment',       value: reportSummary.harassment      },
                  { label: 'Rude Behaviour',   value: reportSummary.rudeBehaviour   },
                  { label: 'Payment Fraud',    value: reportSummary.paymentFraud    },
                  { label: 'Other Issues',     value: reportSummary.otherIssues     },
                ].map(({ label, value }) => (
                  <li key={label} className="flex items-center justify-between text-[12px] font-semibold">
                    <span className="text-gray-600">{label}</span>
                    <span className="font-extrabold text-black">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
