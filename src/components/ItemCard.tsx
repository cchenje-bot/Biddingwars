import React from 'react';
import { Item } from '../types';
import { useApp } from '../context/AppContext';
import { 
  Star, 
  MapPin, 
  ShieldCheck, 
  Gavel, 
  Zap, 
  Eye, 
  Tag, 
  CheckCircle2,
  CheckSquare,
  Square
} from 'lucide-react';
import { CATEGORY_FEES } from '../data/categoryFees';
import { SellerReputationBadge } from './SellerReputationBadge';
import { AuctionCountdownTimer } from './AuctionCountdownTimer';

interface ItemCardProps {
  item: Item;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const { 
    theme,
    setSelectedItem, 
    toggleWatchItem, 
    setOpenEscrowModalForItem, 
    formatPrice,
    isSelectionMode,
    selectedItemIds,
    toggleSelectItem,
    getUserAutoBid
  } = useApp();

  const feeInfo = CATEGORY_FEES[item.category] || { feePercentage: 4.5 };
  const isSelected = selectedItemIds.includes(item.id);
  const activeAutoBid = getUserAutoBid(item.id);

  const handleCardClick = () => {
    if (isSelectionMode) {
      toggleSelectItem(item.id);
    } else {
      setSelectedItem(item);
    }
  };

  return (
    <div 
      onClick={handleCardClick}
      className={`group relative rounded-2xl overflow-hidden shadow-md transition-all duration-300 flex flex-col cursor-pointer border ${
        theme === 'light'
          ? isSelected
            ? 'bg-amber-50/80 border-amber-500 ring-2 ring-amber-500/60 shadow-xl'
            : 'bg-white border-slate-200 hover:border-amber-500 hover:shadow-xl'
          : isSelected
            ? 'bg-amber-500/[0.03] border-amber-500 ring-2 ring-amber-500/60 shadow-2xl shadow-amber-500/10'
            : 'bg-[#141417] border-white/5 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/5'
      }`}
    >
      {/* Thumbnail Image Container */}
      <div className="relative aspect-[4/3] w-full bg-[#1C1C21] overflow-hidden">
        <img
          src={item.images[0] || 'https://picsum.photos/400/300'}
          alt={item.title}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isSelected ? 'scale-105 brightness-110' : 'group-hover:scale-105'
          }`}
        />

        {/* Gradient Overlay */}
        <div className={`absolute inset-0 pointer-events-none ${
          theme === 'light'
            ? 'bg-gradient-to-t from-slate-900/60 via-transparent to-black/20'
            : 'bg-gradient-to-t from-[#141417] via-transparent to-black/30'
        }`} />

        {/* Multi-Select Power Checkbox Toggle */}
        {(isSelectionMode || isSelected) && (
          <div className="absolute top-3 left-3 z-20">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleSelectItem(item.id);
              }}
              className={`p-1.5 rounded-xl backdrop-blur-md border shadow-lg transition-all flex items-center space-x-1 ${
                isSelected
                  ? 'bg-amber-500 text-black border-amber-400 font-extrabold'
                  : 'bg-black/80 text-white/80 border-white/20 hover:border-amber-400'
              }`}
            >
              {isSelected ? (
                <CheckSquare className="w-4 h-4 text-black" />
              ) : (
                <Square className="w-4 h-4 text-white/70" />
              )}
              {isSelected && <span className="text-[10px] uppercase font-bold pr-1">Selected</span>}
            </button>
          </div>
        )}

        {/* Top Badges: Condition, Countdown Badge & Watch Button */}
        <div className={`absolute top-3 right-3 flex items-center gap-1.5 ${isSelectionMode || isSelected ? 'left-auto' : 'left-3 justify-between'}`}>
          {!(isSelectionMode || isSelected) && (
            <div className="flex items-center space-x-1.5">
              <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-amber-500 border border-white/10">
                {item.condition}
              </span>
              <AuctionCountdownTimer endTime={item.endTime} variant="badge" />
            </div>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWatchItem(item.id);
            }}
            className={`p-1.5 rounded-lg backdrop-blur-md transition-all ${
              item.isWatched
                ? 'bg-amber-500 text-black shadow-md'
                : 'bg-black/60 text-white/60 hover:text-white border border-white/10'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${item.isWatched ? 'fill-black' : ''}`} />
          </button>
        </div>

        {/* Bottom Image Info: Distance & City */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1.5">
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-white/80 border border-white/10 text-[11px]">
              <MapPin className="w-3 h-3 text-amber-500" />
              <span className="font-semibold">{item.location.city}</span>
              <span className="text-white/40 hidden sm:inline">• {item.location.distanceKm} km</span>
            </div>

            {activeAutoBid && activeAutoBid.isActive && (
              <div className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-black text-[10px] flex items-center space-x-1 shadow-md animate-pulse">
                <Zap className="w-3 h-3 fill-slate-950" />
                <span>Auto ({formatPrice(activeAutoBid.maxAmount)})</span>
              </div>
            )}
          </div>

          <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 backdrop-blur-md text-emerald-400 text-[10px] font-mono border border-emerald-500/20">
            {feeInfo.feePercentage}% Fee
          </span>
        </div>
      </div>

      {/* Card Content Area */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        <div>
          {/* Title & Seller Verification */}
          <div className="flex items-start justify-between gap-2">
            <h3 className={`text-sm font-bold transition-colors line-clamp-2 leading-snug ${
              theme === 'light' ? 'text-slate-900 group-hover:text-amber-600' : 'text-white group-hover:text-amber-500'
            }`}>
              {item.title}
            </h3>
          </div>

          {/* Seller Reputation Badge */}
          <div className={`mt-2.5 pt-2 border-t flex items-center justify-between gap-1 ${
            theme === 'light' ? 'border-slate-200' : 'border-white/5'
          }`}>
            <div className="flex items-center space-x-2 truncate">
              <img
                src={item.seller.avatar}
                alt={item.seller.name}
                referrerPolicy="no-referrer"
                className="w-5 h-5 rounded-full object-cover ring-1 ring-black/10 shrink-0"
              />
              <span className={`truncate text-xs font-medium ${theme === 'light' ? 'text-slate-700' : 'text-white/80'}`}>
                {item.seller.name}
              </span>
            </div>
            <SellerReputationBadge seller={item.seller} variant="compact" />
          </div>
        </div>

        {/* Live Countdown Bar */}
        <AuctionCountdownTimer endTime={item.endTime} variant="compact" />

        {/* Pricing & Bidding Row */}
        <div className={`pt-2 border-t flex items-end justify-between ${
          theme === 'light' ? 'border-slate-200' : 'border-white/5'
        }`}>
          <div>
            <span className={`text-[10px] block mb-0.5 uppercase tracking-wider font-semibold ${
              theme === 'light' ? 'text-slate-500' : 'text-white/30'
            }`}>Current Bid</span>
            <div className={`text-lg sm:text-xl font-bold flex items-baseline space-x-1 ${
              theme === 'light' ? 'text-slate-900' : 'text-white'
            }`}>
              <span>{formatPrice(item.currentBid)}</span>
              <span className={`text-[10px] font-sans font-normal ${
                theme === 'light' ? 'text-slate-500' : 'text-white/30'
              }`}>({item.bidsCount})</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col items-end gap-1">
            <span className={`text-[10px] ${theme === 'light' ? 'text-slate-500' : 'text-white/30'}`}>
              Fee: {formatPrice((item.currentBid * feeInfo.feePercentage)/100)}
            </span>
            <div className="flex items-center space-x-1.5">
              {item.buyItNowPrice && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenEscrowModalForItem(item);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold text-xs border border-emerald-500/20 transition-colors"
                  title={`Buy instantly via Mobile Money`}
                >
                  Buy {formatPrice(item.buyItNowPrice)}
                </button>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedItem(item);
                }}
                className={`text-xs font-bold px-3.5 py-2 rounded-lg transition-colors flex items-center space-x-1 shadow-sm ${
                  theme === 'light'
                    ? 'bg-slate-900 hover:bg-amber-500 text-white hover:text-black'
                    : 'bg-white hover:bg-amber-500 text-black'
                }`}
              >
                <Gavel className="w-3.5 h-3.5" />
                <span>Bid</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
