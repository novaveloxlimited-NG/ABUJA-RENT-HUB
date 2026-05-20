'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Mail, Calendar, Home, HeadphonesIcon, Download } from 'lucide-react';
import { Suspense } from 'react';

function PaymentSuccessContent() {
  const params = useSearchParams();
  const txId = params.get('txId') || `ARH-${Date.now().toString().slice(-8)}`;
  const method = params.get('method') || 'Card Payment';
  const amount = params.get('amount') || '1500';
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="font-sans max-w-[1100px] mx-auto pb-10 pt-4">
      <div className="flex flex-col lg:flex-row gap-8 items-start">

        {/* Left: Success + Next Steps */}
        <div className="flex-1 w-full space-y-6">
          {/* Success Banner */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-10 text-center flex flex-col items-center">
            <div className="w-24 h-24 bg-[#22c55e] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-200">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h1 className="text-[36px] font-extrabold text-black mb-3 tracking-tight">Payment Successful!</h1>
            <p className="text-[14px] font-medium text-gray-600 mb-1">Your payment has been received and your booking confirmed.</p>
            <p className="text-[14px] font-medium text-gray-600 mb-8">You will receive a confirmation email shortly.</p>
            <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-lg p-5 flex items-center gap-4 w-full max-w-[500px]">
              <div className="w-10 h-10 bg-[#22c55e] rounded flex items-center justify-center shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div className="text-left">
                <div className="text-[14px] font-extrabold text-[#2E7D32] mb-0.5">Transaction Successful.</div>
                <div className="text-[13px] font-medium text-[#4CAF50]">Your payment was secure and processed successfully.</div>
              </div>
            </div>
          </div>

          {/* What Happens Next */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-8">
            <h3 className="text-[18px] font-extrabold text-black mb-8 text-center">What happens next?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              {[
                { icon: <Mail size={24} className="text-[#2E7D32]" />, title: 'Confirmation Sent', desc: 'You will receive a payment confirmation via email.' },
                { icon: <Calendar size={24} className="text-[#2E7D32]" />, title: 'Inspection Request', desc: 'The landlord will confirm your inspection request shortly.' },
                { icon: <Home size={24} className="text-[#2E7D32]" />, title: 'Visit & Connect', desc: 'Visit the property and connect with the landlord.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="text-center flex flex-col items-center">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 bg-[#E8F5E9] rounded-full flex items-center justify-center">{icon}</div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#22c55e] rounded-full flex items-center justify-center border-2 border-white">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  </div>
                  <h4 className="text-[14px] font-extrabold text-black mb-2">{title}</h4>
                  <p className="text-[12px] font-medium text-gray-500">{desc}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col md:flex-row justify-center gap-4 border-t border-gray-100 pt-8">
              <Link href="/tenant/saved" className="px-8 py-3 bg-white border border-gray-300 rounded-lg text-black font-extrabold text-[14px] hover:bg-gray-50 flex items-center justify-center gap-2 transition-colors">
                <Home size={18} /> Go to Dashboard
              </Link>
              <Link href="/tenant/inspection-request" className="px-8 py-3 bg-[#f05a1e] text-white rounded-lg font-extrabold text-[14px] hover:bg-[#d84e18] flex items-center justify-center transition-colors">
                View My Bookings
              </Link>
            </div>
          </div>

          {/* Need Help */}
          <div className="bg-orange-50 border border-orange-100 rounded-xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0">
                <HeadphonesIcon size={24} className="text-[#2E7D32]" />
              </div>
              <div>
                <h4 className="text-[14px] font-extrabold text-black mb-1">Need Help?</h4>
                <p className="text-[12px] font-medium text-gray-600">If you have any question, our support team is here to help you.</p>
              </div>
            </div>
            <button className="bg-[#f05a1e] text-white px-6 py-2.5 rounded-lg font-extrabold text-[13px] hover:bg-[#d84e18] flex items-center gap-2 shrink-0 transition-colors">
              Contact Support →
            </button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-[340px] shrink-0 space-y-6">
          {/* Property Details */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50">
              <h3 className="text-[15px] font-extrabold text-black">Property Details</h3>
            </div>
            <div className="p-5 space-y-4">
              <div className="w-full h-[150px] relative rounded-lg overflow-hidden bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center">
                <Home size={40} className="text-orange-300" />
              </div>
              <div>
                <h4 className="text-[15px] font-extrabold text-black mb-1">1 Bedroom Apartment</h4>
                <div className="text-[13px] font-medium text-gray-500 mb-4">Wuse 2, Abuja</div>
                <div className="space-y-3 text-[13px] font-semibold text-gray-600">
                  <div className="flex items-center gap-2">🛏 1 Bed</div>
                  <div className="flex items-center gap-2">🚿 2 Baths</div>
                  <div className="flex items-center gap-2">📐 120 Sqm</div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50">
              <h3 className="text-[15px] font-extrabold text-black">Payment Summary</h3>
            </div>
            <div className="p-5 space-y-3 border-b border-gray-100">
              <div className="flex justify-between text-[13px]">
                <span className="font-medium text-gray-600">Inspection Fee</span>
                <span className="font-bold text-gray-900">₦{Number(amount).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="font-medium text-gray-600">Service Charge</span>
                <span className="font-bold text-gray-900">NIL</span>
              </div>
            </div>
            <div className="p-5 flex justify-between items-center border-b border-gray-100">
              <span className="text-[14px] font-extrabold text-black">Total Amount Paid</span>
              <span className="text-[22px] font-extrabold text-black">₦{Number(amount).toLocaleString()}</span>
            </div>
            <div className="bg-[#E8F5E9] p-5">
              <div className="text-[#2E7D32] text-[13px] font-extrabold mb-3 flex items-center gap-2">
                <CheckCircle2 size={16} /> Payment Details
              </div>
              <div className="space-y-1.5 text-[12px] font-medium text-gray-700">
                <div>Payment ID: <span className="font-extrabold text-black">{txId}</span></div>
                <div>Method: <span className="font-extrabold text-black">{method}</span></div>
                <div>Date: <span className="font-extrabold text-black">{dateStr}</span></div>
                <div>Time: <span className="font-extrabold text-black">{timeStr}</span></div>
              </div>
            </div>
          </div>

          <button
            onClick={() => window.print()}
            className="w-full border border-[#22c55e] text-[#22c55e] py-3.5 rounded-xl text-[14px] font-extrabold hover:bg-green-50 transition-colors flex items-center justify-center gap-2"
          >
            <Download size={18} /> Download Receipt
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen"><div className="text-gray-500">Loading...</div></div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
