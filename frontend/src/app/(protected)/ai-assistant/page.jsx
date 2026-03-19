"use client";
import React, { useState } from 'react';
import { generateEmail } from '../../../api/client';
import toast from 'react-hot-toast';
import { Sparkles, Copy, Check } from 'lucide-react';

const TASKS = [
  {
    value: 'generate_email',
    label: '✍️ Generate Email',
    placeholder: 'e.g. Write a welcome email for new SaaS customers who signed up for a free trial'
  },
  {
    value: 'suggest_subject',
    label: '📌 Suggest Subject Lines',
    placeholder: 'e.g. Monthly product update newsletter with new feature announcements'
  },
  {
    value: 'personalize_email',
    label: '🎯 Personalize Email',
    placeholder: 'Paste your email template + describe the client context'
  },
  {
    value: 'recommend_template',
    label: '📋 Recommend Template',
    placeholder: "e.g. Re-engagement campaign for customers who haven't opened emails in 3 months"
  },
];

export default function AIAssistant() {
  const [task, setTask] = useState('generate_email');
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedTask = TASKS.find(t => t.value === task);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await generateEmail({ prompt, task });
      setResult(res.data);
      toast.success('AI content generated!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Generation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result.result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Copied to clipboard!');
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-indigo-100 p-2 rounded-lg">
          <Sparkles size={24} className="text-indigo-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">AI Email Assistant</h1>
          <p className="text-gray-500 text-sm">Powered by RAG + LLM</p>
        </div>
      </div>

      {/* Task Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
        {TASKS.map(t => (
          <button
            key={t.value}
            onClick={() => setTask(t.value)}
            className={`text-sm py-2 px-3 rounded-lg border font-medium transition
              ${task === t.value
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-400'
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white rounded-xl shadow p-6 mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Describe your request
        </label>
        <textarea
          className="w-full border rounded-lg px-3 py-2 h-32 resize-none
                     focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
          placeholder={selectedTask?.placeholder}
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="mt-3 w-full flex items-center justify-center gap-2
                     bg-indigo-600 text-white py-2.5 rounded-lg font-medium
                     hover:bg-indigo-700 disabled:opacity-60 transition shadow-sm"
        >
          <Sparkles size={16} />
          {loading ? 'Generating with AI...' : 'Generate with AI'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="bg-white flex flex-col rounded-xl shadow overflow-hidden transition-all animate-in fade-in slide-in-from-bottom-4">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <Sparkles size={16} className="text-indigo-600" />
              AI Generated Result
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium px-2 py-1 bg-white border rounded-full text-gray-500">
                {result.sources_used} sources used
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition bg-indigo-50 px-3 py-1.5 rounded-md"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="bg-gray-50 rounded-lg p-5 text-sm text-gray-800 whitespace-pre-wrap font-mono leading-relaxed border border-gray-100">
              {result.result}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
