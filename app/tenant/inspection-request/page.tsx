'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, Phone, Mail, Calendar, Clock, Edit3, ShieldCheck, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { useAuth, API_URL } from '@/app/context/AuthContext';
import axios from 'axios';

interface Inspection {
  _id: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  preferredDate?: string;
  preferredTime?: string;
  property?: { title: string; location: string; rent: number; images: string[] };
  createdAt: string;
}

export default function InspectionRequestPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [form, setForm] = useState({
    propertyId: '',
    preferredDate: '',
    preferredTime: '',
    contactMethod: 'Phone Call' as 'Phone Call' | 'Email' | 'Message',
    message: 'I am interested in this property and would like to inspect it. Please let me know if there are specific requirements.',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [myInspections, setMyInspections] = useState<Inspection[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    if (!user?.token) return;
    const fetchInspections = async () => {
      try {
        const res = await axios.get(`${API_URL}/inspections`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setMyInspections(res.data);
      } catch (e) { /* no history yet */ }
      finally { setLoadingHistory(false); }
    };
    fetchInspections();
  }, [user, submitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.token) return;
    setIsSubmitting(true);
    try {
      await axios.post(`${API_URL}/inspections`, form, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setSubmitted(true);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-6">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle2 size={48} className="text-green-600" />
        </div>
        <h2 className="text-[28px] font-extrabold text-black text-center">Request Sent!</h2>
        <p className="text-[14px] font-medium text-gray-600 text-center max-w-sm">
          Your inspection request has been submitted. The landlord will confirm your preferred date and time.
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 border border-gray-300 rounded font-bold text-black hover:bg-gray-50"
          >
            New Request
          </button>
          <Link href="/tenant/saved" className="px-6 py-3 bg-[#f05a1e] text-white rounded font-extrabold hover:bg-[#d84e18]">
            Browse Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans max-w-[1200px] mx-auto pb-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[14px] font-semibold text-gray-500 mb-4">
        <Link href="/tenant/saved" className="text-black hover:underline">Dashboard</Link>
        <ChevronRight size={14} />
        <span className="text-[#f05a1e]">Request Inspection</span>
      </div>

      <div className="mb-8">
        <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight">Request Inspection</h1>
        <p className="text-[14px] font-medium text-gray-600">Fill in your details and preferred time. The landlord will confirm your request.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left: Form */}
        <div className="flex-1 w-full">
          <form onSubmit={handleSubmit} className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden space-y-0">

            {/* Your Information — pre-filled from account */}
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-[16px] font-extrabold text-black mb-6">Your Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-[13px] font-semibold text-gray-700 mb-2">Full Name</label>
                  <input type="text" value={user?.fullName || ''} readOnly className="w-full px-4 py-2.5 border border-gray-200 rounded bg-gray-50 text-[14px] text-gray-600" />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-gray-700 mb-2">Email Address</label>
                  <input type="email" value={user?.email || ''} readOnly className="w-full px-4 py-2.5 border border-gray-200 rounded bg-gray-50 text-[14px] text-gray-600" />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-gray-700 mb-2">Preferred Contact Method</label>
                <div className="flex gap-4">
                  {(['Phone Call', 'Email', 'Message'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setForm({ ...form, contactMethod: method })}
                      className={`flex-1 py-2.5 rounded flex items-center justify-center gap-2 text-[13px] font-bold border transition-colors ${
                        form.contactMethod === method
                          ? 'bg-orange-50 border-orange-200 text-[#f05a1e]'
                          : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {method === 'Phone Call' ? <Phone size={16} /> : method === 'Email' ? <Mail size={16} /> : <Edit3 size={16} />}
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Date & Time */}
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-[16px] font-extrabold text-black mb-6">Preferred Inspection Date & Time</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[13px] font-semibold text-gray-700 mb-2">Preferred Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] text-[14px]"
                    />
                    <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-gray-700 mb-2">Preferred Time</label>
                  <div className="relative">
                    <select
                      required
                      value={form.preferredTime}
                      onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] text-[14px] appearance-none bg-white"
                    >
                      <option value="">Select time slot</option>
                      <option value="9:00 AM - 11:00 AM">9:00 AM – 11:00 AM</option>
                      <option value="11:00 AM - 1:00 PM">11:00 AM – 1:00 PM</option>
                      <option value="1:00 PM - 3:00 PM">1:00 PM – 3:00 PM</option>
                      <option value="3:00 PM - 5:00 PM">3:00 PM – 5:00 PM</option>
                    </select>
                    <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="p-6 border-b border-gray-200">
              <label className="block text-[13px] font-semibold text-gray-700 mb-2">Additional Message (Optional)</label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] text-[14px] text-gray-600 resize-none"
              />
            </div>

            {/* Actions */}
            <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end gap-4">
              <button type="button" onClick={() => router.back()} className="px-8 py-3 bg-white border border-gray-300 rounded text-black font-bold text-[14px] hover:bg-gray-50">
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 bg-[#f05a1e] text-white rounded font-extrabold text-[14px] hover:bg-[#d84e18] flex items-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> Sending...</> : <>Send Inspection Request <Edit3 size={16} /></>}
              </button>
            </div>
          </form>
        </div>

        {/* Right: Sidebar */}
        <div className="w-full lg:w-[360px] shrink-0 space-y-6">
          {/* Steps */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-200">
              <h3 className="text-[16px] font-extrabold text-black">What happens next?</h3>
            </div>
            <div className="p-6 relative">
              <div className="absolute left-[35px] top-8 bottom-8 w-[2px] bg-gray-100 z-0"></div>
              {[
                { icon: <Edit3 size={14} className="text-[#f05a1e]" />, text: 'Request Sent' },
                { icon: <Clock size={14} className="text-[#f05a1e]" />, text: 'Await Confirmation' },
                { icon: <Calendar size={14} className="text-[#f05a1e]" />, text: 'Inspection Scheduled' },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-4 mb-6 last:mb-0 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center shrink-0">{step.icon}</div>
                  <div className="text-[13px] font-semibold text-black">{step.text}</div>
                </div>
              ))}
            </div>
            <div className="bg-orange-50/80 p-5 flex gap-4 items-start">
              <ShieldCheck size={24} className="text-[#f05a1e] shrink-0" />
              <div>
                <h4 className="text-[13px] font-extrabold text-black mb-1">Safe & Secure</h4>
                <p className="text-[12px] font-medium text-gray-600">Your information is protected and shared only with verified landlords.</p>
              </div>
            </div>
          </div>

          {/* My Inspection History */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-200">
              <h3 className="text-[16px] font-extrabold text-black">My Inspection Requests</h3>
            </div>
            <div className="p-4 space-y-3 max-h-[300px] overflow-y-auto">
              {loadingHistory ? (
                <div className="flex justify-center py-6"><Loader2 size={24} className="animate-spin text-[#f05a1e]" /></div>
              ) : myInspections.length === 0 ? (
                <p className="text-[13px] font-medium text-gray-500 text-center py-4">No requests yet.</p>
              ) : (
                myInspections.map((insp) => (
                  <div key={insp._id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                    <div>
                      <div className="text-[13px] font-extrabold text-black">{(insp.property as any)?.title || 'Property'}</div>
                      <div className="text-[11px] font-medium text-gray-500">{new Date(insp.createdAt).toLocaleDateString()}</div>
                    </div>
                    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-bold ${
                      insp.status === 'Approved' ? 'bg-green-100 text-green-700' :
                      insp.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {insp.status === 'Approved' ? <CheckCircle2 size={12} /> : insp.status === 'Rejected' ? <XCircle size={12} /> : <Clock size={12} />}
                      {insp.status}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
