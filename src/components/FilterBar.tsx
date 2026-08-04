import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  SlidersHorizontal, 
  MapPin, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  ArrowUpDown,
  Navigation,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  CheckSquare
} from 'lucide-react';
import { ItemCondition } from '../types';

export const FilterBar: React.FC = () => {
  const { 
    theme,
    filters, 
    setFilters, 
    resetFilters, 
    filteredItems, 
    userGeolocation, 
    requestGeolocation, 
    resetToAutoDistance, 
    setManualDistanceOverride,
    isSelectionMode,
    setIsSelectionMode,
    selectedItemIds
  } = useApp();

  const conditions: (ItemCondition | 'All')[] = ['All', 'New', 'Like New', 'Good', 'Vintage & Antique', 'Refurbished'];
  const distances = [5, 15, 25, 50, 100, 500];

  const handleDistanceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const km = Number(e.target.value);
    setManualDistanceOverride(km);
  };

  return (
    <div className={`border-b p-4 transition-colors ${
      theme === 'light' ? 'bg-slate-50 border-slate-200 text-slate-900' : 'bg-[#0E0E11] border-white/5 text-white'
    }`}>
      <div className="max-w-7xl mx-auto space-y-3">
        
        {/* Top Row Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          <div className={`flex items-center space-x-2 text-xs font-semibold ${theme === 'light' ? 'text-slate-700' : 'text-white/70'}`}>
            <SlidersHorizontal className="w-4 h-4 text-amber-500" />
            <span className={`uppercase text-[10px] tracking-widest font-bold ${theme === 'light' ? 'text-slate-500' : 'text-white/30'}`}>Filters</span>
            <span className={`px-2 py-0.5 rounded-md text-amber-600 font-bold border ${
              theme === 'light' ? 'bg-white border-slate-300' : 'bg-[#1C1C21] border-white/5'
            }`}>
              {filteredItems.length} {filteredItems.length === 1 ? 'Item' : 'Items'}
            </span>

            {/* Geolocation Live Badge */}
            {userGeolocation.status === 'detecting' ? (
              <span className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[11px] font-bold animate-pulse">
                <Navigation className="w-3 h-3 animate-spin text-amber-400" />
                <span>Locating GPS...</span>
              </span>
            ) : userGeolocation.status === 'granted' && !userGeolocation.isManualOverride ? (
              <span 
                title={`GPS Active: Lat ${userGeolocation.latitude?.toFixed(2)}, Lng ${userGeolocation.longitude?.toFixed(2)}`}
                className="flex items-center space-x-1 px-2 py-0.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-extrabold"
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span>GPS Auto-Local</span>
              </span>
            ) : userGeolocation.isManualOverride ? (
              <span className="flex items-center space-x-1 px-2 py-0.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-[11px] font-medium">
                <span>Manual Override</span>
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">

            {/* Geolocation Distance Selector & Manual Override Box */}
            <div className="flex items-center space-x-1.5 bg-[#1C1C21] border border-white/5 rounded-xl px-2.5 py-1.5 text-xs text-[#E0E0E0]">
              <div className="relative flex items-center">
                <MapPin className={`w-3.5 h-3.5 ${userGeolocation.status === 'granted' && !userGeolocation.isManualOverride ? 'text-emerald-400' : 'text-amber-500'}`} />
                {userGeolocation.status === 'granted' && !userGeolocation.isManualOverride && (
                  <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                )}
              </div>

              <span className="text-white/40 font-medium">Radius:</span>
              <select
                value={filters.maxDistanceKm}
                onChange={handleDistanceChange}
                className="bg-transparent text-amber-500 font-bold focus:outline-none cursor-pointer"
              >
                {distances.map(d => (
                  <option key={d} value={d} className="bg-[#1C1C21] text-[#E0E0E0]">
                    {d} km {d === userGeolocation.autoDistanceKm ? '(Local Auto)' : ''}
                  </option>
                ))}
              </select>

              {/* Reset to GPS Auto-Distance Button (shown if manually overridden) */}
              {userGeolocation.isManualOverride && userGeolocation.status === 'granted' && (
                <button
                  onClick={resetToAutoDistance}
                  title="Reset distance filter to auto-detected GPS local area (15 km)"
                  className="ml-1 px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[10px] font-extrabold border border-amber-500/40 transition-colors flex items-center space-x-1"
                >
                  <Navigation className="w-2.5 h-2.5 text-amber-300" />
                  <span>Use GPS (15km)</span>
                </button>
              )}

              {/* Re-trigger GPS Detection */}
              <button
                onClick={requestGeolocation}
                title="Re-detect my GPS location now"
                className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
              >
                <RefreshCw className={`w-3 h-3 ${userGeolocation.status === 'detecting' ? 'animate-spin text-amber-400' : ''}`} />
              </button>
            </div>

            {/* Local Pickup Only Toggle */}
            <button
              onClick={() => setFilters(f => ({ ...f, pickupOnly: !f.pickupOnly }))}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                filters.pickupOnly
                  ? 'bg-amber-500/10 text-amber-500 border-amber-500/30 font-bold'
                  : 'bg-[#1C1C21] text-white/60 border-white/5 hover:text-white'
              }`}
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Local Pickup Only</span>
            </button>

            {/* Verified Sellers Toggle */}
            <button
              onClick={() => setFilters(f => ({ ...f, verifiedSellersOnly: !f.verifiedSellersOnly }))}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                filters.verifiedSellersOnly
                  ? 'bg-blue-500/10 text-blue-400 border-blue-500/30 font-bold'
                  : 'bg-[#1C1C21] text-white/60 border-white/5 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Sellers Only</span>
            </button>

            {/* Sort Selector */}
            <div className="flex items-center space-x-1.5 bg-[#1C1C21] border border-white/5 rounded-xl px-3 py-1.5 text-xs text-[#E0E0E0]">
              <ArrowUpDown className="w-3.5 h-3.5 text-white/40" />
              <span className="text-white/40">Sort:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(f => ({ ...f, sortBy: e.target.value as any }))}
                className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
              >
                <option value="ending_soon" className="bg-[#1C1C21]">⏳ Ending Soonest</option>
                <option value="distance" className="bg-[#1C1C21]">📍 Nearest Location</option>
                <option value="highest_bid" className="bg-[#1C1C21]">💎 Highest Bid</option>
                <option value="lowest_bid" className="bg-[#1C1C21]">🏷️ Lowest Bid</option>
                <option value="newest" className="bg-[#1C1C21]">✨ Newly Listed</option>
              </select>
            </div>

            {/* Multi-Select Power Mode Toggle */}
            <button
              onClick={() => setIsSelectionMode(!isSelectionMode)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${
                isSelectionMode
                  ? 'bg-amber-500 text-black border-amber-400 shadow-lg shadow-amber-500/20'
                  : 'bg-[#1C1C21] text-amber-400 border-amber-500/30 hover:bg-amber-500/10'
              }`}
              title="Toggle Multi-Select Mode to select multiple items for side-by-side comparison or bulk actions"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>{isSelectionMode ? 'Multi-Select Active' : 'Select Items'}</span>
              {selectedItemIds.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-black/30 font-mono text-[10px]">
                  {selectedItemIds.length}
                </span>
              )}
            </button>

            {/* Reset Filters */}
            <button
              onClick={resetFilters}
              title="Reset all filters"
              className="p-1.5 rounded-xl bg-[#1C1C21] hover:bg-[#25252b] text-white/40 hover:text-white border border-white/5 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

          </div>
        </div>

        {/* Condition Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className={`text-[10px] uppercase tracking-widest font-bold mr-1 flex-shrink-0 ${
            theme === 'light' ? 'text-slate-500' : 'text-white/30'
          }`}>Condition:</span>
          {conditions.map(cond => {
            const isSelected = filters.condition === cond;
            return (
              <button
                key={cond}
                onClick={() => setFilters(f => ({ ...f, condition: cond }))}
                className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap border transition-all ${
                  isSelected
                    ? 'bg-amber-500/10 text-amber-600 border-amber-500/40 font-bold'
                    : theme === 'light'
                      ? 'bg-white text-slate-700 hover:text-slate-900 border-slate-300'
                      : 'bg-[#1C1C21] text-white/60 hover:text-white border-white/5'
                }`}
              >
                {cond}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};

