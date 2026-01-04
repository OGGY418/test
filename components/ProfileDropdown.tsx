'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePrivy } from '@privy-io/react-auth';
import { ChevronDown, User, Edit, LogOut, Bookmark, Bell, HelpCircle } from 'lucide-react';

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { logout, user } = usePrivy();

  const emailPrefix = user?.email?.address?.split('@')[0] || "User";

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-[#F3F4F6] px-3 py-1.5 rounded-full hover:bg-gray-200 transition-all"
      >
        <div className="w-8 h-8 bg-[#86B17D] rounded-full flex items-center justify-center text-white font-bold">
          {emailPrefix[0].toUpperCase()}
        </div>
        <span className="text-sm font-bold text-gray-700">{emailPrefix}</span>
        <ChevronDown size={16} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-2xl py-3 z-[100]">
          <div className="px-2 space-y-1">
            <Link href="/profile/me" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors font-medium">
              <User size={18} /> Profile
            </Link>
            <Link href="/profile/edit" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors font-medium">
              <Edit size={18} /> Edit Profile
            </Link>
          </div>

          <div className="my-2 border-t border-gray-50" />

          <div className="px-2 space-y-1">
            <Link href="#" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <span className="text-sm">Email Preferences</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <Bookmark size={18} /> Bookmarks
            </Link>
            <Link href="#" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <Bell size={18} /> Telegram Alerts
            </Link>
            <Link href="#" className="flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <HelpCircle size={18} /> Get Help
            </Link>
          </div>

          <div className="my-2 border-t border-gray-50" />

          <div className="px-2">
            <button 
              onClick={() => logout()}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-bold"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}