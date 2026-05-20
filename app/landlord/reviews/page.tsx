import Image from 'next/image';
import { ChevronDown, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ReviewsPage() {
  return (
    <div>
      {/* Header Area */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-2">
            Reviews
          </h1>
          {/* Omitted the accidental subtext here based on plan */}
        </div>
        <div className="flex items-center gap-6">
          <div className="relative">
            <select className="appearance-none border border-[#f05a1e] rounded text-[13px] font-semibold text-black px-4 py-2.5 pr-10 focus:outline-none bg-white">
              <option>ALL PROPERTIES</option>
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" />
          </div>
          <div className="relative">
            <select className="appearance-none border border-[#f05a1e] rounded text-[13px] font-semibold text-black px-4 py-2.5 pr-10 focus:outline-none bg-white min-w-[120px]">
              <option>Newest</option>
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
        
        <div className="space-y-8">
          
          {/* Review Item 1 */}
          <div className="flex items-start justify-between border-b border-gray-100 pb-8">
            <div className="flex gap-6 w-[60%]">
              <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 relative bg-gray-200">
                <Image src="/Picture 3.jpeg" alt="Avatar" fill className="object-cover" />
              </div>
              <div className="flex flex-col pt-1">
                <div className="text-[14px] font-medium text-black mb-2">Name : David Adamu</div>
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} className="text-[#FFC107] fill-[#FFC107]" />
                  ))}
                </div>
                <p className="text-[14px] font-medium text-black">Very nice landlord. Responsive and well maintained properties</p>
              </div>
            </div>

            <div className="flex items-center gap-6 w-[35%] justify-end">
              <div className="w-[120px] h-[90px] rounded-lg overflow-hidden flex gap-0.5 relative shrink-0">
                <div className="w-1/2 relative h-full">
                  <Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" />
                </div>
                <div className="w-1/2 flex flex-col gap-0.5">
                  <div className="h-1/2 relative">
                    <Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" />
                  </div>
                  <div className="h-1/2 flex gap-0.5">
                    <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                    <div className="w-1/3 relative"><Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" /></div>
                    <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-[13px] font-medium text-black">Location : Jahi</div>
                <div className="text-[13px] font-medium text-black">3 bedrooms</div>
              </div>
            </div>
          </div>

          {/* Review Item 2 */}
          <div className="flex items-start justify-between border-b border-gray-100 pb-8">
            <div className="flex gap-6 w-[60%]">
              <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 relative bg-gray-200">
                <Image src="/Picture 3.jpeg" alt="Avatar" fill className="object-cover" />
              </div>
              <div className="flex flex-col pt-1">
                <div className="text-[14px] font-medium text-black mb-2">Name : Sarah Ejike</div>
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} className="text-[#FFC107] fill-[#FFC107]" />
                  ))}
                </div>
                <p className="text-[14px] font-medium text-black">Great landlord.Keeps to time and truthful.</p>
              </div>
            </div>

            <div className="flex items-center gap-6 w-[35%] justify-end">
              <div className="w-[120px] h-[90px] rounded-lg overflow-hidden flex gap-0.5 relative shrink-0">
                <div className="w-1/2 relative h-full">
                  <Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" />
                </div>
                <div className="w-1/2 flex flex-col gap-0.5">
                  <div className="h-1/2 relative">
                    <Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" />
                  </div>
                  <div className="h-1/2 flex gap-0.5">
                    <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                    <div className="w-1/3 relative"><Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" /></div>
                    <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-[13px] font-medium text-black">Location : Wuse 2</div>
                <div className="text-[13px] font-medium text-black">3 bedrooms</div>
              </div>
            </div>
          </div>

          {/* Review Item 3 */}
          <div className="flex items-start justify-between border-b border-gray-100 pb-8">
            <div className="flex gap-6 w-[60%]">
              <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 relative bg-gray-200">
                <Image src="/Picture 3.jpeg" alt="Avatar" fill className="object-cover" />
              </div>
              <div className="flex flex-col pt-1">
                <div className="text-[14px] font-medium text-black mb-2">Name : Musa Yakubu</div>
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} className="text-[#FFC107] fill-[#FFC107]" />
                  ))}
                </div>
                <p className="text-[14px] font-medium text-black">Great landlord.He no get wahala.</p>
              </div>
            </div>

            <div className="flex items-center gap-6 w-[35%] justify-end">
              <div className="w-[120px] h-[90px] rounded-lg overflow-hidden flex gap-0.5 relative shrink-0">
                <div className="w-1/2 relative h-full">
                  <Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" />
                </div>
                <div className="w-1/2 flex flex-col gap-0.5">
                  <div className="h-1/2 relative">
                    <Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" />
                  </div>
                  <div className="h-1/2 flex gap-0.5">
                    <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                    <div className="w-1/3 relative"><Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" /></div>
                    <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-[13px] font-medium text-black">Kubwa</div>
                <div className="text-[13px] font-medium text-black">4 bedrooms</div>
              </div>
            </div>
          </div>

          {/* Review Item 4 */}
          <div className="flex items-start justify-between">
            <div className="flex gap-6 w-[60%]">
              <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 relative bg-gray-200">
                <Image src="/Picture 3.jpeg" alt="Avatar" fill className="object-cover" />
              </div>
              <div className="flex flex-col pt-1">
                <div className="text-[14px] font-medium text-black mb-2">Name : Aisha Ademola</div>
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} className="text-[#FFC107] fill-[#FFC107]" />
                  ))}
                </div>
                <p className="text-[14px] font-medium text-black">Very nice properties he got.</p>
              </div>
            </div>

            <div className="flex items-center gap-6 w-[35%] justify-end">
              <div className="w-[120px] h-[90px] rounded-lg overflow-hidden flex gap-0.5 relative shrink-0">
                <div className="w-1/2 relative h-full">
                  <Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" />
                </div>
                <div className="w-1/2 flex flex-col gap-0.5">
                  <div className="h-1/2 relative">
                    <Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" />
                  </div>
                  <div className="h-1/2 flex gap-0.5">
                    <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                    <div className="w-1/3 relative"><Image src="/Picture 3.jpeg" alt="Property" fill className="object-cover" /></div>
                    <div className="w-1/3 relative"><Image src="/Picture 2.jpeg" alt="Property" fill className="object-cover" /></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-[13px] font-medium text-black">Kubwa</div>
                <div className="text-[13px] font-medium text-black">4 bedrooms</div>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-8 text-right">
          <button className="text-[#f05a1e] text-[13px] font-extrabold hover:underline">View All</button>
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-between px-4">
        <span className="text-[13px] font-bold text-gray-600">Showing 1 to 4 of 16 Reviews</span>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center text-black hover:bg-gray-100 rounded">
            <ChevronLeft size={16} />
          </button>
          <button className="w-8 h-8 flex items-center justify-center bg-[#E68A35] text-white font-bold rounded">
            1
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-black hover:bg-gray-100 rounded">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

    </div>
  );
}
