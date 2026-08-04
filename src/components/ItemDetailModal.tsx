import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Gavel, 
  Lock, 
  ShieldCheck, 
  MapPin, 
  MessageSquare, 
  Star, 
  Clock, 
  Info, 
  Truck, 
  CheckCircle2, 
  ChevronRight,
  AlertCircle,
  Zap,
  Bot,
  Sliders,
  Sparkles,
  HelpCircle,
  Check
} from 'lucide-react';
import { calculatePlatformFee } from '../data/categoryFees';
import { motion, AnimatePresence } from 'motion/react';
import { ItemPriceTrendChart } from './ItemPriceTrendChart';
import { AISuggestedBidCard } from './AISuggestedBidCard';
import { SellerReputationBadge } from './SellerReputationBadge';
import { AuctionCountdownTimer } from './AuctionCountdownTimer';

export const ItemDetailModal: React.FC = () => {
  const { 
    selectedItem, 
    setSelectedItem, 
    placeBid, 
    setAutoBid,
    cancelAutoBid,
    getUserAutoBid,
    toggleWatchItem, 
    openChatForSeller, 
    setOpenEscrowModalForItem,
    setSelectedUserProfile,
    setIsUserProfileOpen,
    setIsMapModalOpen,
    formatPrice
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [biddingMode, setBiddingMode] = useState<'direct' | 'autobid'>('direct');
  const [customBidInput, setCustomBidInput] = useState('');
  const [autoBidMaxInput, setAutoBidMaxInput] = useState('');
  const [bidError, setBidError] = useState('');
  const [bidSuccessMsg, setBidSuccessMsg] = useState('');
  const [showAutoBidExplainer, setShowAutoBidExplainer] = useState(false);

  const currentAutoBid = selectedItem ? getUserAutoBid(selectedItem.id) : undefined;

  useEffect(() => {
    if (selectedItem) {
      setActiveImageIndex(0);
      const minBid = selectedItem.currentBid + 10;
      setCustomBidInput(minBid.toString());
      
      const existingAutoBid = getUserAutoBid(selectedItem.id);
      if (existingAutoBid) {
        setAutoBidMaxInput(existingAutoBid.maxAmount.toString());
        setBiddingMode('autobid');
      } else {
        const defaultAutoCap = Math.round(selectedItem.currentBid * 1.2) + 25;
        setAutoBidMaxInput(defaultAutoCap.toString());
      }

      setBidError('');
      setBidSuccessMsg('');
    }
  }, [selectedItem]);

  if (!selectedItem) return null;

  const feeCalc = calculatePlatformFee(selectedItem.category, selectedItem.currentBid);
  const minBidAmount = selectedItem.currentBid + 10;

  const handlePlaceBidSubmit = (amount: number) => {
    setBidError('');
    setBidSuccessMsg('');
    const res = placeBid(selectedItem.id, amount);
    if (!res.success) {
      setBidError(res.message);
    } else {
      setBidSuccessMsg(`Bid of ${formatPrice(amount)} successfully placed!`);
      setCustomBidInput((amount + 10).toString());
    }
  };

  const handleSetAutoBidSubmit = (maxCap: number) => {
    setBidError('');
    setBidSuccessMsg('');
    const res = setAutoBid(selectedItem.id, maxCap);
    if (!res.success) {
      setBidError(res.message);
    } else {
      setBidSuccessMsg(`Auto-Bid limit set to ${formatPrice(maxCap)}! System will bid on your behalf.`);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6">
        
        {/* Modal Window Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between p-4 px-6 border-b border-slate-800/80 bg-slate-950/50">
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
                {selectedItem.category}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold">
                {selectedItem.condition}
              </span>
            </div>

            <button
              onClick={() => setSelectedItem(null)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body Scrollable */}
          <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Image Gallery & Description (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Main Image View */}
              <div className="relative aspect-[4/3] w-full bg-slate-950 rounded-2xl overflow-hidden border border-slate-800">
                <img
                  src={selectedItem.images[activeImageIndex] || selectedItem.images[0]}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                <button
                  onClick={() => toggleWatchItem(selectedItem.id)}
                  className={`absolute top-4 right-4 p-3 rounded-2xl backdrop-blur-md border transition-all ${
                    selectedItem.isWatched
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-lg shadow-amber-500/30'
                      : 'bg-slate-950/70 text-slate-300 border-slate-700/60 hover:text-white'
                  }`}
                >
                  <Star className={`w-5 h-5 ${selectedItem.isWatched ? 'fill-slate-950' : ''}`} />
                </button>
              </div>

              {/* Gallery Thumbnails */}
              {selectedItem.images.length > 1 && (
                <div className="flex items-center space-x-3 overflow-x-auto pb-1">
                  {selectedItem.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        activeImageIndex === idx ? 'border-amber-400 scale-105' : 'border-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Title & Description */}
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-black text-slate-100 dark:text-slate-100 light:text-slate-900 leading-tight">
                  {selectedItem.title}
                </h2>
                <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed whitespace-pre-line">
                  {selectedItem.description}
                </p>
              </div>

              {/* Geolocation & Local Safe Pickup Zone Box */}
              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/80 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>Local Pickup & Safe Exchange Zone</span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-lg">
                    📍 {selectedItem.location.distanceKm} km away
                  </span>
                </div>

                <div className="text-xs text-slate-300 space-y-1">
                  <p><strong className="text-slate-200">Neighborhood:</strong> {selectedItem.location.addressName}, {selectedItem.location.city}, {selectedItem.location.state} ({selectedItem.location.zipCode})</p>
                  <p className="text-emerald-400 flex items-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 inline mr-1" />
                    <span>Designated Safe Exchange Zone: <strong>{selectedItem.location.safeExchangeZone}</strong></span>
                  </p>
                </div>

                <button
                  onClick={() => setIsMapModalOpen(true)}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors flex items-center justify-center space-x-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>View Safe Meeting Spot on Interactive Map</span>
                </button>
              </div>

              {/* Transparent Platform Fee Calculation Box */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                  <div className="flex items-center space-x-1.5">
                    <Info className="w-4 h-4" />
                    <span>Transparent Category Platform Fees</span>
                  </div>
                  <span>{feeCalc.feePercentage}% Category Rate</span>
                </div>

                <div className="text-xs text-slate-300 space-y-1 font-mono pt-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Winning Bid Subtotal:</span>
                    <span className="text-slate-200">${selectedItem.currentBid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Platform Fee ({selectedItem.category}):</span>
                    <span className="text-slate-200">${feeCalc.platformFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Secure Escrow Protection Fee:</span>
                    <span className="text-slate-200">${feeCalc.escrowFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-emerald-500/20 font-bold text-emerald-400">
                    <span>Total Cost in Escrow:</span>
                    <span>${feeCalc.totalWithItem.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Historical Price Trend Recharts Chart */}
              <ItemPriceTrendChart item={selectedItem} />

              {/* Real-time Bid History Feed */}
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/60 space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Live Bid History</span>
                  <span className="text-amber-400 font-mono">{selectedItem.bidsCount} Total Bids</span>
                </h4>

                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {selectedItem.bids.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No bids placed yet. Be the first bidder!</p>
                  ) : (
                    selectedItem.bids.map(bid => (
                      <div key={bid.id} className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-900/80 border border-slate-800">
                        <div className="flex items-center space-x-2">
                          <img src={bid.bidderAvatar} alt={bid.bidderName} referrerPolicy="no-referrer" className="w-5 h-5 rounded-full object-cover" />
                          <span className="font-semibold text-slate-200">{bid.bidderName}</span>
                          {bid.bidderVerified && (
                            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                          )}
                          {bid.isAutoBid && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold flex items-center space-x-0.5">
                              <Zap className="w-2.5 h-2.5" />
                              <span>Auto</span>
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-slate-400 font-mono text-[11px]">{bid.timestamp}</span>
                          <span className="font-bold font-mono text-amber-400">{formatPrice(bid.amount)}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

            {/* Right Column: Bidding Controls & Seller Profile (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Real-time Countdown Timer with Pulse Animation for Ending Soon Auctions */}
              <AuctionCountdownTimer endTime={selectedItem.endTime} variant="modal" />

              {/* Bidding Card */}
              <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700 shadow-xl space-y-4">
                
                {/* Current Bid Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase font-semibold text-slate-400">Current Highest Bid</span>
                    <div className="text-3xl font-black text-amber-400 font-mono">
                      {formatPrice(selectedItem.currentBid)}
                    </div>
                  </div>
                  {selectedItem.buyItNowPrice && (
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-semibold text-emerald-400">Buy It Now</span>
                      <div className="text-lg font-bold text-emerald-400 font-mono">
                        {formatPrice(selectedItem.buyItNowPrice)}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bidding Mode Selector Tabs: Direct Bid vs Auto-Bid Proxy */}
                <div className="grid grid-cols-2 p-1 bg-slate-900 rounded-xl border border-slate-700/80">
                  <button
                    onClick={() => setBiddingMode('direct')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                      biddingMode === 'direct'
                        ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Gavel className="w-3.5 h-3.5" />
                    <span>Direct Bid</span>
                  </button>

                  <button
                    onClick={() => setBiddingMode('autobid')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 relative ${
                      biddingMode === 'autobid'
                        ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-300" />
                    <span>Auto-Bid (Proxy)</span>
                    {currentAutoBid && currentAutoBid.isActive && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse absolute top-1.5 right-1.5" />
                    )}
                  </button>
                </div>

                {/* Active Auto-Bid Status Banner */}
                {currentAutoBid && currentAutoBid.isActive && (
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1.5 font-bold text-amber-400">
                        <Zap className="w-4 h-4 fill-amber-400" />
                        <span>Auto-Bid Active & Defending</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                        ⚡ Active Proxy
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-slate-300">
                      <span>Max Price Limit:</span>
                      <span className="font-mono font-bold text-amber-300 text-sm">
                        {formatPrice(currentAutoBid.maxAmount)}
                      </span>
                    </div>

                    {currentAutoBid.totalBidsPlaced !== undefined && currentAutoBid.totalBidsPlaced > 0 && (
                      <div className="text-[11px] text-slate-400">
                        Proxy counter-bids placed: <strong className="text-slate-200 font-mono">{currentAutoBid.totalBidsPlaced}</strong>
                      </div>
                    )}

                    <div className="pt-1 flex items-center space-x-2">
                      <button
                        onClick={() => cancelAutoBid(selectedItem.id)}
                        className="px-3 py-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-[11px] font-bold transition-colors"
                      >
                        Pause Auto-Bid
                      </button>
                      <button
                        onClick={() => {
                          setBiddingMode('autobid');
                          setAutoBidMaxInput((currentAutoBid.maxAmount + 50).toString());
                        }}
                        className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[11px] font-bold transition-colors"
                      >
                        Raise Max Limit
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT: Direct Bidding Mode */}
                {biddingMode === 'direct' && (
                  <>
                    {/* AI-Powered Suggested Bid Quick-Action Module */}
                    <AISuggestedBidCard
                      item={selectedItem}
                      onSelectBid={(amount) => setCustomBidInput(amount.toString())}
                      onApplyAndBid={(amount) => handlePlaceBidSubmit(amount)}
                      onSetAutoBid={(amount) => handleSetAutoBidSubmit(amount)}
                    />

                    {/* Quick Increments */}
                    <div className="space-y-2">
                      <span className="text-xs text-slate-300 font-medium">Quick Bid Increments:</span>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => handlePlaceBidSubmit(selectedItem.currentBid + 10)}
                          className="py-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-xs border border-slate-700 transition-all"
                        >
                          + $10 ({formatPrice(selectedItem.currentBid + 10)})
                        </button>
                        <button
                          onClick={() => handlePlaceBidSubmit(selectedItem.currentBid + 25)}
                          className="py-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-xs border border-slate-700 transition-all"
                        >
                          + $25 ({formatPrice(selectedItem.currentBid + 25)})
                        </button>
                        <button
                          onClick={() => handlePlaceBidSubmit(selectedItem.currentBid + 50)}
                          className="py-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-xs border border-slate-700 transition-all"
                        >
                          + $50 ({formatPrice(selectedItem.currentBid + 50)})
                        </button>
                      </div>
                    </div>

                    {/* Custom Bid Input */}
                    <div className="space-y-2">
                      <label className="text-xs text-slate-300 font-medium">Custom One-Time Bid ($):</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          min={minBidAmount}
                          value={customBidInput}
                          onChange={(e) => setCustomBidInput(e.target.value)}
                          className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm font-bold font-mono text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                        <button
                          onClick={() => handlePlaceBidSubmit(Number(customBidInput))}
                          className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                        >
                          Place Bid
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* TAB CONTENT: Auto-Bid Mode */}
                {biddingMode === 'autobid' && (
                  <div className="space-y-3">
                    {/* Explainer / Concept Box */}
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-400">
                          <Bot className="w-4 h-4 text-amber-400" />
                          <span>Smart Auto-Bid Proxy Agent</span>
                        </div>
                        <button
                          onClick={() => setShowAutoBidExplainer(!showAutoBidExplainer)}
                          className="text-[11px] text-slate-400 hover:text-white underline flex items-center space-x-1"
                        >
                          <HelpCircle className="w-3 h-3" />
                          <span>How it works</span>
                        </button>
                      </div>

                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        Set your maximum limit. Bidding Wars will automatically place the minimum necessary counter-bids on your behalf whenever other bidders try to outbid you — up to your max cap.
                      </p>

                      {showAutoBidExplainer && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 space-y-1.5"
                        >
                          <div className="flex items-start space-x-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span><strong>No Overpaying:</strong> You only pay the minimum required to beat competing bids.</span>
                          </div>
                          <div className="flex items-start space-x-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span><strong>Instant Defense:</strong> Automatically counter-bids within seconds if rival bidders target this item.</span>
                          </div>
                          <div className="flex items-start space-x-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span><strong>Full Control:</strong> Pause or increase your maximum ceiling at any time.</span>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Quick Max Price Cap Shortcuts */}
                    <div className="space-y-1.5">
                      <span className="text-xs text-slate-300 font-medium">Quick Max Cap Shortcuts:</span>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => setAutoBidMaxInput((selectedItem.currentBid + 50).toString())}
                          className="py-1.5 px-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-xs border border-slate-700 transition-all truncate"
                        >
                          + $50 ({formatPrice(selectedItem.currentBid + 50)})
                        </button>
                        <button
                          onClick={() => setAutoBidMaxInput((selectedItem.currentBid + 100).toString())}
                          className="py-1.5 px-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-xs border border-slate-700 transition-all truncate"
                        >
                          + $100 ({formatPrice(selectedItem.currentBid + 100)})
                        </button>
                        <button
                          onClick={() => setAutoBidMaxInput((Math.round(selectedItem.currentBid * 1.2)).toString())}
                          className="py-1.5 px-2 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-xs border border-slate-700 transition-all truncate"
                        >
                          +20% ({formatPrice(Math.round(selectedItem.currentBid * 1.2))})
                        </button>
                      </div>
                    </div>

                    {/* Custom Max Price Input */}
                    <div className="space-y-2">
                      <label className="text-xs text-slate-300 font-medium">Your Maximum Limit Cap ($):</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          min={minBidAmount}
                          value={autoBidMaxInput}
                          onChange={(e) => setAutoBidMaxInput(e.target.value)}
                          placeholder="e.g. 500"
                          className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm font-bold font-mono text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                        <button
                          onClick={() => handleSetAutoBidSubmit(Number(autoBidMaxInput))}
                          className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center space-x-1 shrink-0"
                        >
                          <Zap className="w-4 h-4 fill-slate-950" />
                          <span>{currentAutoBid?.isActive ? 'Update Auto-Bid' : 'Activate Auto-Bid'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {bidError && (
                  <div className="p-2.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{bidError}</span>
                  </div>
                )}

                {bidSuccessMsg && (
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>{bidSuccessMsg}</span>
                  </div>
                )}

                {/* Buy It Now CTA Button */}
                {selectedItem.buyItNowPrice && (
                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      setOpenEscrowModalForItem(selectedItem);
                    }}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center space-x-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Instant Buy Now & Secure in Escrow (${selectedItem.buyItNowPrice})</span>
                  </button>
                )}

              </div>

              {/* Verified Seller Reputation Badge & Trust Card */}
              <div className="space-y-3">
                <SellerReputationBadge 
                  seller={selectedItem.seller} 
                  variant="detailed" 
                  showBreakdown={true} 
                />

                <div className="flex items-center space-x-2">
                  {/* Negotiate / Chat Button */}
                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      openChatForSeller(selectedItem.seller.id, selectedItem.id);
                    }}
                    className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-700 text-cyan-400 font-bold text-xs rounded-xl border border-cyan-500/30 flex items-center justify-center space-x-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-cyan-400" />
                    <span>Chat with Seller</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedUserProfile(selectedItem.seller);
                      setIsUserProfileOpen(true);
                    }}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 transition-colors flex items-center space-x-1"
                  >
                    <span>Full Profile</span>
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
