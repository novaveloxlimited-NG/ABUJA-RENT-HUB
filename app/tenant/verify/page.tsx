'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bell, ChevronDown, CheckCircle2, ShieldCheck, Lock, UploadCloud, Mail, Phone } from 'lucide-react';
import { useAuth } from '@/app/context/AuthContext';

export default function TenantVerifyPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [step, setStep] = useState(1);
  const [showMenu, setShowMenu] = useState(false);
  
  // Form State — pre-fill from account
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: (user as any)?.phone || '',
    idType: 'National ID Card',
    nin: '',
  });

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      
      {/* Header */}
      <header className="h-[80px] bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-12 xl:px-20 z-30 sticky top-0">
        <Link href="/home" className="relative w-28 h-12">
          <Image src="/Abuja Logo.jpeg" alt="Abuja Rent Hub" fill className="object-contain object-left" />
        </Link>
        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer text-gray-600 hover:text-black">
            <Bell size={20} />
          </div>
          <div className="relative">
            <button onClick={() => setShowMenu(!showMenu)} className="flex items-center gap-3 cursor-pointer pl-6 border-l border-gray-200">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f05a1e] to-orange-300 flex items-center justify-center text-white font-extrabold text-[16px]">
                {user ? user.fullName[0].toUpperCase() : '?'}
              </div>
              <div className="flex items-center gap-1 text-[14px] font-extrabold text-black">
                Hi, {user ? user.fullName.split(' ')[0] : 'User'} <ChevronDown size={14} className="text-gray-500" />
              </div>
            </button>
            {showMenu && (
              <div className="absolute right-0 top-full mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                <button onClick={() => { setShowMenu(false); logout(); }} className="w-full text-left flex items-center gap-2 px-4 py-3 text-[13px] font-extrabold text-red-600 hover:bg-red-50 transition-colors">
                  🚪 Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 lg:px-12 xl:px-20 py-12 max-w-[1200px] mx-auto w-full">
        
        {/* Title */}
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-[36px] font-extrabold text-black mb-2 tracking-tight">Verify Your Identity</h1>
          <p className="text-[14px] font-medium text-gray-600">We verify your identity to keep our community safe and secure.</p>
        </div>

        {/* Progress Bar Mock */}
        <div className="mb-12 relative flex items-center justify-between max-w-[800px] mx-auto hidden md:flex">
          <div className="absolute left-0 top-4 w-full h-[2px] bg-gray-200 -z-10"></div>
          
          <div className="flex flex-col items-center gap-2 bg-white px-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[14px] ${step >= 1 ? 'bg-[#f05a1e] text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
            <span className={`text-[13px] font-semibold ${step >= 1 ? 'text-[#f05a1e]' : 'text-gray-400'}`}>Personal Info</span>
          </div>
          
          <div className="flex flex-col items-center gap-2 bg-white px-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[14px] ${step >= 2 ? 'bg-[#f05a1e] text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
            <span className={`text-[13px] font-semibold ${step >= 2 ? 'text-[#f05a1e]' : 'text-gray-400'}`}>ID Verification</span>
          </div>

          <div className="flex flex-col items-center gap-2 bg-white px-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[14px] ${step >= 3 ? 'bg-[#f05a1e] text-white' : 'bg-gray-200 text-gray-500'}`}>3</div>
            <span className={`text-[13px] font-semibold ${step >= 3 ? 'text-[#f05a1e]' : 'text-gray-400'}`}>NIN Verification</span>
          </div>

          <div className="flex flex-col items-center gap-2 bg-white px-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[14px] ${step >= 4 ? 'bg-[#f05a1e] text-white' : 'bg-gray-200 text-gray-500'}`}>4</div>
            <span className={`text-[13px] font-semibold ${step >= 4 ? 'text-[#f05a1e]' : 'text-gray-400'}`}>Selfie Check</span>
          </div>

          <div className="flex flex-col items-center gap-2 bg-white px-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[14px] ${step >= 5 ? 'bg-[#f05a1e] text-white' : 'bg-gray-200 text-gray-500'}`}>5</div>
            <span className={`text-[13px] font-semibold ${step >= 5 ? 'text-[#f05a1e]' : 'text-gray-400'}`}>Review & Submit</span>
          </div>
        </div>

        {/* Step Container */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-[1000px] mx-auto">
          
          {/* Step 1: Personal Info */}
          {step === 1 && (
            <div className="flex-1 border border-gray-200 rounded-xl p-8 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <div className="text-[#f05a1e] text-[13px] font-bold mb-4">Step 1 of 5</div>
                <h2 className="text-[20px] font-extrabold text-black mb-1">Personal Information</h2>
                <p className="text-[13px] font-medium text-gray-500 mb-8">Please provide your basic details.</p>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-[13px] font-extrabold text-black mb-2">Full Name</label>
                    <div className="relative">
                      <input type="text" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] text-[14px]" />
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-gray-400 flex items-center justify-center"><div className="w-2 h-2 bg-gray-400 rounded-full"></div></div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[13px] font-extrabold text-black mb-2">Email Address</label>
                    <div className="relative">
                      <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] text-[14px]" />
                      <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[13px] font-extrabold text-black mb-2">Phone Number</label>
                    <div className="relative">
                      <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] text-[14px]" />
                      <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button onClick={nextStep} className="w-full bg-[#f05a1e] text-white py-3.5 rounded-lg text-[15px] font-extrabold hover:bg-[#d84e18] transition-colors mb-4">
                  Continue
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-gray-500">
                  <ShieldCheck size={14} /> Your information is secure and encrypted
                </div>
              </div>
            </div>
          )}

          {/* Step 2: ID Verification */}
          {step === 2 && (
            <div className="flex-1 border border-gray-200 rounded-xl p-8 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <div className="text-[#f05a1e] text-[13px] font-bold mb-4">Step 2 of 5</div>
                <h2 className="text-[20px] font-extrabold text-black mb-1">ID Verification</h2>
                <p className="text-[13px] font-medium text-gray-500 mb-8">Upload a valid means of identification.</p>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-[13px] font-extrabold text-black mb-2">Select ID Type</label>
                    <div className="relative">
                      <select value={formData.idType} onChange={e => setFormData({...formData, idType: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] text-[14px] appearance-none bg-white font-medium text-gray-700">
                        <option>National ID Card</option>
                        <option>Driver&apos;s License</option>
                        <option>International Passport</option>
                      </select>
                      <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[13px] font-extrabold text-black mb-2">Upload ID</label>
                    <div className="border border-gray-300 rounded p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-50 transition-colors">
                      <UploadCloud size={32} className="text-gray-400 mb-2" />
                      <div className="text-[13px] font-extrabold text-black mb-1">Click to upload</div>
                      <div className="text-[11px] font-medium text-gray-500">or drag and drop PNG, JPG, PDF(Max. 5MB)</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button onClick={nextStep} className="w-full bg-[#f05a1e] text-white py-3.5 rounded-lg text-[15px] font-extrabold hover:bg-[#d84e18] transition-colors mb-4">
                  Continue
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-gray-500">
                  <Lock size={14} /> We do not share your ID with third parties.
                </div>
              </div>
            </div>
          )}

          {/* Step 3: NIN */}
          {step === 3 && (
            <div className="flex-1 border border-gray-200 rounded-xl p-8 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <div className="text-[#f05a1e] text-[13px] font-bold mb-4">Step 3 of 5</div>
                <h2 className="text-[20px] font-extrabold text-black mb-1">NIN Verification</h2>
                <p className="text-[13px] font-medium text-gray-500 mb-8">Enter your National Identification Number</p>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-[13px] font-extrabold text-black mb-2">NIN</label>
                    <input type="text" value={formData.nin} onChange={e => setFormData({...formData, nin: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#f05a1e] text-[14px]" />
                  </div>
                  
                  <div className="bg-[#FFF3E0] border border-[#FFE0B2] rounded-lg p-4 flex gap-3 items-start">
                    <div className="bg-[#FF9800] text-white rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">!</div>
                    <p className="text-[12px] font-semibold text-gray-700">Your NIN helps us verify your identity with official records</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button onClick={nextStep} className="w-full bg-[#f05a1e] text-white py-3.5 rounded-lg text-[15px] font-extrabold hover:bg-[#d84e18] transition-colors mb-4">
                  Verify NIN
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-gray-500">
                  <ShieldCheck size={14} /> Secure verification with official database.
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Selfie */}
          {step === 4 && (
            <div className="flex-1 border border-gray-200 rounded-xl p-8 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <div className="text-[#f05a1e] text-[13px] font-bold mb-4">Step 4 of 5</div>
                <h2 className="text-[20px] font-extrabold text-black mb-1">Selfie Check</h2>
                <p className="text-[13px] font-medium text-gray-500 mb-8">Take clear selfie for verification</p>
                
                <div className="flex flex-col items-center">
                  <div className="w-[200px] h-[200px] bg-gray-200 rounded-full overflow-hidden relative mb-6 border-4 border-gray-100 shadow-inner">
                    <Image src="/Picture 3.jpeg" alt="Selfie" fill className="object-cover" />
                  </div>
                  <p className="text-[13px] font-medium text-gray-600 mb-8 text-center">Position face in the circle and look at the camera</p>
                </div>
              </div>

              <div className="mt-auto">
                <button onClick={nextStep} className="w-full border-2 border-[#f05a1e] text-[#f05a1e] py-3.5 rounded-lg text-[15px] font-extrabold hover:bg-orange-50 transition-colors mb-4 flex items-center justify-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
                  Take Selfie
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-gray-500">
                  <Lock size={14} /> Your selfie is used for verification only.
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Review & Submit */}
          {step === 5 && (
            <div className="flex-1 border border-gray-200 rounded-xl p-8 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <div className="text-[#22c55e] text-[13px] font-bold mb-4 flex items-center gap-1"><CheckCircle2 size={16} /> Step 5 of 5</div>
                <h2 className="text-[20px] font-extrabold text-black mb-1">Review & Submit</h2>
                <p className="text-[13px] font-medium text-gray-500 mb-8">Review your details and submit</p>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div>
                      <div className="text-[13px] font-extrabold text-black">Personal Information</div>
                      <div className="text-[11px] font-medium text-gray-500">Completed</div>
                    </div>
                    <CheckCircle2 size={20} className="text-[#22c55e]" />
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="text-[13px] font-extrabold text-black">ID Verification</div>
                    <CheckCircle2 size={20} className="text-[#22c55e]" />
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="text-[13px] font-extrabold text-black">NIN Verification</div>
                    <CheckCircle2 size={20} className="text-[#22c55e]" />
                  </div>
                  <div className="flex items-center justify-between pb-3">
                    <div className="text-[13px] font-extrabold text-black">Selfie Check</div>
                    <CheckCircle2 size={20} className="text-[#22c55e]" />
                  </div>
                  
                  <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-lg p-4 flex gap-3 items-center mt-6">
                    <CheckCircle2 size={20} className="text-[#2E7D32]" />
                    <p className="text-[12px] font-semibold text-[#2E7D32]">Your identity has been verified successfully</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button onClick={() => router.push('/tenant/dashboard')} className="w-full bg-[#f05a1e] text-white py-3.5 rounded-lg text-[15px] font-extrabold hover:bg-[#d84e18] transition-colors mb-4">
                  Go to Dashboard
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-gray-500">
                  <ShieldCheck size={14} /> Thank you for helping us keep it safe!
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Bottom Trust Indicators */}
        <div className="mt-20 border-t border-gray-100 pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1000px] mx-auto">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0">
              <ShieldCheck size={24} className="text-[#2E7D32]" />
            </div>
            <div>
              <h3 className="text-[15px] font-extrabold text-black mb-1">Trusted Community</h3>
              <p className="text-[12px] font-medium text-gray-600">Only real people, real landlords and real properties.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0">
              <ShieldCheck size={24} className="text-[#2E7D32]" />
            </div>
            <div>
              <h3 className="text-[15px] font-extrabold text-black mb-1">Fraud Prevention</h3>
              <p className="text-[12px] font-medium text-gray-600">We detect and prevent fraudulent activities.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0">
              <Lock size={24} className="text-[#2E7D32]" />
            </div>
            <div>
              <h3 className="text-[15px] font-extrabold text-black mb-1">Your Privacy</h3>
              <p className="text-[12px] font-medium text-gray-600">Your data is protected and never shared</p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
