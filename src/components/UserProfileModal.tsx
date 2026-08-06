import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { CategoryType } from '../types';
import { 
  X, 
  Star, 
  ShieldCheck, 
  MapPin, 
  CheckCircle2, 
  Bell, 
  Mail, 
  Plus, 
  Trash2, 
  Zap, 
  Check, 
  Sparkles, 
  Upload, 
  User, 
  Phone, 
  FileText, 
  Image as ImageIcon,
  Camera,
  LogIn,
  Save,
  Navigation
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
    countryConfig,
    currentUser,
    updateUserProfile,
    submitIdVerificationDoc,
    setIsAuthModalOpen,
    requestGeolocation
  } = app;

  const [activeTab, setActiveTab] = useState<'profile' | 'edit_profile' | 'id_verification' | 'alerts'>('edit_profile');

  // Edit Profile Form State
  const [editName, setEditName] = useState(currentUser.name || '');
  const [editUsername, setEditUsername] = useState(currentUser.username || '');
  const [editBio, setEditBio] = useState(currentUser.bio || '');
  const [editAvatar, setEditAvatar] = useState(currentUser.avatar || '');
  const [editEmail, setEditEmail] = useState(currentUser.email || currentUser.contactDetails?.email || 'cchenje@gmail.com');
  const [editPhone, setEditPhone] = useState(currentUser.contactDetails?.phone || '+263 77 123 4567');
  const [editSecondaryPhone, setEditSecondaryPhone] = useState(currentUser.contactDetails?.secondaryPhone || '');
  const [editContactMethod, setEditContactMethod] = useState<'Email' | 'Phone' | 'WhatsApp' | 'In-App Chat'>(
    currentUser.contactDetails?.preferredContactMethod || 'WhatsApp'
  );
  
  // Location form state
  const [editCity, setEditCity] = useState(currentUser.location.city || 'Harare');
  const [editState, setEditState] = useState(currentUser.location.state || 'Harare Province');
  const [editStreet, setEditStreet] = useState(currentUser.location.streetAddress || '12 Samora Machel Ave');
  const [editZip, setEditZip] = useState(currentUser.location.zipCode || '00263');

  // ID Upload Form State
  const [idType, setIdType] = useState<'Passport' | 'Driver License' | 'National ID' | 'Voter Card'>('National ID');
  const [idNumber, setIdNumber] = useState(currentUser.idVerificationDoc?.idNumber || '63-209124-A-18');
  const [frontDocUrl, setFrontDocUrl] = useState<string>(currentUser.idVerificationDoc?.frontDocUrl || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600');
  const [backDocUrl, setBackDocUrl] = useState<string>(currentUser.idVerificationDoc?.backDocUrl || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600');

  // Preset Avatars
  const presetAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250'
  ];

  // Price drop alert state
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'All'>('Electronics & Tech');
  const [thresholdAmount, setThresholdAmount] = useState<number>(650);
  const [notifyEmail, setNotifyEmail] = useState<boolean>(true);
  const [notifyPush, setNotifyPush] = useState<boolean>(true);
  const [userEmail, setUserEmail] = useState<string>(currentUser.email || 'cchenje@gmail.com');

  // Review state
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewItemTitle, setReviewItemTitle] = useState('Local Item Purchase');

  // Simulator state
  const [simCategory, setSimCategory] = useState<CategoryType | 'All'>('Electronics & Tech');
  const [simPrice, setSimPrice] = useState<number>(599);

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const frontDocRef = useRef<HTMLInputElement>(null);
  const backDocRef = useRef<HTMLInputElement>(null);

  if (!isUserProfileOpen || !selectedUserProfile) return null;

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setEditAvatar(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDocUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'front' | 'back') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          if (target === 'front') setFrontDocUrl(reader.result);
          else setBackDocUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: editName,
      username: editUsername,
      bio: editBio,
      avatar: editAvatar,
      email: editEmail,
      contactDetails: {
        email: editEmail,
        phone: editPhone,
        secondaryPhone: editSecondaryPhone,
        preferredContactMethod: editContactMethod
      },
      location: {
        ...currentUser.location,
        city: editCity,
        state: editState,
        zipCode: editZip,
        streetAddress: editStreet
      }
    });
  };

  const handleIdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitIdVerificationDoc({
      idType,
      idNumber,
      frontDocUrl,
      backDocUrl
    });
  };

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

  const isSelf = selectedUserProfile.id === currentUser.id;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-5 sm:p-6 space-y-5 max-h-[92vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="space-y-4 border-b border-slate-800 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base sm:text-lg font-black text-slate-100">
                      Member Account & Verification Profile
                    </h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                      currentUser.authProvider === 'google' 
                        ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                        : currentUser.authProvider === 'facebook'
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    }`}>
                      {currentUser.authProvider ? `${currentUser.authProvider} Auth` : 'Email Auth'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Manage profile photos, contact details, location, and upload Government ID for verification
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsUserProfileOpen(false);
                    setIsAuthModalOpen(true);
                  }}
                  className="hidden sm:flex items-center space-x-1 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 rounded-xl text-xs font-bold transition-all"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Switch Account</span>
                </button>

                <button
                  onClick={() => setIsUserProfileOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center p-1 bg-slate-950 rounded-2xl border border-slate-800 gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('edit_profile')}
                className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                  activeTab === 'edit_profile'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Edit Profile & Contact</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('id_verification')}
                className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                  activeTab === 'id_verification'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Upload ID Verification</span>
                {currentUser.idVerificationDoc?.status === 'verified' && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-950 fill-emerald-400" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                  activeTab === 'profile'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Trust Card & Reviews</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('alerts')}
                className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                  activeTab === 'alerts'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span>Price Alerts</span>
              </button>
            </div>
          </div>

          {/* TAB 1: EDIT PROFILE & CONTACT & LOCATION */}
          {activeTab === 'edit_profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-5">
              
              {/* Profile Photo Upload & Selector */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center">
                    <Camera className="w-4 h-4 mr-1.5" />
                    Profile Picture Upload
                  </h4>
                  <span className="text-[10px] text-slate-400">JPG, PNG or GIF up to 5MB</span>
                </div>

                <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
                  <div className="relative group">
                    <img
                      src={editAvatar || currentUser.avatar}
                      alt="Avatar Preview"
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-500/50 shadow-lg"
                    />
                    <button
                      type="button"
                      onClick={() => avatarInputRef.current?.click()}
                      className="absolute inset-0 bg-black/60 rounded-2xl opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-xs font-bold"
                    >
                      <Upload className="w-5 h-5" />
                    </button>
                  </div>

                  <input
                    type="file"
                    ref={avatarInputRef}
                    onChange={handleProfileImageUpload}
                    accept="image/*"
                    className="hidden"
                  />

                  <div className="space-y-2 text-center sm:text-left flex-1">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <button
                        type="button"
                        onClick={() => avatarInputRef.current?.click()}
                        className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 rounded-xl text-xs font-bold transition-all flex items-center space-x-1"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Photo File</span>
                      </button>
                      <span className="text-xs text-slate-500">or pick preset avatar:</span>
                    </div>

                    <div className="flex items-center justify-center sm:justify-start space-x-2 pt-1">
                      {presetAvatars.map((url, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setEditAvatar(url)}
                          className={`w-8 h-8 rounded-full overflow-hidden border-2 transition-all ${
                            editAvatar === url ? 'border-amber-400 scale-110' : 'border-slate-800 hover:border-slate-600'
                          }`}
                        >
                          <img src={url} alt="Preset" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Details */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider">
                  Member Details
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Full Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Username</label>
                    <input
                      type="text"
                      value={editUsername}
                      onChange={(e) => setEditUsername(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-300">Bio & Seller Tagline</label>
                  <textarea
                    rows={2}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Contact Details */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider flex items-center">
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                  Contact Information
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Email Address</label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Primary Mobile Number</label>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      placeholder="+263 77 123 4567"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Secondary Mobile / WhatsApp</label>
                    <input
                      type="tel"
                      value={editSecondaryPhone}
                      onChange={(e) => setEditSecondaryPhone(e.target.value)}
                      placeholder="+263 71 987 6543"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Preferred Contact Method</label>
                    <select
                      value={editContactMethod}
                      onChange={(e) => setEditContactMethod(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    >
                      <option value="WhatsApp">WhatsApp Message</option>
                      <option value="Phone">Phone Call / SMS</option>
                      <option value="Email">Email Notification</option>
                      <option value="In-App Chat">In-App Chat</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Location Details */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                    Marketplace Location & Address Radius
                  </h4>
                  <button
                    type="button"
                    onClick={requestGeolocation}
                    className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 rounded-lg text-[10px] font-bold flex items-center space-x-1"
                  >
                    <Navigation className="w-3 h-3" />
                    <span>Auto-Detect GPS</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Street Address / Area</label>
                    <input
                      type="text"
                      value={editStreet}
                      onChange={(e) => setEditStreet(e.target.value)}
                      placeholder="e.g. 12 Samora Machel Ave"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">City / Town</label>
                    <input
                      type="text"
                      value={editCity}
                      onChange={(e) => setEditCity(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">State / Province</label>
                    <input
                      type="text"
                      value={editState}
                      onChange={(e) => setEditState(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs rounded-2xl shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Member Profile Changes</span>
              </button>

            </form>
          )}

          {/* TAB 2: ID VERIFICATION UPLOAD */}
          {activeTab === 'id_verification' && (
            <form onSubmit={handleIdSubmit} className="space-y-5">
              
              {/* ID Verification Status Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-950 to-slate-950 border border-blue-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-blue-400" />
                    <h4 className="text-xs font-black text-slate-100 uppercase tracking-wider">
                      Government Identity Verification
                    </h4>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                    currentUser.idVerificationDoc?.status === 'verified'
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                  }`}>
                    {currentUser.idVerificationDoc?.status === 'verified' ? '✓ ID Verified Member' : 'Needs Verification Document'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Upload official government issued identity documents to earn the <strong className="text-blue-400">ID Verified Badge</strong> on all your auction listings and bids.
                </p>
              </div>

              {/* Document Type & Number */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Select Document Type</label>
                    <select
                      value={idType}
                      onChange={(e) => setIdType(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    >
                      <option value="National ID">National Identity Card ({countryConfig.name})</option>
                      <option value="Driver License">Driver's License</option>
                      <option value="Passport">International Passport</option>
                      <option value="Voter Card">Voter Registration Card</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">Document / ID Number</label>
                    <input
                      type="text"
                      required
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      placeholder="e.g. 63-209124-A-18"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Document Photo Uploads (Front & Back) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Front ID Photo Upload */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">1. Front ID Photo</span>
                    <button
                      type="button"
                      onClick={() => frontDocRef.current?.click()}
                      className="text-[10px] text-amber-400 font-bold hover:underline"
                    >
                      Browse File
                    </button>
                  </div>

                  <input
                    type="file"
                    ref={frontDocRef}
                    onChange={(e) => handleDocUpload(e, 'front')}
                    accept="image/*"
                    className="hidden"
                  />

                  <div 
                    onClick={() => frontDocRef.current?.click()}
                    className="relative h-36 bg-slate-900 border-2 border-dashed border-slate-800 hover:border-amber-500/50 rounded-xl overflow-hidden flex flex-col items-center justify-center cursor-pointer transition-colors p-2 text-center"
                  >
                    {frontDocUrl ? (
                      <img src={frontDocUrl} alt="Front ID" className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <div className="space-y-1">
                        <ImageIcon className="w-8 h-8 text-slate-600 mx-auto" />
                        <span className="text-[11px] text-slate-400 block">Click to upload Front ID</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Back ID Photo Upload */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">2. Back ID Photo</span>
                    <button
                      type="button"
                      onClick={() => backDocRef.current?.click()}
                      className="text-[10px] text-amber-400 font-bold hover:underline"
                    >
                      Browse File
                    </button>
                  </div>

                  <input
                    type="file"
                    ref={backDocRef}
                    onChange={(e) => handleDocUpload(e, 'back')}
                    accept="image/*"
                    className="hidden"
                  />

                  <div 
                    onClick={() => backDocRef.current?.click()}
                    className="relative h-36 bg-slate-900 border-2 border-dashed border-slate-800 hover:border-amber-500/50 rounded-xl overflow-hidden flex flex-col items-center justify-center cursor-pointer transition-colors p-2 text-center"
                  >
                    {backDocUrl ? (
                      <img src={backDocUrl} alt="Back ID" className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <div className="space-y-1">
                        <ImageIcon className="w-8 h-8 text-slate-600 mx-auto" />
                        <span className="text-[11px] text-slate-400 block">Click to upload Back ID</span>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Verification Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-black text-xs rounded-2xl shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Submit ID Document For Instant Verification</span>
              </button>

            </form>
          )}

          {/* TAB 3: TRUST PROFILE & REVIEWS */}
          {activeTab === 'profile' && (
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
                  
                  {selectedUserProfile.contactDetails?.phone && (
                    <p className="text-xs text-emerald-400 font-mono pt-1">
                      📞 {selectedUserProfile.contactDetails.phone} ({selectedUserProfile.contactDetails.preferredContactMethod || 'WhatsApp'})
                    </p>
                  )}
                </div>
              </div>

              {/* Community Rating Breakdown */}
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

          {/* TAB 4: PRICE DROP ALERTS */}
          {activeTab === 'alerts' && (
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

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300">
                      Price Threshold Limit ({countryConfig.currency.symbol} {countryConfig.currency.code})
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-xs text-amber-400 font-bold">
                        {countryConfig.currency.symbol}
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

              {/* Active Rules List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider">
                    Active Category Price Threshold Rules ({priceDropAlertRules.length})
                  </h4>
                </div>

                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {priceDropAlertRules.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center text-xs text-slate-500 italic">
                      No automated price drop rules created yet.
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
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 self-end sm:self-center">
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

                            <button
                              type="button"
                              onClick={() => deletePriceDropAlertRule(rule.id)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-colors"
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

              {/* Live Test Trigger Simulator */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-950 to-slate-950 border border-amber-500/30 space-y-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider">
                    Instant Price Drop Trigger Simulator
                  </h4>
                </div>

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
                      {countryConfig.currency.symbol}
                    </span>
                    <input
                      type="number"
                      value={simPrice}
                      onChange={(e) => setSimPrice(Number(e.target.value))}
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
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
