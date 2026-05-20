'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, UploadCloud, X, ImageIcon } from 'lucide-react';
import { useLandlord } from '@/app/context/LandlordContext';

const ABUJA_AREAS = [
  'Wuse 2', 'Jabi', 'Maitama', 'Asokoro', 'Garki', 'Gwarinpa',
  'Kubwa', 'Lugbe', 'Lokogoma', 'Kado', 'Life Camp', 'Utako',
  'Dawaki', 'Galadimawa', 'Apo', 'Durumi', 'Central Business District'
];

export default function AddListingPage() {
  const router = useRouter();
  const { setDraftProperty } = useLandlord();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    type: 'Apartment',
    location: 'Wuse 2',
    bedrooms: '2',
    toilets: '2',
    furnishing: 'Not Furnished',
    rent: '',
    serviceCharge: '',
    cautionFee: '',
    description: '',
    amenities: [] as string[],
    negotiable: 'No',
    viewingDays: '',
    viewingTime: '',
  });

  const [images, setImages] = useState<string[]>([]);
  const [imageError, setImageError] = useState('');

  const AMENITY_OPTIONS = [
    '24/7 Security', 'Generator', 'Bore Hole', 'Swimming Pool',
    'Parking Space', 'Fitted Kitchen', 'Constant Water', 'Elevator',
    'CCTV', 'Stable Electricity', 'Tarred Road', 'Gym',
  ];

  const toggleAmenity = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleImageFiles = (files: FileList | null) => {
    if (!files) return;
    const newImages: string[] = [];
    let count = 0;
    Array.from(files).forEach(file => {
      if (images.length + count >= 8) { setImageError('Max 8 images allowed'); return; }
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        newImages.push(e.target?.result as string);
        count++;
        if (count === Math.min(files.length, 8 - images.length)) {
          setImages(prev => [...prev, ...newImages]);
          setImageError('');
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (idx: number) => setImages(prev => prev.filter((_, i) => i !== idx));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.rent) return;

    setDraftProperty({
      title: formData.title,
      location: formData.location,
      bedrooms: formData.bedrooms,
      rent: parseInt(formData.rent.replace(/\D/g, '') || '0'),
      type: formData.type,
      description: formData.description,
      amenities: formData.amenities,
      serviceCharge: parseInt(formData.serviceCharge.replace(/\D/g, '') || '0'),
      cautionFee: parseInt(formData.cautionFee.replace(/\D/g, '') || '0'),
      viewingDays: formData.viewingDays,
      viewingTime: formData.viewingTime,
      images,
    });

    router.push('/landlord/properties/add-listing/preview');
  };

  const inputClass = 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#f05a1e] focus:ring-1 focus:ring-[#f05a1e]/20 text-[14px] font-semibold text-black placeholder:text-gray-400';

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-8">
        <h1 className="text-[32px] font-extrabold text-black mb-1 tracking-tight">Create Listing / Property</h1>
        <p className="text-[14px] font-bold text-gray-700">Please provide the basic information about your property</p>
      </div>

      <div className="flex gap-8">
        {/* Main Form */}
        <div className="flex-1 bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">

            <div className="col-span-2">
              <label className="block text-[13px] font-extrabold text-black mb-2">Property Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Spacious 3 Bedroom Apartment in Maitama"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Property Type</label>
              <div className="relative">
                <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}
                  className={`${inputClass} appearance-none`}>
                  <option>Apartment</option>
                  <option>Entire House</option>
                  <option>Self Contain</option>
                  <option>Duplex</option>
                  <option>Bungalow</option>
                  <option>Studio</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Location</label>
              <div className="relative">
                <select value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })}
                  className={`${inputClass} appearance-none`}>
                  {ABUJA_AREAS.map(a => <option key={a}>{a}</option>)}
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Bedrooms</label>
              <div className="relative">
                <select value={formData.bedrooms} onChange={e => setFormData({ ...formData, bedrooms: e.target.value })}
                  className={`${inputClass} appearance-none`}>
                  {['1','2','3','4','5','6+'].map(n => <option key={n}>{n}</option>)}
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Toilets / Bathrooms</label>
              <div className="relative">
                <select value={formData.toilets} onChange={e => setFormData({ ...formData, toilets: e.target.value })}
                  className={`${inputClass} appearance-none`}>
                  {['1','2','3','4','5'].map(n => <option key={n}>{n}</option>)}
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Furnishing</label>
              <div className="relative">
                <select value={formData.furnishing} onChange={e => setFormData({ ...formData, furnishing: e.target.value })}
                  className={`${inputClass} appearance-none`}>
                  <option>Not Furnished</option>
                  <option>Partially Furnished</option>
                  <option>Fully Furnished</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Annual Rent (₦)</label>
              <input type="text" value={formData.rent}
                onChange={e => setFormData({ ...formData, rent: e.target.value })}
                placeholder="e.g. ₦3,000,000" className={inputClass} required />
            </div>

            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Service Charge (₦)</label>
              <input type="text" value={formData.serviceCharge}
                onChange={e => setFormData({ ...formData, serviceCharge: e.target.value })}
                placeholder="e.g. 250,000" className={inputClass} />
            </div>

            <div>
              <label className="block text-[13px] font-extrabold text-black mb-2">Caution Fee (₦)</label>
              <input type="text" value={formData.cautionFee}
                onChange={e => setFormData({ ...formData, cautionFee: e.target.value })}
                placeholder="e.g. ₦200,000" className={inputClass} />
            </div>

            {/* Image Upload */}
            <div className="col-span-2">
              <label className="block text-[13px] font-extrabold text-black mb-2">
                Upload Images <span className="text-gray-400 font-medium">(up to 8 photos — tenants will see these)</span>
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={e => e.preventDefault()}
                onDrop={e => { e.preventDefault(); handleImageFiles(e.dataTransfer.files); }}
                className="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#f05a1e] hover:bg-orange-50/20 transition-colors"
              >
                <UploadCloud size={36} className="text-gray-400 mb-2" />
                <div className="text-[14px] font-extrabold text-black mb-1">Click to upload or drag & drop</div>
                <div className="text-[12px] font-medium text-gray-500">PNG, JPG, WEBP — max 8 images</div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={e => handleImageFiles(e.target.files)}
                />
              </div>
              {imageError && <p className="text-red-500 text-[12px] mt-1 font-semibold">{imageError}</p>}

              {/* Image Previews */}
              {images.length > 0 && (
                <div className="grid grid-cols-4 gap-3 mt-4">
                  {images.map((src, idx) => (
                    <div key={idx} className="relative group rounded-lg overflow-hidden border border-gray-200 h-[100px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={`upload-${idx}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={12} />
                      </button>
                      {idx === 0 && (
                        <div className="absolute bottom-0 left-0 right-0 bg-[#f05a1e] text-white text-[9px] font-extrabold text-center py-0.5">
                          COVER
                        </div>
                      )}
                    </div>
                  ))}
                  {images.length < 8 && (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="h-[100px] border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#f05a1e] transition-colors"
                    >
                      <ImageIcon size={20} className="text-gray-400" />
                      <span className="text-[11px] text-gray-400 mt-1">Add more</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="col-span-2">
              <label className="block text-[13px] font-extrabold text-black mb-2">Property Description</label>
              <textarea
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the property — location, features, nearby amenities, access road, security, etc."
                className={`${inputClass} resize-none h-[120px]`}
              />
            </div>

            {/* Amenities */}
            <div className="col-span-2">
              <label className="block text-[13px] font-extrabold text-black mb-3">Amenities</label>
              <div className="flex flex-wrap gap-2">
                {AMENITY_OPTIONS.map(a => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => toggleAmenity(a)}
                    className={`px-4 py-2 rounded-full text-[12px] font-extrabold border transition-all ${
                      formData.amenities.includes(a)
                        ? 'bg-[#f05a1e] text-white border-[#f05a1e]'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-[#f05a1e]'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="mt-10 text-center">
            <button type="submit" className="text-[22px] font-extrabold text-[#f05a1e] hover:opacity-75 transition-opacity">
              Preview Listing →
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-[300px] bg-white border border-gray-200 rounded-xl p-8 h-fit shadow-sm space-y-6">
          <h3 className="text-[16px] font-extrabold text-black text-center">Additional Information</h3>

          <div className="flex items-center justify-between">
            <span className="text-[14px] font-bold text-black">Negotiable</span>
            <div className="flex gap-2">
              {['Yes', 'No'].map(v => (
                <button key={v} type="button"
                  onClick={() => setFormData({ ...formData, negotiable: v })}
                  className={`px-4 py-1.5 rounded-full text-[12px] font-extrabold transition-colors ${
                    formData.negotiable === v ? 'bg-[#f05a1e] text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >{v}</button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <label className="block text-[13px] font-extrabold text-black mb-2">
              Viewing Days
              <span className="block text-[11px] font-medium text-gray-400 mt-0.5">Type freely e.g. Monday & Thursday</span>
            </label>
            <input
              type="text"
              value={formData.viewingDays}
              onChange={e => setFormData({ ...formData, viewingDays: e.target.value })}
              placeholder="e.g. Monday, Wednesday, Saturday"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#f05a1e] text-[13px] font-semibold text-black placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="block text-[13px] font-extrabold text-black mb-2">
              Viewing Time
              <span className="block text-[11px] font-medium text-gray-400 mt-0.5">e.g. 10:00 AM – 4:00 PM</span>
            </label>
            <input
              type="text"
              value={formData.viewingTime}
              onChange={e => setFormData({ ...formData, viewingTime: e.target.value })}
              placeholder="e.g. 10:00 AM – 5:00 PM"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#f05a1e] text-[13px] font-semibold text-black placeholder:text-gray-400"
            />
          </div>

          <div className="border-t border-gray-100 pt-4">
            <p className="text-[12px] font-bold text-red-600 leading-relaxed">
              ⚠️ All details must be clearly stated. Tenants will see this information before requesting an inspection.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
