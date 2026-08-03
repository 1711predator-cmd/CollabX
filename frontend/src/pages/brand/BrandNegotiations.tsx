import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import {
  MessageSquare,
  Send,
  CheckCircle2,
  IndianRupee,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

export const BrandNegotiations: React.FC = () => {
  const { negotiations, addCounterOffer, finalizeAgreement } = useApp();
  const { user } = useAuth();

  const [selectedNegId, setSelectedNegId] = useState<string>(negotiations[0]?.id || '');
  const [counterPrice, setCounterPrice] = useState<number>(2400);
  const [counterNotes, setCounterNotes] = useState<string>('');

  const currentNeg = negotiations.find((n) => n.id === selectedNegId) || negotiations[0];

  const handleSendCounter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentNeg) return;

    addCounterOffer(currentNeg.id, {
      senderId: user?.id || 'brand-1',
      senderRole: 'brand',
      senderName: (user as any)?.companyName || 'TechFlow Innovations',
      senderAvatar: (user as any)?.logo || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200',
      proposedPrice: counterPrice,
      deliverablesSummary: 'Brand Revised Package Offer',
      notes: counterNotes || `We accept the deliverable details and counter at ₹${counterPrice.toLocaleString('en-IN')}.`,
      status: 'countered',
    });

    setCounterNotes('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Negotiation Chat & Counter-Offers</h1>
        <p className="text-xs text-slate-500">
          Real-time deal room to negotiate pricing, deliverable specs, and finalize agreements
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[500px] lg:h-[720px]">
        {/* Left Negotiation List */}
        <Card className="p-4 border-slate-200/90 flex flex-col space-y-3 overflow-y-auto max-h-[260px] lg:max-h-none">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">Active Deal Rooms</h3>
          {negotiations.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-8">No negotiations active</p>
          ) : (
            negotiations.map((neg) => {
              const isSelected = neg.id === selectedNegId;
              return (
                <div
                  key={neg.id}
                  onClick={() => setSelectedNegId(neg.id)}
                  className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-pink-50/70 border-[#EC4899] shadow-2xs'
                      : 'bg-white border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <img
                      src={neg.creatorAvatar}
                      alt={neg.creatorName}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{neg.creatorName}</h4>
                      <p className="text-[11px] text-slate-500 truncate">{neg.campaignTitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 text-xs">
                    <Badge variant={neg.status === 'agreed' ? 'emerald' : 'purple'}>{neg.status}</Badge>
                    <span className="font-extrabold text-slate-900">₹{neg.currentPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              );
            })
          )}
        </Card>

        {/* Right Deal Chat Interface */}
        <Card className="lg:col-span-2 p-0 border-slate-200/90 flex flex-col overflow-hidden">
          {currentNeg ? (
            <>
              {/* Top Chat Header */}
              <div className="p-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={currentNeg.creatorAvatar}
                    alt={currentNeg.creatorName}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{currentNeg.creatorName}</h3>
                    <p className="text-xs text-slate-500">Deal for: {currentNeg.campaignTitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-semibold">Current Offer</span>
                    <span className="text-base font-black text-slate-900">₹{currentNeg.currentPrice.toLocaleString('en-IN')}</span>
                  </div>

                  {currentNeg.status !== 'agreed' && (
                    <button
                      onClick={() => finalizeAgreement(currentNeg.id)}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Accept & Confirm Deal
                    </button>
                  )}
                </div>
              </div>

              {/* Message History Feed */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#F8FAFC]">
                {currentNeg.offers.map((msg) => {
                  const isBrand = msg.senderRole === 'brand';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isBrand ? 'items-end' : 'items-start'} max-w-xl ${
                        isBrand ? 'ml-auto' : 'mr-auto'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold text-slate-500">{msg.senderName}</span>
                        <span className="text-[9px] text-slate-400">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      <div
                        className={`p-4 rounded-2xl shadow-2xs border text-xs space-y-2 ${
                          isBrand
                            ? 'bg-[#EC4899] text-white border-pink-500'
                            : 'bg-white text-slate-800 border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold border-b pb-1.5 border-white/20">
                          <span>Proposed Budget</span>
                          <span className="text-sm font-black">₹{msg.proposedPrice.toLocaleString('en-IN')}</span>
                        </div>
                        <p className="leading-relaxed">{msg.notes}</p>
                      </div>
                    </div>
                  );
                })}

                {currentNeg.status === 'agreed' && (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-center text-xs font-bold flex items-center justify-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    Agreement finalized at ₹{currentNeg.agreedPrice?.toLocaleString('en-IN')}! Active collaboration created.
                  </div>
                )}
              </div>

              {/* Bottom Send Counter Offer Bar */}
              {currentNeg.status !== 'agreed' && (
                <form onSubmit={handleSendCounter} className="p-4 bg-white border-t border-slate-200 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-44">
                      <label className="text-[10px] font-bold text-slate-400 block mb-1">Counter Price (₹)</label>
                      <input
                        type="number"
                        value={counterPrice}
                        onChange={(e) => setCounterPrice(Number(e.target.value))}
                        className="w-full text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900"
                        required
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-slate-400 block mb-1">Counter Notes & Deliverable Scope</label>
                      <input
                        type="text"
                        placeholder="Explain counter reasoning or deliverable details..."
                        value={counterNotes}
                        onChange={(e) => setCounterNotes(e.target.value)}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-5 px-5 py-2.5 bg-[#EC4899] hover:bg-pink-600 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" /> Send Counter
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <p className="text-xs text-slate-400 p-10 text-center">Select a negotiation to open chat</p>
          )}
        </Card>
      </div>
    </div>
  );
};
