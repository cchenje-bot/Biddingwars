import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Upload, 
  Tag, 
  DollarSign, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Image as ImageIcon,
  CheckCircle2,
  Plus,
  Trash2,
  QrCode,
  Camera,
  Sparkles,
  Zap
} from 'lucide-react';
import { CATEGORY_FEES } from '../data/categoryFees';
import { CategoryType, ItemCondition } from '../types';
import { QRBarcodeScannerModal } from './QRBarcodeScannerModal';
import { CatalogProduct } from '../data/barcodeCatalog';
import { motion, AnimatePresence } from 'motion/react';

export const CreateListingModal: React.FC = () => {
  const { isCreateListingOpen, setIsCreateListingOpen, createListing, currentUser, countryConfig, countryTheme } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // QR / Barcode Scanner Modal State
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [scannedBannerMsg, setScannedBannerMsg] = useState<string | null>(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('Electronics & Tech');
  const [condition, setCondition] = useState<ItemCondition>('Like New');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800'
  ]);
  const [imageUrlInput, setImageUrlInput] = useState('');

  const [startingBid, setStartingBid] = useState<number>(50);
  const [reservePrice, setReservePrice] = useState<number | undefined>(undefined);
  const [buyItNowPrice, setBuyItNowPrice] = useState<number | undefined>(undefined);
  const [durationDays, setDurationDays] = useState<number>(3);

  const [city, setCity] = useState(countryConfig.capital);
  const [zipCode, setZipCode] = useState('00100');
  const availableZones = countryConfig.safeExchangeZones[city] || countryConfig.safeExchangeZones[countryConfig.capital] || ['Central Police Station Lobby'];
  const [safeExchangeZone, setSafeExchangeZone] = useState(availableZones[0] || 'Central Police Hub');
  const [addressName, setAddressName] = useState(city + ' CBD Marketplace');
  const [localPickup, setLocalPickup] = useState(true);
  const [shippingAvailable, setShippingAvailable] = useState(false);
  const [shippingCost, setShippingCost] = useState(15);

  if (!isCreateListingOpen) return null;

  const categories = Object.keys(CATEGORY_FEES) as CategoryType[];
  const conditions: ItemCondition[] = ['New', 'Like New', 'Good', 'Vintage & Antique', 'Refurbished'];

  const handleScanProductComplete = (product: CatalogProduct) => {
    setTitle(product.title);
    setCategory(product.category);
    setCondition(product.condition);
    setDescription(product.description);
    if (product.imageUrl) {
      setImages([product.imageUrl]);
    }
    setStartingBid(product.suggestedStartingBid);
    setBuyItNowPrice(product.suggestedBuyItNow);
    setScannedBannerMsg(`Scanned "${product.title}" barcode! Details & pricing auto-filled.`);
  };

  const handleAddImage = () => {
    if (imageUrlInput.trim()) {
      setImages(prev => [...prev, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const endTime = new Date(Date.now() + durationDays * 24 * 3600 * 1000).toISOString();

    createListing({
      title,
      category,
      condition,
      description: description || 'Local item listed for bidding on Bidding Wars platform.',
      images: images.length > 0 ? images : ['https://picsum.photos/600/400'],
      startingBid: Number(startingBid) || 10,
      currentBid: Number(startingBid) || 10,
      buyItNowPrice: buyItNowPrice ? Number(buyItNowPrice) : undefined,
      reservePrice: reservePrice ? Number(reservePrice) : undefined,
      endTime,
      location: {
        addressName,
        city,
        state: countryConfig.code,
        country: countryConfig.name,
        countryCode: countryConfig.code,
        distanceKm: 1.5,
        lat: currentUser.location.lat,
        lng: currentUser.location.lng,
        safeExchangeZone
      },
      deliveryOptions: {
        localPickup,
        localDelivery: false,
        shippingAvailable,
        shippingCost: shippingAvailable ? Number(shippingCost) : undefined
      }
    });

    // Reset Form
    setStep(1);
    setTitle('');
  };

  const currentFeeInfo = CATEGORY_FEES[category];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/50">
            <div>
              <h3 className="text-lg font-extrabold text-slate-100">Create New Local Listing</h3>
              <p className="text-xs text-slate-400">Step {step} of 3: {step === 1 ? 'Item Details' : step === 2 ? 'Pricing & Auction Duration' : 'Local Pickup & Safe Zone'}</p>
            </div>

            <button
              onClick={() => setIsCreateListingOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wizard Step Progress Bar */}
          <div className="w-full bg-slate-800 h-1">
            <div 
              className="bg-amber-500 h-1 transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          <form onSubmit={handlePublish} className="p-6 space-y-5">
            
            {/* STEP 1: ITEM DETAILS */}
            {step === 1 && (
              <div className="space-y-4">
                
                {/* QR / Barcode Scanner Banner Trigger */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/15 to-orange-500/10 border border-amber-500/30 flex items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-amber-500 text-slate-950 font-black shadow-md shrink-0">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-100 flex items-center space-x-1.5">
                        <span>Scan Product Barcode</span>
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px]">AI Auto-Fill</span>
                      </h4>
                      <p className="text-[11px] text-slate-400">Scan box barcode or QR to pre-fill specs, category & suggested pricing</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsScannerOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center space-x-1.5 shrink-0"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Scan Barcode</span>
                  </button>
                </div>

                {scannedBannerMsg && (
                  <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{scannedBannerMsg}</span>
                  </div>
                )}

                {/* Title Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Item Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1970s Vintage Leather Jacket, M2 MacBook Air..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                {/* Category & Fee preview */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-bold text-slate-300">Category *</label>
                    <span className="text-xs text-amber-400 font-mono font-semibold">
                      Platform Fee: {currentFeeInfo.feePercentage}%
                    </span>
                  </div>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CategoryType)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat} ({CATEGORY_FEES[cat].feePercentage}% fee)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Item Condition */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">Condition *</label>
                  <div className="flex flex-wrap gap-2">
                    {conditions.map(cond => (
                      <button
                        type="button"
                        key={cond}
                        onClick={() => setCondition(cond)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          condition === cond
                            ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                        }`}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Description & Authenticity Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Provide details about item condition, history, included accessories, or local testing options..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                {/* Photo Gallery Links */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Photo URLs</label>
                  <div className="flex space-x-2 mb-2">
                    <input
                      type="url"
                      placeholder="Paste image URL (https://...)"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddImage}
                      className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center space-x-1"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add</span>
                    </button>
                  </div>

                  {/* Thumbnail Previews */}
                  <div className="flex flex-wrap gap-2">
                    {images.map((img, idx) => (
                      <div key={idx} className="relative w-16 h-16 rounded-xl overflow-hidden border border-slate-700 group">
                        <img src={img} alt="Preview" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute inset-0 bg-red-950/80 text-red-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!title.trim()}
                    className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl disabled:opacity-50 transition-all"
                  >
                    Next: Pricing & Duration →
                  </button>
                </div>

              </div>
            )}

            {/* STEP 2: PRICING & AUCTION DURATION */}
            {step === 2 && (
              <div className="space-y-4">
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Starting Bid ($) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={startingBid}
                      onChange={(e) => setStartingBid(Number(e.target.value))}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm font-bold font-mono text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Buy-It-Now Price ($ optional)</label>
                    <input
                      type="number"
                      placeholder="e.g. 500"
                      value={buyItNowPrice || ''}
                      onChange={(e) => setBuyItNowPrice(e.target.value ? Number(e.target.value) : undefined)}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm font-bold font-mono text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Reserve Price ($ optional)</label>
                  <input
                    type="number"
                    placeholder="Minimum hidden price required for item sale"
                    value={reservePrice || ''}
                    onChange={(e) => setReservePrice(e.target.value ? Number(e.target.value) : undefined)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">If bids do not reach reserve price, auction ends without sale obligation.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">Auction Duration</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 3, 5, 7].map(d => (
                      <button
                        type="button"
                        key={d}
                        onClick={() => setDurationDays(d)}
                        className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                          durationDays === d
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                        }`}
                      >
                        {d} {d === 1 ? 'Day' : 'Days'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2 text-slate-400 hover:text-white text-xs font-semibold"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-all"
                  >
                    Next: Location & Pickup →
                  </button>
                </div>

              </div>
            )}

            {/* STEP 3: LOCATION & SAFE PICKUP ZONE */}
            {step === 3 && (
              <div className="space-y-4">
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">City / Neighborhood</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Zip Code</label>
                    <input
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Designated Safe Pickup Zone *</label>
                  <select
                    value={safeExchangeZone}
                    onChange={(e) => setSafeExchangeZone(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-emerald-400 font-semibold focus:outline-none"
                  >
                    <option value="Police Station Lobby - 3rd Street">🛡️ Police Precinct Lobby - 3rd Street</option>
                    <option value="Bank of America Vault Lobby">🏦 Bank of America Vault Lobby</option>
                    <option value="Metro Station Public Plaza">🚉 Metro Station Public Plaza</option>
                    <option value="Public Library Main Entrance">📚 Public Library Main Entrance</option>
                  </select>
                </div>

                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                  <span className="font-bold text-amber-400">Escrow Guarantee Preview:</span>
                  <p className="text-slate-300 leading-snug">
                    When winning bidder pays, funds are locked in Escrow. You will meet buyer at <strong className="text-emerald-400">{safeExchangeZone}</strong> to verify the item before releasing funds.
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2 text-slate-400 hover:text-white text-xs font-semibold"
                  >
                    ← Back
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                  >
                    🚀 Publish Listing Now
                  </button>
                </div>

              </div>
            )}

          </form>

        </motion.div>

        {/* QR & Barcode Camera Scanner Modal */}
        <QRBarcodeScannerModal
          isOpen={isScannerOpen}
          onClose={() => setIsScannerOpen(false)}
          onScanComplete={handleScanProductComplete}
        />
      </div>
    </AnimatePresence>
  );
};
