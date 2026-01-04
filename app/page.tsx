'use client';

import { useEffect, useState } from "react";
import { Zap, PlusCircle } from "lucide-react";
import Link from "next/link";
import { usePrivy } from "@privy-io/react-auth";
import { useMovementWallet } from "./hooks/useMovementWallet";

// Define Interface for dynamic bounties
interface Bounty {
  title: string;
  company: string;
  deadline: string;
  rewards: {
    p1: string;
  };
}

export default function Home() {
  const { user, authenticated } = usePrivy();
  const { address } = useMovementWallet();
  const [liveBounties, setLiveBounties] = useState<Bounty[]>([]);

  useEffect(() => {
    // Load published bounties from the x402-protected storage
    const stored = localStorage.getItem("published-bounties");
    if (stored) {
      // Use requestAnimationFrame to resolve the cascading render warning
      requestAnimationFrame(() => {
        setLiveBounties(JSON.parse(stored) as Bounty[]);
      });
    }
  }, []);

  const shortenAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  const displayName = user?.email?.address?.split('@')[0] || (address ? shortenAddress(address) : "Explorer");

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-12 gap-10 bg-white">
      {/* LEFT COLUMN */}
      <div className="col-span-12 lg:col-span-8 space-y-10">
        
        {/* Hero Banner with the dynamic 'Host' button */}
        <div className="bg-[#121212] rounded-[2.5rem] p-10 text-white relative overflow-hidden group shadow-2xl">
          <div className="relative z-10 space-y-6">
            <div className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center text-xl font-black shadow-lg uppercase">
              {displayName[0]}
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl font-black tracking-tighter uppercase italic">
                {authenticated ? `Welcome back, ${displayName}` : "Start Earning on Movement"}
              </h1>
              <p className="text-gray-400 font-medium text-lg tracking-tight">
                {address ? `Movement Wallet: ${shortenAddress(address)}` : "Connect to access Move-powered opportunities."}
              </p>
            </div>

            {/* PRIMARY CALL TO ACTION: Host a Bounty */}
            <Link href="/hosting/new">
              <button className="bg-white text-black px-8 py-3 rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer flex items-center gap-2">
                <PlusCircle size={18} /> Host a Bounty
              </button>
            </Link>
          </div>
          
          {/* Decorative Mesh Circle */}
          <div className="absolute right-[-10%] top-[-10%] w-80 h-80 border-30 border-white/5 rounded-full"></div>
        </div>

        {/* Listings Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <h2 className="text-xl font-black uppercase tracking-tighter">Live Opportunities</h2>
            <div className="flex gap-6 text-sm font-bold text-gray-400 uppercase tracking-widest">
              <span className="text-black border-b-2 border-black pb-4">All</span>
              <span className="hover:text-black cursor-pointer">Bounties</span>
            </div>
          </div>

          {/* Dynamic Listing Feed */}
          <div className="space-y-4">
            {liveBounties.length > 0 ? (
              liveBounties.map((bounty, index) => (
                <Link href={`/listing/${index}`} key={index}>
                  <div className="group bg-white border border-gray-100 p-6 rounded-3xl flex items-center justify-between hover:border-black/20 hover:shadow-xl transition-all cursor-pointer">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center shadow-inner">
                        <Zap className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="font-black text-gray-900 leading-tight group-hover:underline underline-offset-4 decoration-2">
                          {bounty.title}
                        </h3>
                        <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-tighter">
                          {bounty.company} • <span className="text-black">Bounty</span> • Due in {bounty.deadline}d
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-black tracking-tighter">${bounty.rewards.p1}</p>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">USDC</p>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              /* EMPTY STATE: Shown when no real bounties have been paid for/published */
              <div className="py-24 text-center border-2 border-dashed border-gray-100 rounded-4xl flex flex-col items-center">
                <p className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-8">
                  No live bounties yet. Be the first to host!
                </p>
                <Link href="/hosting/new">
                  <button className="bg-black text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer shadow-xl">
                    Create Your First Bounty
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN (Dynamic Stats) */}
      <div className="col-span-12 lg:col-span-4 space-y-8">
        <div className="bg-black text-white rounded-4xl p-8 space-y-6 shadow-2xl">
          <div>
            <p className="text-4xl font-black tracking-tighter">{liveBounties.length}</p>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Total Live Opportunities</p>
          </div>
          <div className="h-[1px] bg-white/10 w-full"></div>
          <div>
            {/* Dynamic Total Prize Pool calculation */}
            <p className="text-4xl font-black tracking-tighter">
              ${liveBounties.reduce((acc, b) => acc + parseInt(b.rewards.p1), 0).toLocaleString()}
            </p>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Available Prize Pool</p>
          </div>
        </div>
      </div>
    </main>
  );
}