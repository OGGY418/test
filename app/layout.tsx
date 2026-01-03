import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#FAFAFA] text-black`}>
        <nav className="bg-white border-b border-black/5 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="bg-black p-1.5 rounded-lg text-white font-bold text-sm tracking-tighter">ST</div>
                <span className="font-bold text-xl tracking-tighter uppercase">earn</span>
              </Link>
              <div className="hidden md:flex gap-6 text-xs font-bold uppercase tracking-widest text-gray-400">
                <Link href="/" className="text-black border-b-2 border-black pb-5 mt-5">Bounties</Link>
                <Link href="#" className="pb-5 mt-5 hover:text-black transition-colors">Projects</Link>
                <Link href="#" className="pb-5 mt-5 hover:text-black transition-colors">Grants</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
               <button className="bg-black text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all">
                 Get Credits
               </button>
               {/* Fixed: Profile Logo is now a Link */}
               <Link href="/profile/oggy">
                 <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold hover:scale-105 transition-transform cursor-pointer border-2 border-transparent hover:border-black/10">
                   A
                 </div>
               </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}