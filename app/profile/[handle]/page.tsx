'use client';

import { useEffect, useState } from 'react';
import { Twitter, Github, Globe, Edit3, Share2, Plus, Code2, Award, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface UserProfile {
  username: string;
  bio: string;
  github: string;
  twitter: string;
  score: number;
  rank: string;
  topSkill: string;
  publicRepos: number;
  followers: number;
  avatar: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("user-profile");
    if (saved) {
      // Avoid cascading render by moving to the next animation frame
      requestAnimationFrame(() => {
        setProfile(JSON.parse(saved));
      });
    }
  }, []);

  if (!profile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAFAFA]">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-20 h-20 bg-gray-200 rounded-full"></div>
          <div className="h-4 w-48 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <div className="bg-white border border-black/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
        
        {/* Header Section - Updated Tailwind class to bg-linear-to-b */}
        <div className="p-12 flex justify-between items-start bg-linear-to-b from-gray-50 to-white">
          <div className="flex flex-col gap-6">
            <div className="w-28 h-28 bg-black rounded-full relative overflow-hidden shadow-xl border-4 border-white">
              <Image 
                src={profile.avatar} 
                alt="Profile" 
                fill 
                className="object-cover"
                unoptimized // GitHub avatars don't need local optimization
              />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-4xl font-black tracking-tighter text-black uppercase">{profile.username}</h1>
                <span className="bg-green-500/10 text-green-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-green-500/20">
                  Verified Talent
                </span>
              </div>
              <p className="text-gray-400 font-bold text-lg tracking-tight">@{profile.github}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/onboarding" className="flex items-center gap-2 px-8 py-3 bg-[#F3F4F6] hover:bg-black hover:text-white rounded-2xl text-sm font-black uppercase tracking-widest transition-all text-black">
              <Edit3 size={16} /> Edit Profile
            </Link>
            <button className="flex items-center gap-2 px-8 py-3 border-2 border-black/5 hover:border-black rounded-2xl text-sm font-black uppercase tracking-widest transition-all">
              <Share2 size={16} /> Share
            </button>
          </div>
        </div>

        <hr className="border-gray-100" />

        <div className="p-12 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h4 className="text-[11px] font-black text-black uppercase tracking-[0.3em]">Developer Insights</h4>
            <div className="space-y-5 text-base">
              <p className="text-gray-400 font-medium">Bio: <span className="text-black font-semibold">{profile.bio || "No bio added."}</span></p>
              <p className="text-gray-400 font-medium">Top Proficiency: <span className="text-black font-black uppercase border-b-2 border-black/10">{profile.topSkill}</span></p>
              <p className="text-gray-400 font-medium">Movement Rank: <span className="text-black font-black uppercase tracking-wider">{profile.rank}</span></p>
            </div>
            
            <div className="flex gap-6 pt-4 text-gray-400">
              <Link href={`https://twitter.com/${profile.twitter}`} target="_blank"><Twitter className="hover:text-black cursor-pointer transition-colors" size={22} /></Link>
              <Link href={`https://github.com/${profile.github}`} target="_blank"><Github className="hover:text-black cursor-pointer transition-colors" size={22} /></Link>
              <Globe className="hover:text-black cursor-pointer transition-colors" size={22} />
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-[11px] font-black text-black uppercase tracking-[0.3em]">Verified Skills</h4>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-black text-white px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg">
                <Code2 size={14} /> {profile.topSkill}
              </div>
              <div className="flex items-center gap-2 bg-white border-2 border-black text-black px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest">
                <Zap size={14} /> Movement
              </div>
            </div>
          </div>
        </div>

        <div className="p-12 bg-black flex justify-around">
          {[
            { label: "Talent Score", value: profile.score, icon: <Award className="text-white mb-2 opacity-50" size={20} /> },
            { label: "Public Repos", value: profile.publicRepos, icon: null },
            { label: "Followers", value: profile.followers, icon: null }
          ].map((stat, i) => (
            <div key={i} className="text-center group cursor-default">
              {stat.icon && <div className="flex justify-center">{stat.icon}</div>}
              <p className="text-4xl font-black text-white mb-1 group-hover:scale-110 transition-transform tracking-tighter">
                {stat.value}
              </p>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}