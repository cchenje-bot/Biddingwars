import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AutoBidConfig } from '../types';
import { 
  X, 
  Zap, 
  Pause, 
  Play, 
  Trash2, 
  Bot, 
  Sliders, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  TrendingUp, 
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AutoBidManagerModal: React.FC = () => {
  const { 
    isAutoBidManagerOpen, 
    setIsAutoBidManagerOpen, 
    userAutoBids, 
    setAutoBid, 
    cancelAutoBid, 
    items, 
    setSelectedItem,
    formatPrice
  } = useApp();

  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [newMaxInput, setNewMaxInput] = useState<string>('');

  if (!isAutoBidManagerOpen) return null;

  const autoBidList: AutoBidConfig[] = Object.values(userAutoBids);
  const activeCount = autoBidList.filter(a => a.isActive).length;

  const handleUpdateLimit = (itemId: string) => {
    const num = Number(newMaxInput);
    if (!num || isNaN(num)) return;
    setAutoBid(itemId, num);
    setEditingItemId(null);
    setNewMaxInput('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400">
                <Zap className="w-5 h-5 fill-amber-400" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-100 flex items-center space-x-2">
                  <span>Auto-Bid Proxy Manager</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-mono font-bold">
                    {activeCount} Active
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Automated bidding agents outbidding rivals up to your max cap
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsAutoBidManagerOpen(false)}
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 divide-x divide-slate-800 border-b border-slate-800 bg-slate-900/50">
            <div className="p-3 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Active Agents</span>
              <div className="text-base font-black text-amber-400 font-mono flex items-center justify-center space-x-1">
                <Bot className="w-4 h-4 text-amber-400" />
                <span>{activeCount}</span>
              </div>
            </div>
            <div className="p-3 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Managed Auctions</span>
              <div className="text-base font-black text-slate-200 font-mono">
                {autoBidList.length}
              </div>
            </div>
            <div className="p-3 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Defense Speed</span>
              <div className="text-base font-black text-emerald-400 font-mono flex items-center justify-center space-x-1">
                <TrendingUp className="w-4 h-4" />
                <span>Instant</span>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-5 overflow-y-auto space-y-4 flex-1">
            {autoBidList.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto text-amber-400">
                  <Zap className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-slate-300">No Auto-Bids Configured Yet</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Browse items and select "Auto-Bid (Proxy)" on any item detail modal to set your max limit and let the system defend your lead.
                </p>
              </div>
            ) : (
              autoBidList.map((config) => {
                const item = items.find(i => i.id === config.itemId);
                if (!item) return null;

                const isHighestBidder = item.bids[0]?.bidderName === 'You' || item.bids[0]?.bidderId === 'u_current_101';
                const isLimitReached = item.currentBid >= config.maxAmount;

                return (
                  <div 
                    key={config.itemId}
                    className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-3 hover:border-slate-600 transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={item.images[0]} 
                          alt={item.title} 
                          className="w-14 h-14 rounded-lg object-cover bg-slate-900 border border-slate-700 shrink-0" 
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-slate-100 line-clamp-1">
                              {item.title}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 flex items-center space-x-3 mt-1">
                            <span>Current Bid: <strong className="text-amber-400 font-mono">{formatPrice(item.currentBid)}</strong></span>
                            <span>•</span>
                            <span>Category: <strong className="text-slate-300">{item.category}</strong></span>
                          </div>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div>
                        {config.isActive ? (
                          isHighestBidder ? (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center space-x-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>In Lead</span>
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center space-x-1">
                              <Zap className="w-3.5 h-3.5" />
                              <span>Active Proxy</span>
                            </span>
                          )
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-slate-700 text-slate-400 text-xs font-bold flex items-center space-x-1">
                            <Pause className="w-3.5 h-3.5" />
                            <span>Paused</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Auto-Bid Settings & Limits */}
                    <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400">Max Cap Limit:</span>
                        <div className="text-sm font-black text-amber-400 font-mono">
                          {formatPrice(config.maxAmount)}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-slate-400">Auto Counter-Bids Placed:</span>
                        <div className="text-sm font-bold text-slate-200 font-mono">
                          {config.totalBidsPlaced || 0}
                        </div>
                      </div>

                      {/* Quick Adjust Button */}
                      <div>
                        {editingItemId === config.itemId ? (
                          <div className="flex items-center space-x-2">
                            <input
                              type="number"
                              value={newMaxInput}
                              onChange={(e) => setNewMaxInput(e.target.value)}
                              placeholder="New Max"
                              className="w-24 px-2 py-1 bg-slate-800 border border-slate-600 rounded text-amber-400 font-mono text-xs focus:outline-none"
                            />
                            <button
                              onClick={() => handleUpdateLimit(config.itemId)}
                              className="px-2.5 py-1 bg-amber-500 text-slate-950 font-bold rounded text-xs hover:bg-amber-400 transition-colors"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingItemId(config.itemId);
                              setNewMaxInput((config.maxAmount + 50).toString());
                            }}
                            className="text-xs text-amber-400 hover:text-amber-300 underline font-semibold"
                          >
                            Adjust Cap
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Action Toolbar */}
                    <div className="flex items-center justify-between text-xs pt-1">
                      <button
                        onClick={() => {
                          setIsAutoBidManagerOpen(false);
                          setSelectedItem(item);
                        }}
                        className="text-slate-400 hover:text-white flex items-center space-x-1 font-semibold transition-colors"
                      >
                        <span>View Auction Listing</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center space-x-2">
                        {config.isActive ? (
                          <button
                            onClick={() => cancelAutoBid(config.itemId)}
                            className="px-3 py-1 rounded-lg bg-slate-700/80 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center space-x-1"
                          >
                            <Pause className="w-3 h-3 text-amber-400" />
                            <span>Pause Proxy</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => setAutoBid(config.itemId, config.maxAmount)}
                            className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-semibold transition-colors flex items-center space-x-1"
                          >
                            <Play className="w-3 h-3 text-amber-400" />
                            <span>Resume Proxy</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-4 border-t border-slate-800 bg-slate-900 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center space-x-1">
              <Bot className="w-3.5 h-3.5 text-amber-400" />
              <span>Bidding Wars Proxy Agent system operates 24/7.</span>
            </span>
            <button
              onClick={() => setIsAutoBidManagerOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
