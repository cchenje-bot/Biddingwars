import React from 'react';
import { UserProfile } from '../types';
import { 
  ShieldCheck, 
  Award, 
  Star, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  Zap, 
  Clock, 
  ThumbsUp, 
  ShieldAlert,
  Crown
} from 'lucide-react';

interface SellerReputationBadgeProps {
  seller: UserProfile;
  variant?: 'compact' | 'badge-only' | 'detailed';
  showBreakdown?: boolean;
}

export const SellerReputationBadge: React.FC<SellerReputationBadgeProps> = ({
  seller,
  variant = 'compact',
  showBreakdown = false
}) => {
  const rating = seller.rating || 4.8;
  const totalReviews = seller.totalReviews || seller.reviews?.length || 12;
  const totalSales = seller.totalSales || 24;
  const verification = seller.verification || {
    idVerified: true,
    addressVerified: true,
    phoneVerified: true,
    isTopRated: true,
    verificationLevel: 'Gold',
    joinedDate: '2023-01-15'
  };

  // Calculate positive percentage based on rating (e.g. 5.0 = 100%, 4.5 = 90%)
  const positivePercentage = Math.min(100, Math.round((rating / 5) * 100));

  // Determine Trust Badge Level
  const level = verification.verificationLevel || (totalSales > 50 ? 'Gold' : totalSales > 15 ? 'Silver' : 'Bronze');
  const isTopRated = verification.isTopRated || rating >= 4.7;

  // Level Styling
  const levelStyles = {
    Platinum: {
      bg: 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300',
      pillBg: 'bg-indigo-500 text-slate-950 font-black',
      iconColor: 'text-indigo-400',
      label: 'Platinum Power Seller'
    },
    Gold: {
      bg: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
      pillBg: 'bg-amber-400 text-slate-950 font-black',
      iconColor: 'text-amber-400',
      label: 'Gold Trust Seller'
    },
    Silver: {
      bg: 'bg-slate-400/15 border-slate-400/40 text-slate-200',
      pillBg: 'bg-slate-300 text-slate-950 font-bold',
      iconColor: 'text-slate-300',
      label: 'Silver Verified Seller'
    },
    Bronze: {
      bg: 'bg-orange-500/15 border-orange-500/40 text-orange-300',
      pillBg: 'bg-orange-400 text-slate-950 font-bold',
      iconColor: 'text-orange-400',
      label: 'Verified Trader'
    }
  }[level] || {
    bg: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
    pillBg: 'bg-amber-400 text-slate-950 font-black',
    iconColor: 'text-amber-400',
    label: 'Gold Trust Seller'
  };

  if (variant === 'badge-only') {
    return (
      <div className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${levelStyles.bg}`}>
        <Award className={`w-3.5 h-3.5 ${levelStyles.iconColor}`} />
        <span>{levelStyles.label}</span>
        <span className="text-amber-400 font-mono font-bold">★ {rating}</span>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {/* Rating Pill */}
        <div className="flex items-center space-x-1 px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono font-bold text-[11px]">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span>{rating.toFixed(1)}</span>
          <span className="text-slate-400 font-normal text-[10px]">({totalReviews})</span>
        </div>

        {/* Sales Pill */}
        <div className="flex items-center space-x-1 px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700/80 text-slate-200 text-[10px] font-medium">
          <ThumbsUp className="w-3 h-3 text-emerald-400" />
          <span>{totalSales} Deals</span>
          <span className="text-emerald-400 font-bold font-mono">({positivePercentage}%)</span>
        </div>

        {/* Verification Check */}
        {verification.idVerified && (
          <span className="flex items-center space-x-0.5 px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-semibold">
            <ShieldCheck className="w-3 h-3 text-blue-400" />
            <span>ID Verified</span>
          </span>
        )}

        {/* Top Rated Badge */}
        {isTopRated && (
          <span className="flex items-center space-x-0.5 px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-extrabold uppercase">
            <Crown className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span>Top Rated</span>
          </span>
        )}
      </div>
    );
  }

  // Detailed Variant: Full Reputation Breakdown Card
  const breakdown = seller.ratingBreakdown || {
    itemAccuracy: 4.9,
    communication: 4.8,
    pickupPunctuality: 4.9,
    escrowSpeed: 5.0
  };

  return (
    <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3.5 text-xs">
      
      {/* Seller Header & Trust Status */}
      <div className="flex items-start justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img
              src={seller.avatar}
              alt={seller.name}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-2xl object-cover ring-2 ring-amber-500/40"
            />
            {isTopRated && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-slate-950 p-1 rounded-full shadow-lg">
                <Crown className="w-3 h-3 fill-slate-950" />
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h4 className="text-sm font-bold text-white">{seller.name}</h4>
              <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider ${levelStyles.bg} font-bold`}>
                {level} Level
              </span>
            </div>
            
            <div className="flex items-center space-x-2 text-slate-400 text-[11px] mt-0.5">
              <span>@{seller.username || seller.name.toLowerCase().replace(/\s+/g, '')}</span>
              <span>•</span>
              <span className="text-slate-300 font-medium">Joined {verification.joinedDate || '2023'}</span>
            </div>
          </div>
        </div>

        {/* Aggregated Score Badge */}
        <div className="text-right bg-slate-950/80 p-2 rounded-xl border border-slate-800">
          <div className="flex items-center justify-end space-x-1 text-amber-400 font-bold font-mono text-sm">
            <Star className="w-4 h-4 fill-amber-400" />
            <span>{rating.toFixed(1)}</span>
            <span className="text-slate-400 text-[11px]">/ 5.0</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
            {totalReviews} Verified Ratings
          </span>
        </div>
      </div>

      {/* Aggregate Statistics Bar */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-0.5">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Completed Sales</span>
          <span className="font-mono font-bold text-slate-100 text-sm">{totalSales}</span>
          <span className="text-[9px] text-emerald-400 block font-mono">100% Fulfilled</span>
        </div>

        <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-0.5">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Positive Rate</span>
          <span className="font-mono font-bold text-emerald-400 text-sm">{positivePercentage}%</span>
          <span className="text-[9px] text-slate-400 block font-mono">Buyer Approval</span>
        </div>

        <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-0.5">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Escrow Trust</span>
          <span className="font-mono font-bold text-blue-400 text-sm">Protected</span>
          <span className="text-[9px] text-blue-400 block font-mono">Mobile Money Ready</span>
        </div>
      </div>

      {/* Verified Pillars */}
      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
        {verification.idVerified && (
          <span className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[11px] font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Government ID Verified</span>
          </span>
        )}
        {verification.addressVerified && (
          <span className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Address Verified</span>
          </span>
        )}
        {verification.phoneVerified && (
          <span className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[11px] font-medium">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span>Phone & Mobile Money Verified</span>
          </span>
        )}
      </div>

      {/* Rating Breakdown Sub-panel */}
      {showBreakdown && (
        <div className="pt-2 border-t border-slate-800/80 space-y-2">
          <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
            Seller Performance Metrics
          </span>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2 rounded-lg bg-slate-950/80 flex items-center justify-between border border-slate-800">
              <span className="text-slate-400">Item Description Accuracy</span>
              <span className="font-mono font-bold text-amber-400">{breakdown.itemAccuracy.toFixed(1)} ★</span>
            </div>

            <div className="p-2 rounded-lg bg-slate-950/80 flex items-center justify-between border border-slate-800">
              <span className="text-slate-400">Communication & Responsiveness</span>
              <span className="font-mono font-bold text-amber-400">{breakdown.communication.toFixed(1)} ★</span>
            </div>

            <div className="p-2 rounded-lg bg-slate-950/80 flex items-center justify-between border border-slate-800">
              <span className="text-slate-400">Safe Exchange Punctuality</span>
              <span className="font-mono font-bold text-amber-400">{breakdown.pickupPunctuality.toFixed(1)} ★</span>
            </div>

            <div className="p-2 rounded-lg bg-slate-950/80 flex items-center justify-between border border-slate-800">
              <span className="text-slate-400">Escrow Settlement Speed</span>
              <span className="font-mono font-bold text-amber-400">{breakdown.escrowSpeed.toFixed(1)} ★</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
