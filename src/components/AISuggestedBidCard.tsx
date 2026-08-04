import React, { useState, useEffect } from 'react';
import { Item } from '../types';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  TrendingUp, 
  Zap, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Target, 
  CheckCircle2, 
  ArrowUpRight,
  BrainCircuit,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SuggestedBidResponse {
  suggestedBidAmount: number;
  winningProbability: number;
  strategyTag: string;
  rationale: string;
  marketTrendInsight: string;
  tiers: {
    conservative: number;
    optimal: number;
    aggressive: number;
  };
}

interface AISuggestedBidCardProps {
  item: Item;
  onSelectBid: (amount: number) => void;
  onApplyAndBid?: (amount: number) => void;
  onSetAutoBid?: (amount: number) => void;
}

export const AISuggestedBidCard: React.FC<AISuggestedBidCardProps> = ({ 
  item, 
  onSelectBid,
  onApplyAndBid,
  onSetAutoBid
}) => {
  const { formatPrice, countryConfig, countryTheme } = useApp();

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [data, setData] = useState<SuggestedBidResponse | null>(null);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeTier, setActiveTier] = useState<'conservative' | 'optimal' | 'aggressive'>('optimal');

  // Client-side instant algorithmic fallback
  const calculateLocalSuggestedBid = (currItem: Item): SuggestedBidResponse => {
    const currentBid = currItem.currentBid || 0;
    const startingBid = currItem.startingBid || 0;
    const bidsCount = currItem.bidsCount || (currItem.bids ? currItem.bids.length : 0);
    const buyItNowPrice = currItem.buyItNowPrice;

    let baseIncrement = 10;
    if (currentBid < 30) baseIncrement = 2.5;
    else if (currentBid < 100) baseIncrement = 5;
    else if (currentBid < 300) baseIncrement = 15;
    else if (currentBid < 1000) baseIncrement = 25;
    else if (currentBid < 2500) baseIncrement = 50;
    else baseIncrement = 100;

    if (bidsCount > 8) baseIncrement = Math.round(baseIncrement * 1.5);

    const conservativeInc = Math.max(1, Math.round(baseIncrement * 0.5));
    const optimalInc = baseIncrement;
    const aggressiveInc = Math.round(baseIncrement * 2);

    let suggested = currentBid + optimalInc;
    if (buyItNowPrice && suggested >= buyItNowPrice) {
      suggested = buyItNowPrice;
    }

    const conservativeBid = Math.min(buyItNowPrice || Infinity, currentBid + conservativeInc);
    const aggressiveBid = Math.min(buyItNowPrice || Infinity, currentBid + aggressiveInc);

    let strategyTag = "Momentum Strike";
    if (bidsCount > 6) strategyTag = "Aggressive Outbid";
    else if (buyItNowPrice && (buyItNowPrice - currentBid) < baseIncrement * 3) strategyTag = "Value Lock";
    else if (currentBid < startingBid * 1.2) strategyTag = "Early Advantage";

    const winProb = Math.min(95, Math.max(70, 78 + Math.round((optimalInc / Math.max(1, currentBid)) * 100)));

    return {
      suggestedBidAmount: suggested,
      winningProbability: winProb,
      strategyTag,
      rationale: `An optimal increment to ${formatPrice(suggested)} (+${formatPrice(optimalInc)}) outperforms recent bidding velocity while staying within fair valuation for ${currItem.category}.`,
      marketTrendInsight: `Items in '${currItem.category}' with ${bidsCount} bids show high winning conversion when outbidding current pace by 8-15%.`,
      tiers: {
        conservative: conservativeBid,
        optimal: suggested,
        aggressive: aggressiveBid
      }
    };
  };

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    const fetchAISuggestedBid = async () => {
      try {
        const response = await fetch('/api/suggest-bid', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            item: {
              id: item.id,
              title: item.title,
              category: item.category,
              condition: item.condition,
              startingBid: item.startingBid,
              currentBid: item.currentBid,
              buyItNowPrice: item.buyItNowPrice,
              bidsCount: item.bidsCount,
              bids: item.bids
            },
            countryCode: countryConfig.code,
            currencySymbol: countryConfig.currency.symbol
          }),
        });

        if (response.ok) {
          const resData = await response.json();
          if (isMounted && resData && resData.suggestedBidAmount > item.currentBid) {
            setData(resData);
            setIsLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn('Backend API /api/suggest-bid not available, using client AI model fallback');
      }

      // Fallback
      if (isMounted) {
        setData(calculateLocalSuggestedBid(item));
        setIsLoading(false);
      }
    };

    fetchAISuggestedBid();

    return () => {
      isMounted = false;
    };
  }, [item.id, item.currentBid, countryConfig.code]);

  if (isLoading || !data) {
    return (
      <div className="p-3 rounded-2xl bg-slate-900/90 border border-amber-500/30 flex items-center justify-between text-xs animate-pulse">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
          <span className="text-slate-300 font-semibold">AI Analyzing Market Trends...</span>
        </div>
        <div className="w-16 h-6 bg-slate-800 rounded-lg"></div>
      </div>
    );
  }

  const selectedAmount = data.tiers[activeTier] || data.suggestedBidAmount;
  const incrementAmount = selectedAmount - item.currentBid;

  const handleQuickAction = () => {
    onSelectBid(selectedAmount);
  };

  const primaryColor = countryTheme?.primaryColor || '#F59E0B';

  return (
    <div className="rounded-2xl border bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-900 border-amber-500/40 shadow-lg shadow-amber-500/5 overflow-hidden transition-all">
      
      {/* Top Banner: Quick Action Suggested Bid Button */}
      <div className="p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 bg-slate-900/80">
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div 
              className="w-9 h-9 rounded-xl flex items-center justify-center text-black font-extrabold shadow-md"
              style={{ backgroundColor: primaryColor }}
            >
              <BrainCircuit className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black text-white uppercase tracking-wider flex items-center space-x-1">
                <span>AI Suggested Smart Bid</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold text-amber-300 bg-amber-500/20 border border-amber-500/30 rounded-md">
                {data.winningProbability}% Win Chance
              </span>
            </div>
            <p className="text-[11px] text-slate-300 font-mono">
              Recommended: <strong className="text-amber-400 text-xs">{formatPrice(selectedAmount)}</strong> (+{formatPrice(incrementAmount)})
            </p>
          </div>
        </div>

        {/* Action Button & Toggle */}
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handleQuickAction}
            className="flex-1 sm:flex-none px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-md shadow-amber-500/20 transition-all flex items-center justify-center space-x-1.5 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Apply {formatPrice(selectedAmount)}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            title="View Market Analysis & Tiers"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Expandable Market Analysis Drawer */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-amber-500/20 p-4 bg-slate-950/60 space-y-3.5 text-xs"
          >
            {/* Strategy & Probability Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 p-3 rounded-xl border border-slate-800">
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-amber-400" />
                <span className="text-slate-300 font-medium">Market Strategy:</span>
                <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold rounded-md uppercase text-[10px]">
                  {data.strategyTag}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-slate-400 font-mono text-[11px]">Win Likelihood:</span>
                <div className="w-20 bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full"
                    style={{ width: `${data.winningProbability}%` }}
                  />
                </div>
                <span className="font-mono font-bold text-emerald-400 text-xs">{data.winningProbability}%</span>
              </div>
            </div>

            {/* AI Market Rationale */}
            <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80 text-slate-300 leading-relaxed text-[11px] space-y-1">
              <div className="flex items-center space-x-1.5 text-amber-400 font-bold">
                <Info className="w-3.5 h-3.5" />
                <span>AI Price Curve Insights</span>
              </div>
              <p>{data.rationale}</p>
              <p className="text-slate-400 italic text-[10px] pt-1 border-t border-slate-800/60">
                💡 {data.marketTrendInsight}
              </p>
            </div>

            {/* 3 Strategy Tiers Picker */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-300 block">
                Select Bidding Intensity Tier:
              </span>
              <div className="grid grid-cols-3 gap-2">
                
                {/* Conservative Tier */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTier('conservative');
                    onSelectBid(data.tiers.conservative);
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeTier === 'conservative'
                      ? 'bg-amber-500/20 border-amber-400 text-white shadow-md'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Conservative</span>
                  <span className="text-xs font-bold font-mono text-amber-300">{formatPrice(data.tiers.conservative)}</span>
                  <span className="text-[9px] text-slate-500 block">Low Risk</span>
                </button>

                {/* Optimal Tier */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTier('optimal');
                    onSelectBid(data.tiers.optimal);
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeTier === 'optimal'
                      ? 'bg-amber-500/30 border-amber-400 text-white shadow-md ring-1 ring-amber-400'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-extrabold text-amber-400 block">Optimal AI</span>
                    <Sparkles className="w-3 h-3 text-amber-400" />
                  </div>
                  <span className="text-xs font-extrabold font-mono text-amber-300">{formatPrice(data.tiers.optimal)}</span>
                  <span className="text-[9px] text-emerald-400 block">Best Balance</span>
                </button>

                {/* Aggressive Tier */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTier('aggressive');
                    onSelectBid(data.tiers.aggressive);
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeTier === 'aggressive'
                      ? 'bg-amber-500/20 border-amber-400 text-white shadow-md'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Aggressive</span>
                  <span className="text-xs font-bold font-mono text-amber-300">{formatPrice(data.tiers.aggressive)}</span>
                  <span className="text-[9px] text-amber-400 block">High Outbid Pace</span>
                </button>

              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {onApplyAndBid && (
                <button
                  type="button"
                  onClick={() => onApplyAndBid(selectedAmount)}
                  className="py-2.5 px-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-md shadow-amber-500/20 transition-all flex items-center justify-center space-x-1.5"
                >
                  <Sparkles className="w-4 h-4 fill-slate-950" />
                  <span>Place One-Time Bid</span>
                </button>
              )}

              {onSetAutoBid && (
                <button
                  type="button"
                  onClick={() => onSetAutoBid(selectedAmount)}
                  className="py-2.5 px-3 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-300 font-extrabold text-xs rounded-xl border border-amber-500/40 transition-all flex items-center justify-center space-x-1.5"
                >
                  <Zap className="w-4 h-4 fill-amber-400" />
                  <span>Set as Auto-Bid Max Limit</span>
                </button>
              )}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
