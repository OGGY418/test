import { Timer, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface BountyProps {
  data: {
    id: string;
    title: string;
    company: string;
    reward: string;
    category: string;
    deadline: string;
    logo: string;
  }
}

export default function BountyCard({ data }: BountyProps) {
  return (
    <Link href={`/listing/${data.id}`}>
      <div className="group bg-card border border-border p-5 rounded-2xl hover:border-accent/40 hover:bg-card-hover transition-all cursor-pointer">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14 bg-black border border-border rounded-xl flex items-center justify-center overflow-hidden">
              <Image 
                src={data.logo} 
                alt={`${data.company} logo`} 
                width={56} 
                height={56} 
                className="object-cover" 
              />
            </div>
            <div>
              <h3 className="font-bold text-white text-lg leading-tight group-hover:text-accent transition-colors">{data.title}</h3>
              <p className="text-muted text-sm mt-1">{data.company} • {data.category}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-black text-white">${data.reward}</p>
            <p className="text-[10px] text-accent uppercase font-black tracking-tighter">USDC</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-4">
          <div className="flex items-center gap-1.5 text-orange-400 text-xs font-bold bg-orange-400/5 px-2 py-1 rounded">
            <Timer size={14} />
            <span>{data.deadline} left</span>
          </div>
          <div className="flex items-center gap-1 text-muted group-hover:text-white transition-colors text-xs font-medium">
            Details <ArrowUpRight size={14} />
          </div>
        </div>
      </div>
    </Link>
  );
}