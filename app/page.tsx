'use client';

import { useEffect, useState } from "react";
import { Zap, PlusCircle, Trophy, Activity } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePrivy } from "@privy-io/react-auth";
import { useMovementWallet } from "./hooks/useMovementWallet";

interface Bounty {
  title: string;
  company: string;
  deadline: string;
  rewards: { p1: string };
}

export default function Home() {
  const { user, authenticated } = usePrivy();
  const { address } = useMovementWallet();
  const [liveBounties, setLiveBounties] = useState<Bounty[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("published-bounties");
    if (stored) {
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
        
        {/* Rebranded Dark Hero Banner */}
        <div className="bg-[#0A0A0A] rounded-[2.5rem] p-12 text-white relative overflow-hidden group shadow-2xl border border-white/5">
          <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-5">
               <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-white shadow-2xl transition-transform group-hover:scale-110">
                <Image src="/logo.png" alt="Lab Logo" fill className="object-contain p-2" />
              </div>
              <div>
                <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
                  {authenticated ? `WELCOME TO THE LAB, ${displayName}` : "MOVE LAB IS OPEN"}
                </h1>
                <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-2 flex items-center gap-2">
                  <Activity size={12} className="text-green-500" />
                  {address ? `BARDOCK TESTNET • ${shortenAddress(address)}` : "CONNECT TO START EARNING"}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Link href="/hosting/new">
                <button className="bg-white text-black px-8 py-4 rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-all cursor-pointer flex items-center gap-2 shadow-xl shadow-white/5 text-xs">
                  <PlusCircle size={18} /> Host Opportunity
                </button>
              </Link>
            </div>
          </div>
          
          {/* Subtle Decorative Gradient */}
          <div className="absolute right-[-10%] top-[-20%] w-[500px] h-[500px] bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <h2 className="text-xl font-black uppercase tracking-tighter italic">Protocol Listings</h2>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.25em] text-gray-300">
              <span className="text-black border-b-2 border-black pb-4">Active</span>
              <span className="hover:text-black cursor-pointer">Completed</span>
            </div>
          </div>

          <div className="space-y-5">
            {liveBounties.length > 0 ? (
              liveBounties.map((bounty, index) => (
                <Link href={`/listing/${index}`} key={index}>
                  <div className="group bg-white border border-gray-100 p-8 rounded-4xl flex items-center justify-between hover:border-black hover:shadow-2xl transition-all cursor-pointer">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:rotate-3">
                        <Zap className="text-white" size={28} />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-gray-900 leading-tight group-hover:underline decoration-2 underline-offset-4">{bounty.title}</h3>
                        <p className="text-[10px] font-black text-gray-400 mt-2 uppercase tracking-widest">
                          {bounty.company} • <span className="text-black italic">{bounty.deadline}D REMAINING</span>
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-black tracking-tighter italic">${bounty.rewards.p1}</p>
                      <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">USDC Pool</p>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              /* EMPTY STATE */
              <div className="py-24 text-center border-2 border-dashed border-gray-100 rounded-4xl bg-gray-50/50">
                <div className="flex justify-center mb-6 text-gray-200"><Trophy size={48} /></div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-[11px] mb-8">
                  The Lab is awaiting new directives.
                </p>
                <Link href="/hosting/new">
                  <button className="bg-black text-white px-12 py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer shadow-2xl">
                    Deploy First Bounty
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN (DYNAMIC STATS) */}
      <div className="col-span-12 lg:col-span-4 space-y-8">
        <div className="bg-black text-white rounded-4xl p-10 space-y-8 shadow-2xl border border-white/5">
          <div className="space-y-1">
            <p className="text-5xl font-black tracking-tighter italic">{liveBounties.length}</p>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Operational Labs</p>
          </div>
          <div className="h-px bg-white/10 w-full"></div>
          <div className="space-y-1">
            <p className="text-5xl font-black tracking-tighter italic">
              ${liveBounties.reduce((acc, b) => acc + parseInt(b.rewards.p1), 0).toLocaleString()}
            </p>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Total Prize Yield</p>
          </div>
        </div>

        <div className="bg-white border border-black/5 rounded-4xl p-10 space-y-6">
           <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">Network Intelligence</h4>
           <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <p className="text-xs font-black uppercase italic tracking-widest">Bardock Testnet Active</p>
           </div>
           <p className="text-[11px] text-gray-400 font-medium leading-relaxed">
             Move Lab securely indexes developer impact via GitHub APIs. All payments are non-custodial via Movement Network.
           </p>
        </div>
      </div>
    </main>
  );
}