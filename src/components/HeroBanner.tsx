import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Lock, MessageCircle, MapPin, Zap, ArrowRight } from 'lucide-react';
import { CATEGORY_FEES } from '../data/categoryFees';
import { CategoryType } from '../types';

export const HeroBanner: React.FC = () => {
  const { theme, filters, setFilters, setIsMapModalOpen, setIsVerificationModalOpen, countryConfig, countryTheme } = useApp();

  const categories = Object.keys(CATEGORY_FEES) as CategoryType[];

  return (
    <div className={`relative overflow-hidden pt-6 pb-8 border-b transition-colors ${
      theme === 'light' ? 'bg-white border-slate-200' : 'bg-[#0E0E11] border-white/5'
    }`}>
      
      {/* Background Subtle Glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 blur-3xl pointer-events-none opacity-20"
        style={{ backgroundColor: countryTheme.primaryColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Headline & Badge */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className={`inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border text-xs font-bold tracking-wider uppercase ${countryTheme.badgeBg} ${countryTheme.badgeText} ${countryTheme.badgeBorder}`}>
            <Zap className="w-3.5 h-3.5" style={{ color: countryTheme.primaryColor }} />
            <span>{countryConfig.flag} {countryConfig.name} AUCTIONS & ESCROW MARKETPLACE</span>
          </div>

          <h1 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter leading-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Buy & Sell in {countryConfig.name} with <br />
            <span style={{ color: countryTheme.primaryColor }}>
              100% Locked Escrow Protection.
            </span>
          </h1>

          <p className={`text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto ${
            theme === 'light' ? 'text-slate-600' : 'text-white/60'
          }`}>
            Bidding Wars connects buyers and sellers in <strong>{countryConfig.capital}</strong>, {countryConfig.cities.slice(1, 4).join(', ')} and across {countryConfig.name}. Place bids or buy instantly in <strong>{countryConfig.currency.code} ({countryConfig.currency.symbol})</strong> with locked Escrow protection.
          </p>
        </div>

        {/* 4 Key Pillars Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          
          <div className={`p-3.5 rounded-2xl border flex items-start space-x-3 transition-colors ${
            theme === 'light' ? 'bg-slate-50 border-slate-200 shadow-sm' : 'bg-[#141417] border-white/5'
          }`}>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex-shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h4 className={`text-xs font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Escrow Guard</h4>
              <p className={`text-[11px] mt-0.5 ${theme === 'light' ? 'text-slate-500' : 'text-white/40'}`}>Funds held safely until in-person inspection.</p>
            </div>
          </div>

          <div className={`p-3.5 rounded-2xl border flex items-start space-x-3 transition-colors ${
            theme === 'light' ? 'bg-slate-50 border-slate-200 shadow-sm' : 'bg-[#141417] border-white/5'
          }`}>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 flex-shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <h4 className={`text-xs font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Live Price Offers</h4>
              <p className={`text-[11px] mt-0.5 ${theme === 'light' ? 'text-slate-500' : 'text-white/40'}`}>Chat & negotiate price directly with seller.</p>
            </div>
          </div>

          <button 
            onClick={() => setIsVerificationModalOpen(true)}
            className={`p-3.5 rounded-2xl border hover:border-blue-500/40 flex items-start space-x-3 text-left transition-colors ${
              theme === 'light' ? 'bg-slate-50 border-slate-200 shadow-sm' : 'bg-[#141417] border-white/5'
            }`}
          >
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className={`text-xs font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>ID Verified Sellers</h4>
              <p className={`text-[11px] mt-0.5 ${theme === 'light' ? 'text-slate-500' : 'text-white/40'}`}>Badge levels: Bronze to Platinum status.</p>
            </div>
          </button>

          <button 
            onClick={() => setIsMapModalOpen(true)}
            className={`p-3.5 rounded-2xl border hover:border-amber-500/40 flex items-start space-x-3 text-left transition-colors ${
              theme === 'light' ? 'bg-slate-50 border-slate-200 shadow-sm' : 'bg-[#141417] border-white/5'
            }`}
          >
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 flex-shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h4 className={`text-xs font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Safe Pickup Zones</h4>
              <p className={`text-[11px] mt-0.5 ${theme === 'light' ? 'text-slate-500' : 'text-white/40'}`}>Meet at nearby police lobbies & public hubs.</p>
            </div>
          </button>

        </div>

        {/* Transparent Category Platform Fee Quick Pills */}
        <div className="mt-6 pt-4 border-t border-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">
              Categories & Platform Fee Rates
            </span>
            <button 
              onClick={() => setFilters(f => ({ ...f, category: 'All' }))}
              className="text-xs text-amber-500 hover:underline flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setFilters(f => ({ ...f, category: 'All' }))}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                filters.category === 'All'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'bg-[#1C1C21] text-white/70 hover:text-white border border-white/5'
              }`}
            >
              All Items
            </button>

            {categories.map(cat => {
              const feeInfo = CATEGORY_FEES[cat];
              const isSelected = filters.category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilters(f => ({ ...f, category: cat }))}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap flex items-center space-x-2 transition-all ${
                    isSelected
                      ? 'bg-amber-500 text-black font-bold'
                      : 'bg-[#1C1C21] text-white/70 hover:text-white border border-white/5'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono ${
                    isSelected 
                      ? 'bg-black/20 text-black font-bold' 
                      : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                  }`}>
                    {feeInfo.feePercentage}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

