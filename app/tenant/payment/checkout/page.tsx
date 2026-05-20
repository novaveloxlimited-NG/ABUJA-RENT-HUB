'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, AlignJustify, Lock, Shield, Loader2 } from 'lucide-react';
import { useAuth } from '@/app/context/AuthContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paystack'>('card');
  const [processing, setProcessing] = useState(false);
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formatCardNumber = (val: string) =>
    val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  const formatExpiry = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 4);
    return clean.length > 2 ? `${clean.slice(0, 2)}/${clean.slice(2)}` : clean;
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (paymentMethod === 'card') {
      if (!cardData.name.trim()) e.name = 'Cardholder name is required';
      if (cardData.number.replace(/\s/g, '').length < 16) e.number = 'Enter a valid 16-digit card number';
      if (cardData.expiry.length < 5) e.expiry = 'Enter valid expiry MM/YY';
      if (cardData.cvv.length < 3) e.cvv = 'Enter valid CVV';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = async () => {
    if (!validate()) return;
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    const txId = `ARH-${Date.now().toString().slice(-8)}`;
    const method = paymentMethod === 'card'
      ? `Card Payment (****${cardData.number.replace(/\s/g, '').slice(-4)})`
      : 'Paystack';
    router.push(`/tenant/payment/success?txId=${txId}&method=${encodeURIComponent(method)}&amount=1500`);
  };

  const inputClass = (err?: string) =>
    `w-full px-4 py-3.5 border ${err ? 'border-red-400 bg-red-50' : 'border-gray-300'} rounded-lg focus:outline-none focus:border-[#f05a1e] text-[15px] text-gray-900 font-medium placeholder:text-gray-400 transition-colors`;

  return (
    <div className="font-sans max-w-[800px] mx-auto pb-10 pt-4">
      <div className="text-center mb-10">
        <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight">Make Payment</h1>
        <p className="text-[15px] font-medium text-gray-600">Choose payment type</p>
      </div>

      <div className="space-y-5">
        {/* Apartment Summary */}
        <div>
          <h3 className="text-[14px] font-extrabold text-black mb-3">Selected Apartment Summary</h3>
          <div className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
            {[
              { label: 'Type:', value: 'Apartment' },
              { label: 'Name:', value: 'One Bedroom' },
              { label: 'Features:', value: '2 Toilets, Fitted Kitchen, Parking Space' },
            ].map(({ label, value }) => (
              <div key={label} className="flex border-b last:border-b-0 border-gray-100">
                <div className="w-[130px] p-4 font-extrabold text-[13px] text-black border-r border-gray-100 bg-gray-50 shrink-0">{label}</div>
                <div className="p-4 text-[13px] text-gray-700 font-medium">{value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Amount */}
        <div className="border border-gray-200 rounded-xl bg-white p-5 flex items-center justify-between shadow-sm">
          <div>
            <div className="text-[15px] font-extrabold text-black">Amount to pay</div>
            <div className="text-[12px] text-gray-500 font-medium">(one-time inspection fee)</div>
          </div>
          <div className="text-[24px] font-extrabold text-[#f05a1e]">₦1,500</div>
        </div>

        {/* Payment Methods */}
        <div>
          <h3 className="text-[14px] font-extrabold text-black mb-3">Select Payment Method</h3>
          <div className="border border-gray-200 rounded-xl bg-white overflow-hidden divide-y divide-gray-100 shadow-sm">
            {/* Card */}
            <div
              onClick={() => setPaymentMethod('card')}
              className={`p-5 flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'card' ? 'bg-orange-50' : 'hover:bg-gray-50'}`}
            >
              <div className="flex items-center gap-4">
                <CreditCard size={20} className={paymentMethod === 'card' ? 'text-[#f05a1e]' : 'text-gray-500'} />
                <span className="text-[14px] font-extrabold text-black">Card Payment</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-red-500 -mr-2 opacity-80"></div>
                  <div className="w-5 h-5 rounded-full bg-yellow-500 opacity-80"></div>
                </div>
                <span className="font-extrabold text-blue-900 text-[16px] italic">VISA</span>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-[#f05a1e] bg-[#f05a1e]' : 'border-gray-300'}`}>
                  {paymentMethod === 'card' && <div className="w-2 h-2 rounded-full bg-white"></div>}
                </div>
              </div>
            </div>

            {/* Paystack */}
            <div
              onClick={() => setPaymentMethod('paystack')}
              className={`p-5 flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'paystack' ? 'bg-orange-50' : 'hover:bg-gray-50'}`}
            >
              <div className="flex items-center gap-4">
                <AlignJustify size={20} className="text-[#09A5DB]" />
                <span className="text-[14px] font-extrabold text-black">Paystack</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-extrabold text-[#09A5DB] text-[15px]">Paystack</span>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'paystack' ? 'border-[#f05a1e] bg-[#f05a1e]' : 'border-gray-300'}`}>
                  {paymentMethod === 'paystack' && <div className="w-2 h-2 rounded-full bg-white"></div>}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card Form */}
        {paymentMethod === 'card' && (
          <div className="border border-gray-200 rounded-xl bg-white p-6 shadow-sm space-y-5">
            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Cardholder Name</label>
              <input
                type="text"
                value={cardData.name}
                onChange={e => setCardData({ ...cardData, name: e.target.value })}
                placeholder={user?.fullName || 'John Adamu'}
                className={inputClass(errors.name)}
              />
              {errors.name && <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Card Number</label>
              <div className="relative">
                <input
                  type="text"
                  value={cardData.number}
                  onChange={e => setCardData({ ...cardData, number: formatCardNumber(e.target.value) })}
                  placeholder="1234  5678  9012  3456"
                  className={`${inputClass(errors.number)} pr-12 tracking-widest`}
                />
                <CreditCard size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
              {errors.number && <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.number}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-extrabold text-black mb-2">Expiry Date</label>
                <input
                  type="text"
                  value={cardData.expiry}
                  onChange={e => setCardData({ ...cardData, expiry: formatExpiry(e.target.value) })}
                  placeholder="MM/YY"
                  className={inputClass(errors.expiry)}
                />
                {errors.expiry && <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.expiry}</p>}
              </div>
              <div>
                <label className="block text-[13px] font-extrabold text-black mb-2">CVV</label>
                <input
                  type="password"
                  value={cardData.cvv}
                  onChange={e => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                  placeholder="• • •"
                  className={inputClass(errors.cvv)}
                />
                {errors.cvv && <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.cvv}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Paystack Info */}
        {paymentMethod === 'paystack' && (
          <div className="border border-gray-200 rounded-xl bg-white p-6 shadow-sm text-center">
            <div className="text-[#09A5DB] font-extrabold text-[22px] mb-2">Paystack</div>
            <p className="text-[13px] font-medium text-gray-600">
              You will be redirected to Paystack's secure checkout to complete your payment of <strong>₦1,500</strong>.
            </p>
          </div>
        )}

        {/* Pay Button */}
        <div className="flex flex-col items-center gap-3 pt-2">
          <button
            onClick={handlePay}
            disabled={processing}
            className="w-[220px] py-4 bg-[#22c55e] text-white rounded-xl font-extrabold text-[16px] hover:bg-[#16a34a] shadow-lg transition-all disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {processing ? <><Loader2 size={20} className="animate-spin" /> Processing...</> : 'Pay ₦1,500'}
          </button>
          <div className="flex items-center gap-2 text-[12px] font-semibold text-gray-500">
            <Shield size={14} className="text-green-500" /> 256-bit SSL Secure Payment
          </div>
        </div>
      </div>
    </div>
  );
}
