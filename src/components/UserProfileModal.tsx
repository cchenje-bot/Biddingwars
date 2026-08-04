import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CategoryType, PriceDropAlertRule } from '../types';
import { 
  X, 
  Star, 
  ShieldCheck, 
  MapPin, 
  CheckCircle2, 
  MessageSquare,
  Award,
  Bell,
  Mail,
  Plus,
  Trash2,
  Zap,
  Check,
  AlertTriangle,
  Sliders,
  Tag,
  ToggleLeft,
  ToggleRight,
  Sparkles,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const UserProfileModal: React.FC = () => {
  const app = useApp();
  const { 
    isUserProfileOpen, 
    setIsUserProfileOpen, 
    selectedUserProfile, 
    addReviewForSeller,
    priceDropAlertRules,
    addPriceDropAlertRule,
    deletePriceDropAlertRule,
    togglePriceDropAlertRule,
    simulateCategoryPriceDrop,
    formatPrice,
    country,
    currentUser
  } = app;

  const [activeTab, setActiveTab] = useState<'profile' | 'alerts'>('alerts');

  // Form state for new price drop rule
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'All'>('Electronics & Tech');
  const [thresholdAmount, setThresholdAmount] = useState<number>(650);
  const [notifyEmail, setNotifyEmail] = useState<boolean>(true);
  const [notifyPush, setNotifyPush] = useState<boolean>(true);
  const [userEmail, setUserEmail] = useState<string>(currentUser?.username ? `${currentUser.username}@biddingwars.com` : 'cchenje@gmail.com');

  // Review form state
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewItemTitle, setReviewItemTitle] = useState('Local Item Purchase');

  // Simulator state
  const [simCategory, setSimCategory] = useState<CategoryType | 'All'>('Electronics & Tech');
  const [simPrice, setSimPrice] = useState<number>(599);

  if (!isUserProfileOpen || !selectedUserProfile) return null;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    addReviewForSeller(selectedUserProfile.id, reviewItemTitle, newRating, newComment.trim());
    setNewComment('');
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (thresholdAmount <= 0) return;

    addPriceDropAlertRule({
      category: selectedCategory,
      maxPriceThreshold: thresholdAmount,
      notifyViaEmail: notifyEmail,
      notifyViaPush: notifyPush,
      targetEmail: userEmail || 'cchenje@gmail.com',
      isActive: true
    });
  };

  const categoriesList: (CategoryType | 'All')[] = [
    'Electronics & Tech',
    'Fashion & Luxury',
    'Vehicles & Motors',
    'Vintage & Antiques',
    'Collectibles & Art',
    'Home & Furniture',
    'Sports & Outdoors',
    'All'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-5 sm:p-6 space-y-5 max-h-[90vh] overflow-y-auto"
        >
          {/* Header & Tab Bar */}
          <div className="space-y-4 border-b border-slate-800 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <Bell className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-slate-100">
                    User Profile & Notification Settings
                  </h3>
                  <p className="text-xs text-slate-400">
                    Configure automated category price drop threshold alerts & review trust ratings
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsUserProfileOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center p-1 bg-slate-950 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => setActiveTab('alerts')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                  activeTab === 'alerts'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span>Price Drop Alerts</span>
                <span className="px-1.5 py-0.5 rounded-full bg-slate-900/30 text-[10px] font-mono">
                  {priceDropAlertRules.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                  activeTab === 'profile'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Trust Profile & Reviews</span>
              </button>
            </div>
          </div>

          {activeTab === 'alerts' ? (
            <div className="space-y-5">
              {/* Profile Email Settings Banner */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-amber-400" />
                    <h4 className="text-xs font-extrabold text-slate-200 uppercase tracking-wider">
                      Notification Delivery Channels
                    </h4>
                  </div>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">
                    Active Router
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="text-[11px] text-slate-400 font-medium">Alert Target Email Address</label>
                    <input
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="e.g. alex@biddingwars.com"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                    <div className="space-y-0.5">
                      <span className="font-bold text-slate-200 block text-xs">Desktop Push Notifications</span>
                      <span className="text-[10px] text-slate-400 block">Instant browser popups</span>
                    </div>
                    <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-lg border border-emerald-500/30">
                      Enabled
                    </span>
                  </div>
                </div>
              </div>

              {/* Add New Category Price Drop Threshold Rule Form */}
              <form onSubmit={handleAddRule} className="p-4 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Plus className="w-4 h-4 text-amber-400" />
                    <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider">
                      Create Category Price Drop Threshold Alert
                    </h4>
                  </div>
                  <span className="text-[10px] text-slate-400 italic">Auto-notifies when price &le; limit</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Category Dropdown */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Target Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value as CategoryType | 'All')}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    >
                      {categoriesList.map(cat => (
                        <option key={cat} value={cat}>
                          {cat === 'All' ? '🌐 All Categories' : cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Price Threshold Input */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">
                      Price Threshold Limit ({country.currencySymbol} {country.currencyCode})
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-xs text-amber-400 font-bold">
                        {country.currencySymbol}
                      </span>
                      <input
                        type="number"
                        min="1"
                        value={thresholdAmount}
                        onChange={(e) => setThresholdAmount(Number(e.target.value))}
                        className="w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono font-bold text-slate-100 focus:outline-none focus:border-amber-500"
                        placeholder="650"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Options Checkboxes */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <label className="flex items-center space-x-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifyEmail}
                      onChange={(e) => setNotifyEmail(e.target.checked)}
                      className="rounded border-slate-700 text-amber-500 focus:ring-amber-500 bg-slate-900"
                    />
                    <span className="flex items-center space-x-1">
                      <Mail className="w-3.5 h-3.5 text-amber-400" />
                      <span>Send Email Alert</span>
                    </span>
                  </label>

                  <label className="flex items-center space-x-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifyPush}
                      onChange={(e) => setNotifyPush(e.target.checked)}
                      className="rounded border-slate-700 text-amber-500 focus:ring-amber-500 bg-slate-900"
                    />
                    <span className="flex items-center space-x-1">
                      <Bell className="w-3.5 h-3.5 text-amber-400" />
                      <span>Send Push Notification</span>
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="ml-auto py-2 px-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center space-x-1"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>Save Alert Rule</span>
                  </button>
                </div>
              </form>

              {/* Active Price Drop Threshold Rules List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider">
                    Active Category Price Threshold Rules ({priceDropAlertRules.length})
                  </h4>
                  <span className="text-[10px] text-slate-400">
                    Real-time automated price monitor
                  </span>
                </div>

                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {priceDropAlertRules.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center text-xs text-slate-500 italic">
                      No automated price drop rules created yet. Configure a category threshold above!
                    </div>
                  ) : (
                    priceDropAlertRules.map(rule => (
                      <div 
                        key={rule.id} 
                        className={`p-3.5 rounded-2xl border transition-all ${
                          rule.isActive 
                            ? 'bg-slate-950 border-slate-800 hover:border-amber-500/40' 
                            : 'bg-slate-950/40 border-slate-900 opacity-60'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-extrabold font-mono">
                                {rule.category}
                              </span>
                              <span className="text-xs font-extrabold text-slate-100 font-mono">
                                Price &le; {formatPrice ? formatPrice(rule.maxPriceThreshold) : `$${rule.maxPriceThreshold}`}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                              {rule.notifyViaEmail && (
                                <span className="flex items-center space-x-1 text-slate-300">
                                  <Mail className="w-3 h-3 text-amber-400" />
                                  <span>{rule.targetEmail}</span>
                                </span>
                              )}
                              {rule.notifyViaPush && (
                                <span className="flex items-center space-x-1 text-cyan-400">
                                  <Bell className="w-3 h-3" />
                                  <span>Push Alert</span>
                                </span>
                              )}
                              {rule.triggerCount ? (
                                <span className="text-emerald-400 font-mono text-[10px]">
                                  • Triggered {rule.triggerCount}x ({rule.lastTriggeredAt || 'Recently'})
                                </span>
                              ) : null}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 self-end sm:self-center">
                            {/* Toggle Active / Paused */}
                            <button
                              type="button"
                              onClick={() => togglePriceDropAlertRule(rule.id)}
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                                rule.isActive 
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                                  : 'bg-slate-800 text-slate-400 border border-slate-700'
                              }`}
                            >
                              {rule.isActive ? 'Active' : 'Paused'}
                            </button>

                            {/* Delete Rule */}
                            <button
                              type="button"
                              onClick={() => deletePriceDropAlertRule(rule.id)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-colors"
                              title="Delete Price Alert Rule"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Live Test Trigger Simulator Panel */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-950 to-slate-950 border border-amber-500/30 space-y-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider">
                    Instant Price Drop Trigger Simulator
                  </h4>
                </div>
                <p className="text-[11px] text-slate-300">
                  Test your automated threshold alert right now! Drop an item's price below your configured threshold to see a real-time email and push alert trigger instantly.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <select
                    value={simCategory}
                    onChange={(e) => setSimCategory(e.target.value as CategoryType | 'All')}
                    className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100"
                  >
                    {categoriesList.map(cat => (
                      <option key={cat} value={cat}>
                        {cat === 'All' ? '🌐 Any Item' : cat}
                      </option>
                    ))}
                  </select>

                  <div className="relative">
                    <span className="absolute left-3 top-2 text-xs text-amber-400 font-bold">
                      {country.currencySymbol}
                    </span>
                    <input
                      type="number"
                      value={simPrice}
                      onChange={(e) => setSimPrice(Number(e.target.value))}
                      placeholder="Simulated Price"
                      className="w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono font-bold text-slate-100"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => simulateCategoryPriceDrop(simCategory, simPrice)}
                    className="py-2 px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all flex items-center justify-center space-x-1"
                  >
                    <Zap className="w-4 h-4 fill-slate-950" />
                    <span>Trigger Price Drop</span>
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="space-y-5">
              {/* Profile Overview Card */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center sm:items-start space-y-3 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
                <img
                  src={selectedUserProfile.avatar}
                  alt={selectedUserProfile.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500/40"
                />
                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <h3 className="text-lg font-black text-slate-100">{selectedUserProfile.name}</h3>
                    {selectedUserProfile.verification.idVerified && (
                      <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] font-bold flex items-center">
                        <ShieldCheck className="w-3 h-3 mr-1" />
                        ID Verified
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold">
                      {selectedUserProfile.verification.verificationLevel} Level
                    </span>
                  </div>

                  <p className="text-xs text-slate-400">
                    📍 {selectedUserProfile.location.city}, {selectedUserProfile.location.country || selectedUserProfile.location.state} • Member since {selectedUserProfile.verification.joinedDate}
                  </p>
                  <p className="text-xs text-slate-300 italic">{selectedUserProfile.bio}</p>
                </div>
              </div>

              {/* Detailed Trust Scores */}
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Community Rating Breakdown ({selectedUserProfile.rating} / 5.0)
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block">Item Accuracy</span>
                    <strong className="text-emerald-400 font-mono text-sm">★ {selectedUserProfile.ratingBreakdown.itemAccuracy}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block">Communication</span>
                    <strong className="text-emerald-400 font-mono text-sm">★ {selectedUserProfile.ratingBreakdown.communication}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block">Pickup Speed</span>
                    <strong className="text-emerald-400 font-mono text-sm">★ {selectedUserProfile.ratingBreakdown.pickupPunctuality}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block">Escrow Release</span>
                    <strong className="text-emerald-400 font-mono text-sm">★ {selectedUserProfile.ratingBreakdown.escrowSpeed}</strong>
                  </div>
                </div>
              </div>

              {/* Past Verified Reviews List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Verified Trade Reviews</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {selectedUserProfile.reviews.length === 0 ? (
                    <p className="text-xs text-slate-500 italic">No community reviews written yet.</p>
                  ) : (
                    selectedUserProfile.reviews.map(rev => (
                      <div key={rev.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <img src={rev.reviewerAvatar} alt={rev.reviewerName} referrerPolicy="no-referrer" className="w-5 h-5 rounded-full object-cover" />
                            <span className="font-bold text-slate-200">{rev.reviewerName}</span>
                            <span className="text-amber-400 font-bold">★ {rev.rating}</span>
                          </div>
                          <span className="text-[10px] text-slate-500">{rev.date}</span>
                        </div>
                        <p className="text-slate-300">{rev.comment}</p>
                        <span className="text-[10px] text-emerald-400 font-mono">Item: {rev.itemTitle}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Leave a Review Form */}
              <form onSubmit={handleReviewSubmit} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Leave Verified Trade Feedback</h4>

                <div className="flex items-center space-x-3">
                  <span className="text-xs text-slate-400">Rating:</span>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className="text-amber-400 focus:outline-none"
                      >
                        <Star className={`w-5 h-5 ${star <= newRating ? 'fill-amber-400' : 'text-slate-700'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={2}
                  placeholder="Write feedback about item condition, local meetup punctuality, or escrow experience..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
                />

                <button
                  type="submit"
                  className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-all"
                >
                  Submit Community Review
                </button>
              </form>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
