'use client';

import Image from 'next/image';
import { Search, Mail, Phone, MoreVertical } from 'lucide-react';
import { useLandlord } from '@/app/context/LandlordContext';

export default function TenantsPage() {
  const { properties } = useLandlord();
  
  // Create some fake tenants based on rented properties
  const rentedProperties = properties.filter(p => p.status === 'Rented');
  
  const mockTenants = [
    { id: 1, name: 'David Adamu', property: rentedProperties[0]?.title || '3 Bedroom Apartment, Jabi', phone: '08012345678', email: 'david.a@example.com', status: 'Active', rentDue: '12 Oct, 2026' },
    { id: 2, name: 'Sarah Ejike', property: rentedProperties[1]?.title || '4 Bedroom Duplex, Wuse 2', phone: '09087654321', email: 'sarah.e@example.com', status: 'Active', rentDue: '05 Nov, 2026' },
    { id: 3, name: 'Musa Yakubu', property: '2 Bedroom Flat, Kubwa', phone: '07011223344', email: 'musa.y@example.com', status: 'Payment Pending', rentDue: '01 May, 2026' },
  ];

  return (
    <div>
      {/* Header Area */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-2">
            Tenants
          </h1>
          <p className="text-[14px] font-bold text-gray-600">
            Manage your active and pending tenants
          </p>
        </div>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search tenants..." 
            className="pl-10 pr-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] text-[14px] font-medium w-[250px]"
          />
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="py-4 px-6 text-[13px] font-extrabold text-black uppercase tracking-wider">Tenant Details</th>
              <th className="py-4 px-6 text-[13px] font-extrabold text-black uppercase tracking-wider">Property</th>
              <th className="py-4 px-6 text-[13px] font-extrabold text-black uppercase tracking-wider">Contact</th>
              <th className="py-4 px-6 text-[13px] font-extrabold text-black uppercase tracking-wider">Next Rent Due</th>
              <th className="py-4 px-6 text-[13px] font-extrabold text-black uppercase tracking-wider">Status</th>
              <th className="py-4 px-6 text-[13px] font-extrabold text-black uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {mockTenants.map((tenant) => (
              <tr key={tenant.id} className="hover:bg-gray-50/50 transition-colors">
                
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden relative shrink-0">
                      <Image src="/Picture 3.jpeg" alt="Avatar" fill className="object-cover" />
                    </div>
                    <span className="text-[14px] font-extrabold text-black">{tenant.name}</span>
                  </div>
                </td>
                
                <td className="py-4 px-6">
                  <span className="text-[14px] font-semibold text-gray-700">{tenant.property}</span>
                </td>
                
                <td className="py-4 px-6">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-gray-700">
                      <Phone size={14} className="text-gray-400" /> {tenant.phone}
                    </div>
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-gray-700">
                      <Mail size={14} className="text-gray-400" /> {tenant.email}
                    </div>
                  </div>
                </td>
                
                <td className="py-4 px-6">
                  <span className="text-[14px] font-semibold text-gray-700">{tenant.rentDue}</span>
                </td>
                
                <td className="py-4 px-6">
                  <span className={`inline-flex px-3 py-1 text-[12px] font-bold rounded-full ${tenant.status === 'Active' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FFF3E0] text-[#E65C00]'}`}>
                    {tenant.status}
                  </span>
                </td>
                
                <td className="py-4 px-6 text-right">
                  <button className="text-gray-400 hover:text-black transition-colors">
                    <MoreVertical size={18} />
                  </button>
                </td>
                
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
