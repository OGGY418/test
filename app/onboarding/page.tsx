'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Github, Twitter, Globe, Loader2, Sparkles } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    bio: "",
    github: "",
    twitter: "",
    website: ""
  });

  const handleScrapeAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Call the GitHub Scraper API
      const response = await fetch("/api/github-scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ githubUsername: formData.github }),
      });

      const talentData = await response.json();

      if (response.ok) {
        // 2. Save to LocalStorage (since we aren't using a DB/On-chain for now)
        const fullProfile = { ...formData, ...talentData };
        localStorage.setItem("user-profile", JSON.stringify(fullProfile));
        
        // 3. Redirect to Profile
        router.push("/profile/me");
      } else {
        alert("GitHub profile not found. Please check the username.");
      }
    } catch (error) {
      console.error("Onboarding error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-20 px-6">
      <div className="max-w-2xl mx-auto bg-white border border-black/5 rounded-[2.5rem] p-12 shadow-xl">
        <div className="mb-10">
          <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-2">Build Your Identity</h1>
          <p className="text-gray-400 font-medium">Connect your GitHub to generate your Movement Talent Score.</p>
        </div>

        <form onSubmit={handleScrapeAndSave} className="space-y-8">
          {/* Basic Info */}
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Basic Info</label>
            <input 
              required
              placeholder="Full Name"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:border-black outline-none transition-all font-bold"
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
            <textarea 
              placeholder="Short Bio"
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:border-black outline-none transition-all font-medium h-32"
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
            />
          </div>

          {/* Socials & Scraper */}
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Developer Identity</label>
            <div className="relative">
              <Github className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                required
                placeholder="GitHub Username"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-14 pr-6 focus:border-black outline-none transition-all font-bold"
                onChange={(e) => setFormData({...formData, github: e.target.value})}
              />
            </div>
            <div className="relative">
              <Twitter className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                placeholder="X (Twitter) Handle"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-14 pr-6 focus:border-black outline-none transition-all font-bold"
                onChange={(e) => setFormData({...formData, twitter: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-black/20"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
            {loading ? "Scraping GitHub..." : "Generate Talent Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}