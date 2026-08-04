import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  MapPin, 
  ShieldCheck, 
  Navigation, 
  Building2, 
  Compass, 
  CheckCircle2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const LocalMapModal: React.FC = () => {
  const { isMapModalOpen, setIsMapModalOpen, filters, setFilters, filteredItems, setSelectedItem } = useApp();

  if (!isMapModalOpen) return null;

  const safeZones = [
    { name: 'Police Station Lobby - 3rd Street', type: 'Police Precinct', address: '120 S 3rd St', badge: '24/7 Monitored' },
    { name: 'Bank of America Vault Lobby', type: 'Bank Branch', address: '450 Wilshire Blvd', badge: 'Armed Guard On-Duty' },
    { name: 'Metro Station Public Plaza', type: 'Transit Hub', address: '7th & Flower Metro', badge: 'High Visibility Plaza' },
    { name: 'Public Library Main Entrance', type: 'Civic Building', address: '630 W 5th St', badge: 'Civic Safety Zone' }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 space-y-5 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-100">Local Pickup Radius & Safe Exchange Zones</h3>
                <p className="text-xs text-slate-400">Search local items within your distance radius</p>
              </div>
            </div>

            <button
              onClick={() => setIsMapModalOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Radius Selector */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-slate-200">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Current Search Radius: <strong className="text-amber-400 font-mono">{filters.maxDistanceKm} km</strong></span>
            </div>

            <div className="flex items-center space-x-1.5">
              {[5, 15, 25, 50, 100].map(dist => (
                <button
                  key={dist}
                  onClick={() => setFilters(f => ({ ...f, maxDistanceKm: dist }))}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    filters.maxDistanceKm === dist
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {dist} km
                </button>
              ))}
            </div>
          </div>

          {/* Visual Map Canvas Representation */}
          <div className="relative aspect-[16/9] w-full bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 p-6 flex flex-col justify-between">
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

            {/* Radar Radius Rings Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-48 h-48 rounded-full border border-amber-500/20 animate-ping opacity-25" />
              <div className="w-80 h-80 rounded-full border border-amber-500/10" />
            </div>

            <div className="relative z-10 flex justify-between items-start">
              <span className="px-3 py-1 rounded-full bg-slate-900/90 text-amber-400 border border-amber-500/30 text-xs font-bold flex items-center space-x-1.5">
                <Navigation className="w-3.5 h-3.5" />
                <span>Your Center Location: Downtown Metro (90210)</span>
              </span>

              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                {filteredItems.length} Local Items Nearby
              </span>
            </div>

            {/* Simulated Pins inside Map */}
            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-3 my-auto">
              {filteredItems.slice(0, 6).map(item => (
                <div
                  key={item.id}
                  onClick={() => {
                    setIsMapModalOpen(false);
                    setSelectedItem(item);
                  }}
                  className="p-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 cursor-pointer transition-all flex items-center space-x-2"
                >
                  <img src={item.images[0]} alt={item.title} referrerPolicy="no-referrer" className="w-8 h-8 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <h5 className="text-[11px] font-bold text-slate-200 truncate">{item.title}</h5>
                    <p className="text-[10px] text-amber-400 font-mono">${item.currentBid} • {item.location.distanceKm}km away</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative z-10 text-[11px] text-slate-400 text-center">
              Click any local item pin on map to inspect bidding details.
            </div>
          </div>

          {/* Safe Exchange Zones List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Safe Pickup Exchange Zones in Radius</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {safeZones.map((zone, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex justify-between items-start">
                    <h5 className="text-xs font-bold text-slate-200">{zone.name}</h5>
                    <span className="text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {zone.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">{zone.address} • {zone.type}</p>
                </div>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
