'use client';

import { useState, useEffect, useRef } from 'react';
import { Camera, Edit3, ShieldCheck, Mail, Phone, MapPin, CheckCircle2, User, FileText, Home, Users, Save, X, Loader2, Upload, Eye, Trash2, ExternalLink } from 'lucide-react';
import { useAuth, API_URL } from '@/app/context/AuthContext';
import axios from 'axios';

const BACKEND_URL = 'http://localhost:5001';

interface UploadedDoc {
  _id: string;
  name: string;
  url: string;
  uploadedAt: string;
}

const DOC_TYPES = ['Government ID', 'Utility Bill', 'NIN Slip', 'Letter of Employment', 'Bank Statement'];

export default function TenantProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [documents, setDocuments] = useState<UploadedDoc[]>([]);
  const [uploadingFor, setUploadingFor] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeDocType, setActiveDocType] = useState<string>('');
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    occupation: '',
    company: '',
    moveInDate: '',
    budgetRange: '',
    lifestyle: '',
  });

  useEffect(() => {
    if (user) {
      setProfile(prev => ({
        ...prev,
        fullName: user.fullName || '',
        email: user.email || '',
        phone: (user as any).phone || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (!user?.token) return;
    axios.get(`${API_URL}/auth/documents`, {
      headers: { Authorization: `Bearer ${user.token}` },
    }).then(res => setDocuments(res.data)).catch(() => {});
  }, [user]);

  const handleSave = async () => {
    if (!user?.token) return;
    setIsSaving(true);
    try {
      await axios.put(`${API_URL}/auth/profile`, {
        fullName: profile.fullName,
        email: profile.email,
        phone: profile.phone,
      }, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setIsEditing(false);
    } catch {
      alert('Failed to save profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleUploadClick = (docType: string) => {
    setActiveDocType(docType);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user?.token || !activeDocType) return;
    setUploadingFor(activeDocType);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('docName', activeDocType);
      const res = await axios.post(`${API_URL}/auth/documents/upload`, formData, {
        headers: {
          Authorization: `Bearer ${user.token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      setDocuments(prev => [...prev, res.data]);
    } catch {
      alert('Upload failed. Please try again.');
    } finally {
      setUploadingFor(null);
      setActiveDocType('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (docId: string) => {
    if (!user?.token) return;
    try {
      await axios.delete(`${API_URL}/auth/documents/${docId}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setDocuments(prev => prev.filter(d => d._id !== docId));
    } catch {
      alert('Failed to delete document.');
    }
  };

  const Field = ({ label, field, type = 'text' }: { label: string; field: keyof typeof profile; type?: string }) => (
    <div>
      <div className="text-[12px] font-extrabold text-black mb-1">{label}</div>
      {isEditing ? (
        <input
          type={type}
          aria-label={label}
          value={profile[field]}
          onChange={(e) => setProfile({ ...profile, [field]: e.target.value })}
          className="w-full border border-gray-300 rounded px-3 py-1.5 text-[13px] focus:outline-none focus:border-[#f05a1e]"
        />
      ) : (
        <div className="text-[13px] font-medium text-gray-600">{profile[field] || <span className="italic text-gray-400">Not set</span>}</div>
      )}
    </div>
  );

  const getFileIcon = (url: string) => {
    const ext = url.split('.').pop()?.toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext || '')) return '🖼️';
    if (ext === 'pdf') return '📄';
    return '📎';
  };

  return (
    <div className="font-sans max-w-[1000px] mx-auto pb-10">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        aria-label="Upload document"
        className="hidden"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        onChange={handleFileChange}
      />

      <div className="mb-6">
        <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight">Tenant Profile</h1>
        <p className="text-[14px] font-medium text-gray-500">Manage your personal information and preferences</p>
      </div>

      {/* Top Profile Card */}
      <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-6 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[400px] h-[200px] bg-orange-50/50 rounded-full blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2"></div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 z-10">
          <div className="relative">
            <div className="w-[100px] h-[100px] rounded-full bg-gradient-to-br from-[#f05a1e] to-[#ff8c5a] flex items-center justify-center border-4 border-white shadow-md">
              <span className="text-white font-extrabold text-[40px]">
                {profile.fullName ? profile.fullName[0].toUpperCase() : '?'}
              </span>
            </div>
            <button type="button" aria-label="Change avatar photo" className="absolute bottom-0 right-0 w-8 h-8 bg-gray-800 text-white rounded-full flex items-center justify-center border-2 border-white hover:bg-black transition-colors">
              <Camera size={14} />
            </button>
          </div>

          <div className="text-center md:text-left mt-2">
            <h2 className="text-[24px] font-extrabold text-black mb-2">{profile.fullName || 'Your Name'}</h2>
            <div className="inline-flex items-center gap-1.5 bg-[#E8F5E9] text-[#2E7D32] px-3 py-1 rounded-full text-[12px] font-bold mb-4">
              <ShieldCheck size={14} /> Verified Tenant
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-2 text-[13px] font-medium text-gray-600">
                <Mail size={16} /> {profile.email || 'No email'}
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-[13px] font-medium text-gray-600">
                <Phone size={16} /> {profile.phone || 'No phone number'}
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-[13px] font-medium text-gray-600">
                <MapPin size={16} /> {profile.location || 'Abuja, Nigeria'}
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 z-10">
          {isEditing ? (
            <>
              <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2.5 bg-white border border-gray-300 rounded text-[13px] font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-2 shadow-sm">
                <X size={16} /> Cancel
              </button>
              <button type="button" onClick={handleSave} disabled={isSaving} className="px-4 py-2.5 bg-[#f05a1e] text-white rounded text-[13px] font-extrabold hover:bg-[#d84e18] flex items-center gap-2 shadow-sm disabled:opacity-70">
                {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Save
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setIsEditing(true)} className="px-6 py-2.5 bg-white border border-gray-300 rounded-lg text-[13px] font-extrabold text-gray-700 hover:bg-gray-50 flex items-center gap-2 shadow-sm">
              <Edit3 size={16} /> Edit Profile
            </button>
          )}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* About Me */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100">
              <User size={20} className="text-gray-600" />
              <h3 className="text-[16px] font-extrabold text-black">About Me</h3>
            </div>
            {isEditing ? (
              <textarea
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                aria-label="Bio"
                placeholder="Tell landlords a bit about yourself..."
                className="w-full border border-gray-300 rounded px-3 py-2 text-[13px] focus:outline-none focus:border-[#f05a1e] resize-none mb-4"
              />
            ) : (
              <p className="text-[13px] font-medium text-gray-600 mb-6 leading-relaxed">
                {profile.bio || <span className="italic text-gray-400">No bio yet. Click Edit Profile to add one.</span>}
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
              <Field label="Occupation" field="occupation" />
              <Field label="Company" field="company" />
              <Field label="Preferred Move-in Date" field="moveInDate" />
              <Field label="Budget Range (₦/year)" field="budgetRange" />
              <Field label="Lifestyle" field="lifestyle" />
            </div>
          </div>

          {/* Rental History */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
              <Home size={20} className="text-gray-600" />
              <h3 className="text-[16px] font-extrabold text-black">Rental History</h3>
            </div>
            <div className="text-center py-8 text-[13px] font-medium text-gray-400 italic">
              Rental history will appear here once your applications are confirmed.
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Verification Status */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-6">
            <h3 className="text-[16px] font-extrabold text-black mb-6">Verification Status</h3>
            <div className="space-y-4">
              {[
                { label: 'Email Verified', done: !!user?.email },
                { label: 'Phone Verified', done: !!(user as any)?.phone },
                { label: 'NIN Verified', done: false },
              ].map(({ label, done }) => (
                <div key={label} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className={done ? 'text-[#22c55e]' : 'text-gray-300'} />
                  <span className="text-[14px] font-semibold text-black">{label}</span>
                  {!done && <span className="text-[11px] font-bold text-orange-500 ml-auto">Pending</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Documents */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-6">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <FileText size={20} className="text-gray-600" />
                <h3 className="text-[16px] font-extrabold text-black">Documents</h3>
              </div>
              {documents.length > 0 && (
                <span className="text-[11px] font-bold bg-orange-100 text-[#f05a1e] px-2 py-0.5 rounded-full">
                  {documents.length} uploaded
                </span>
              )}
            </div>

            {/* Upload buttons for preset doc types */}
            <div className="space-y-3 mb-4">
              {DOC_TYPES.map((doc) => {
                const uploaded = documents.filter(d => d.name === doc);
                const isUploading = uploadingFor === doc;
                return (
                  <div key={doc} className="flex items-center justify-between">
                    <span className="text-[13px] font-extrabold text-black">{doc}</span>
                    <button
                      type="button"
                      onClick={() => handleUploadClick(doc)}
                      disabled={isUploading}
                      aria-label={`Upload ${doc}`}
                      className="flex items-center gap-1 text-[11px] font-bold text-[#f05a1e] border border-orange-200 px-2 py-0.5 rounded hover:bg-orange-50 disabled:opacity-60"
                    >
                      {isUploading ? <Loader2 size={10} className="animate-spin" /> : <Upload size={10} />}
                      {uploaded.length > 0 ? 'Replace' : 'Upload'}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Uploaded documents list */}
            {documents.length > 0 && (
              <div className="border-t border-gray-100 pt-4">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-3">Uploaded Files</p>
                <div className="space-y-2">
                  {documents.map((doc) => (
                    <div key={doc._id} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                      <span className="text-[14px]">{getFileIcon(doc.url)}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] font-bold text-black truncate">{doc.name}</p>
                        <p className="text-[10px] text-gray-400">{new Date(doc.uploadedAt).toLocaleDateString()}</p>
                      </div>
                      <a
                        href={`${BACKEND_URL}${doc.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 text-gray-400 hover:text-[#f05a1e] transition-colors"
                        title="View document"
                      >
                        <Eye size={14} />
                      </a>
                      <a
                        href={`${BACKEND_URL}${doc.url}`}
                        download
                        className="p-1 text-gray-400 hover:text-blue-500 transition-colors"
                        title="Download"
                      >
                        <ExternalLink size={14} />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDelete(doc._id)}
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        aria-label="Delete document"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {documents.length === 0 && (
              <p className="text-[11px] font-medium text-gray-400 text-center italic pt-2">
                No documents uploaded yet. Upload your documents above.
              </p>
            )}
          </div>

          {/* References */}
          <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100">
              <Users size={20} className="text-gray-600" />
              <h3 className="text-[16px] font-extrabold text-black">References</h3>
            </div>
            <p className="text-[12px] font-medium text-gray-500">Add references to increase your credibility with landlords.</p>
            <button type="button" className="mt-4 w-full border border-dashed border-gray-300 rounded py-2.5 text-[13px] font-bold text-gray-500 hover:border-[#f05a1e] hover:text-[#f05a1e] transition-colors">
              + Add Reference
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
