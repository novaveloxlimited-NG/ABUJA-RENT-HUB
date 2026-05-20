'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Building2, BedDouble, Lock } from 'lucide-react';

export default function ChoosePaymentPage() {
  const router = useRouter();
  const [selectedFee, setSelectedFee] = useState<'self' | 'one' | 'two'>('one');

  const fees = {
    self: { label: 'Self Contain', amount: 1000, desc: 'Access fee for self contain apartment.', icon: Building2 },
    one: { label: 'One Bedroom', amount: 1500, desc: 'Access fee for one bedroom apartment.', icon: BedDouble },
    two: { label: 'Two Bedroom & Above', amount: 3000, desc: 'Access fee for two bedroom and above.', icon: BedDouble },
  };

  const currentFee = fees[selectedFee];

  return (
    <div className="font-sans max-w-[900px] mx-auto pb-10 pt-4">
      
      <div className="mb-8">
        <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight">Choose Payment</h1>
        <p className="text-[14px] font-medium text-gray-600">Select a property type to continue with your access fee payment.</p>
      </div>

      <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-8 mb-6">
        <h3 className="text-[16px] font-extrabold text-black mb-2">Access Fee</h3>
        <p className="text-[13px] font-medium text-gray-500 mb-8">Choose the property type that matches the listing you want to access.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          
          {(Object.keys(fees) as Array<keyof typeof fees>).map((key) => {
            const fee = fees[key];
            const isSelected = selectedFee === key;
            return (
              <div 
                key={key}
                onClick={() => setSelectedFee(key)}
                className={`relative border-2 rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${isSelected ? 'border-[#f05a1e] bg-white shadow-md scale-[1.02]' : 'border-gray-200 bg-gray-50/50 hover:border-orange-300'}`}
              >
                {isSelected && (
                  <div className="absolute -top-3 -right-3 bg-[#f05a1e] w-6 h-6 rounded-full flex items-center justify-center border-2 border-white text-white">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                )}
                
                <div className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-4 ${isSelected ? 'bg-orange-100 text-[#f05a1e]' : 'bg-gray-200 text-gray-500'}`}>
                  <fee.icon size={24} />
                </div>
                
                <h4 className="text-[15px] font-extrabold text-black mb-2">{fee.label}</h4>
                <div className={`text-[28px] font-extrabold mb-4 ${isSelected ? 'text-[#f05a1e]' : 'text-orange-400'}`}>
                  ₦{fee.amount.toLocaleString()}
                </div>
                <p className="text-[12px] font-medium text-gray-500 mb-6 h-10">
                  {fee.desc}
                </p>
                
                <button className={`w-full py-2.5 rounded text-[13px] font-extrabold transition-colors ${isSelected ? 'bg-[#f05a1e] text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                  {isSelected ? 'Selected' : 'Select'}
                </button>
              </div>
            );
          })}
          
        </div>

        <div className="bg-gray-50/50 border border-gray-200 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#E8F5E9] rounded flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
            </div>
            <div>
              <div className="text-[12px] font-extrabold text-black">Total Amount</div>
              <div className="text-[24px] font-extrabold text-[#f05a1e] mb-1">₦{currentFee.amount.toLocaleString()}</div>
              <div className="text-[12px] font-medium text-gray-500">{currentFee.label} Access.</div>
            </div>
          </div>
          <div className="flex flex-col gap-2 w-full md:w-auto">
            <button 
              onClick={() => router.push('/tenant/payment/checkout')} 
              className="px-10 py-3.5 bg-[#f05a1e] text-white rounded font-extrabold text-[15px] hover:bg-[#d84e18] shadow-sm w-full md:w-auto"
            >
              Proceed to Pay
            </button>
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-gray-400">
              <Lock size={12} /> Secure Payment
            </div>
          </div>
        </div>

      </div>

      <div className="border border-gray-200 rounded-xl bg-white p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0">
            <ShieldCheck size={20} className="text-[#2E7D32]" />
          </div>
          <div>
            <h4 className="text-[13px] font-extrabold text-black mb-1">Secure & Trusted Payments</h4>
            <p className="text-[12px] font-medium text-gray-500">Your payment is protected with industry-standard security.</p>
          </div>
        </div>
        
        {/* Mock Payment Logos */}
        <div className="flex items-center gap-4 shrink-0 opacity-80">
          <div className="font-extrabold text-blue-500 text-[16px] tracking-tight">paystack</div>
          <div className="font-extrabold text-blue-900 text-[18px] italic tracking-tighter">VISA</div>
          <div className="font-extrabold text-purple-600 text-[16px] tracking-tight">stripe</div>
          <div className="flex">
            <div className="w-4 h-4 rounded-full bg-red-500 -mr-1 mix-blend-multiply"></div>
            <div className="w-4 h-4 rounded-full bg-yellow-500 mix-blend-multiply"></div>
          </div>
        </div>
      </div>

    </div>
  );
}
