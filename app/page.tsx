import Image from "next/image";
import { Search, Filter, CheckCircle2, Trophy, ArrowRight, Zap, Users } from "lucide-react";
import Link from "next/link";

// 1. Properly typed Mock Data
const BOUNTIES = [
  { id: "1", title: "Create a Twitter (X) Thread / Article / Video on USD+", company: "Streamflow Finance", reward: "1,000", deadline: "3d", submissions: 61 },
  { id: "2", title: "Write a Twitter thread", company: "SurfCash", reward: "750", deadline: "4d", submissions: 14 },
  { id: "3", title: "$500 AI Prompt Challenge by PayRam | Search & Win", company: "PayRam", reward: "500", deadline: "7d", submissions: 40 },
  { id: "4", title: "Write a Twitter thread about Lumenless and the future of Privacy on Solana", company: "Danger Valley", reward: "500", deadline: "7d", submissions: 14 },
];

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-12 gap-10 bg-white">
      
      {/* LEFT COLUMN */}
      <div className="col-span-12 lg:col-span-8 space-y-10">
        
        {/* Hero Banner - Monochrome 'PRO' Style */}
        <div className="bg-[#121212] rounded-[2.5rem] p-10 text-white relative overflow-hidden group shadow-2xl">
          <div className="relative z-10 space-y-6">
            <div className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center text-xl font-black shadow-lg">
              A
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl font-black tracking-tighter uppercase italic">Welcome back, Adithya</h1>
              <p className="text-gray-400 font-medium text-lg tracking-tight">You&apos;re very close to being eligible for PRO status.</p>
            </div>
            
            {/* Progress Bar from Reference 3 */}
            <div className="max-w-sm">
              <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] mb-3 text-gray-500">
                <span>Progress</span>
                <span className="text-white">$0 / $1,000</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div className="h-full w-[8%] bg-white shadow-[0_0_10px_white]"></div>
              </div>
            </div>
          </div>
          {/* Decorative Mesh Circle */}
          <div className="absolute right-[-10%] top-[-10%] w-80 h-80 border-[30px] border-white/5 rounded-full"></div>
        </div>

        {/* Filters & Listings */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <h2 className="text-xl font-black uppercase tracking-tighter">Browse Opportunities</h2>
            <div className="flex gap-6 text-sm font-bold text-gray-400">
              <span className="text-black border-b-2 border-black pb-4">All</span>
              <span className="hover:text-black cursor-pointer">Bounties</span>
              <span className="hover:text-black cursor-pointer">Projects</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {["All", "Content", "Design", "Development"].map((tag, i) => (
                <button key={tag} className={`px-5 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border transition-all ${i === 0 ? 'bg-black text-white border-black shadow-lg' : 'bg-white text-gray-400 border-gray-100 hover:border-black hover:text-black'}`}>
                  {tag}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black">
              Filter <Filter size={14} />
            </button>
          </div>

          {/* Listing Feed */}
          <div className="space-y-4">
            {BOUNTIES.map((bounty) => (
              <div key={bounty.id} className="group bg-white border border-gray-100 p-6 rounded-[1.5rem] flex items-center justify-between hover:border-black/20 hover:shadow-xl transition-all cursor-pointer">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center shadow-inner">
                    <Zap className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 leading-tight group-hover:underline underline-offset-4 decoration-2">{bounty.title}</h3>
                    <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-tighter">
                      {bounty.company} • <span className="text-black">Bounty</span> • Due in {bounty.deadline} • {bounty.submissions} 👥
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-black tracking-tighter">{bounty.reward}</p>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">USDC</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN (Sidebar) */}
      <div className="col-span-12 lg:col-span-4 space-y-8">
        {/* Global Stats */}
        <div className="bg-black text-white rounded-[2rem] p-8 space-y-6 shadow-2xl">
          <div>
            <p className="text-3xl font-black tracking-tighter">$9,625,450</p>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Total Value Earned</p>
          </div>
          <div className="h-[1px] bg-white/10 w-full"></div>
          <div>
            <p className="text-3xl font-black tracking-tighter">2501</p>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Opportunities Listed</p>
          </div>
        </div>

        {/* How it Works - Monochrome */}
        <div className="bg-white border border-gray-100 rounded-[2rem] p-8 space-y-8">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">How it works</h4>
          <div className="space-y-8 relative">
            <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-gray-100"></div>
            {[
              { title: "Create your Profile", desc: "by telling us about yourself" },
              { title: "Participate in Bounties", desc: "to build proof of work" },
              { title: "Get Paid for Your Work", desc: "in global standards" },
            ].map((step, i) => (
              <div key={i} className="flex gap-5 relative z-10">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${i < 2 ? 'bg-black border-black text-white' : 'bg-white border-gray-200 text-gray-200'}`}>
                  <CheckCircle2 size={12} />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-tight">{step.title}</p>
                  <p className="text-xs text-gray-400 font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}