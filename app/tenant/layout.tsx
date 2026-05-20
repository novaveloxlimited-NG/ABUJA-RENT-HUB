'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext';
import { LayoutDashboard, Heart, Clock, MessageSquare, CalendarCheck, CreditCard, History, User as UserIcon, Folder, Settings, Bell, ChevronDown, HeadphonesIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { API_URL } from '@/app/context/AuthContext';

export default function TenantLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (!user?.token) return;
    axios.get(`${API_URL}/messages/unread-count`, {
      headers: { Authorization: `Bearer ${user.token}` },
    }).then(res => setUnreadCount(res.data.count)).catch(() => {});
  }, [user]);

  const navItems = [
    { name: 'Dashboard', href: '/tenant/dashboard', icon: LayoutDashboard },
    { name: 'Saved Listings', href: '/tenant/saved', icon: Heart },
    { name: 'Recent Searches', href: '#', icon: Clock },
    { name: 'Messages', href: '/tenant/messages', icon: MessageSquare, badge: unreadCount > 0 ? unreadCount : undefined },
    { name: 'Inspection Request', href: '/tenant/inspection-request', icon: CalendarCheck },
    { name: 'Payments', href: '/tenant/payment', icon: CreditCard },
    { name: 'Payment History', href: '#', icon: History },
    { name: 'Profile', href: '/tenant/profile', icon: UserIcon },
    { name: 'Documents', href: '#', icon: Folder },
    { name: 'Settings', href: '/tenant/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans">
      
      {/* Sidebar */}
      <aside className="w-[260px] bg-white border-r border-gray-200 flex flex-col fixed h-full z-40">
        
        {/* Logo */}
        <div className="h-[80px] flex items-center px-6 border-b border-gray-100 shrink-0">
          <Link href="/home" className="relative w-28 h-12">
            <Image src="/Abuja Logo.jpeg" alt="Abuja Rent Hub" fill className="object-contain object-left" />
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href} 
                className={`flex items-center justify-between py-3 px-4 rounded-lg font-bold text-[13px] transition-colors ${isActive ? 'text-[#f05a1e] bg-orange-50/50 border-l-2 border-[#f05a1e]' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                <div className="flex items-center gap-4">
                  <item.icon size={18} strokeWidth={2.5} />
                  {item.name}
                </div>
                {item.badge && (
                  <div className="bg-[#f05a1e] text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
                    {item.badge}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Dynamic Sidebar Bottom Widget */}
        <div className="p-4 mt-auto">
          {pathname === '/tenant/profile' ? (
            <div className="bg-orange-50/50 border border-orange-100 rounded-xl p-4 text-center">
              <h4 className="text-[14px] font-extrabold text-black mb-2">Complete Your Profile</h4>
              <p className="text-[12px] font-medium text-gray-600 mb-4 leading-relaxed">
                A complete profile helps landlord trust you more..
              </p>
              <Link href="/tenant/verify" className="w-full bg-[#f05a1e] text-white py-2.5 rounded font-extrabold text-[13px] hover:bg-[#d84e18] transition-colors flex items-center justify-center">
                Verify Now
              </Link>
            </div>
          ) : (
            <div className="bg-orange-50/50 border border-orange-100 rounded-xl p-4 text-center">
              <h4 className="text-[14px] font-extrabold text-black mb-2">Need Help?</h4>
              <p className="text-[12px] font-medium text-gray-600 mb-4 leading-relaxed">
                Our support team is here to assist you.
              </p>
              <button className="w-full bg-[#f05a1e] text-white py-2.5 rounded font-extrabold text-[13px] hover:bg-[#d84e18] transition-colors flex items-center justify-center gap-2">
                <HeadphonesIcon size={16} /> Contact Support
              </button>
            </div>
          )}
        </div>

      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-[260px] flex flex-col min-h-screen">
        
        {/* Top Header */}
        <header className="h-[80px] bg-white border-b border-gray-100 flex items-center justify-end px-8 sticky top-0 z-30">
          <div className="flex items-center gap-6">
            
            {/* Notification */}
            <div className="relative cursor-pointer text-gray-600 hover:text-black">
              <Bell size={20} />
              {unreadCount > 0 && (
                <div className="absolute -top-1.5 -right-1.5 bg-[#f05a1e] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-3 cursor-pointer border-l border-gray-200 pl-6"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f05a1e] to-orange-300 flex items-center justify-center text-white font-extrabold text-[16px]">
                  {user ? user.fullName[0].toUpperCase() : 'T'}
                </div>
                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-1 text-[14px] font-extrabold text-black">
                    Hi, {user ? user.fullName.split(' ')[0] : 'Tenant'} <ChevronDown size={14} className={`text-gray-500 transition-transform ${showMenu ? 'rotate-180' : ''}`} />
                  </div>
                  <div className="text-[12px] font-semibold text-gray-500">Tenant</div>
                </div>
              </button>
              {/* Dropdown */}
              {showMenu && (
                <div className="absolute right-0 top-full mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  <Link href="/tenant/profile" onClick={() => setShowMenu(false)} className="flex items-center gap-2 px-4 py-3 text-[13px] font-bold text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100">
                    👤 My Profile
                  </Link>
                  <Link href="/tenant/settings" onClick={() => setShowMenu(false)} className="flex items-center gap-2 px-4 py-3 text-[13px] font-bold text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100">
                    ⚙️ Settings
                  </Link>
                  <button
                    onClick={() => { setShowMenu(false); logout(); }}
                    className="w-full text-left flex items-center gap-2 px-4 py-3 text-[13px] font-extrabold text-red-600 hover:bg-red-50 transition-colors"
                  >
                    🚪 Sign Out
                  </button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>
      </div>

    </div>
  );
}
