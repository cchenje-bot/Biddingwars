import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, AlertTriangle, CheckCircle, Bell, X, Lock, Zap, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const PushToast: React.FC = () => {
  const { activeToast, dismissToast, items, setSelectedItem } = useApp();

  const handleAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeToast?.itemId) {
      const targetItem = items.find(i => i.id === activeToast.itemId);
      if (targetItem) {
        setSelectedItem(targetItem);
      }
    }
    dismissToast();
  };

  return (
    <AnimatePresence>
      {activeToast && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className={`fixed top-4 right-4 z-50 max-w-sm w-full backdrop-blur-md text-white border rounded-2xl shadow-2xl p-4 flex items-start space-x-3 cursor-pointer ${
            activeToast.type === 'outbid' 
              ? 'bg-slate-900/95 border-amber-500/50 shadow-amber-500/10' 
              : 'bg-slate-900/95 border-slate-700/80'
          }`}
          onClick={handleAction}
        >
          <div className="flex-shrink-0 mt-0.5">
            {activeToast.type === 'outbid' && (
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40 shadow-inner">
                  <AlertTriangle className="w-5 h-5 animate-pulse" />
                </div>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </span>
              </div>
            )}
            {activeToast.type === 'escrow_funded' && (
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <Lock className="w-5 h-5" />
              </div>
            )}
            {activeToast.type === 'funds_released' && (
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
                <CheckCircle className="w-5 h-5" />
              </div>
            )}
            {activeToast.type === 'verification' && (
              <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                <Shield className="w-5 h-5" />
              </div>
            )}
            {(activeToast.type === 'bid_placed' || activeToast.type === 'message') && (
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
                <Bell className="w-5 h-5" />
              </div>
            )}
          </div>

          <div className="flex-1 pr-2">
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-black uppercase tracking-wider ${
                activeToast.type === 'outbid' ? 'text-amber-400' : 'text-cyan-400'
              }`}>
                {activeToast.type === 'outbid' ? 'Outbid Live Radar' : 'Mobile Push Alert'}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Just now</span>
            </div>
            <h4 className="text-sm font-bold text-slate-100 mt-0.5">{activeToast.title}</h4>
            <p className="text-xs text-slate-300 mt-1 leading-snug">{activeToast.message}</p>

            {activeToast.itemId && (
              <button
                type="button"
                onClick={handleAction}
                className="mt-2.5 px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-[11px] rounded-lg shadow-md flex items-center space-x-1.5 transition-all active:scale-95"
              >
                <Zap className="w-3.5 h-3.5 fill-slate-950" />
                <span>View Item & Counter-Bid</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismissToast();
            }}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
