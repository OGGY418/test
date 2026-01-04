'use client';

import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { usePrivy } from "@privy-io/react-auth";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { ChevronDown, User, Edit, LogOut, Bookmark, Bell, HelpCircle } from "lucide-react";
import Providers from "./providers";

const inter = Inter({ subsets: ["latin"] });

function Navbar() {
  const { login, logout, authenticated, user, ready } = usePrivy();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Redirect Guard: If logged in but no profile exists, force onboarding
  useEffect(() => {
    if (ready && authenticated) {
      const savedProfile = localStorage.getItem("user-profile");
      if (!savedProfile && pathname !== '/onboarding') {
        router.push('/onboarding');
      }
    }
  }, [ready, authenticated, pathname, router]);

  const displayLetter = user?.email?.address?.[0]?.toUpperCase() || "U";

  return (
    <nav className="bg-white border-b border-black/5 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-black p-1.5 rounded-lg text-white font-bold text-sm tracking-tighter">ST</div>
            <span className="font-bold text-xl tracking-tighter uppercase">earn</span>
          </Link>
          <div className="hidden md:flex gap-6 text-xs font-bold uppercase tracking-widest text-gray-400">
            <Link href="/" className={`pb-5 mt-5 hover:text-black transition-colors ${pathname === '/' ? 'text-black border-b-2 border-black' : ''}`}>Bounties</Link>
            <Link href="/directory" className={`pb-5 mt-5 hover:text-black transition-colors ${pathname === '/directory' ? 'text-black border-b-2 border-black' : ''}`}>Talent</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {authenticated ? (
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 bg-[#F3F4F6] px-3 py-1.5 rounded-full hover:bg-gray-200 transition-all"
              >
                <div className="w-8 h-8 bg-[#86B17D] rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                  {displayLetter}
                </div>
                <span className="text-sm font-bold text-gray-700 hidden sm:block">
                  {user?.email?.address?.split('@')[0]}
                </span>
                <ChevronDown size={16} className={`text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu - Matching your Screenshot */}
              {isDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-2xl py-3 z-[100]"
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <div className="px-2 space-y-1">
                    <Link href="/profile/me" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors font-medium">
                      <User size={18} /> Profile
                    </Link>
                    <Link href="/onboarding" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors font-medium">
                      <Edit size={18} /> Edit Profile
                    </Link>
                  </div>
                  <div className="my-2 border-t border-gray-50" />
                  <div className="px-2 space-y-1">
                    <div className="px-4 py-1 text-[10px] font-black text-gray-300 uppercase tracking-widest">Preferences</div>
                    <Link href="#" className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors text-sm">Email Preferences</Link>
                    <Link href="#" className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors text-sm"><Bookmark size={16} /> Bookmarks</Link>
                    <Link href="#" className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors text-sm"><Bell size={16} /> Telegram Alerts</Link>
                    <Link href="#" className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors text-sm"><HelpCircle size={16} /> Get Help</Link>
                  </div>
                  <div className="my-2 border-t border-gray-100" />
                  <div className="px-2">
                    <button 
                      onClick={() => logout()}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-bold"
                    >
                      <LogOut size={18} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button 
              onClick={login}
              className="bg-black text-white px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg shadow-black/10"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#FAFAFA] text-black`} suppressHydrationWarning>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}