'use client';

import { Settings as SettingsIcon, Edit3, ChevronRight, ChevronDown, Check, X } from 'lucide-react';
import { useAuth, API_URL } from '@/app/context/AuthContext';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function TenantSettingsPage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        phone: (user as any).phone || '',
      });
    }
  }, [user]);

  const handleSave = async () => {
    if (!user?.token) return;
    setIsSaving(true);
    try {
      const response = await axios.put(`${API_URL}/auth/profile`, formData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      // Optionally update local storage/context here
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Failed to update profile', error);
      alert('Failed to update profile.');
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <div className="font-sans max-w-[900px] mx-auto pb-10">
      
      <div className="mb-6">
        <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight flex items-center gap-3">
          Tenant Settings <SettingsIcon size={28} className="text-black" />
        </h1>
        <p className="text-[14px] font-medium text-gray-500">Manage your account and preferences</p>
      </div>

      <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-8">
        
        {/* Personal Information */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[18px] font-extrabold text-black">Personal Information</h2>
            {!isEditing ? (
              <button onClick={() => setIsEditing(true)} className="flex items-center gap-1.5 text-[12px] font-bold text-gray-700 hover:text-black">
                Edit <Edit3 size={14} />
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => setIsEditing(false)} className="flex items-center gap-1 text-[12px] font-bold text-red-600 hover:text-red-700">
                  Cancel <X size={14} />
                </button>
                <button onClick={handleSave} disabled={isSaving} className="flex items-center gap-1 text-[12px] font-bold text-green-600 hover:text-green-700">
                  {isSaving ? 'Saving...' : 'Save'} <Check size={14} />
                </button>
              </div>
            )}
          </div>
          <p className="text-[12px] font-medium text-gray-500 mb-6">Update your personal details and contact informations</p>
          
          <div className="border border-gray-200 rounded-lg p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <span className="text-[14px] font-extrabold text-black">Full Name/Business Name</span>
              {isEditing ? (
                <input type="text" className="border border-gray-300 rounded px-2 py-1 text-[14px]" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
              ) : (
                <span className="text-[14px] font-medium text-gray-600">{formData.fullName || 'Not provided'}</span>
              )}
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <span className="text-[14px] font-extrabold text-black">Email Address</span>
              {isEditing ? (
                <input type="email" className="border border-gray-300 rounded px-2 py-1 text-[14px]" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              ) : (
                <span className="text-[14px] font-medium text-gray-600">{formData.email || 'Not provided'}</span>
              )}
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <span className="text-[14px] font-extrabold text-black">Phone Number</span>
              {isEditing ? (
                <input type="tel" className="border border-gray-300 rounded px-2 py-1 text-[14px]" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              ) : (
                <span className="text-[14px] font-medium text-gray-600">{formData.phone || 'Not provided'}</span>
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-extrabold text-black">Preferred Contact method</span>
              <span className="text-[14px] font-medium text-gray-600">Message</span>
            </div>
          </div>
        </div>

        {/* Password */}
        <div className="mb-10">
          <h2 className="text-[18px] font-extrabold text-black mb-4">Password</h2>
          <div className="border border-gray-200 rounded-lg p-6 flex items-center justify-between">
            <span className="text-[14px] font-medium text-gray-600">Change your password</span>
            <button className="flex items-center gap-2 border border-gray-300 rounded px-4 py-2 text-[12px] font-extrabold text-black hover:bg-gray-50 transition-colors">
              Change Password <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Notification */}
        <div>
          <h2 className="text-[18px] font-extrabold text-black mb-4">Notification</h2>
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
              
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium text-gray-600">Get New Request notification</span>
                <div className="flex items-center gap-1 text-[#22c55e] font-extrabold text-[14px] cursor-pointer hover:opacity-80">
                  Yes <ChevronDown size={14} />
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium text-gray-600">Booking / Inspection Updates</span>
                <div className="flex items-center gap-1 text-[#22c55e] font-extrabold text-[14px] cursor-pointer hover:opacity-80">
                  Yes <ChevronDown size={14} />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium text-gray-600">Property Updates</span>
                <div className="flex items-center gap-1 text-[#22c55e] font-extrabold text-[14px] cursor-pointer hover:opacity-80">
                  Yes <ChevronDown size={14} />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium text-gray-600">Payment Updates</span>
                <div className="flex items-center gap-1 text-[#22c55e] font-extrabold text-[14px] cursor-pointer hover:opacity-80">
                  Yes <ChevronDown size={14} />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium text-gray-600">New Listings</span>
                <div className="flex items-center gap-1 text-[#22c55e] font-extrabold text-[14px] cursor-pointer hover:opacity-80">
                  Yes <ChevronDown size={14} />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium text-gray-600">Lease Expiry Reminder</span>
                <div className="flex items-center gap-1 text-[#22c55e] font-extrabold text-[14px] cursor-pointer hover:opacity-80">
                  Yes <ChevronDown size={14} />
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
