'use client';

import { useEffect, useState } from "react";
import Image from "next/image"; // Now used correctly

interface Talent {
  avatar: string;
  username: string;
  github: string;
  rank: string;
  score: number;
}

export default function DirectoryPage() {
  const [talents, setTalents] = useState<Talent[]>([]);

  useEffect(() => {
    const myProfile = localStorage.getItem("user-profile");
    if (myProfile) {
      requestAnimationFrame(() => {
        setTalents([JSON.parse(myProfile) as Talent]);
      });
    }
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-12">Verified Talent</h1>
      
      <div className="bg-white border border-black/5 rounded-[2.5rem] overflow-hidden shadow-xl">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase font-black tracking-[0.2em]">
            <tr>
              <th className="px-8 py-5">Talent</th>
              <th className="px-8 py-5">Rank</th>
              <th className="px-8 py-5 text-right">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {talents.map((user, i) => (
              <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <Image 
                            src={user.avatar} 
                            alt={user.username} 
                            fill 
                            className="object-cover" 
                            unoptimized 
                        />
                    </div>
                    <div>
                      <p className="font-black uppercase text-sm">{user.username}</p>
                      <p className="text-gray-400 text-xs font-bold">@{user.github}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                   <span className="bg-black text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                    {user.rank}
                  </span>
                </td>
                <td className="px-8 py-6 text-right font-black text-xl italic tracking-tighter">
                  {user.score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}