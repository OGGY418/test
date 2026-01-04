'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, ArrowLeft, Send, ShieldCheck, Clock, Trophy, Globe } from "lucide-react";
import Link from "next/link";
import { useMovementWallet } from "../../hooks/useMovementWallet";
import { submitBountyOnChain, SignRawHashFunction } from "../../lib/movement-tx";

interface BountyDraft {
  title: string;
  company: string;
  mission: string;
  requirements: string;
  rewards: { p1: string; p2: string; p3: string; p4: string; p5: string };
  deadline: string;
}

interface MovementWallet {
  publicKey: string;
  signRawHash: SignRawHashFunction;
}

export default function BountyPreview() {
  const [draft, setDraft] = useState<BountyDraft | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { wallet, address } = useMovementWallet();

  useEffect(() => {
    const saved = localStorage.getItem("bounty-draft");
    if (saved) setDraft(JSON.parse(saved) as BountyDraft);
    else router.push("/hosting/new");
  }, [router]);

  const handlePublish = async () => {
    if (!draft || !address || !wallet) {
      alert("Please connect your Movement wallet first.");
      return;
    }
    setLoading(true);

    try {
      const res = await fetch("/api/bounties/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });

      if (res.status === 402) {
        const mWallet = wallet as unknown as MovementWallet;
        const txHash = await submitBountyOnChain(address, mWallet.publicKey, mWallet.signRawHash);

        const retryRes = await fetch("/api/bounties/publish", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-PAYMENT": txHash },
          body: JSON.stringify(draft),
        });

        if (retryRes.ok) finalizePublish();
      } else if (res.ok) finalizePublish();
    } catch (err) {
      console.error("Publishing error:", err);
    } finally {
      setLoading(false);
    }
  };

  const finalizePublish = () => {
    const existing = JSON.parse(localStorage.getItem("published-bounties") || "[]");
    localStorage.setItem("published-bounties", JSON.stringify([...existing, draft]));
    localStorage.removeItem("bounty-draft");
    router.push("/");
  };

  if (!draft) return null;

  const totalPrize = Object.values(draft.rewards).reduce((acc: number, val: string) => acc + parseInt(val || "0"), 0);

  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-20">
      {/* Draft Status Banner */}
      <div className="bg-amber-400 text-black py-2 px-6 text-center text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-2">
        <Globe size={12} /> Preview Mode — Your bounty is not yet live on Movement
      </div>

      <div className="p-8 max-w-7xl mx-auto">
        <Link href="/hosting/new" className="flex items-center gap-2 text-gray-400 hover:text-black mb-10 font-bold transition-colors">
          <ArrowLeft size={18} /> Back to Edit Form
        </Link>

        <div className="grid grid-cols-12 gap-12">
          {/* Main Content Area (Left) */}
          <div className="col-span-8 space-y-12">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center shadow-2xl">
                <Zap className="text-white" size={32} />
              </div>
              <div className="space-y-1">
                <h1 className="text-5xl font-black uppercase italic tracking-tighter leading-tight">{draft.title}</h1>
                <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">by {draft.company} • Bounty • Movement Network</p>
              </div>
            </div>

            <div className="space-y-10">
              <section className="bg-white p-10 rounded-4xl border border-black/5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                  <Send size={14} /> The Mission
                </div>
                <p className="text-xl text-gray-700 font-medium leading-relaxed">{draft.mission}</p>
              </section>

              <section className="bg-white p-10 rounded-4xl border border-black/5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                  <ShieldCheck size={14} /> Submission Requirements
                </div>
                <p className="text-gray-600 font-medium leading-relaxed">
                  {draft.requirements || "Ensure high-quality content. Tag @movement on X. Final submission via form."}
                </p>
              </section>
            </div>
          </div>

          {/* Sidebar Area (Right) */}
          <div className="col-span-4 space-y-6">
            <div className="bg-white border border-black/5 p-10 rounded-4xl shadow-2xl space-y-8 sticky top-24">
              <div>
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-3">Total Prize Pool</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-5xl font-black tracking-tighter italic">${totalPrize}</h2>
                  <span className="text-gray-300 font-black text-xl uppercase">USDC</span>
                </div>
              </div>

              {/* Reward Ladder */}
              <div className="space-y-4 border-l-4 border-gray-100 pl-8 ml-2">
                {[
                  { label: "1st Place", val: draft.rewards.p1 },
                  { label: "2nd Place", val: draft.rewards.p2 },
                  { label: "3rd Place", val: draft.rewards.p3 },
                  { label: "4th Place", val: draft.rewards.p4 },
                  { label: "5th Place", val: draft.rewards.p5 },
                ].map((prize, i) => (
                  <div key={i} className="flex justify-between items-center group">
                    <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">{prize.label}</span>
                    <span className="font-black text-xl italic">${prize.val}</span>
                  </div>
                ))}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-50">
                <div className="text-center space-y-1">
                  <div className="flex justify-center text-gray-300"><Clock size={16} /></div>
                  <p className="text-2xl font-black italic">{draft.deadline}D</p>
                  <p className="text-[9px] font-black uppercase text-gray-400 tracking-tighter">Time Left</p>
                </div>
                <div className="text-center space-y-1">
                  <div className="flex justify-center text-gray-300"><Trophy size={16} /></div>
                  <p className="text-2xl font-black italic">5</p>
                  <p className="text-[9px] font-black uppercase text-gray-400 tracking-tighter">Winners</p>
                </div>
              </div>

              <button 
                onClick={handlePublish} 
                disabled={loading} 
                className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-black/20 disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {loading ? <div className="animate-spin h-5 w-5 border-2 border-white/20 border-t-white rounded-full" /> : "Confirm & Pay to List"}
              </button>
              
              <p className="text-[9px] text-center text-gray-400 font-black uppercase tracking-widest leading-relaxed">
                * Listing fee: 0.01 MOVE <br /> Secured by x402
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}