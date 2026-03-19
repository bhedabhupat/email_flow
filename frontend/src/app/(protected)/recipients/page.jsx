"use client";
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getRecipients, createRecipient, deleteRecipient } from '../../../api/client';
import { Trash2, UserPlus, Mail } from 'lucide-react';

export default function Recipients() {
  const [recipients, setRecipients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', is_subscribed: true });
  const [submitting, setSubmitting] = useState(false);

  const fetchRecipients = () => {
    getRecipients()
      .then(res => setRecipients(res.data))
      .catch(() => toast.error('Failed to load recipients'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRecipients();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createRecipient(form);
      toast.success('Recipient added!');
      setForm({ name: '', email: '', is_subscribed: true });
      fetchRecipients();
    } catch {
      toast.error('Failed to add recipient');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this recipient?')) return;
    try {
      await deleteRecipient(id);
      toast.success('Recipient deleted');
      setRecipients(recipients.filter(r => r.id !== id));
    } catch {
      toast.error('Failed to delete recipient');
    }
  };

  return (
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
      {/* Left side: List */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Recipients</h1>

        {loading ? (
          <p className="text-gray-500">Loading directory...</p>
        ) : recipients.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow-sm text-center border border-gray-100">
            <Mail className="mx-auto text-indigo-300 mb-3" size={32} />
            <h2 className="text-lg font-semibold text-gray-800">Your address book is empty</h2>
            <p className="text-gray-500 text-sm">Add your first recipient on the right!</p>
          </div>
        ) : (
          <div className="bg-white shadow-sm rounded-xl border border-gray-100 divide-y overflow-hidden max-h-[600px] overflow-y-auto">
            {recipients.map(r => (
              <div key={r.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
                <div className="flex items-center gap-3">
                  <div className="bg-indigo-100 text-indigo-700 w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    {(r.name || r.email).charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{r.name || 'Unnamed Contact'}</p>
                    <p className="text-sm text-gray-500">{r.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full font-bold ${r.is_subscribed ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {r.is_subscribed ? 'Subscribed' : 'Opted Out'}
                  </span>
                  <button
                    onClick={() => handleDelete(r.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                    title="Delete Recipient"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right side: Form */}
      <div className="w-full md:w-80 shrink-0">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sticky top-6">
          <div className="flex items-center gap-2 mb-4 font-semibold text-gray-800">
            <UserPlus size={18} className="text-indigo-600" />
            Add New Contact
          </div>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full mt-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 outline-none"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Email *</label>
              <input
                type="email"
                required
                placeholder="john@example.com"
                className="w-full mt-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 outline-none"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_subscribed}
                onChange={e => setForm({ ...form, is_subscribed: e.target.checked })}
                className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
              />
              Opt-in to marketing emails
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-indigo-600 text-white font-medium py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition mt-2"
            >
              {submitting ? 'Adding...' : 'Save Recipient'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
