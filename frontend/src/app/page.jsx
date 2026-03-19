"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Sparkles, Zap, Activity, Mail, CheckCircle, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 font-sans selection:bg-indigo-200 selection:text-indigo-900 relative overflow-hidden">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-0 inset-x-0 h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-gradient-to-br from-indigo-200/40 to-purple-200/40 rounded-full blur-3xl opacity-60 mix-blend-multiply"></div>
        <div className="absolute top-[10%] -left-[10%] w-[40%] h-[40%] bg-gradient-to-tr from-blue-200/40 to-cyan-200/40 rounded-full blur-3xl opacity-60 mix-blend-multiply"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-10 border-b border-gray-200/50 bg-white/60 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xl font-black tracking-tight text-gray-900">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-indigo-600/20 shadow-lg">
              <Mail size={16} strokeWidth={3} />
            </div>
            MailFlow<span className="text-indigo-600">.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold text-gray-600 hover:text-gray-900 transition">
              Sign In
            </Link>
            <Link href="/dashboard" className="text-sm font-bold bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-600/20 transition-all active:scale-95 flex items-center gap-2">
              Dashboard <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-32">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold tracking-wide uppercase mb-6">
            <Sparkles size={14} className="text-indigo-500" />
            Llama-3 Integration Live
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-8 leading-[1.1]">
            Send Smarter.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">Not Harder.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            An enterprise-scale email dispatcher engineered with a massive Celery Fan-out architecture and intelligent RAG-driven copywriting directly in your drafted timeline.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/login" className="h-14 px-8 bg-gray-900 text-white rounded-full font-bold text-lg flex items-center gap-3 hover:scale-105 hover:bg-indigo-600 hover:shadow-xl hover:shadow-indigo-600/30 transition-all duration-300">
              Start Sending Free
              <ArrowRight size={20} />
            </Link>
            <Link href="/campaigns" className="h-14 px-8 bg-white border border-gray-200 text-gray-800 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-gray-50 hover:border-gray-300 transition-all">
              Live Demo
            </Link>
          </div>
        </div>

        {/* Feature Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          
          {/* Card 1: AI */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100 rounded-full blur-3xl -mr-20 -mt-20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 border border-purple-200">
              <Sparkles size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3 relative z-10">Llama-3 Draft Engine</h3>
            <p className="text-gray-600 leading-relaxed relative z-10 max-w-md">
              Writer's block is dead. Type a 5-word prompt and instantly stream back highly converting HTML marketing emails and smart subject lines directly into your rich text editor.
            </p>
          </div>

          {/* Card 2: Celery */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default group overflow-hidden relative">
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-100 rounded-full blur-3xl -mr-10 -mb-10 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 border border-emerald-200">
              <Zap size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3 relative z-10">Fan-out Concurrency</h3>
            <p className="text-gray-600 leading-relaxed relative z-10">
              Break past UI limits. Fragment a single 10,000-user campaign into parallel micro-queues instantly.
            </p>
          </div>

          {/* Card 3: Ledgers */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default group overflow-hidden relative">
            <div className="absolute top-0 left-0 w-48 h-48 bg-blue-100 rounded-full blur-3xl -ml-10 -mt-10 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-200">
              <Activity size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3 relative z-10">Micro-Ledgers</h3>
            <p className="text-gray-600 leading-relaxed relative z-10">
              Don't guess if emails sent. Verify individual SMTP bounces per-user on beautiful interactive tables.
            </p>
          </div>

          {/* Card 4: Trust */}
          <div className="md:col-span-2 bg-gray-900 rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-default relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black z-0"></div>
            <div className="w-12 h-12 bg-gray-800 text-gray-300 rounded-2xl flex items-center justify-center mb-6 border border-gray-700 relative z-10">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 relative z-10">Built for Enterprise Reliability</h3>
            <p className="text-gray-400 leading-relaxed relative z-10 max-w-md">
              Secure JSON Web Token authentication, automated React Route protection, and Opt-out Subscriber modeling standard. Your data never leaks.
            </p>
            <div className="relative z-10 mt-6 flex items-center gap-4">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                   <img key={i} className="w-10 h-10 rounded-full border-2 border-gray-900 grayscale opacity-80" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                 ))}
               </div>
               <span className="text-gray-400 text-sm font-medium">Trusted by independent developers.</span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-32 pt-8 border-t border-gray-200/50 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm font-medium">
          <p>© 2026 MailFlow Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900 transition hover:underline">Documentation</a>
            <a href="#" className="hover:text-gray-900 transition hover:underline">Privacy</a>
            <a href="#" className="hover:text-gray-900 transition hover:underline">Terms of Service</a>
          </div>
        </div>

      </main>
    </div>
  );
}
