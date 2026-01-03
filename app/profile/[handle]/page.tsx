import { Twitter, Github, Linkedin, Globe, Edit3, Share2, Plus } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <div className="bg-white border border-black/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
        
        {/* Header Section */}
        <div className="p-12 flex justify-between items-start bg-gradient-to-b from-gray-50 to-white">
          <div className="flex flex-col gap-6">
            <div className="w-28 h-28 bg-brand-black rounded-full flex items-center justify-center text-5xl font-black text-white shadow-xl">
              A
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tighter text-brand-black uppercase">Adithya Akula</h1>
              <p className="text-gray-400 font-bold text-lg tracking-tight">@oggy</p>
            </div>
          </div>
          <div className="flex gap-4">
             <button className="flex items-center gap-2 px-8 py-3 bg-[#F3F4F6] hover:bg-black hover:text-white rounded-2xl text-sm font-black uppercase tracking-widest transition-all text-black">
               <Edit3 size={16} /> Edit Profile
             </button>
             <button className="flex items-center gap-2 px-8 py-3 border-2 border-black/5 hover:border-black rounded-2xl text-sm font-black uppercase tracking-widest transition-all">
               <Share2 size={16} /> Share
             </button>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Info Grid - High Contrast */}
        <div className="p-12 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h4 className="text-[11px] font-black text-brand-black uppercase tracking-[0.3em]">Details</h4>
            <div className="space-y-5 text-base">
               <p className="text-gray-400 font-medium">Looking for <span className="text-brand-black font-black border-b-2 border-black/10">Internship Opportunities</span></p>
               <p className="text-gray-400 font-medium">Works at <span className="text-brand-black font-black uppercase">N/A</span></p>
               <p className="text-gray-400 font-medium">Based in <span className="text-brand-black font-black uppercase tracking-wider">India</span></p>
            </div>
            
            {/* Social Icons from Screenshot 2 */}
            <div className="flex gap-6 pt-4 text-gray-400">
               <Twitter className="hover:text-black cursor-pointer transition-colors" size={22} />
               <Linkedin className="hover:text-black cursor-pointer transition-colors" size={22} />
               <Github className="hover:text-black cursor-pointer transition-colors" size={22} />
               <Globe className="hover:text-black cursor-pointer transition-colors" size={22} />
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-[11px] font-black text-brand-black uppercase tracking-[0.3em]">Skills</h4>
            <div className="space-y-6">
               <div>
                  <p className="text-[10px] font-black text-gray-300 uppercase mb-3 tracking-widest">Frontend</p>
                  <span className="bg-brand-black text-white px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg">React</span>
               </div>
               <div>
                  <p className="text-[10px] font-black text-gray-300 uppercase mb-3 tracking-widest">Backend</p>
                  <span className="bg-white border-2 border-brand-black text-brand-black px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest">Javascript</span>
               </div>
            </div>
          </div>
        </div>

        {/* Stats Section - Deep Black Footer */}
        <div className="p-12 bg-brand-black flex justify-around">
          {[
            { label: "Earned", value: "$0" },
            { label: "Submissions", value: "9" },
            { label: "Won", value: "0" }
          ].map((stat, i) => (
            <div key={i} className="text-center group cursor-default">
              <p className="text-4xl font-black text-white mb-1 group-hover:scale-110 transition-transform tracking-tighter">{stat.value}</p>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Proof of Work Footer Area */}
      <div className="mt-12 flex justify-between items-center border-t border-black/5 pt-8">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-black uppercase tracking-tighter">Proof of Work</h2>
          <button className="text-[10px] font-black text-gray-400 hover:text-black flex items-center gap-1 uppercase tracking-widest">
            <Plus size={12}/> Add
          </button>
        </div>
        <div className="flex gap-8">
          <button className="text-sm font-black border-b-2 border-black pb-1 uppercase tracking-tighter">Activity Feed</button>
          <button className="text-sm font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-tighter">Personal Projects</button>
        </div>
      </div>
    </div>
  );
}