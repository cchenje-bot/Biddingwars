import React from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORY_FEES } from '../data/categoryFees';
import { SellerReputationBadge } from './SellerReputationBadge';
import { AuctionCountdownTimer } from './AuctionCountdownTimer';
import { 
  X, 
  Gavel, 
  Zap, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Award,
  Sparkles,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ItemComparisonModal: React.FC = () => {
  const { 
    isCompareModalOpen, 
    setIsCompareModalOpen, 
    selectedItemIds, 
    items, 
    toggleSelectItem,
    setSelectedItem,
    setOpenEscrowModalForItem,
    formatPrice
  } = useApp();

  if (!isCompareModalOpen) return null;

  const comparedItems = items.filter(i => selectedItemIds.includes(i.id));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-6xl bg-[#121216] border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col my-8 max-h-[90vh]"
        >
          {/* Header Bar */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-slate-900 via-[#18181F] to-slate-900">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-white tracking-wide">Item Comparison Matrix</h2>
                <p className="text-xs text-white/50">Side-by-side analysis of {comparedItems.length} selected listings</p>
              </div>
            </div>

            <button
              onClick={() => setIsCompareModalOpen(false)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Comparison Matrix Grid Container */}
          <div className="p-6 overflow-x-auto flex-1">
            {comparedItems.length === 0 ? (
              <div className="p-12 text-center text-slate-400 space-y-2">
                <p className="font-bold">No items selected for comparison.</p>
                <p className="text-xs text-slate-500">Close this modal and select items from the main grid.</p>
              </div>
            ) : (
              <div className="min-w-[700px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {comparedItems.map(item => {
                  const feeInfo = CATEGORY_FEES[item.category] || { feePercentage: 4.5 };
                  const feeAmount = (item.currentBid * feeInfo.feePercentage) / 100;
                  const isReserveMet = item.reservePrice ? item.currentBid >= item.reservePrice : true;

                  return (
                    <div 
                      key={item.id} 
                      className="bg-[#18181D] border border-white/10 rounded-2xl p-4 flex flex-col justify-between space-y-4 relative group hover:border-amber-500/40 transition-all shadow-xl"
                    >
                      {/* Remove Button */}
                      <button
                        onClick={() => toggleSelectItem(item.id)}
                        className="absolute top-3 right-3 z-10 p-1.5 rounded-lg bg-black/60 text-slate-400 hover:text-red-400 border border-white/10 backdrop-blur-md transition-colors"
                        title="Remove item from comparison"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>

                      {/* Header Thumbnail & Title */}
                      <div className="space-y-3">
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-white/5">
                          <img 
                            src={item.images[0]} 
                            alt={item.title} 
                            referrerPolicy="no-referrer" 
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-amber-400 font-bold text-[10px] border border-white/10">
                            {item.condition}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-white line-clamp-2 leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      {/* Comparison Metrics List */}
                      <div className="space-y-2.5 text-xs border-t border-white/5 pt-3">
                        
                        {/* Current Bid vs Buy Now */}
                        <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                          <div className="flex justify-between items-baseline">
                            <span className="text-[10px] uppercase font-bold text-slate-400">Current Bid</span>
                            <span className="text-base font-black text-amber-400">{formatPrice(item.currentBid)}</span>
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                            <span>Bids Count:</span>
                            <span className="font-mono text-white font-bold">{item.bidsCount} bids</span>
                          </div>
                          {item.buyItNowPrice && (
                            <div className="flex justify-between items-center text-[10px] text-emerald-400 pt-1 border-t border-slate-800">
                              <span>Buy It Now:</span>
                              <span className="font-bold">{formatPrice(item.buyItNowPrice)}</span>
                            </div>
                          )}
                        </div>

                        {/* Category & Escrow Fee */}
                        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/40 border border-white/5 text-[11px]">
                          <span className="text-slate-400">Escrow Fee ({feeInfo.feePercentage}%):</span>
                          <span className="font-mono text-amber-300 font-bold">~{formatPrice(feeAmount)}</span>
                        </div>

                        {/* Location & Distance */}
                        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/40 border border-white/5 text-[11px]">
                          <span className="text-slate-400 flex items-center space-x-1">
                            <MapPin className="w-3 h-3 text-amber-500" />
                            <span>Location:</span>
                          </span>
                          <span className="font-bold text-slate-200">{item.location.city} ({item.location.distanceKm} km)</span>
                        </div>

                        {/* Reserve Price Status */}
                        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/40 border border-white/5 text-[11px]">
                          <span className="text-slate-400">Reserve Price:</span>
                          <span className={`font-bold flex items-center space-x-1 ${isReserveMet ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {isReserveMet ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                            <span>{isReserveMet ? 'Reserve Met' : 'Reserve Unmet'}</span>
                          </span>
                        </div>

                        {/* Seller & Reputation */}
                        <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                          <span className="text-[10px] uppercase font-bold text-slate-400 block">Seller Verification</span>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-slate-200 truncate max-w-[110px]">{item.seller.name}</span>
                            <SellerReputationBadge seller={item.seller} variant="compact" />
                          </div>
                        </div>

                        {/* Auction Time Clock */}
                        <div className="pt-1">
                          <AuctionCountdownTimer endTime={item.endTime} variant="compact" />
                        </div>

                      </div>

                      {/* Direct Action Buttons */}
                      <div className="space-y-2 pt-2 border-t border-white/5">
                        <button
                          onClick={() => {
                            setSelectedItem(item);
                            setIsCompareModalOpen(false);
                          }}
                          className="w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-colors flex items-center justify-center space-x-1.5 shadow-md shadow-amber-500/20"
                        >
                          <Gavel className="w-3.5 h-3.5" />
                          <span>Place Bid ({formatPrice(item.currentBid)})</span>
                        </button>

                        {item.buyItNowPrice && (
                          <button
                            onClick={() => {
                              setOpenEscrowModalForItem(item);
                              setIsCompareModalOpen(false);
                            }}
                            className="w-full py-1.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-xs border border-emerald-500/40 transition-colors flex items-center justify-center space-x-1"
                          >
                            <Zap className="w-3.5 h-3.5" />
                            <span>Buy Now ({formatPrice(item.buyItNowPrice)})</span>
                          </button>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-4 border-t border-white/10 bg-[#0E0E11] flex items-center justify-between text-xs text-slate-400">
            <span>Tip: Compare seller rating, local distance, and platform escrow fees before placing bids.</span>
            <button
              onClick={() => setIsCompareModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-colors"
            >
              Close Matrix
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
