"use client";
import React, { useEffect, useState } from 'react';
import useAuthStore from '../../../store/authStore';
import { getStats } from '../../../api/client';
import { Send, Users, FileText, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const user = useAuthStore(state => state.user);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats()
      .then(res => setStats(res.data))
      .catch(() => toast.error("Failed to load dashboard metrics"));
  }, []);

  const cards = [
    { label: 'Total Campaigns', value: stats?.total_campaigns || 0, icon: <Activity size={24} className="text-indigo-600" />, bg: 'bg-indigo-50' },
    { label: 'Total Recipients', value: stats?.total_recipients || 0, icon: <Users size={24} className="text-emerald-600" />, bg: 'bg-emerald-50' },
    { label: 'Sent Campaigns', value: stats?.sent_campaigns || 0, icon: <Send size={24} className="text-blue-600" />, bg: 'bg-blue-50' },
    { label: 'Draft Campaigns', value: stats?.draft_campaigns || 0, icon: <FileText size={24} className="text-amber-600" />, bg: 'bg-amber-50' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back, <span className="font-semibold text-gray-700">{user?.username}</span>! Here is your performance overview.</p>
      </div>

      {!stats ? (
        <div className="flex animate-pulse gap-6">
           <div className="h-32 bg-gray-200 rounded-xl w-1/4"></div>
           <div className="h-32 bg-gray-200 rounded-xl w-1/4"></div>
           <div className="h-32 bg-gray-200 rounded-xl w-1/4"></div>
           <div className="h-32 bg-gray-200 rounded-xl w-1/4"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition">
              <div className={`p-4 rounded-xl ${stat.bg}`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <h2 className="text-xl font-bold text-gray-800 mt-12 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <a href="/campaigns/create" className="bg-indigo-600 outline-none text-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-1">
          <div className="bg-white/20 p-3 rounded-full"><Send size={24} /></div>
          <span className="font-semibold">Launch New Campaign</span>
        </a>
        <a href="/recipients" className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-lg transition flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-1 group">
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-full group-hover:scale-110 transition"><Users size={24} /></div>
          <span className="font-semibold text-gray-800">Add Recipients</span>
        </a>
        <a href="/ai-assistant" className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-lg transition flex flex-col items-center justify-center text-center gap-3 hover:-translate-y-1 group">
          <div className="bg-purple-50 text-purple-600 p-3 rounded-full group-hover:scale-110 transition"><Activity size={24} /></div>
          <span className="font-semibold text-gray-800">AI Subject Assistant</span>
        </a>
      </div>
    </div>
  );
}
