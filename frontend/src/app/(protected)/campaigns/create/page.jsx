"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import RichTextEditor from '../../../../components/RichTextEditor';
import { createCampaign, generateCampaignCopy } from '../../../../api/client';
import toast from 'react-hot-toast';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function CreateCampaign() {
  const router = useRouter();
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  
  // AI State
  const [aiPrompt, setAiPrompt] = useState('');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!aiPrompt.trim()) return toast.error('Enter a prompt for the AI');
    setGenerating(true);
    toast('Generating campaign. This takes about 5 seconds...', { icon: '⏳' });
    try {
      const res = await generateCampaignCopy({ prompt: aiPrompt });
      setSubject(res.data.subject || '');
      setContent(res.data.content || '');
      toast.success('Campaign generated! You can now review and edit it.');
    } catch {
      toast.error('Failed to generate campaign from AI');
    } finally {
      setGenerating(false);
    }
  };

  const handleCreate = async () => {
    if (!subject.trim()) {
      toast.error('Subject line is required!');
      return;
    }
    
    setLoading(true);
    try {
      await createCampaign({ subject, content });
      toast.success('Campaign successfully saved as Draft!');
      router.push('/campaigns');
    } catch (err) {
      toast.error('Failed to create campaign');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-6">
      
      {/* Left Sidebar: AI Assistant */}
      <div className="w-full lg:w-80 shrink-0">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100 shadow-sm sticky top-6">
          <div className="flex items-center gap-2 mb-4 text-indigo-800 font-bold">
            <Sparkles size={20} />
            <span>AI Campaign Writer</span>
          </div>
          <p className="text-sm text-indigo-900/80 mb-4 font-medium leading-relaxed">
            Tell Llama-3 what kind of email you want to send. It will automatically write the subject line and format a beautiful HTML body!
          </p>
          <textarea 
            rows="4"
            placeholder="e.g. Write a friendly newsletter introducing our new summer collection. Offer a 20% discount code SUMMER20."
            className="w-full text-sm p-3 rounded-lg border-indigo-200 focus:ring-2 focus:ring-indigo-400 outline-none resize-none mb-3 shadow-sm bg-white"
            value={aiPrompt}
            onChange={e => setAiPrompt(e.target.value)}
          />
          <button 
            disabled={generating}
            onClick={handleGenerate}
            className="w-full bg-indigo-600 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 font-medium hover:bg-indigo-700 disabled:opacity-50 transition shadow-sm"
          >
            {generating ? 'Drafting...' : 'Generate Copy'}
            {!generating && <ArrowRight size={16} />}
          </button>
          <p className="text-xs text-indigo-700 mt-4 text-center">
            The AI automatically uses <code>&#123;&#123;name&#125;&#125;</code> tags to personalize it for your recipients!
          </p>
        </div>
      </div>

      {/* Right Side: Manual Editor */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Campaign</h1>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
          <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">Subject Line</label>
          <input 
            type="text" 
            placeholder="Enter a catchy subject line" 
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-6 bg-gray-50"
          />

          <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">Email Content</label>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <RichTextEditor content={content} onChange={setContent} />
          </div>
        </div>
        
        <div className="flex justify-end gap-3">
          <button 
            onClick={() => router.push('/campaigns')}
            className="px-6 py-2.5 rounded-lg border text-gray-700 hover:bg-gray-50 transition font-medium"
          >
            Cancel
          </button>
          <button 
            disabled={loading}
            onClick={handleCreate}
            className="px-6 py-2.5 rounded-lg bg-gray-900 text-white hover:bg-black disabled:opacity-50 transition font-medium shadow-md"
          >
            {loading ? 'Saving...' : 'Save Draft'}
          </button>
        </div>
      </div>

    </div>
  );
}
