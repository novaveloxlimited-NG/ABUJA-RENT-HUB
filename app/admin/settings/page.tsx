'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Settings, Info, Mail, CreditCard, Bell, Shield, Users, Activity,
  Loader2, AlertTriangle, Check, Phone, MapPin, ChevronDown
} from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';

type Tab = 'general' | 'site' | 'email' | 'payment' | 'notifications' | 'security' | 'roles' | 'activity';

interface GeneralSettings {
  platformName: string;
  platformEmail: string;
  platformPhone: string;
  defaultCurrency: string;
  platformAddress: string;
  timezone: string;
  enableEmailNotifications: boolean;
  allowUserRegistration: boolean;
  enableMaintenanceMode: boolean;
}

const TABS: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: 'general',       label: 'General Settings',      icon: Settings  },
  { key: 'site',          label: 'Site Information',      icon: Info      },
  { key: 'email',         label: 'Email Settings',        icon: Mail      },
  { key: 'payment',       label: 'Payment Settings',      icon: CreditCard },
  { key: 'notifications', label: 'Notification Settings', icon: Bell      },
  { key: 'security',      label: 'Security Setting',      icon: Shield    },
  { key: 'roles',         label: 'User Roles',            icon: Users     },
  { key: 'activity',      label: 'Activity Logs',         icon: Activity  },
];

const CURRENCIES = ['NGN (Naira)', 'USD (Dollar)', 'EUR (Euro)', 'GBP (Pound)'];
const TIMEZONES  = ['(GMT+01:00) West Africa Time (WAT)', '(GMT+00:00) UTC', '(GMT-05:00) Eastern Time', '(GMT+03:00) East Africa Time'];

const DEFAULT_SETTINGS: GeneralSettings = {
  platformName: '',
  platformEmail: '',
  platformPhone: '',
  defaultCurrency: 'NGN (Naira)',
  platformAddress: '',
  timezone: '(GMT+01:00) West Africa Time (WAT)',
  enableEmailNotifications: false,
  allowUserRegistration: false,
  enableMaintenanceMode: false,
};

export default function SettingsPage() {
  const { admin } = useAdminAuth();
  const [activeTab, setActiveTab] = useState<Tab>('general');
  const [settings, setSettings] = useState<GeneralSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!admin?.token) return;
    axios.get(`${ADMIN_API_URL}/admin/settings`, {
      headers: { Authorization: `Bearer ${admin.token}` },
    }).then(res => setSettings({ ...DEFAULT_SETTINGS, ...res.data }))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [admin]);

  const handleSave = async () => {
    if (!admin?.token) return;
    setSaving(true);
    setError('');
    try {
      await axios.put(`${ADMIN_API_URL}/admin/settings`, settings, {
        headers: { Authorization: `Bearer ${admin.token}` },
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      setError('Failed to save settings. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const toggle = (key: keyof GeneralSettings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="p-8">
      <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-1">Settings</h1>
      <p className="text-[14px] font-semibold text-gray-500 mb-8">Manage platform settings and preference</p>

      {error && (
        <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700 text-[13px] font-semibold">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {saved && (
        <div className="mb-5 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-700 text-[13px] font-semibold">
          <Check size={18} /> Settings saved successfully.
        </div>
      )}

      <div className="grid grid-cols-[240px_1fr] gap-6">
        {/* Tab list */}
        <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white h-fit">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`w-full flex items-center gap-3 px-5 py-3.5 text-left text-[13px] font-bold border-b border-gray-100 last:border-0 transition-colors ${activeTab === key ? 'text-[#f05a1e] bg-orange-50' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Icon size={17} strokeWidth={2} />
              {label}
            </button>
          ))}
        </div>

        {/* Settings content */}
        <div className="border border-gray-200 rounded-xl p-8 shadow-sm bg-white">
          {activeTab === 'general' && (
            <>
              <h2 className="text-[18px] font-extrabold text-black mb-1">General Settings</h2>
              <p className="text-[13px] font-semibold text-gray-400 mb-6">Update general platform settings</p>

              {loading ? (
                <div className="flex justify-center py-8"><Loader2 size={28} className="animate-spin text-[#f05a1e]" /></div>
              ) : (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[13px] font-bold text-black mb-2">Platform Name</label>
                      <input
                        type="text"
                        value={settings.platformName}
                        onChange={e => setSettings(prev => ({ ...prev, platformName: e.target.value }))}
                        placeholder="Abuja Rent Hub"
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e] text-gray-500 placeholder:text-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-bold text-black mb-2">Platform Email</label>
                      <input
                        type="email"
                        value={settings.platformEmail}
                        onChange={e => setSettings(prev => ({ ...prev, platformEmail: e.target.value }))}
                        placeholder="support@abujarenthub.ng"
                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e] text-gray-500 placeholder:text-gray-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[13px] font-bold text-black mb-2">Platform Phone</label>
                      <div className="relative">
                        <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="tel"
                          value={settings.platformPhone}
                          onChange={e => setSettings(prev => ({ ...prev, platformPhone: e.target.value }))}
                          placeholder="+2349012345678"
                          className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e] text-gray-500 placeholder:text-gray-300"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[13px] font-bold text-black mb-2">Default Currency</label>
                      <div className="relative">
                        <select
                          value={settings.defaultCurrency}
                          onChange={e => setSettings(prev => ({ ...prev, defaultCurrency: e.target.value }))}
                          className="w-full appearance-none pl-4 pr-8 py-3 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none bg-white text-gray-500"
                        >
                          {CURRENCIES.map(c => <option key={c}>{c}</option>)}
                        </select>
                        <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-bold text-black mb-2">Platform Address</label>
                    <div className="relative">
                      <MapPin size={15} className="absolute left-3 top-3.5 text-gray-400" />
                      <input
                        type="text"
                        value={settings.platformAddress}
                        onChange={e => setSettings(prev => ({ ...prev, platformAddress: e.target.value }))}
                        placeholder="IHVN Building Tower A, Jabi, Abuja, FCT Nigeria."
                        className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e] text-gray-500 placeholder:text-gray-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-bold text-black mb-2">Timezone</label>
                    <div className="relative">
                      <select
                        value={settings.timezone}
                        onChange={e => setSettings(prev => ({ ...prev, timezone: e.target.value }))}
                        className="w-full appearance-none pl-4 pr-8 py-3 border border-gray-200 rounded-lg text-[13px] font-semibold focus:outline-none bg-white text-gray-500"
                      >
                        {TIMEZONES.map(t => <option key={t}>{t}</option>)}
                      </select>
                      <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Other Preferences */}
                  <div className="mt-6">
                    <h3 className="text-[14px] font-extrabold text-black mb-4">Other Preferences</h3>
                    <div className="space-y-3">
                      {([
                        { key: 'enableEmailNotifications', label: 'Enable email notifications' },
                        { key: 'allowUserRegistration',    label: 'Allow user registration'    },
                        { key: 'enableMaintenanceMode',    label: 'Enable maintenance mode'     },
                      ] as { key: keyof GeneralSettings; label: string }[]).map(({ key, label }) => (
                        <label key={key} className="flex items-center gap-3 cursor-pointer">
                          <button
                            type="button"
                            onClick={() => toggle(key)}
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors flex-shrink-0 ${settings[key] ? 'bg-[#f05a1e] border-[#f05a1e]' : 'border-gray-300 bg-white'}`}
                          >
                            {settings[key] && <Check size={12} className="text-white" strokeWidth={3} />}
                          </button>
                          <span className="text-[13px] font-semibold text-black">{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end mt-6">
                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={saving}
                      className="bg-[#f05a1e] hover:bg-[#d84e18] disabled:opacity-60 text-white px-8 py-3 rounded-lg text-[14px] font-extrabold transition-colors flex items-center gap-2"
                    >
                      {saving && <Loader2 size={16} className="animate-spin" />}
                      {saved ? 'Saved!' : 'Save'}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab !== 'general' && (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <Settings size={40} strokeWidth={1.5} className="mb-3 text-gray-300" />
              <p className="text-[15px] font-bold">{TABS.find(t => t.key === activeTab)?.label}</p>
              <p className="text-[13px] font-semibold mt-1">This section is under development.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
