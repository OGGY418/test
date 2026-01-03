import { ArrowLeft, Share2, ShieldCheck, Globe } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ListingDetail() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <Link href="/" className="flex items-center gap-2 text-muted hover:text-white mb-8 transition-colors">
        <ArrowLeft size={20} /> Back to explore
      </Link>

      <div className="grid grid-cols-3 gap-12">
        <div className="col-span-2">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative w-16 h-16 bg-white rounded-2xl overflow-hidden">
               <Image 
                src="https://jup.ag/svg/jupiter-logo.svg" 
                alt="Jupiter Logo" 
                fill 
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-4xl font-black">Technical Content Writer</h1>
              <p className="text-accent font-bold">Jupiter Exchange</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none space-y-6 text-muted leading-relaxed">
            <section>
              <h3 className="text-white text-xl font-bold mb-2">The Mission</h3>
              {/* Note: I've escaped the apostrophe here */}
              <p>Write a high-quality technical deep-dive into Jupiter&apos;s new Perpetual Exchange. Explain how the LP pool works and the benefits for traders.</p>
            </section>
            <section>
              <h3 className="text-white text-xl font-bold mb-2">Requirements</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Deep understanding of Solana DeFi</li>
                <li>Proven track record of technical writing</li>
                <li>Ability to create high-quality diagrams</li>
              </ul>
            </section>
          </div>
        </div>

        <div className="col-span-1 space-y-6">
          <div className="bg-card border border-border p-6 rounded-2xl">
            <p className="text-muted text-sm font-bold uppercase tracking-widest mb-1">Reward</p>
            <h2 className="text-4xl font-black mb-6">1,200 USDC</h2>
            <button className="w-full bg-accent py-4 rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform">
              Submit Now
            </button>
          </div>
          {/* ... existing sidebar elements */}
        </div>
      </div>
    </div>
  );
}