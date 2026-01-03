import Image from "next/image";
import { Search, Trophy } from "lucide-react";

const TALENT = [
  { rank: 1, name: "Kash Dhanda", handle: "@kashdhanda", earnings: "45,200", won: 12, avatar: "https://earn.superteam.fun/favicon.ico" },
  { rank: 2, name: "Pratik Dharam", handle: "@pratikd", earnings: "32,100", won: 8, avatar: "https://earn.superteam.fun/favicon.ico" },
  { rank: 3, name: "Abhishek", handle: "@abhi", earnings: "28,500", won: 15, avatar: "https://earn.superteam.fun/favicon.ico" },
];

export default function DirectoryPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col gap-6 mb-12">
        <h1 className="text-4xl font-black italic uppercase tracking-tighter">Talent Directory</h1>
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
          <input placeholder="Search talent..." className="w-full bg-card border border-border rounded-xl py-3 pl-12 focus:border-accent outline-none" />
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-muted text-xs uppercase font-bold tracking-widest">
            <tr>
              <th className="px-6 py-4">Rank</th>
              <th className="px-6 py-4">Talent</th>
              <th className="px-6 py-4 text-right">Bounties Won</th>
              <th className="px-6 py-4 text-right">Total Earnings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {TALENT.map((user) => (
              <tr key={user.rank} className="hover:bg-white/[0.02] transition-colors cursor-pointer group">
                <td className="px-6 py-5 font-bold text-muted">#{user.rank}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent rounded-full relative overflow-hidden">
                      <Image src={user.avatar} alt={user.name} fill />
                    </div>
                    <div>
                      <p className="font-bold text-white group-hover:text-accent transition-colors">{user.name}</p>
                      <p className="text-muted text-xs">{user.handle}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-right font-medium">{user.won}</td>
                <td className="px-6 py-5 text-right">
                  <p className="font-black text-white">${user.earnings}</p>
                  <p className="text-[10px] text-accent font-bold uppercase">USDC</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}