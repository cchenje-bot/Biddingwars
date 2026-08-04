import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckSquare, 
  Square, 
  Columns3, 
  Star, 
  Share2, 
  BellOff, 
  X, 
  Sparkles, 
  SlidersHorizontal,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BulkActionsBar: React.FC = () => {
  const { 
    isSelectionMode, 
    setIsSelectionMode, 
    selectedItemIds, 
    filteredItems, 
    selectAllFilteredItems, 
    clearSelectedItemIds, 
    bulkWatchSelectedItems, 
    bulkUnwatchSelectedItems, 
    setIsCompareModalOpen, 
    bulkClearNotifications,
    notifications,
    items
  } = useApp();

  const selectedCount = selectedItemIds.length;
  const totalCount = filteredItems.length;
  const areAllSelected = totalCount > 0 && selectedCount === totalCount;
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleCopyShareBatch = () => {
    if (selectedCount === 0) return;
    const selectedItemsList = items.filter(i => selectedItemIds.includes(i.id));
    const summary = selectedItemsList.map(i => `• ${i.title} - $${i.currentBid} (${i.location.city})`).join('\n');
    const fullText = `📱 Bidding Wars Item Comparison (${selectedCount} items):\n\n${summary}\n\nView live local auctions on Bidding Wars!`;
    
    navigator.clipboard.writeText(fullText);
    alert(`Copied batch summary of ${selectedCount} items to clipboard!`);
  };

  // If selection mode is off and nothing is selected, display a discrete floating toggle pill
  if (!isSelectionMode && selectedCount === 0) {
    return (
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsSelectionMode(true)}
          className="group flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-[#18181D] hover:bg-amber-500 text-amber-400 hover:text-black font-extrabold text-xs border border-amber-500/30 hover:border-amber-400 shadow-2xl shadow-amber-500/20 transition-all duration-300 transform hover:scale-105"
        >
          <SlidersHorizontal className="w-4 h-4 text-amber-400 group-hover:text-black transition-colors" />
          <span>Select Items</span>
          <span className="px-1.5 py-0.5 rounded-full bg-amber-500/20 group-hover:bg-black/20 text-[10px] font-mono">
            Power Mode
          </span>
        </button>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed bottom-6 left-4 right-4 max-w-4xl mx-auto z-50 pointer-events-auto"
      >
        <div className="bg-[#141418]/95 backdrop-blur-xl border border-amber-500/40 rounded-2xl p-3 shadow-2xl shadow-black/80 text-white space-y-2">
          
          <div className="flex flex-wrap items-center justify-between gap-3">
            
            {/* Left: Checkbox & Count Indicator */}
            <div className="flex items-center space-x-3">
              <button
                onClick={selectAllFilteredItems}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-white/10 transition-colors"
              >
                {areAllSelected ? (
                  <CheckSquare className="w-4 h-4 text-amber-400" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" />
                )}
                <span>{areAllSelected ? 'Deselect All' : 'Select All'}</span>
              </button>

              <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{selectedCount} Selected</span>
                <span className="text-white/40 font-mono text-[10px]">({totalCount} in view)</span>
              </div>
            </div>

            {/* Middle: Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              
              {/* Compare Button */}
              <button
                onClick={() => {
                  if (selectedCount < 2) {
                    alert('Please select at least 2 items to compare them side-by-side.');
                    return;
                  }
                  setIsCompareModalOpen(true);
                }}
                disabled={selectedCount < 2}
                className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${
                  selectedCount >= 2
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black border-amber-400 shadow-lg shadow-amber-500/20 hover:brightness-110'
                    : 'bg-slate-800/50 text-slate-500 border-white/5 cursor-not-allowed'
                }`}
              >
                <Columns3 className="w-4 h-4" />
                <span>Compare ({selectedCount})</span>
              </button>

              {/* Watch All Button */}
              <button
                onClick={bulkWatchSelectedItems}
                disabled={selectedCount === 0}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  selectedCount > 0
                    ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-amber-500/30'
                    : 'bg-slate-900/40 text-slate-600 border-white/5 cursor-not-allowed'
                }`}
                title="Add selected items to Watchlist"
              >
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                <span className="hidden sm:inline">Watch All</span>
              </button>

              {/* Share Batch Button */}
              <button
                onClick={handleCopyShareBatch}
                disabled={selectedCount === 0}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  selectedCount > 0
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-white/10'
                    : 'bg-slate-900/40 text-slate-600 border-white/5 cursor-not-allowed'
                }`}
                title="Copy formatted comparison text for selected items"
              >
                <Share2 className="w-3.5 h-3.5 text-blue-400" />
                <span className="hidden sm:inline">Share</span>
              </button>

              {/* Clear Notifications Button */}
              <button
                onClick={bulkClearNotifications}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-red-950/50 text-slate-300 hover:text-red-300 text-xs font-bold border border-white/10 hover:border-red-500/40 transition-colors"
                title="Clear all active notifications"
              >
                <BellOff className="w-3.5 h-3.5 text-red-400" />
                <span className="hidden md:inline">Clear Notifs</span>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-red-500 text-white font-mono text-[10px]">
                    {unreadCount}
                  </span>
                )}
              </button>

            </div>

            {/* Right: Exit Selection Mode */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  clearSelectedItemIds();
                  setIsSelectionMode(false);
                }}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-white/10 transition-colors"
                title="Exit Selection Mode"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Subtext info line */}
          {selectedCount < 2 && (
            <div className="text-[11px] text-amber-200/60 flex items-center space-x-1 px-1">
              <Info className="w-3 h-3 text-amber-400 shrink-0" />
              <span>Select 2 or more items to unlock side-by-side comparison matrix.</span>
            </div>
          )}

        </div>
      </motion.div>
    </AnimatePresence>
  );
};
