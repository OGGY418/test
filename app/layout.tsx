'use client';

import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";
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

  useEffect(() => {
    if (ready && authenticated) {
      const savedProfile = localStorage.getItem("user-profile");
      if (!savedProfile && pathname !== '/onboarding') {
        router.push('/onboarding');
      }
    }
  }, [ready, authenticated, pathname, router]);

  const displayLetter = user?.email?.address?.[0]?.toUpperCase() || "M";

  return (
    <nav className="bg-white border-b border-black/5 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          {/* Rebranded Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 transition-transform group-hover:scale-110">
              <Image 
                src="/logo.png" 
                alt="Move Lab Logo" 
                fill 
                className="object-contain"
                priority
              />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase italic">
              MOVE <span className="text-gray-400">LAB</span>
            </span>
          </Link>
          
          <div className="hidden md:flex gap-6 text-[10px] font-black uppercase tracking-[0.25em] text-gray-300">
            <Link href="/" className={`pb-5 mt-5 hover:text-black transition-colors ${pathname === '/' ? 'text-black border-b-2 border-black' : ''}`}>Bounties</Link>
            <Link href="/directory" className={`pb-5 mt-5 hover:text-black transition-colors ${pathname === '/directory' ? 'text-black border-b-2 border-black' : ''}`}>Talent Hub</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {authenticated ? (
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 bg-[#F3F4F6] px-3 py-1.5 rounded-full hover:bg-gray-200 transition-all"
              >
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                  {displayLetter}
                </div>
                <span className="text-sm font-bold text-gray-700 hidden sm:block">
                  {user?.email?.address?.split('@')[0]}
                </span>
                <ChevronDown size={16} className={`text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-2xl py-3 z-[100]"
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <div className="px-2 space-y-1">
                    <Link href="/profile/me" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors font-medium text-sm">
                      <User size={18} /> Profile
                    </Link>
                    <Link href="/onboarding" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors font-medium text-sm">
                      <Edit size={18} /> Edit Stats
                    </Link>
                  </div>
                  <div className="my-2 border-t border-gray-50" />
                  <div className="px-2 space-y-1">
                    <div className="px-4 py-1 text-[9px] font-black text-gray-300 uppercase tracking-widest">Lab Settings</div>
                    <Link href="#" className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors text-xs"><Bookmark size={14} /> Bookmarks</Link>
                    <Link href="#" className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors text-xs"><Bell size={14} /> Alerts</Link>
                    <Link href="#" className="flex items-center gap-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors text-xs"><HelpCircle size={14} /> Support</Link>
                  </div>
                  <div className="my-2 border-t border-gray-100" />
                  <div className="px-2">
                    <button 
                      onClick={() => logout()}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-bold text-sm"
                    >
                      <LogOut size={18} /> Terminate Session
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button 
              onClick={login}
              className="bg-black text-white px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg"
            >
              Enter Move Lab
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
      <head>
        <title>MOVE LAB | Movement Talent Marketplace</title>
        <meta name="description" content="Verified developer talent and secure x402 bounties on Movement Network" />
        <link rel="icon" href="/logo.png" />
      </head>
      <body className={`${inter.className} bg-[#FAFAFA] text-black`} suppressHydrationWarning>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}