'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TenantDashboardPage() {
  const router = useRouter();

  useEffect(() => {
    
    router.push('/tenant/saved');
  }, [router]);

  return (
    <div className="flex items-center justify-center h-[50vh]">
      <div className="animate-pulse flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-[#f05a1e] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 font-semibold">Loading your dashboard...</p>
      </div>
    </div>
  );
}
