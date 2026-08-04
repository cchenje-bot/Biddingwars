import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { COUNTRIES, CountryCode } from '../data/countries';
import { 
  Gavel, 
  Search, 
  MapPin, 
  ShieldCheck, 
  ShieldAlert,
  Bell, 
  MessageSquare, 
  Lock, 
  Plus, 
  Sun, 
  Moon,
  ChevronDown,
  Globe,
  Check,
  Radio,
  Zap,
  Activity,
  HelpCircle
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    country,
    setCountry,
    countryConfig,
    countryTheme,
    selectedLanguage,
    setSelectedLanguage,
    currentUser,
    filters,
    setFilters,
    unreadNotificationCount,
    escrowOrders,
    chatThreads,
    isAutoAlertEnabled,
    toggleAutoAlerts,
    triggerSimulatedOutbid,
    trackedItemCount,
    userAutoBids,
    setIsAutoBidManagerOpen,
    setIsCreateListingOpen,
    setIsVerificationModalOpen,
    setIsEscrowCenterOpen,
    setIsMessagingOpen,
    setIsUserProfileOpen,
    setSelectedUserProfile,
    setIsMapModalOpen,
    setIsSafetyModalOpen,
    setIsTourOpen
  } = useApp();

  const activeAutoBidCount = (Object.values(userAutoBids) as any[]).filter((a: any) => a.isActive).length;

  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadChatCount = chatThreads.reduce((sum, t) => sum + t.unreadCount, 0);
  const activeEscrowCount = escrowOrders.filter(o => o.status === 'funded' || o.status === 'ready_for_pickup').length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCountryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors ${
      theme === 'light' 
        ? 'bg-white/95 text-slate-900 border-slate-200 shadow-sm' 
        : 'bg-[#111114]/95 text-white border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            <div 
              className="w-9 h-9 rounded-xl flex items-center justify-center text-black font-extrabold shadow-md transition-all"
              style={{ backgroundColor: countryTheme.primaryColor }}
            >
              <Gavel className="w-5 h-5 text-black" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className={`text-lg font-black tracking-tighter ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  BIDDING<span style={{ color: countryTheme.primaryColor }}>WARS</span>
                </span>
                <span className={`hidden sm:inline-block px-2 py-0.5 text-[9px] font-bold tracking-widest uppercase border rounded-md transition-colors ${countryTheme.badgeBg} ${countryTheme.badgeText} ${countryTheme.badgeBorder}`}>
                  {countryConfig.code} LOCAL MARKET
                </span>
              </div>
              <p className={`text-[10px] uppercase tracking-wider hidden md:block ${theme === 'light' ? 'text-slate-500' : 'text-white/40'}`}>
                {countryConfig.name} Escrow • {countryConfig.currency.code} Currency
              </p>
            </div>
          </div>

          {/* Search & Location Filter Bar */}
          <div className="hidden lg:flex items-center flex-1 max-w-xl mx-4 space-x-2">
            <div className="relative flex-1">
              <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${theme === 'light' ? 'text-slate-400' : 'text-white/40'}`} />
              <input
                type="text"
                placeholder={`Search ${countryConfig.name} tech, solar, cameras, cars...`}
                value={filters.searchQuery}
                onChange={(e) => setFilters(f => ({ ...f, searchQuery: e.target.value }))}
                className={`w-full pl-10 pr-4 py-2 rounded-full text-xs transition-all focus:outline-none ${
                  theme === 'light'
                    ? 'bg-slate-100 border border-slate-300 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:bg-white'
                    : 'bg-[#1C1C21] border border-white/5 text-[#E0E0E0] placeholder-white/30 focus:border-amber-500/50'
                }`}
              />
            </div>

            {/* Location Radius Trigger Button */}
            <button
              onClick={() => setIsMapModalOpen(true)}
              className={`flex items-center space-x-1.5 px-3.5 py-2 border rounded-full text-xs font-semibold transition-colors ${
                theme === 'light'
                  ? 'bg-slate-100 hover:bg-slate-200 border-slate-300'
                  : 'bg-[#1C1C21] hover:bg-[#25252b] border-white/5'
              }`}
              style={{ color: countryTheme.primaryColor }}
            >
              <MapPin className="w-3.5 h-3.5" style={{ color: countryTheme.primaryColor }} />
              <span>{filters.maxDistanceKm}km Radius</span>
              <ChevronDown className={`w-3 h-3 ${theme === 'light' ? 'text-slate-500' : 'text-white/40'}`} />
            </button>
          </div>

          {/* Action Buttons & User Menu */}
          <div className="flex items-center space-x-2 sm:space-x-3">

            {/* Country Selector Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                className={`flex items-center space-x-2 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all shadow-sm ${countryTheme.badgeBg} ${countryTheme.badgeBorder}`}
              >
                <span className="text-base leading-none">{countryConfig.flag}</span>
                <span className="text-white hidden sm:inline-block font-mono">{countryConfig.code}</span>
                <span className="text-white/60 text-[10px] hidden md:inline-block uppercase">({countryConfig.currency.code})</span>
                <ChevronDown className={`w-3.5 h-3.5 text-white/50 transition-transform ${isCountryDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Country Selection Menu */}
              {isCountryDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-[#16161a] border border-white/10 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <Globe className="w-4 h-4 text-white/60" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">Select Bidder Country</span>
                    </div>
                    <span className="text-[10px] text-white/40 font-mono">Southern Africa</span>
                  </div>

                  <div className="py-1 space-y-1 max-h-80 overflow-y-auto">
                    {(Object.keys(COUNTRIES) as CountryCode[]).map((cCode) => {
                      const item = COUNTRIES[cCode];
                      const isSelected = cCode === country;
                      return (
                        <button
                          key={cCode}
                          onClick={() => {
                            setCountry(cCode);
                            setIsCountryDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                            isSelected 
                              ? 'bg-white/10 border border-white/20' 
                              : 'hover:bg-white/5 border border-transparent'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-xl leading-none">{item.flag}</span>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs font-bold text-white">{item.name}</span>
                                <span 
                                  className="w-2 h-2 rounded-full inline-block"
                                  style={{ backgroundColor: item.theme.primaryColor }}
                                />
                              </div>
                              <p className="text-[10px] text-white/50 font-mono">
                                {item.currency.code} ({item.currency.symbol}) • {item.capital}
                              </p>
                            </div>
                          </div>

                          {isSelected && (
                            <div 
                              className="w-5 h-5 rounded-full flex items-center justify-center text-black"
                              style={{ backgroundColor: item.theme.primaryColor }}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Local Language Selector Bar */}
                  <div className="mt-1 pt-2 border-t border-white/5 px-2 flex items-center justify-between text-[11px]">
                    <span className="text-white/40">Native Language:</span>
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      className="bg-[#22222a] border border-white/10 text-white rounded px-2 py-0.5 text-[10px] focus:outline-none"
                    >
                      {countryConfig.languages.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.name} ({lang.nativeName})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Theme Switcher Toggle Button */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? "Switch to High-Contrast Light Mode" : "Switch to Dark Mode"}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                theme === 'light'
                  ? 'bg-amber-100 hover:bg-amber-200 text-amber-950 border-amber-300 shadow-sm'
                  : 'bg-[#1C1C21] hover:bg-white/10 text-amber-400 border-white/5'
              }`}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                  <span className="hidden xl:inline">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-amber-600 fill-amber-600/20" />
                  <span className="hidden xl:inline">Dark Mode</span>
                </>
              )}
            </button>

            {/* Interactive Onboarding Tour Guide Button */}
            <button
              onClick={() => setIsTourOpen(true)}
              title="Interactive Feature Tour"
              className="flex items-center space-x-1.5 px-2.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              <HelpCircle className="w-4 h-4 text-amber-400" />
              <span className="hidden lg:inline">Tour</span>
            </button>

            {/* Safety First & Scam Prevention Button */}
            <button
              onClick={() => setIsSafetyModalOpen(true)}
              title="Safety First & Scam Prevention Center"
              className="flex items-center space-x-1.5 px-2.5 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span className="hidden md:inline">Safety Hub</span>
            </button>

            {/* Auto-Bid Proxy Manager Button */}
            <button
              onClick={() => setIsAutoBidManagerOpen(true)}
              title="Auto-Bid Proxy Manager"
              className="relative flex items-center space-x-1.5 px-2.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400/30" />
              <span className="hidden md:inline">Auto-Bids</span>
              <span className="px-1.5 py-0.2 bg-amber-500/20 text-[10px] rounded-full font-mono font-bold text-amber-300">
                {activeAutoBidCount}
              </span>
            </button>
            <button
              onClick={() => setIsVerificationModalOpen(true)}
              title="Seller Verification Status"
              className="hidden xl:flex items-center space-x-1.5 px-2.5 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-xl text-xs font-semibold transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>{currentUser.verification.verificationLevel}</span>
            </button>

            {/* Escrow Center Button */}
            <button
              onClick={() => setIsEscrowCenterOpen(true)}
              title="Escrow Orders & Security"
              className="relative p-2.5 rounded-xl bg-[#1C1C21] text-white/70 hover:text-white border border-white/5 transition-colors"
            >
              <Lock className="w-4 h-4 text-emerald-400" />
              {activeEscrowCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 text-black font-bold text-[10px] rounded-full flex items-center justify-center animate-pulse">
                  {activeEscrowCount}
                </span>
              )}
            </button>

            {/* Real-time Messaging Button */}
            <button
              onClick={() => setIsMessagingOpen(true)}
              title="Negotiations & Messages"
              className="relative p-2.5 rounded-xl bg-[#1C1C21] text-white/70 hover:text-white border border-white/5 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              {unreadChatCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-black font-bold text-[10px] rounded-full flex items-center justify-center">
                  {unreadChatCount}
                </span>
              )}
            </button>

            {/* Outbid Alert Radar Toggle & Quick Trigger */}
            <div className="hidden lg:flex items-center bg-[#1C1C21] border border-amber-500/30 rounded-xl p-1 space-x-1">
              <button
                onClick={toggleAutoAlerts}
                title={isAutoAlertEnabled ? "Outbid Radar Active (Click to Pause)" : "Outbid Radar Paused (Click to Resume)"}
                className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  isAutoAlertEnabled 
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-sm' 
                    : 'bg-slate-800 text-slate-400 border border-transparent'
                }`}
              >
                <div className="relative">
                  <Radio className={`w-3.5 h-3.5 ${isAutoAlertEnabled ? 'animate-pulse text-amber-400' : 'text-slate-500'}`} />
                  {isAutoAlertEnabled && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  )}
                </div>
                <span>Outbid Radar</span>
                <span className="px-1.5 py-0.2 bg-amber-400/20 text-[10px] rounded-full font-mono font-bold text-amber-300">
                  {trackedItemCount} Tracked
                </span>
              </button>

              <button
                onClick={() => triggerSimulatedOutbid()}
                title="Test Outbid Alert Now"
                className="px-2 py-1 hover:bg-amber-500/20 text-amber-300 hover:text-amber-200 text-[10px] font-extrabold uppercase rounded-lg transition-colors flex items-center space-x-1"
              >
                <Zap className="w-3 h-3 fill-amber-400" />
                <span className="hidden xl:inline">Test Alert</span>
              </button>
            </div>

            {/* Notifications Button */}
            <button
              onClick={() => {
                // Open notifications
              }}
              className="relative p-2.5 rounded-xl bg-[#1C1C21] text-white/70 hover:text-white border border-white/5 transition-colors"
            >
              <Bell className="w-4 h-4 text-amber-500" />
              {unreadNotificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-black font-bold text-[10px] rounded-full flex items-center justify-center">
                  {unreadNotificationCount}
                </span>
              )}
            </button>

            {/* Create Listing Primary CTA */}
            <button
              onClick={() => setIsCreateListingOpen(true)}
              className="flex items-center space-x-1.5 px-4 py-2 text-black font-bold text-xs rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ backgroundColor: countryTheme.primaryColor }}
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span className="hidden sm:inline">Sell Item</span>
            </button>

            {/* User Profile Avatar */}
            <button
              onClick={() => {
                setSelectedUserProfile(currentUser);
                setIsUserProfileOpen(true);
              }}
              className="p-0.5 rounded-full border-2 transition-colors"
              style={{ borderColor: countryTheme.primaryColor }}
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};

