'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, ClipboardList, List, Users, ShieldCheck,
  Flag, MessageSquare, Eye, CreditCard, BarChart2, Settings,
  LogOut, Bell, ChevronDown, Menu, User
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { AdminAuthProvider, useAdminAuth } from '@/app/admin/context/AdminAuthContext';

const navItems = [
  { label: 'Dashboard',        href: '/admin/dashboard',         icon: LayoutDashboard },
  { label: 'Pending Listing',  href: '/admin/pending-listings',  icon: ClipboardList   },
  { label: 'Listing',          href: '/admin/listings',          icon: List            },
  { label: 'Users',            href: '/admin/users',             icon: Users           },
  { label: 'Verifications',    href: '/admin/verifications',     icon: ShieldCheck     },
  { label: 'Reports',          href: '/admin/reports',           icon: Flag            },
  { label: 'Messages',         href: '/admin/messages',          icon: MessageSquare   },
  { label: 'Fraud Monitoring', href: '/admin/fraud-monitoring',  icon: Eye             },
  { label: 'Payment',          href: '/admin/payment',           icon: CreditCard      },
  { label: 'Analystics',       href: '/admin/analytics',         icon: BarChart2       },
  { label: 'Settings',         href: '/admin/settings',          icon: Settings        },
];

function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { admin, logout, loading } = useAdminAuth();
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);

  const isAuthPage = pathname === '/admin/login';

  useEffect(() => {
    if (!loading && !admin && !isAuthPage) {
      router.replace('/admin/login');
    }
  }, [admin, loading, router, isAuthPage]);

  // On auth pages, just render children directly (no sidebar/header)
  if (isAuthPage) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-4 border-[#f05a1e] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!admin) return null;

  return (
    <div className="min-h-screen bg-white font-sans text-black">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full h-[72px] bg-white border-b-4 border-[#f05a1e] z-50 flex items-center justify-between px-6">
        <div className="flex items-center gap-4 w-[240px]">
          <div className="relative w-24 h-10">
            <Image src="/Abuja Logo.jpeg" alt="Abuja Rent Hub" fill className="object-contain object-left" />
          </div>
          <button type="button" aria-label="Toggle menu" className="text-[#f05a1e]">
            <Menu size={22} />
          </button>
        </div>

        <div className="flex items-center gap-5 ml-auto">
          <button type="button" aria-label="Notifications" className="relative">
            <Bell size={22} className="text-gray-600" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#f05a1e] rounded-full text-white text-[9px] flex items-center justify-center font-bold">3</span>
          </button>

          <div className="relative">
            <button
              type="button"
              aria-label="Admin menu"
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-[#f05a1e] flex items-center justify-center text-white">
                <User size={18} />
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-[13px] font-extrabold leading-tight">{admin.fullName.split(' ').slice(0, 2).join(' ')}</div>
                <div className="text-[11px] font-semibold text-gray-500 capitalize">{admin.role === 'superadmin' ? 'Super Admin' : 'Admin'}</div>
              </div>
              <ChevronDown size={14} className="text-gray-500" />
            </button>
            {showMenu && (
              <div className="absolute right-0 top-full mt-2 w-40 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                <button
                  type="button"
                  onClick={() => { setShowMenu(false); logout(); }}
                  className="w-full flex items-center gap-2 px-4 py-3 text-[13px] font-bold text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className="fixed top-[72px] left-0 w-[240px] h-[calc(100vh-72px)] bg-black overflow-y-auto flex flex-col z-40">
        <nav className="flex-1 py-6 space-y-0.5">
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-4 py-3.5 px-6 text-[14px] font-bold transition-colors relative ${
                  active
                    ? 'text-white bg-white/5'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-0 bottom-0 w-1 bg-[#f05a1e] rounded-r" />
                )}
                <Icon size={19} strokeWidth={2} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom logout */}
        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-4 py-3 px-2 text-[14px] font-bold text-gray-400 hover:text-white w-full transition-colors"
          >
            <LogOut size={19} strokeWidth={2} />
            Log Out
          </button>

          {/* Admin profile */}
          <div className="flex items-center gap-3 mt-4 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-[#f05a1e] flex items-center justify-center text-white text-[14px] font-extrabold">
              {admin.fullName[0]}
            </div>
            <div>
              <div className="text-[12px] font-extrabold text-white">{admin.fullName.split(' ')[0]}</div>
              <div className="text-[11px] font-semibold text-gray-400 capitalize">{admin.role === 'superadmin' ? 'Super Admin' : 'Admin'}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="ml-[240px] mt-[72px] min-h-[calc(100vh-72px)] bg-white">
        {children}
      </main>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </AdminAuthProvider>
  );
}
