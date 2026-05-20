'use client';

import { useState } from 'react';
import { Settings, ChevronDown, ChevronRight, Menu, Save, Check, X } from 'lucide-react';
import { useAuth, API_URL } from '@/app/context/AuthContext';
import { useEffect } from 'react';
import axios from 'axios';

export default function SettingsPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    contactMethod: 'Message'
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.fullName || '',
        email: user.email || '',
        phone: (user as any).phone || '',
        contactMethod: 'Message'
      });
    }
  }, [user]);

  const handleSave = async () => {
    if (!user?.token) return;
    setIsSaving(true);
    try {
      await axios.put(`${API_URL}/auth/profile`, {
        fullName: profile.name,
        email: profile.email,
        phone: profile.phone,
      }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Failed to update profile', error);
      alert('Failed to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const [notify, setNotify] = useState('Yes');
  
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handlePasswordSave = () => {
    if (passwords.new !== passwords.confirm) {
      alert("Passwords do not match!");
      return;
    }
    setIsChangingPassword(false);
    setPasswords({ current: '', new: '', confirm: '' });
  };

  return (
    <div className="max-w-[900px]">
      {/* Header Area */}
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-[32px] font-extrabold text-black tracking-tight">
          Settings
        </h1>
        <Settings size={30} strokeWidth={2} className="text-black" />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm space-y-12">
        
        {/* Personal Details */}
        <div>
          <h2 className="text-[18px] font-extrabold text-black mb-6">Personal Details</h2>
          <div className="border border-gray-200 rounded-xl p-6 relative">
            <div className="grid grid-cols-[200px_1fr] gap-y-6">
              <div className="text-[14px] font-extrabold text-black flex items-center">Full Name/Business Name</div>
              <div>
                {isEditing ? (
                  <input 
                    type="text" 
                    value={profile.name} 
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="w-full border border-gray-300 rounded px-3 py-1.5 text-[14px] focus:outline-none focus:border-[#f05a1e]"
                  />
                ) : (
                  <div className="text-[14px] font-medium text-gray-800 py-1.5">{profile.name}</div>
                )}
              </div>

              <div className="text-[14px] font-extrabold text-black flex items-center">Email Address</div>
              <div>
                {isEditing ? (
                  <input 
                    type="email" 
                    value={profile.email} 
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    className="w-full border border-gray-300 rounded px-3 py-1.5 text-[14px] focus:outline-none focus:border-[#f05a1e]"
                  />
                ) : (
                  <div className="text-[14px] font-medium text-gray-800 py-1.5">{profile.email}</div>
                )}
              </div>

              <div className="text-[14px] font-extrabold text-black flex items-center">Phone Number</div>
              <div>
                {isEditing ? (
                  <input 
                    type="tel" 
                    value={profile.phone} 
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                    className="w-full border border-gray-300 rounded px-3 py-1.5 text-[14px] focus:outline-none focus:border-[#f05a1e]"
                  />
                ) : (
                  <div className="text-[14px] font-medium text-gray-800 py-1.5">{profile.phone}</div>
                )}
              </div>

              <div className="text-[14px] font-extrabold text-black flex items-center">Preferred Contact method</div>
              <div>
                {isEditing ? (
                  <select 
                    value={profile.contactMethod} 
                    onChange={(e) => setProfile({...profile, contactMethod: e.target.value})}
                    className="w-full border border-gray-300 rounded px-3 py-1.5 text-[14px] focus:outline-none focus:border-[#f05a1e]"
                  >
                    <option>Message</option>
                    <option>Phone Call</option>
                    <option>Email</option>
                  </select>
                ) : (
                  <div className="text-[14px] font-medium text-gray-800 py-1.5">{profile.contactMethod}</div>
                )}
              </div>
            </div>
            
            {isEditing ? (
              <div className="absolute bottom-6 right-6 flex items-center gap-2">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="flex items-center gap-1 text-[13px] font-extrabold text-red-600 hover:text-red-700 transition-colors"
                >
                  <X size={16} /> Cancel
                </button>
                <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="flex items-center gap-2 bg-[#f05a1e] text-white px-4 py-2 rounded text-[13px] font-extrabold hover:bg-[#d84e18] transition-colors shadow-sm"
                >
                  {isSaving ? 'Saving...' : <><Save size={16} /> Save</>}
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsEditing(true)}
                className="absolute bottom-6 right-6 flex items-center gap-2 text-[13px] font-extrabold text-black hover:text-[#f05a1e] transition-colors"
              >
                <Menu size={16} /> Edit
              </button>
            )}
          </div>
        </div>

        {/* Password */}
        <div>
          <h2 className="text-[18px] font-extrabold text-black mb-4">Password</h2>
          <div className="border border-gray-200 rounded-xl p-6 relative">
            {!isChangingPassword ? (
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium text-gray-800">Change your password</span>
                <button 
                  onClick={() => setIsChangingPassword(true)}
                  className="border border-black text-black px-6 py-2.5 rounded font-extrabold text-[13px] hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  Change Password <ChevronRight size={16} />
                </button>
              </div>
            ) : (
              <div className="space-y-4 max-w-[400px]">
                <div>
                  <label className="block text-[13px] font-extrabold text-black mb-2">Current Password</label>
                  <input 
                    type="password" 
                    value={passwords.current}
                    onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-[14px] focus:outline-none focus:border-[#f05a1e]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-extrabold text-black mb-2">New Password</label>
                  <input 
                    type="password" 
                    value={passwords.new}
                    onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-[14px] focus:outline-none focus:border-[#f05a1e]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-extrabold text-black mb-2">Confirm New Password</label>
                  <input 
                    type="password" 
                    value={passwords.confirm}
                    onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-[14px] focus:outline-none focus:border-[#f05a1e]"
                  />
                </div>
                <div className="flex gap-4 pt-2">
                  <button 
                    onClick={handlePasswordSave}
                    className="bg-[#f05a1e] text-white px-6 py-2 rounded text-[13px] font-extrabold hover:bg-[#d84e18] transition-colors shadow-sm"
                  >
                    Save Password
                  </button>
                  <button 
                    onClick={() => setIsChangingPassword(false)}
                    className="border border-gray-300 text-gray-700 px-6 py-2 rounded text-[13px] font-extrabold hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Notification */}
        <div>
          <h2 className="text-[18px] font-extrabold text-black mb-4">Notification</h2>
          <div className="border border-gray-200 rounded-xl p-6 flex items-center justify-between">
            <span className="text-[14px] font-medium text-gray-800">Get New Request notification</span>
            <div className="relative">
              <select 
                value={notify}
                onChange={(e) => setNotify(e.target.value)}
                className="appearance-none bg-transparent pr-6 text-[#2E7D32] font-bold text-[14px] cursor-pointer hover:opacity-80 focus:outline-none"
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#2E7D32] pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Account Actions */}
        <div>
          <h2 className="text-[18px] font-extrabold text-black mb-4">Account Actions</h2>
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-medium text-gray-800">Permanently delete your account</span>
            <button className="border border-[#f05a1e] text-[#f05a1e] px-8 py-2.5 rounded font-extrabold text-[13px] hover:bg-orange-50 transition-colors">
              Delete Account
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
