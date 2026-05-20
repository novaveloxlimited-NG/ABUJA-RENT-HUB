import Link from 'next/link';

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans">
      <header className="bg-white shadow-sm py-4 px-6 border-b sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-[#f05a1e] tracking-tight">
            Abuja Rent Hub
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
            <Link href="/legal/terms" className="hover:text-[#f05a1e] transition-colors">Terms of Service</Link>
            <Link href="/legal/privacy" className="hover:text-[#f05a1e] transition-colors">Privacy Policy</Link>
            <Link href="/legal/cookies" className="hover:text-[#f05a1e] transition-colors">Cookie Policy</Link>
            <Link href="/legal/verification" className="hover:text-[#f05a1e] transition-colors">Verification Policy</Link>
          </nav>
        </div>
      </header>
      
      {/* Mobile nav indicator */}
      <div className="md:hidden bg-white border-b py-3 px-4 flex overflow-x-auto gap-4 text-xs font-medium text-gray-600 whitespace-nowrap scrollbar-hide">
        <Link href="/legal/terms" className="hover:text-[#f05a1e]">Terms of Service</Link>
        <Link href="/legal/privacy" className="hover:text-[#f05a1e]">Privacy Policy</Link>
        <Link href="/legal/cookies" className="hover:text-[#f05a1e]">Cookie Policy</Link>
        <Link href="/legal/verification" className="hover:text-[#f05a1e]">Verification Policy</Link>
      </div>

      <main className="flex-grow py-8 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white p-6 md:p-12 shadow-sm border border-gray-100 rounded-2xl">
          {children}
        </div>
      </main>
      
      <footer className="bg-white py-8 border-t mt-auto text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Nova Velox Limited. All rights reserved.</p>
        <p className="mt-2 text-xs">Tower A, IHVN Towers Cadastral Zone, Jabi Abuja | novaveloxlimited@gmail.com</p>
      </footer>
    </div>
  );
}
