// m1_hack/test/components/Sidebar.tsx
import { Home, Briefcase, Gift, Award, Users, PlusCircle } from "lucide-react";
import Link from "next/link";

const navItems = [
  { icon: Home, label: "Explore", href: "/" },
  { icon: Briefcase, label: "Bounties", href: "/bounties" },
  { icon: Gift, label: "Grants", href: "/grants" },
  { icon: Award, label: "Projects", href: "/projects" },
  { icon: Users, label: "Directory", href: "/directory" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-border h-screen sticky top-0 bg-sidebar flex flex-col p-6 overflow-y-auto">
      <div className="flex items-center gap-2 mb-10 px-2">
        <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-bold text-white">S</div>
        <span className="text-xl font-bold text-white tracking-tight">Superteam <span className="text-accent">Earn</span></span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <Link key={item.label} href={item.href} className="flex items-center gap-3 p-3 rounded-xl text-muted hover:bg-card hover:text-white transition-all group">
            <item.icon size={20} className="group-hover:text-accent" />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* UPDATED BUTTON: Links to the Hosting Form */}
      <div className="mt-auto pt-6 border-t border-border space-y-4">
        <Link href="/hosting/new">
          <button className="w-full flex items-center gap-2 bg-white text-black font-bold py-3 rounded-xl justify-center hover:bg-gray-200 transition-colors shadow-sm cursor-pointer">
            <PlusCircle size={18} /> List Opportunity
          </button>
        </Link>
      </div>
    </aside>
  );
}