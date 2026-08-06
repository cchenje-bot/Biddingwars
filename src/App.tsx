import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { FilterBar } from './components/FilterBar';
import { CategoryNavBar } from './components/CategoryNavBar';
import { ItemCard } from './components/ItemCard';
import { ItemDetailModal } from './components/ItemDetailModal';
import { CreateListingModal } from './components/CreateListingModal';
import { EscrowModal } from './components/EscrowModal';
import { MessagingDrawer } from './components/MessagingDrawer';
import { SellerVerificationModal } from './components/SellerVerificationModal';
import { UserProfileModal } from './components/UserProfileModal';
import { LocalMapModal } from './components/LocalMapModal';
import { SafetyCenterModal } from './components/SafetyCenterModal';
import { BulkActionsBar } from './components/BulkActionsBar';
import { ItemComparisonModal } from './components/ItemComparisonModal';
import { AutoBidManagerModal } from './components/AutoBidManagerModal';
import { OnboardingTourModal } from './components/OnboardingTourModal';
import { AuthModal } from './components/AuthModal';
import { PushToast } from './components/PushToast';
import { Gavel, Search, RotateCcw, Plus, Lock, ShieldCheck, MapPin, ShieldAlert } from 'lucide-react';

function MainAppContent() {
  const { theme, filteredItems, resetFilters, setIsCreateListingOpen, setIsSafetyModalOpen } = useApp();

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 flex flex-col ${
      theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-[#0A0A0B] text-[#E0E0E0]'
    }`}>
      
      {/* Push Notification Toast */}
      <PushToast />

      {/* Top Navbar */}
      <Navbar />

      {/* Hero Banner with Key Pillars */}
      <HeroBanner />

      {/* Interactive Filter Bar */}
      <FilterBar />

      {/* Secondary Searchable Category & Niche Explorer Bar */}
      <CategoryNavBar />

      {/* Main Grid Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {filteredItems.length === 0 ? (
          <div className={`p-12 text-center rounded-3xl border space-y-4 max-w-md mx-auto my-12 transition-colors ${
            theme === 'light' ? 'bg-white border-slate-200 text-slate-800 shadow-xl' : 'bg-[#141417] border-white/5 text-white'
          }`}>
            <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h3 className={`text-lg font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              No items found matching your filters
            </h3>
            <p className={`text-xs leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-white/50'}`}>
              Try expanding your geolocation distance radius, selecting a different category, or resetting active filters.
            </p>
            <div className="pt-2 flex justify-center space-x-3">
              <button
                onClick={resetFilters}
                className={`px-4 py-2 font-bold text-xs rounded-xl border flex items-center space-x-1.5 transition-colors ${
                  theme === 'light' ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300' : 'bg-[#1C1C21] hover:bg-[#25252b] text-white/80 border-white/5'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset All Filters</span>
              </button>
              <button
                onClick={() => setIsCreateListingOpen(true)}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>List an Item</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className={`py-6 border-t px-6 text-[10px] uppercase tracking-widest font-semibold transition-colors ${
        theme === 'light' ? 'bg-white border-slate-200 text-slate-600' : 'bg-[#0E0E11] border-white/5 text-white/40'
      }`}>
        <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-md bg-amber-500 text-black flex items-center justify-center font-bold">
              <Gavel className="w-3.5 h-3.5" />
            </div>
            <span className={`font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              BIDDING<span className="text-amber-500">WARS</span>
            </span>
            <span className={theme === 'light' ? 'text-slate-400' : 'text-white/30'}>• LOCAL AUCTIONS & COMMERCE</span>
          </div>

          <div className={`flex items-center space-x-6 ${theme === 'light' ? 'text-slate-600' : 'text-white/40'}`}>
            <span className="flex items-center space-x-1"><Lock className="w-3.5 h-3.5 text-emerald-500 inline" /> Escrow Protection</span>
            <span className="flex items-center space-x-1"><ShieldCheck className="w-3.5 h-3.5 text-blue-500 inline" /> ID Verified Sellers</span>
            <button 
              onClick={() => setIsSafetyModalOpen(true)}
              className="flex items-center space-x-1 hover:text-red-500 transition-colors cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-red-500 inline" /> Safety & Fraud Hub
            </button>
          </div>

          <p className={theme === 'light' ? 'text-slate-400' : 'text-white/30'}>© 2026 Bidding Wars • All Rights Reserved</p>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ItemDetailModal />
      <CreateListingModal />
      <EscrowModal />
      <MessagingDrawer />
      <SellerVerificationModal />
      <UserProfileModal />
      <AuthModal />
      <LocalMapModal />
      <SafetyCenterModal />
      <ItemComparisonModal />
      <AutoBidManagerModal />
      <OnboardingTourModal />

      {/* Power User Floating Bulk Actions Bar */}
      <BulkActionsBar />

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
