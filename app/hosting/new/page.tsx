'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles, PlusCircle } from "lucide-react";
import Link from "next/link";

export default function NewBountyPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    logo: "",
    mission: "",
    scope: "",
    requirements: "",
    criteria: "",
    rewards: { p1: "400", p2: "250", p3: "200", p4: "100", p5: "50" },
    deadline: "7",
    skills: "Content, Design"
  });

  const handlePreview = (e: React.FormEvent) => {
    e.preventDefault();
    // Persist draft to localStorage for the preview page to consume
    localStorage.setItem("bounty-draft", JSON.stringify(formData));
    router.push("/hosting/preview");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-black mb-8 font-bold transition-colors">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>

        <div className="bg-white border border-black/5 rounded-[2.5rem] p-12 shadow-xl">
          <div className="mb-10">
            <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-2">Host a Bounty</h1>
            <p className="text-gray-400 font-medium">Fill in the details. Listing requires a small MOVE fee via x402.</p>
          </div>

          <form onSubmit={handlePreview} className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Bounty Title</label>
                <input required className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:border-black outline-none font-bold" 
                  onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Create a Twitter Thread" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Company Name</label>
                <input required className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:border-black outline-none font-bold" 
                  onChange={e => setFormData({...formData, company: e.target.value})} placeholder="e.g. Streamflow Finance" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Mission & Scope</label>
              <textarea required className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:border-black outline-none font-medium h-32" 
                onChange={e => setFormData({...formData, mission: e.target.value})} placeholder="What is the goal of this bounty?" />
            </div>

            <div className="grid grid-cols-5 gap-4">
              {['p1', 'p2', 'p3', 'p4', 'p5'].map((p, i) => (
                <div key={p} className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{i+1}st (USDC)</label>
                  <input type="number" className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 focus:border-black outline-none font-bold" 
                    defaultValue={Object.values(formData.rewards)[i]} onChange={e => setFormData({...formData, rewards: {...formData.rewards, [p]: e.target.value}})} />
                </div>
              ))}
            </div>

            <button type="submit" className="w-full bg-black text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-3">
              <PlusCircle size={20} /> Preview Listing
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}