"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Users, LayoutDashboard, Send, Sparkles, LogOut } from 'lucide-react';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';
import Link from 'next/link';

const links = [
  { to: '/dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/campaigns',    label: 'Campaigns',    icon: Send },
  { to: '/recipients',   label: 'Recipients',   icon: Users },
  { to: '/ai-assistant', label: 'AI Assistant', icon: Sparkles },
];

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    router.push('/login');
  };

  if (!mounted) return null;

  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl">
          <Mail size={24} />
          <span>MailFlow</span>
        </Link>

        {user ? (
          <div className="flex gap-4 items-center">
            {links.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                href={to}
                className="flex items-center gap-1 px-3 py-1 rounded-md text-sm font-medium transition text-indigo-100 hover:bg-indigo-600 focus:bg-white focus:text-indigo-700"
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}

            {/* User + Logout */}
            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-indigo-500">
              <span className="text-sm text-indigo-200">{user?.username}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-indigo-200 hover:text-white transition"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-4 items-center">
            <Link href="/login" className="text-sm font-medium text-indigo-100 hover:text-white">Login</Link>
            <Link href="/register" className="text-sm font-medium bg-white text-indigo-700 px-4 py-1.5 rounded-lg hover:bg-indigo-50">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
