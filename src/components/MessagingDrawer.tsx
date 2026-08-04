import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Send, 
  DollarSign, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Lock,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const MessagingDrawer: React.FC = () => {
  const { 
    isMessagingOpen, 
    setIsMessagingOpen, 
    chatThreads, 
    activeChatThreadId, 
    setActiveChatThreadId, 
    sendMessage, 
    respondToOffer,
    currentUser,
    items,
    setOpenEscrowModalForItem
  } = useApp();

  const [messageInput, setMessageInput] = useState('');
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [offerAmount, setOfferAmount] = useState<number>(1200);
  const [offerLocation, setOfferLocation] = useState('Police Station Lobby - 3rd Street');
  const [offerPickupTime, setOfferPickupTime] = useState('Today at 5:30 PM');

  if (!isMessagingOpen) return null;

  const activeThread = chatThreads.find(t => t.id === activeChatThreadId) || chatThreads[0];
  const item = activeThread ? items.find(i => i.id === activeThread.itemId) : null;

  const handleSendTextMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeThread) return;

    sendMessage(activeThread.id, messageInput.trim());
    setMessageInput('');
  };

  const handleSendOfferProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread) return;

    sendMessage(
      activeThread.id, 
      `Proposed formal offer of $${offerAmount} with pickup at ${offerLocation} (${offerPickupTime})`,
      {
        id: 'off_' + Date.now(),
        itemId: activeThread.itemId,
        amount: offerAmount,
        proposedLocation: offerLocation,
        proposedPickupDate: offerPickupTime,
        status: 'pending'
      }
    );

    setShowOfferForm(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-end">
        
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25 }}
          className="relative w-full max-w-2xl h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="p-4 px-6 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <MessageSquare className="w-5 h-5 text-cyan-400" />
              <div>
                <h3 className="text-base font-extrabold text-slate-100">Local Negotiations & Messages</h3>
                <p className="text-xs text-slate-400">Real-time buyer-seller negotiation</p>
              </div>
            </div>

            <button
              onClick={() => setIsMessagingOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Body Split: Threads sidebar (desktop/tablet) & active chat */}
          <div className="flex-1 flex overflow-hidden">
            
            {/* Chat Threads Sidebar */}
            <div className="w-1/3 border-r border-slate-800/80 bg-slate-950/40 overflow-y-auto hidden sm:block">
              <div className="p-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                Conversations
              </div>
              {chatThreads.map(thread => (
                <button
                  key={thread.id}
                  onClick={() => setActiveChatThreadId(thread.id)}
                  className={`w-full p-3 text-left border-b border-slate-800/60 transition-colors flex items-center space-x-3 ${
                    thread.id === activeThread?.id ? 'bg-slate-800/80' : 'hover:bg-slate-900'
                  }`}
                >
                  <img src={thread.itemImage} alt={thread.itemTitle} referrerPolicy="no-referrer" className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-bold text-slate-200 truncate">{thread.otherUser.name}</h5>
                    <p className="text-[11px] text-slate-400 truncate">{thread.lastMessage}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Thread Chat Area */}
            {activeThread ? (
              <div className="flex-1 flex flex-col bg-slate-900/60">
                
                {/* Active Item Context Header */}
                <div className="p-3.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={activeThread.itemImage} alt={activeThread.itemTitle} referrerPolicy="no-referrer" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-100 truncate max-w-xs">{activeThread.itemTitle}</h4>
                      <p className="text-[11px] text-amber-400 font-semibold">Listing Price: ${activeThread.itemPrice}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowOfferForm(!showOfferForm)}
                    className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md shadow-amber-500/20"
                  >
                    Propose Offer
                  </button>
                </div>

                {/* Offer Proposal Form Drawer overlay inside chat */}
                {showOfferForm && (
                  <form onSubmit={handleSendOfferProposal} className="p-4 bg-slate-950 border-b border-amber-500/30 space-y-3">
                    <div className="flex justify-between items-center text-xs font-bold text-amber-400">
                      <span>Propose Offer / Meetup Terms</span>
                      <button type="button" onClick={() => setShowOfferForm(false)}>
                        <X className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] text-slate-400 font-semibold uppercase">Offer Price ($)</label>
                        <input
                          type="number"
                          value={offerAmount}
                          onChange={(e) => setOfferAmount(Number(e.target.value))}
                          className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-bold font-mono text-amber-400"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 font-semibold uppercase">Pickup Time</label>
                        <input
                          type="text"
                          value={offerPickupTime}
                          onChange={(e) => setOfferPickupTime(e.target.value)}
                          className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-400 font-semibold uppercase">Safe Exchange Zone</label>
                      <input
                        type="text"
                        value={offerLocation}
                        onChange={(e) => setOfferLocation(e.target.value)}
                        className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs rounded-xl"
                    >
                      Send Offer Proposal
                    </button>
                  </form>
                )}

                {/* Chat Messages Feed */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                  {activeThread.messages.map(msg => {
                    const isMe = msg.senderId === currentUser.id;
                    return (
                      <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                        
                        <div className="flex items-center space-x-1.5 mb-1 text-[10px] text-slate-400">
                          <span>{msg.senderName}</span>
                          <span>• {msg.timestamp}</span>
                        </div>

                        {/* Regular Text Bubble */}
                        {msg.text && (
                          <div className={`p-3 rounded-2xl max-w-sm text-xs leading-relaxed ${
                            isMe 
                              ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none' 
                              : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700'
                          }`}>
                            {msg.text}
                          </div>
                        )}

                        {/* Structured Offer Proposal Card */}
                        {msg.offer && (
                          <div className="mt-2 p-4 rounded-2xl bg-slate-950 border border-amber-500/40 w-full max-w-sm space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Formal Offer Proposal</span>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                                msg.offer.status === 'accepted' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                              }`}>
                                {msg.offer.status}
                              </span>
                            </div>

                            <div className="text-2xl font-black text-amber-400 font-mono">
                              ${msg.offer.amount.toLocaleString()}
                            </div>

                            <div className="text-xs text-slate-300 space-y-1">
                              <p>📍 Location: <strong>{msg.offer.proposedLocation}</strong></p>
                              <p>🕒 Time: <strong>{msg.offer.proposedPickupDate}</strong></p>
                            </div>

                            {/* Response Buttons for Receiver */}
                            {msg.offer.status === 'pending' && !isMe && (
                              <div className="pt-2 flex space-x-2">
                                <button
                                  onClick={() => respondToOffer(activeThread.id, msg.id, msg.offer!.id, 'accept')}
                                  className="flex-1 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl"
                                >
                                  Accept Offer
                                </button>
                                <button
                                  onClick={() => respondToOffer(activeThread.id, msg.id, msg.offer!.id, 'decline')}
                                  className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                                >
                                  Decline
                                </button>
                              </div>
                            )}

                            {/* Accepted Escrow Trigger */}
                            {msg.offer.status === 'accepted' && item && (
                              <button
                                onClick={() => {
                                  setIsMessagingOpen(false);
                                  setOpenEscrowModalForItem(item);
                                }}
                                className="w-full mt-2 py-2 bg-emerald-500 text-slate-950 font-extrabold text-xs rounded-xl flex items-center justify-center space-x-1"
                              >
                                <Lock className="w-4 h-4" />
                                <span>Proceed to Escrow Lock (${msg.offer.amount})</span>
                              </button>
                            )}

                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>

                {/* Input Bar */}
                <form onSubmit={handleSendTextMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Type negotiation message or question..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <button
                    type="submit"
                    className="p-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold transition-all"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-500 text-xs">
                Select a negotiation thread
              </div>
            )}

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
