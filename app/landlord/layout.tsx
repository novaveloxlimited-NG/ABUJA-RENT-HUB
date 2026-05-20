'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Search, Bell, Menu, LayoutDashboard, Home, 
  ClipboardList, Users, MessageSquare, Settings, 
  ChevronDown, ChevronUp, Star
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { LandlordProvider } from '@/app/context/LandlordContext';
import { useAuth } from '@/app/context/AuthContext';

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isPropertiesOpen, setIsPropertiesOpen] = useState(
    pathname.includes('/properties')
  );
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-black">
      
      {/* Header */}
      <header className="fixed top-0 left-0 w-full h-[80px] bg-white border-b border-gray-100 z-50 flex items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-6 lg:gap-12 w-[240px]">
          {/* Logo */}
          <div className="relative w-28 h-12">
            <Image src="/Abuja Logo.jpeg" alt="Abuja Rent Hub" fill className="object-contain object-left" />
          </div>
          <button className="text-[#f05a1e]">
            <Menu size={24} />
          </button>
        </div>

        <div className="flex-1 flex justify-center px-8">
          <div className="relative w-full max-w-[500px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by location, estate or property." 
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg text-[13px] font-semibold text-black placeholder:text-gray-400 focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20"
            />
          </div>
        </div>

        <div className="flex items-center gap-8">
          <button className="relative">
            <Bell size={22} className="text-gray-600" />
          </button>
          
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f05a1e] to-orange-300 flex items-center justify-center text-white font-extrabold text-[16px]">
                 {user ? user.fullName[0].toUpperCase() : 'L'}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-[13px] font-bold leading-tight">Hi, {user ? user.fullName.split(' ')[0] : 'Landlord'}</div>
                <div className="text-[11px] font-semibold text-gray-600">Landlord</div>
              </div>
              <ChevronDown size={16} className={`text-gray-600 transition-transform ${showMenu ? 'rotate-180' : ''}`} />
            </button>
            {showMenu && (
              <div className="absolute right-0 top-full mt-3 w-44 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                <Link href="/landlord/settings" onClick={() => setShowMenu(false)} className="flex items-center gap-2 px-4 py-3 text-[13px] font-bold text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100">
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


      {/* Sidebar */}
      <aside className="fixed top-[80px] left-0 w-[240px] h-[calc(100vh-80px)] border-r border-gray-100 bg-white overflow-y-auto flex flex-col z-40">
        <nav className="flex-1 py-8 px-6 space-y-2">
          
          <Link href="/landlord/dashboard" className={`flex items-center gap-4 py-3 px-4 rounded-lg font-bold text-[14px] transition-colors ${pathname === '/landlord/dashboard' ? 'text-[#f05a1e] bg-orange-50/50' : 'text-gray-700 hover:bg-gray-50'}`}>
            <LayoutDashboard size={20} strokeWidth={2.5} />
            Dashboard
          </Link>

          <div>
            <button 
              onClick={() => setIsPropertiesOpen(!isPropertiesOpen)}
              className={`w-full flex items-center justify-between py-3 px-4 rounded-lg font-bold text-[14px] transition-colors ${pathname.includes('/properties') && !isPropertiesOpen ? 'text-gray-700' : 'text-gray-700 hover:bg-gray-50'}`}
            >
              <div className="flex items-center gap-4">
                <Home size={20} strokeWidth={2.5} />
                Properties
              </div>
              {isPropertiesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            
            {isPropertiesOpen && (
              <div className="ml-12 mt-2 space-y-3 flex flex-col">
                <Link href="/landlord/properties/my-listings" className={`text-[13px] font-bold ${pathname === '/landlord/properties/my-listings' ? 'text-[#f05a1e]' : 'text-gray-500 hover:text-black'}`}>
                  My Listings
                </Link>
                <Link href="/landlord/properties/add-listing" className={`text-[13px] font-bold ${pathname === '/landlord/properties/add-listing' ? 'text-[#f05a1e]' : 'text-gray-500 hover:text-black'}`}>
                  Add Listings
                </Link>
              </div>
            )}
          </div>

          <Link href="/landlord/report" className={`flex items-center gap-4 py-3 px-4 rounded-lg font-bold text-[14px] transition-colors ${pathname === '/landlord/report' ? 'text-[#f05a1e] bg-orange-50/50' : 'text-gray-700 hover:bg-gray-50'}`}>
            <ClipboardList size={20} strokeWidth={2.5} />
            Report
          </Link>

          <Link href="/landlord/tenants" className={`flex items-center gap-4 py-3 px-4 rounded-lg font-bold text-[14px] transition-colors ${pathname === '/landlord/tenants' ? 'text-[#f05a1e] bg-orange-50/50' : 'text-gray-700 hover:bg-gray-50'}`}>
            <Users size={20} strokeWidth={2.5} />
            Tenants
          </Link>

          <Link href="/landlord/reviews" className={`flex items-center gap-4 py-3 px-4 rounded-lg font-bold text-[14px] transition-colors ${pathname === '/landlord/reviews' ? 'text-[#f05a1e] bg-orange-50/50' : 'text-gray-700 hover:bg-gray-50'}`}>
            <Star size={20} strokeWidth={2.5} />
            Reviews
          </Link>

          <Link href="/landlord/messages" className={`flex items-center gap-4 py-3 px-4 rounded-lg font-bold text-[14px] transition-colors ${pathname === '/landlord/messages' ? 'text-[#f05a1e] bg-orange-50/50' : 'text-gray-700 hover:bg-gray-50'}`}>
            <MessageSquare size={20} strokeWidth={2.5} />
            Messages
          </Link>

          <Link href="/landlord/settings" className={`flex items-center gap-4 py-3 px-4 rounded-lg font-bold text-[14px] transition-colors ${pathname === '/landlord/settings' ? 'text-[#f05a1e] bg-orange-50/50' : 'text-gray-700 hover:bg-gray-50'}`}>
            <Settings size={20} strokeWidth={2.5} />
            Settings
          </Link>

        </nav>

        {/* Promo Card */}
        <div className="p-6">
          <div className="bg-[#FFF5F0] rounded-xl p-6 text-center relative overflow-hidden border border-[#ffe6d5]">
             <div className="text-[#f05a1e] font-extrabold text-[18px] mb-2 leading-tight">
               Grow your rentals
             </div>
             <p className="text-[12px] font-bold text-gray-700 mb-5 leading-relaxed">
               List more properties<br/>and find verified tenants<br/>faster.
             </p>
             <Link href="/landlord/properties/add-listing" className="bg-[#f05a1e] text-white text-[13px] font-extrabold py-2.5 px-4 rounded w-full block hover:bg-[#d84e18] transition-colors shadow-sm">
               + Add listings
             </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-[240px] mt-[80px] min-h-[calc(100vh-80px)] p-8 lg:p-10 bg-white">
        <LandlordProvider>
          {children}
        </LandlordProvider>
      </main>
      
    </div>
  );
}
