"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCampaigns, getRecipients, sendCampaign, getDeliveries } from '../../../api/client';
import toast from 'react-hot-toast';

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [recipients, setRecipients] = useState([]);
  const [loading, setLoading] = useState(true);

  // State for Send Modal
  const [activeModalCampaign, setActiveModalCampaign] = useState(null);
  const [selectedRecipientIds, setSelectedRecipientIds] = useState(new Set());
  const [sending, setSending] = useState(false);

  // State for Ledger Modal
  const [ledgerCampaign, setLedgerCampaign] = useState(null);
  const [deliveries, setDeliveries] = useState([]);
  const [loadingDeliveries, setLoadingDeliveries] = useState(false);

  useEffect(() => {
    Promise.all([getCampaigns(), getRecipients()])
      .then(([campRes, recRes]) => {
        setCampaigns(campRes.data);
        setRecipients(recRes.data);
      })
      .catch(() => toast.error('Failed to load data'))
      .finally(() => setLoading(false));
  }, []);

  const handleOpenModal = (campaign) => {
    setActiveModalCampaign(campaign);
    setSelectedRecipientIds(new Set()); // reset selection
  };

  const toggleRecipient = (id) => {
    const newSelection = new Set(selectedRecipientIds);
    if (newSelection.has(id)) newSelection.delete(id);
    else newSelection.add(id);
    setSelectedRecipientIds(newSelection);
  };

  const toggleAll = () => {
    if (selectedRecipientIds.size > 0) {
      setSelectedRecipientIds(new Set());
    } else {
      const subscribedIds = recipients.filter(r => r.is_subscribed !== false).map(r => r.id);
      setSelectedRecipientIds(new Set(subscribedIds));
    }
  };

  const handleSend = async () => {
    if (selectedRecipientIds.size === 0) {
      return toast.error("Please select at least one recipient");
    }
    setSending(true);
    try {
      await sendCampaign(activeModalCampaign.id, {
        recipient_ids: Array.from(selectedRecipientIds)
      });
      // Update UI locally
      setCampaigns(campaigns.map(c =>
        c.id === activeModalCampaign.id ? { ...c, status: 'sending' } : c
      ));
      toast.success('Campaign queued for background delivery!');
      setActiveModalCampaign(null);
    } catch {
      toast.error('Failed to dispatch campaign');
    } finally {
      setSending(false);
    }
  };

  const openLedger = async (campaign) => {
    setLedgerCampaign(campaign);
    setLoadingDeliveries(true);
    try {
      const res = await getDeliveries(campaign.id);
      setDeliveries(res.data);
    } catch {
      toast.error('Failed to load delivery ledger');
    } finally {
      setLoadingDeliveries(false);
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Campaigns</h1>
        <Link href="/campaigns/create" className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition font-medium shadow-sm">
          Create Campaign
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : campaigns.length === 0 ? (
        <div className="bg-white p-10 rounded-xl shadow-sm text-center border border-gray-100">
          <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📧</span>
          </div>
          <h2 className="text-lg font-semibold text-gray-800 mb-1">No campaigns yet</h2>
          <p className="text-gray-500 mb-6">Create your first highly engaging email campaign to get started!</p>
          <Link href="/campaigns/create" className="text-indigo-600 font-medium hover:underline">
            + Start Creating
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {campaigns.map(c => (
            <div key={c.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:shadow-md transition">
              <div>
                <h3 className="font-semibold text-gray-800 text-lg">{c.subject}</h3>
                <p className="text-sm text-gray-400 mt-1">Created: {new Date(c.created_at).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wide
                  ${c.status === 'draft' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                    c.status === 'sending' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                      'bg-emerald-100 text-emerald-700 border border-emerald-200'}`}>
                  {c.status}
                </span>

                {c.status === 'draft' && (
                  <button
                    onClick={() => handleOpenModal(c)}
                    className="text-sm bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-lg hover:bg-indigo-100 transition font-medium border border-indigo-100"
                  >
                    Send Now
                  </button>
                )}
                {c.status !== 'draft' && (
                  <button
                    onClick={() => openLedger(c)}
                    className="text-sm bg-gray-50 text-gray-700 px-4 py-1.5 rounded-lg hover:bg-gray-100 transition font-medium border"
                  >
                    View Report
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recipient Selection Modal */}
      {activeModalCampaign && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 border-b flex justify-between items-center bg-gray-50">
              <div>
                <h3 className="text-lg font-bold text-gray-800">Dispatch Campaign</h3>
                <p className="text-xs text-gray-500 mt-0.5">Select recipients for: <span className="font-semibold text-gray-700">"{activeModalCampaign.subject}"</span></p>
              </div>
              <button
                onClick={() => setActiveModalCampaign(null)}
                className="text-gray-400 hover:text-gray-800 p-1"
              >✕</button>
            </div>

            <div className="p-2 border-b bg-gray-50/50 flex items-center px-6">
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer w-full py-2 font-medium">
                <input
                  type="checkbox"
                  checked={selectedRecipientIds.size > 0 && selectedRecipientIds.size === recipients.filter(r => r.is_subscribed !== false).length}
                  onChange={toggleAll}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                Select All Opt-in Contacts
              </label>
            </div>

            <div className="overflow-y-auto p-2 flex-1 min-h-[200px] max-h-[400px]">
              {recipients.length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-sm">
                  You have no recipients in your address book.
                  <br /> Please add them in the Recipients tab first!
                </div>
              ) : (
                recipients.map(r => (
                  <label key={r.id} className={`flex items-center gap-3 p-2 rounded-lg transition ${r.is_subscribed === false ? 'opacity-50 cursor-not-allowed bg-gray-50' : 'hover:bg-indigo-50/50 cursor-pointer'}`}>
                    <input
                      type="checkbox"
                      disabled={r.is_subscribed === false}
                      checked={selectedRecipientIds.has(r.id)}
                      onChange={() => toggleRecipient(r.id)}
                      className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 disabled:opacity-50"
                    />
                    <div className="flex-1">
                      <p className={`text-sm font-semibold ${r.is_subscribed === false ? 'text-gray-500 strike-through' : 'text-gray-800'}`}>{r.name || 'Anonymous'}</p>
                      <p className="text-xs text-gray-500">{r.email}</p>
                    </div>
                    {r.is_subscribed === false && (
                       <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-700">Opted Out</span>
                    )}
                  </label>
                ))
              )}
            </div>

            <div className="p-5 border-t bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => setActiveModalCampaign(null)}
                className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSend}
                disabled={sending || selectedRecipientIds.size === 0}
                className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-sm"
              >
                {sending ? 'Dispatching...' : `Send to ${selectedRecipientIds.size}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEDGER MODAL */}
      {ledgerCampaign && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="p-5 border-b flex justify-between items-center bg-white z-10">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Delivery Report</h3>
                <p className="text-sm text-gray-500 mt-1">Status ledger for: <span className="font-semibold text-gray-700">"{ledgerCampaign.subject}"</span></p>
              </div>
              <button 
                onClick={() => setLedgerCampaign(null)}
                className="text-gray-400 hover:text-gray-800 p-2 rounded-lg hover:bg-gray-100 transition"
              >✕</button>
            </div>
            
            <div className="overflow-y-auto p-0 flex-1 bg-gray-50/30">
              {loadingDeliveries ? (
                <div className="p-10 text-center text-gray-500 flex flex-col items-center">
                  <span className="text-2xl mb-2">📊</span>
                  Loading delivery ledger...
                </div>
              ) : deliveries.length === 0 ? (
                <div className="p-10 text-center text-gray-500">
                  No deliveries logged for this campaign.
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {deliveries.map(d => (
                    <div key={d.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
                      <div>
                        <p className="font-medium text-gray-800 text-sm">{d.recipient_name || 'Anonymous'}</p>
                        <p className="text-xs text-gray-500">{d.recipient_email}</p>
                        {d.error_message && (
                          <p className="text-xs text-red-500 mt-1 max-w-md truncate" title={d.error_message}>
                            Error: {d.error_message}
                          </p>
                        )}
                      </div>
                      <div>
                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border
                          ${d.status === 'sent' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            d.status === 'failed' ? 'bg-red-50 text-red-700 border-red-200' :
                            'bg-amber-50 text-amber-700 border-amber-200'}`}>
                          {d.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}
