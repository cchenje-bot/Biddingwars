import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Item, 
  UserProfile, 
  EscrowOrder, 
  ChatThread, 
  ChatMessage, 
  AppNotification, 
  FilterState, 
  CategoryType, 
  ItemCondition,
  OfferProposal,
  UserReview,
  PaymentGatewayType,
  UserGeolocationState,
  AutoBidConfig,
  PriceDropAlertRule
} from '../types';
import { CURRENT_USER, INITIAL_ITEMS, INITIAL_ESCROW_ORDERS, INITIAL_CHAT_THREADS, INITIAL_NOTIFICATIONS } from '../data/mockData';
import { calculatePlatformFee } from '../data/categoryFees';
import { CountryCode, CountryConfig, CountryTheme, COUNTRIES, DEFAULT_COUNTRY, formatCountryPrice } from '../data/countries';

interface ToastAlert {
  id: string;
  type: 'outbid' | 'bid_placed' | 'escrow_funded' | 'funds_released' | 'message' | 'verification' | 'price_drop';
  title: string;
  message: string;
  itemId?: string;
}

interface AppContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  country: CountryCode;
  setCountry: (code: CountryCode) => void;
  countryConfig: CountryConfig;
  countryTheme: CountryTheme;
  selectedLanguage: string;
  setSelectedLanguage: (langCode: string) => void;
  formatPrice: (amountUSD: number) => string;
  currentUser: UserProfile;
  items: Item[];
  filteredItems: Item[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  selectedItem: Item | null;
  setSelectedItem: (item: Item | null) => void;

  // Power User Selection Mode & Bulk Actions
  isSelectionMode: boolean;
  setIsSelectionMode: (open: boolean) => void;
  selectedItemIds: string[];
  toggleSelectItem: (itemId: string) => void;
  selectAllFilteredItems: () => void;
  clearSelectedItemIds: () => void;
  bulkWatchSelectedItems: () => void;
  bulkUnwatchSelectedItems: () => void;
  isCompareModalOpen: boolean;
  setIsCompareModalOpen: (open: boolean) => void;
  bulkClearNotifications: () => void;

  // Geolocation & Distance Auto-Set
  userGeolocation: UserGeolocationState;
  requestGeolocation: () => void;
  resetToAutoDistance: () => void;
  setManualDistanceOverride: (km: number) => void;

  // Automated Outbid Alert System
  isAutoAlertEnabled: boolean;
  toggleAutoAlerts: () => void;
  triggerSimulatedOutbid: (targetItemId?: string) => void;
  trackedItemCount: number;
  
  // Bidding & Auto-Bid System
  placeBid: (itemId: string, amount: number) => { success: boolean; message: string };
  buyItNow: (itemId: string) => { success: boolean; orderId?: string };
  toggleWatchItem: (itemId: string) => void;
  userAutoBids: Record<string, AutoBidConfig>;
  setAutoBid: (itemId: string, maxAmount: number) => { success: boolean; message: string };
  cancelAutoBid: (itemId: string) => void;
  getUserAutoBid: (itemId: string) => AutoBidConfig | undefined;
  isAutoBidManagerOpen: boolean;
  setIsAutoBidManagerOpen: (open: boolean) => void;

  // Listing creation
  createListing: (newItemData: Omit<Item, 'id' | 'seller' | 'bidsCount' | 'bids' | 'status'>) => void;

  // Escrow System
  escrowOrders: EscrowOrder[];
  createEscrowPayment: (
    itemId: string, 
    agreedPrice: number, 
    paymentType: PaymentGatewayType,
    cardDetails?: { last4: string; brand: string }
  ) => EscrowOrder;
  releaseEscrowFunds: (orderId: string, releaseCodeInput?: string) => { success: boolean; message: string };
  openEscrowModalForItem: Item | null;
  setOpenEscrowModalForItem: (item: Item | null) => void;

  // Messaging & Negotiations
  chatThreads: ChatThread[];
  activeChatThreadId: string | null;
  setActiveChatThreadId: (threadId: string | null) => void;
  openChatForSeller: (sellerId: string, itemId: string) => void;
  sendMessage: (threadId: string, text: string, offer?: OfferProposal) => void;
  respondToOffer: (threadId: string, messageId: string, offerId: string, response: 'accept' | 'decline') => void;

  // Notifications
  notifications: AppNotification[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
  activeToast: ToastAlert | null;
  dismissToast: () => void;

  // Modals & Panels
  isCreateListingOpen: boolean;
  setIsCreateListingOpen: (open: boolean) => void;
  isVerificationModalOpen: boolean;
  setIsVerificationModalOpen: (open: boolean) => void;
  isEscrowCenterOpen: boolean;
  setIsEscrowCenterOpen: (open: boolean) => void;
  isMessagingOpen: boolean;
  setIsMessagingOpen: (open: boolean) => void;
  isUserProfileOpen: boolean;
  setIsUserProfileOpen: (open: boolean) => void;
  selectedUserProfile: UserProfile | null;
  setSelectedUserProfile: (profile: UserProfile | null) => void;
  isMapModalOpen: boolean;
  setIsMapModalOpen: (open: boolean) => void;
  isSafetyModalOpen: boolean;
  setIsSafetyModalOpen: (open: boolean) => void;
  isTourOpen: boolean;
  setIsTourOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;

  // Account Auth & Member Profile Management
  loginWithProvider: (provider: 'google' | 'facebook' | 'email', email?: string, name?: string) => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  submitIdVerificationDoc: (data: { 
    idType: 'Passport' | 'Driver License' | 'National ID' | 'Voter Card'; 
    idNumber: string; 
    frontDocUrl?: string; 
    backDocUrl?: string; 
  }) => void;

  // Seller Verification Submit
  submitVerificationDocs: (docs: { idDoc: boolean; addressDoc: boolean; phoneOtp: boolean }) => void;

  // Reviews
  addReviewForSeller: (sellerId: string, itemTitle: string, rating: number, comment: string) => void;

  // Automated Price Drop Alert Rules
  priceDropAlertRules: PriceDropAlertRule[];
  addPriceDropAlertRule: (rule: Omit<PriceDropAlertRule, 'id' | 'createdAt' | 'triggerCount'>) => void;
  deletePriceDropAlertRule: (id: string) => void;
  togglePriceDropAlertRule: (id: string) => void;
  simulateCategoryPriceDrop: (category: CategoryType | 'All', newPrice: number) => void;
}

const defaultFilters: FilterState = {
  searchQuery: '',
  category: 'All',
  condition: 'All',
  minPrice: 0,
  maxPrice: 15000,
  maxDistanceKm: 100,
  pickupOnly: false,
  verifiedSellersOnly: false,
  sortBy: 'ending_soon'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('bw_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark'; // Dark mode default as requested
  });

  const [country, setCountryState] = useState<CountryCode>(() => {
    const saved = localStorage.getItem('bw_country') as CountryCode;
    if (saved && COUNTRIES[saved]) return saved;
    return DEFAULT_COUNTRY;
  });

  const countryConfig = COUNTRIES[country] || COUNTRIES.ZW;
  const countryTheme = countryConfig.theme;

  const [selectedLanguage, setSelectedLanguage] = useState<string>(() => {
    return countryConfig.languages[0]?.code || 'en';
  });

  const [currentUser, setCurrentUser] = useState<UserProfile>(() => ({
    ...CURRENT_USER,
    location: {
      ...CURRENT_USER.location,
      country: countryConfig.name,
      countryCode: countryConfig.code,
      city: countryConfig.capital,
    },
    verification: {
      ...CURRENT_USER.verification,
      idType: countryConfig.idDocuments[0] || CURRENT_USER.verification.idType,
    }
  }));

  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  // Geolocation State & Automatic Load Detection
  const [userGeolocation, setUserGeolocation] = useState<UserGeolocationState>({
    status: 'idle',
    autoDistanceKm: 15,
    isManualOverride: false
  });

  const requestGeolocation = () => {
    if (!('geolocation' in navigator)) {
      setUserGeolocation(prev => ({
        ...prev,
        status: 'unsupported',
        errorMessage: 'Browser geolocation unsupported',
        isManualOverride: true
      }));
      return;
    }

    setUserGeolocation(prev => ({
      ...prev,
      status: 'detecting',
      errorMessage: undefined
    }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const autoDist = 15; // Local area default radius (15km)

        setUserGeolocation({
          status: 'granted',
          latitude: lat,
          longitude: lng,
          cityName: countryConfig.capital || 'Local Hub',
          autoDistanceKm: autoDist,
          isManualOverride: false,
          detectedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });

        // Automatically configure the distance filter to local area (15 km)
        setFilters(f => ({ ...f, maxDistanceKm: autoDist }));

        showToast({
          type: 'verification',
          title: '📍 Local Geolocation Active',
          message: `Distance filter automatically set to your local area (${autoDist} km radius).`
        });
      },
      (error) => {
        let msg = 'Location request failed.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Geolocation access denied.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = 'Location position unavailable.';
        } else if (error.code === error.TIMEOUT) {
          msg = 'Geolocation request timed out.';
        }

        setUserGeolocation(prev => ({
          ...prev,
          status: 'denied',
          errorMessage: msg,
          isManualOverride: true
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 300000
      }
    );
  };

  // Trigger geolocation auto-set on app load
  useEffect(() => {
    requestGeolocation();
  }, []);

  const setManualDistanceOverride = (km: number) => {
    setFilters(f => ({ ...f, maxDistanceKm: km }));
    setUserGeolocation(prev => ({
      ...prev,
      isManualOverride: true
    }));
  };

  const resetToAutoDistance = () => {
    const targetKm = userGeolocation.autoDistanceKm || 15;
    setFilters(f => ({ ...f, maxDistanceKm: targetKm }));
    setUserGeolocation(prev => ({
      ...prev,
      isManualOverride: false
    }));
    showToast({
      type: 'verification',
      title: '📍 Reset to GPS Local Distance',
      message: `Distance filter reset to your auto-detected local area (${targetKm} km).`
    });
  };

  // Escrow & Chat
  const [escrowOrders, setEscrowOrders] = useState<EscrowOrder[]>(INITIAL_ESCROW_ORDERS);
  const [openEscrowModalForItem, setOpenEscrowModalForItem] = useState<Item | null>(null);
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [activeChatThreadId, setActiveChatThreadId] = useState<string | null>(null);

  // Notifications
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [activeToast, setActiveToast] = useState<ToastAlert | null>(null);

  // Modals state
  const [isCreateListingOpen, setIsCreateListingOpen] = useState<boolean>(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState<boolean>(false);
  const [isEscrowCenterOpen, setIsEscrowCenterOpen] = useState<boolean>(false);
  const [isMessagingOpen, setIsMessagingOpen] = useState<boolean>(false);
  const [isUserProfileOpen, setIsUserProfileOpen] = useState<boolean>(false);
  const [selectedUserProfile, setSelectedUserProfile] = useState<UserProfile | null>(null);
  const [isMapModalOpen, setIsMapModalOpen] = useState<boolean>(false);
  const [isSafetyModalOpen, setIsSafetyModalOpen] = useState<boolean>(false);
  const [isAutoBidManagerOpen, setIsAutoBidManagerOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isTourOpen, setIsTourOpen] = useState<boolean>(() => {
    const tourCompleted = localStorage.getItem('bw_onboarding_completed');
    return tourCompleted !== 'true';
  });

  // Auto-Bid Proxy Bidding System State
  const [userAutoBids, setUserAutoBids] = useState<Record<string, AutoBidConfig>>(() => {
    const saved = localStorage.getItem('bw_user_autobids');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      'item_1': {
        itemId: 'item_1',
        maxAmount: 2800,
        isActive: true,
        createdAt: new Date().toISOString(),
        totalBidsPlaced: 2
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('bw_user_autobids', JSON.stringify(userAutoBids));
  }, [userAutoBids]);

  // Automated Category Price Drop Alert Rules Engine
  const [priceDropAlertRules, setPriceDropAlertRules] = useState<PriceDropAlertRule[]>(() => {
    const saved = localStorage.getItem('bw_price_drop_alert_rules');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      {
        id: 'rule_1',
        category: 'Electronics & Tech',
        maxPriceThreshold: 750,
        notifyViaEmail: true,
        notifyViaPush: true,
        targetEmail: 'cchenje@gmail.com',
        isActive: true,
        createdAt: new Date().toISOString(),
        triggerCount: 1,
        lastTriggeredAt: new Date(Date.now() - 3600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      {
        id: 'rule_2',
        category: 'Fashion & Luxury',
        maxPriceThreshold: 2000,
        notifyViaEmail: true,
        notifyViaPush: false,
        targetEmail: 'cchenje@gmail.com',
        isActive: true,
        createdAt: new Date().toISOString(),
        triggerCount: 0
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('bw_price_drop_alert_rules', JSON.stringify(priceDropAlertRules));
  }, [priceDropAlertRules]);

  const addPriceDropAlertRule = (ruleData: Omit<PriceDropAlertRule, 'id' | 'createdAt' | 'triggerCount'>) => {
    const newRule: PriceDropAlertRule = {
      ...ruleData,
      id: 'rule_' + Date.now(),
      createdAt: new Date().toISOString(),
      triggerCount: 0
    };
    setPriceDropAlertRules(prev => [newRule, ...prev]);
    showToast({
      type: 'verification',
      title: '🔔 Price Drop Rule Saved',
      message: `Alert set for ${ruleData.category} below ${formatCountryPrice(ruleData.maxPriceThreshold, country)}.`
    });
  };

  const deletePriceDropAlertRule = (id: string) => {
    setPriceDropAlertRules(prev => prev.filter(r => r.id !== id));
    showToast({
      type: 'verification',
      title: 'Rule Removed',
      message: 'Automated category price drop alert rule removed.'
    });
  };

  const togglePriceDropAlertRule = (id: string) => {
    setPriceDropAlertRules(prev => prev.map(r => r.id === id ? { ...r, isActive: !r.isActive } : r));
  };

  const simulateCategoryPriceDrop = (targetCategory: CategoryType | 'All', newPrice: number) => {
    // Find matching item in category or default to first available
    const matchingItem = items.find(i => targetCategory === 'All' || i.category === targetCategory) || items[0];
    if (!matchingItem) return;

    // Update item price
    setItems(prev => prev.map(i => i.id === matchingItem.id ? { ...i, currentBid: newPrice, buyItNowPrice: newPrice } : i));
    if (selectedItem?.id === matchingItem.id) {
      setSelectedItem(prev => prev ? { ...prev, currentBid: newPrice, buyItNowPrice: newPrice } : null);
    }

    // Check rules
    const activeMatchingRules = priceDropAlertRules.filter(r => 
      r.isActive && 
      (r.category === 'All' || r.category === matchingItem.category) && 
      newPrice <= r.maxPriceThreshold
    );

    if (activeMatchingRules.length > 0) {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setPriceDropAlertRules(prev => prev.map(r => {
        if (activeMatchingRules.some(ar => ar.id === r.id)) {
          return {
            ...r,
            triggerCount: (r.triggerCount || 0) + 1,
            lastTriggeredAt: nowStr
          };
        }
        return r;
      }));

      activeMatchingRules.forEach(rule => {
        const channels = [];
        if (rule.notifyViaEmail) channels.push(`📧 Email sent to ${rule.targetEmail}`);
        if (rule.notifyViaPush) channels.push(`🔔 Push alert sent`);

        showToast({
          type: 'price_drop',
          title: '🚨 Price Drop Threshold Triggered!',
          message: `"${matchingItem.title.slice(0, 30)}..." is now ${formatCountryPrice(newPrice, country)} (Limit: ${formatCountryPrice(rule.maxPriceThreshold, country)}). ${channels.join(' & ')}.`,
          itemId: matchingItem.id
        });

        setNotifications(prev => [{
          id: 'notif_pricedrop_' + Date.now(),
          type: 'price_drop',
          title: `Price Alert: ${matchingItem.category}`,
          message: `Item "${matchingItem.title}" dropped to ${formatCountryPrice(newPrice, country)}, below your threshold of ${formatCountryPrice(rule.maxPriceThreshold, country)}.`,
          timestamp: 'Just now',
          itemId: matchingItem.id,
          read: false
        }, ...prev]);
      });
    } else {
      showToast({
        type: 'verification',
        title: '📉 Price Reduced',
        message: `Item "${matchingItem.title}" price set to ${formatCountryPrice(newPrice, country)}.`
      });
    }
  };

  // Power User Multi-Select & Comparison State
  const [isSelectionMode, setIsSelectionMode] = useState<boolean>(false);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);

  const toggleSelectItem = (itemId: string) => {
    setSelectedItemIds(prev => 
      prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]
    );
  };

  const selectAllFilteredItems = () => {
    // If all are already selected, deselect all
    const allFilteredIds = filteredItems.map(i => i.id);
    const areAllSelected = allFilteredIds.length > 0 && allFilteredIds.every(id => selectedItemIds.includes(id));

    if (areAllSelected) {
      setSelectedItemIds([]);
    } else {
      setSelectedItemIds(allFilteredIds);
    }
  };

  const clearSelectedItemIds = () => {
    setSelectedItemIds([]);
  };

  const bulkWatchSelectedItems = () => {
    if (selectedItemIds.length === 0) return;
    setItems(prev => prev.map(item => {
      if (selectedItemIds.includes(item.id)) {
        return { ...item, isWatched: true };
      }
      return item;
    }));
    showToast({
      type: 'verification',
      title: '⭐ Added to Watchlist',
      message: `Added ${selectedItemIds.length} items to your watchlist.`
    });
  };

  const bulkUnwatchSelectedItems = () => {
    if (selectedItemIds.length === 0) return;
    setItems(prev => prev.map(item => {
      if (selectedItemIds.includes(item.id)) {
        return { ...item, isWatched: false };
      }
      return item;
    }));
    showToast({
      type: 'verification',
      title: 'Removed from Watchlist',
      message: `Removed ${selectedItemIds.length} items from your watchlist.`
    });
  };

  const bulkClearNotifications = () => {
    const count = notifications.length;
    setNotifications([]);
    showToast({
      type: 'verification',
      title: '🔔 Notifications Cleared',
      message: `Cleared ${count} notifications.`
    });
  };

  const formatPrice = (amountUSD: number) => {
    return formatCountryPrice(amountUSD, country);
  };

  const setCountry = (code: CountryCode) => {
    if (!COUNTRIES[code]) return;
    setCountryState(code);
    localStorage.setItem('bw_country', code);
    const cfg = COUNTRIES[code];
    setSelectedLanguage(cfg.languages[0]?.code || 'en');

    setCurrentUser(prev => ({
      ...prev,
      location: {
        ...prev.location,
        country: cfg.name,
        countryCode: cfg.code,
        city: cfg.capital,
      },
      verification: {
        ...prev.verification,
        idType: cfg.idDocuments[0] || prev.verification.idType,
      }
    }));

    showToast({
      type: 'verification',
      title: `${cfg.flag} Switched to ${cfg.name}`,
      message: `Viewing prices in ${cfg.currency.code}, local cities, and safe exchange hubs.`
    });
  };

  // Sync theme & CSS variables to DOM
  useEffect(() => {
    localStorage.setItem('bw_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [theme]);

  useEffect(() => {
    const cfg = COUNTRIES[country] || COUNTRIES.ZW;
    const theme = cfg.theme;
    document.documentElement.style.setProperty('--color-primary', theme.primaryColor);
    document.documentElement.style.setProperty('--color-primary-rgb', theme.primaryRgb);
    document.documentElement.style.setProperty('--color-secondary', theme.secondaryColor);
  }, [country]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (toast: Omit<ToastAlert, 'id'>) => {
    const id = 'toast_' + Date.now();
    setActiveToast({ ...toast, id });
    setTimeout(() => {
      setActiveToast(current => (current?.id === id ? null : current));
    }, 4500);
  };

  const dismissToast = () => setActiveToast(null);

  // Automated Outbid Alert System Logic
  const [isAutoAlertEnabled, setIsAutoAlertEnabled] = useState<boolean>(true);

  const trackedItemCount = items.filter(i => i.isWatched).length;

  const toggleAutoAlerts = () => {
    setIsAutoAlertEnabled(prev => {
      const next = !prev;
      showToast({
        type: 'bid_placed',
        title: next ? 'Outbid Radar Activated 📡' : 'Outbid Radar Paused ⏸️',
        message: next 
          ? 'Automated push notifications are actively monitoring tracked items.'
          : 'Automated push notifications for tracked items have been paused.'
      });
      return next;
    });
  };

  const triggerSimulatedOutbid = (targetItemId?: string) => {
    let target = targetItemId ? items.find(i => i.id === targetItemId) : undefined;
    
    if (!target) {
      const watched = items.filter(i => i.isWatched);
      if (watched.length > 0) {
        target = watched[Math.floor(Math.random() * watched.length)];
      } else if (items.length > 0) {
        // Automatically track first available item so user gets live outbid alerts
        target = items[0];
        setItems(prev => prev.map(i => i.id === target!.id ? { ...i, isWatched: true } : i));
      }
    }

    if (!target) return;

    const currentPrice = target.currentBid || target.startingBid || 50;
    const increment = Math.max(10, Math.round(currentPrice * (0.05 + Math.random() * 0.1)));
    const newPrice = currentPrice + increment;

    const rivalNames = [
      'Farai M.', 'Kudzanai T.', 'Nia O.', 'Chipo K.', 'Tinashe Z.', 
      'Kevine N.', 'Blendon S.', 'Anesu B.', 'Tafadzwa C.'
    ];
    const rivalName = rivalNames[Math.floor(Math.random() * rivalNames.length)];

    const rivalBidObj = {
      id: 'b_rival_' + Date.now(),
      itemId: target.id,
      bidderId: 'u_rival_' + Math.floor(Math.random() * 1000),
      bidderName: rivalName,
      bidderAvatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop`,
      bidderVerified: true,
      amount: newPrice,
      timestamp: 'Just now'
    };

    setItems(prev => prev.map(i => {
      if (i.id === target!.id) {
        return {
          ...i,
          currentBid: newPrice,
          bidsCount: i.bidsCount + 1,
          bids: [rivalBidObj, ...i.bids],
          isWatched: true
        };
      }
      return i;
    }));

    if (selectedItem?.id === target.id) {
      setSelectedItem(prev => prev ? {
        ...prev,
        currentBid: newPrice,
        bidsCount: prev.bidsCount + 1,
        bids: [rivalBidObj, ...prev.bids],
        isWatched: true
      } : null);
    }

    // Trigger Outbid Toast Alert with itemId for quick action
    showToast({
      type: 'outbid',
      title: '⚠️ Tracked Item Outbid Alert!',
      message: `${rivalName} placed a higher bid of ${formatCountryPrice(newPrice, country)} on tracked item "${target.title.slice(0, 30)}..."`,
      itemId: target.id
    });

    // Add unread notification
    setNotifications(prev => [{
      id: 'notif_' + Date.now(),
      type: 'outbid',
      title: 'Tracked Item Outbid Alert',
      message: `You were outbid by ${rivalName} (${formatCountryPrice(newPrice, country)}) on watched item "${target!.title}".`,
      timestamp: 'Just now',
      itemId: target!.id,
      read: false
    }, ...prev]);

    // Auto-Bid System Proxy Reaction Logic
    const targetAutoBid = userAutoBids[target.id];
    if (targetAutoBid && targetAutoBid.isActive) {
      if (newPrice < targetAutoBid.maxAmount) {
        const autoInc = Math.max(10, Math.round(newPrice * 0.05));
        const autoBidPrice = Math.min(newPrice + autoInc, targetAutoBid.maxAmount);

        const autoBidObj = {
          id: 'b_autobid_' + Date.now(),
          itemId: target.id,
          bidderId: currentUser.id,
          bidderName: currentUser.name,
          bidderAvatar: currentUser.avatar,
          bidderVerified: currentUser.verification.idVerified,
          amount: autoBidPrice,
          timestamp: 'Just now',
          isAutoBid: true
        };

        setTimeout(() => {
          setItems(prev => prev.map(i => {
            if (i.id === target!.id) {
              return {
                ...i,
                currentBid: autoBidPrice,
                bidsCount: i.bidsCount + 1,
                bids: [autoBidObj, ...i.bids]
              };
            }
            return i;
          }));

          if (selectedItem?.id === target.id) {
            setSelectedItem(prev => prev ? {
              ...prev,
              currentBid: autoBidPrice,
              bidsCount: prev.bidsCount + 1,
              bids: [autoBidObj, ...prev.bids]
            } : null);
          }

          setUserAutoBids(prev => ({
            ...prev,
            [target!.id]: {
              ...prev[target!.id],
              lastTriggeredAt: new Date().toISOString(),
              totalBidsPlaced: (prev[target!.id]?.totalBidsPlaced || 0) + 1
            }
          }));

          showToast({
            type: 'bid_placed',
            title: '⚡ Auto-Bid Defended Lead!',
            message: `Auto-Bid counter-bid ${formatCountryPrice(autoBidPrice, country)} on "${target!.title.slice(0, 26)}..." (Max limit: ${formatCountryPrice(targetAutoBid.maxAmount, country)}).`
          });

          setNotifications(n => [{
            id: 'notif_' + Date.now(),
            type: 'new_bid',
            title: '⚡ Auto-Bid Lead Defended',
            message: `Auto-Bid raised your bid to ${formatCountryPrice(autoBidPrice, country)} on "${target!.title}".`,
            timestamp: 'Just now',
            itemId: target!.id,
            read: false
          }, ...n]);
        }, 1200);
      } else {
        setUserAutoBids(prev => ({
          ...prev,
          [target!.id]: { ...prev[target!.id], isActive: false }
        }));

        showToast({
          type: 'outbid',
          title: '⚠️ Auto-Bid Limit Reached!',
          message: `Rival bid of ${formatCountryPrice(newPrice, country)} exceeded your max Auto-Bid limit (${formatCountryPrice(targetAutoBid.maxAmount, country)}) on "${target.title.slice(0, 26)}...".`
        });

        setNotifications(n => [{
          id: 'notif_' + Date.now(),
          type: 'outbid',
          title: 'Auto-Bid Max Reached',
          message: `Rival bid of ${formatCountryPrice(newPrice, country)} surpassed your max Auto-Bid limit of ${formatCountryPrice(targetAutoBid.maxAmount, country)} on "${target!.title}". Increase limit to regain lead!`,
          timestamp: 'Just now',
          itemId: target!.id,
          read: false
        }, ...n]);
      }
    }
  };

  // Automated Alert Timer Loop: runs every 22 seconds to monitor watched items
  useEffect(() => {
    if (!isAutoAlertEnabled) return;

    // Initial check: if no items are watched, mark the first two items as watched by default
    const watchedCount = items.filter(i => i.isWatched).length;
    if (watchedCount === 0 && items.length > 0) {
      setItems(prev => prev.map((item, idx) => idx < 2 ? { ...item, isWatched: true } : item));
    }

    const interval = setInterval(() => {
      triggerSimulatedOutbid();
    }, 22000);

    return () => clearInterval(interval);
  }, [isAutoAlertEnabled, country]);

  const resetFilters = () => setFilters({ ...defaultFilters });

  // Filtering Logic
  const filteredItems = items.filter(item => {
    // Search query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      const matchCity = item.location.city.toLowerCase().includes(q);
      const matchCountry = item.location.country.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchCat && !matchCity && !matchCountry) return false;
    }

    // Country Filter
    if (filters.country !== 'All' && item.location.country !== filters.country) return false;

    // Category
    if (filters.category !== 'All' && item.category !== filters.category) return false;

    // Condition
    if (filters.condition !== 'All' && item.condition !== filters.condition) return false;

    // Price range
    if (item.currentBid < filters.minPrice || item.currentBid > filters.maxPrice) return false;

    // Geolocation Distance
    if (item.location.distanceKm > filters.maxDistanceKm) return false;

    // Local pickup only
    if (filters.pickupOnly && !item.deliveryOptions.localPickup) return false;

    // Verified sellers only
    if (filters.verifiedSellersOnly && !item.seller.verification.idVerified) return false;

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'ending_soon') {
      return new Date(a.endTime).getTime() - new Date(b.endTime).getTime();
    }
    if (filters.sortBy === 'distance') {
      return a.location.distanceKm - b.location.distanceKm;
    }
    if (filters.sortBy === 'highest_bid') {
      return b.currentBid - a.currentBid;
    }
    if (filters.sortBy === 'lowest_bid') {
      return a.currentBid - b.currentBid;
    }
    if (filters.sortBy === 'newest') {
      return b.id.localeCompare(a.id);
    }
    return 0;
  });

  // Bidding Action
  const placeBid = (itemId: string, amount: number) => {
    const target = items.find(i => i.id === itemId);
    if (!target) return { success: false, message: 'Item not found' };

    if (amount <= target.currentBid) {
      return { success: false, message: `Bid must be strictly higher than current bid of $${target.currentBid}` };
    }

    const newBidObj = {
      id: 'b_' + Date.now(),
      itemId,
      bidderId: currentUser.id,
      bidderName: currentUser.name,
      bidderAvatar: currentUser.avatar,
      bidderVerified: currentUser.verification.idVerified,
      amount,
      timestamp: 'Just now'
    };

    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          currentBid: amount,
          bidsCount: item.bidsCount + 1,
          bids: [newBidObj, ...item.bids]
        };
      }
      return item;
    }));

    if (selectedItem?.id === itemId) {
      setSelectedItem(prev => prev ? {
        ...prev,
        currentBid: amount,
        bidsCount: prev.bidsCount + 1,
        bids: [newBidObj, ...prev.bids]
      } : null);
    }

    // Trigger Notification / Toast Alert
    showToast({
      type: 'bid_placed',
      title: 'Bid Placed Successfully! 🎯',
      message: `Your bid of $${amount} for "${target.title.slice(0, 32)}..." was accepted.`
    });

    // Simulate competitor auto-bid reaction if bid is close
    setTimeout(() => {
      if (Math.random() > 0.6) {
        const outbidAmount = amount + 20;
        showToast({
          type: 'outbid',
          title: 'Outbid Notification! ⚠️',
          message: `Another local bidder raised the price to $${outbidAmount} on "${target.title.slice(0, 30)}..."`
        });
        // Add outbid notification
        setNotifications(n => [{
          id: 'notif_' + Date.now(),
          type: 'outbid',
          title: 'Outbid Alert',
          message: `You were outbid by $${outbidAmount} on "${target.title}".`,
          timestamp: 'Just now',
          itemId,
          read: false
        }, ...n]);
      }
    }, 4000);

    return { success: true, message: 'Bid placed successfully!' };
  };

  // Auto-Bid Proxy Configuration Handler
  const setAutoBid = (itemId: string, maxAmount: number) => {
    const target = items.find(i => i.id === itemId);
    if (!target) return { success: false, message: 'Item not found' };

    if (maxAmount <= target.currentBid) {
      return { 
        success: false, 
        message: `Auto-Bid limit must be higher than current highest bid of ${formatPrice(target.currentBid)}` 
      };
    }

    const topBid = target.bids[0];
    const isUserTopBidder = topBid && topBid.bidderId === currentUser.id;

    if (!isUserTopBidder) {
      const increment = Math.max(10, Math.round(target.currentBid * 0.05));
      const initialBidPrice = Math.min(target.currentBid + increment, maxAmount);

      const autoBidObj = {
        id: 'b_auto_init_' + Date.now(),
        itemId,
        bidderId: currentUser.id,
        bidderName: currentUser.name,
        bidderAvatar: currentUser.avatar,
        bidderVerified: currentUser.verification.idVerified,
        amount: initialBidPrice,
        timestamp: 'Just now',
        isAutoBid: true
      };

      setItems(prev => prev.map(item => {
        if (item.id === itemId) {
          return {
            ...item,
            currentBid: initialBidPrice,
            bidsCount: item.bidsCount + 1,
            bids: [autoBidObj, ...item.bids],
            isWatched: true
          };
        }
        return item;
      }));

      if (selectedItem?.id === itemId) {
        setSelectedItem(prev => prev ? {
          ...prev,
          currentBid: initialBidPrice,
          bidsCount: prev.bidsCount + 1,
          bids: [autoBidObj, ...prev.bids],
          isWatched: true
        } : null);
      }
    }

    const newConfig: AutoBidConfig = {
      itemId,
      maxAmount,
      isActive: true,
      createdAt: new Date().toISOString(),
      totalBidsPlaced: isUserTopBidder ? (userAutoBids[itemId]?.totalBidsPlaced || 0) : 1
    };

    setUserAutoBids(prev => ({
      ...prev,
      [itemId]: newConfig
    }));

    showToast({
      type: 'bid_placed',
      title: '⚡ Auto-Bid Activated!',
      message: `Maximum price limit set to ${formatPrice(maxAmount)} for "${target.title.slice(0, 28)}...". Bidding Wars proxy agent will automatically outbid competitors.`
    });

    setNotifications(n => [{
      id: 'notif_' + Date.now(),
      type: 'new_bid',
      title: '⚡ Auto-Bid Activated',
      message: `Set maximum proxy limit of ${formatPrice(maxAmount)} for "${target.title}".`,
      timestamp: 'Just now',
      itemId,
      read: false
    }, ...n]);

    return { success: true, message: 'Auto-Bid configured successfully!' };
  };

  const cancelAutoBid = (itemId: string) => {
    const target = items.find(i => i.id === itemId);
    setUserAutoBids(prev => {
      const copy = { ...prev };
      if (copy[itemId]) {
        copy[itemId] = { ...copy[itemId], isActive: false };
      }
      return copy;
    });

    showToast({
      type: 'verification',
      title: 'Auto-Bid Cancelled ⏸️',
      message: `Auto-Bid proxy agent paused for "${target ? target.title.slice(0, 28) : 'item'}...".`
    });
  };

  const getUserAutoBid = (itemId: string) => {
    return userAutoBids[itemId];
  };

  // Buy It Now
  const buyItNow = (itemId: string) => {
    const target = items.find(i => i.id === itemId);
    if (!target || !target.buyItNowPrice) return { success: false };

    setOpenEscrowModalForItem(target);
    return { success: true };
  };

  // Watch / Unwatch Item
  const toggleWatchItem = (itemId: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const nextWatch = !item.isWatched;
        if (nextWatch) {
          showToast({
            type: 'bid_placed',
            title: 'Added to Watchlist ⭐',
            message: `You will receive push notifications for new bids on "${item.title.slice(0, 28)}..."`
          });
        }
        return { ...item, isWatched: nextWatch };
      }
      return item;
    }));

    if (selectedItem?.id === itemId) {
      setSelectedItem(prev => prev ? { ...prev, isWatched: !prev.isWatched } : null);
    }
  };

  // Create Listing
  const createListing = (newItemData: Omit<Item, 'id' | 'seller' | 'bidsCount' | 'bids' | 'status'>) => {
    const newItem: Item = {
      ...newItemData,
      id: 'item_' + Date.now(),
      seller: currentUser,
      bidsCount: 0,
      bids: [],
      status: 'active',
      currentBid: newItemData.startingBid
    };

    setItems(prev => [newItem, ...prev]);
    setIsCreateListingOpen(false);

    showToast({
      type: 'bid_placed',
      title: 'Listing Published! 🚀',
      message: `Your item "${newItem.title}" is now live for local bidders in ${newItem.location.city}.`
    });
  };

  // Create Escrow Order & Payment
  const createEscrowPayment = (
    itemId: string, 
    agreedPrice: number, 
    paymentType: PaymentGatewayType,
    cardDetails?: { last4: string; brand: string }
  ): EscrowOrder => {
    const targetItem = items.find(i => i.id === itemId);
    const category = targetItem ? targetItem.category : 'General Goods' as CategoryType;
    const feeCalculation = calculatePlatformFee(category, agreedPrice);

    const newOrder: EscrowOrder = {
      id: 'esc_' + Date.now(),
      itemId,
      itemTitle: targetItem ? targetItem.title : 'Marketplace Item',
      itemImage: targetItem && targetItem.images[0] ? targetItem.images[0] : 'https://picsum.photos/400/300',
      itemCategory: category,
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      sellerId: targetItem ? targetItem.seller.id : 'seller_1',
      sellerName: targetItem ? targetItem.seller.name : 'Local Seller',
      agreedPrice,
      platformFee: feeCalculation.platformFee,
      feePercentage: feeCalculation.feePercentage,
      escrowFee: feeCalculation.escrowFee,
      totalPaid: feeCalculation.totalWithItem,
      status: 'funded',
      releaseCode: 'BW-' + Math.floor(1000 + Math.random() * 9000) + '-SEC',
      paymentMethod: {
        type: paymentType,
        last4: cardDetails?.last4 || '8812',
        cardBrand: cardDetails?.brand || (paymentType === 'apple_pay' ? 'Apple Pay' : paymentType === 'google_pay' ? 'Google Pay' : 'Visa')
      },
      createdAt: 'Just now',
      updatedAt: 'Just now',
      pickupLocation: targetItem ? targetItem.location.addressName : 'Local Pickup Zone',
      safeExchangeZone: targetItem ? targetItem.location.safeExchangeZone : 'Police Station Lobby'
    };

    setEscrowOrders(prev => [newOrder, ...prev]);

    // Update item status
    setItems(prev => prev.map(i => i.id === itemId ? { ...i, status: 'sold_escrow' } : i));

    // Show Push Alert
    showToast({
      type: 'escrow_funded',
      title: 'Escrow Payment Secured! 🔒',
      message: `$${newOrder.totalPaid.toFixed(2)} is held safely in Bidding Wars Escrow. Release code generated.`
    });

    // Add to notifications
    setNotifications(prev => [{
      id: 'notif_' + Date.now(),
      type: 'escrow_update',
      title: 'Escrow Status: Funded',
      message: `Escrow code ${newOrder.releaseCode} generated for ${newOrder.itemTitle}. Arrange local meetup!`,
      timestamp: 'Just now',
      itemId,
      read: false
    }, ...prev]);

    return newOrder;
  };

  // Release Escrow Funds
  const releaseEscrowFunds = (orderId: string, releaseCodeInput?: string) => {
    const targetOrder = escrowOrders.find(o => o.id === orderId);
    if (!targetOrder) return { success: false, message: 'Order not found' };

    if (releaseCodeInput && releaseCodeInput.trim().toUpperCase() !== targetOrder.releaseCode.toUpperCase()) {
      return { success: false, message: 'Invalid Escrow release code. Please check code provided by buyer.' };
    }

    setEscrowOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: 'funds_released', updatedAt: 'Just now' };
      }
      return o;
    }));

    // Update item status to completed
    setItems(prev => prev.map(i => i.id === targetOrder.itemId ? { ...i, status: 'completed' } : i));

    showToast({
      type: 'funds_released',
      title: 'Escrow Released! 💰',
      message: `$${targetOrder.agreedPrice.toFixed(2)} released to ${targetOrder.sellerName}. Trade completed successfully!`
    });

    setNotifications(prev => [{
      id: 'notif_' + Date.now(),
      type: 'escrow_update',
      title: 'Escrow Complete',
      message: `Funds released for ${targetOrder.itemTitle}. Don't forget to leave seller feedback!`,
      timestamp: 'Just now',
      read: false
    }, ...prev]);

    return { success: true, message: 'Funds successfully released from Escrow!' };
  };

  // Messaging / Open chat for seller
  const openChatForSeller = (sellerId: string, itemId: string) => {
    const existingThread = chatThreads.find(t => t.otherUser.id === sellerId && t.itemId === itemId);
    if (existingThread) {
      setActiveChatThreadId(existingThread.id);
      setIsMessagingOpen(true);
      return;
    }

    const item = items.find(i => i.id === itemId);
    const seller = item ? item.seller : CURRENT_USER;

    const newThread: ChatThread = {
      id: 'thread_' + Date.now(),
      itemId,
      itemTitle: item ? item.title : 'Item Inquiry',
      itemImage: item && item.images[0] ? item.images[0] : 'https://picsum.photos/400',
      itemPrice: item ? item.currentBid : 100,
      otherUser: {
        id: seller.id,
        name: seller.name,
        avatar: seller.avatar,
        isVerified: seller.verification.idVerified
      },
      lastMessage: 'Started a new negotiation conversation.',
      lastMessageTime: 'Just now',
      unreadCount: 0,
      messages: [
        {
          id: 'm_init',
          threadId: 'thread_' + Date.now(),
          senderId: currentUser.id,
          senderName: currentUser.name,
          senderAvatar: currentUser.avatar,
          text: `Hi ${seller.name}, I am interested in "${item?.title}". Is local pickup available at ${item?.location.safeExchangeZone}?`,
          timestamp: 'Just now'
        }
      ]
    };

    setChatThreads(prev => [newThread, ...prev]);
    setActiveChatThreadId(newThread.id);
    setIsMessagingOpen(true);
  };

  const sendMessage = (threadId: string, text: string, offer?: OfferProposal) => {
    setChatThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        const newMsg: ChatMessage = {
          id: 'msg_' + Date.now(),
          threadId,
          senderId: currentUser.id,
          senderName: currentUser.name,
          senderAvatar: currentUser.avatar,
          text,
          timestamp: 'Just now',
          offer
        };
        return {
          ...t,
          lastMessage: text || (offer ? `Proposed offer of $${offer.amount}` : ''),
          lastMessageTime: 'Just now',
          messages: [...t.messages, newMsg]
        };
      }
      return t;
    }));
  };

  const respondToOffer = (threadId: string, messageId: string, offerId: string, response: 'accept' | 'decline') => {
    setChatThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        const updatedMsgs = t.messages.map(m => {
          if (m.id === messageId && m.offer) {
            return {
              ...m,
              offer: { ...m.offer, status: response === 'accept' ? 'accepted' : 'declined' }
            };
          }
          return m;
        });

        // Add system response message
        const responseMsg: ChatMessage = {
          id: 'msg_' + Date.now(),
          threadId,
          senderId: currentUser.id,
          senderName: currentUser.name,
          senderAvatar: currentUser.avatar,
          text: response === 'accept' 
            ? '✅ Accepted offer proposal! You can proceed to Escrow checkout.' 
            : '❌ Declined offer proposal.',
          timestamp: 'Just now'
        };

        return {
          ...t,
          lastMessage: response === 'accept' ? 'Offer accepted' : 'Offer declined',
          lastMessageTime: 'Just now',
          messages: [...updatedMsgs, responseMsg]
        };
      }
      return t;
    }));
  };

  // Notifications logic
  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  // Account Auth (Google, Facebook, Email)
  const loginWithProvider = (provider: 'google' | 'facebook' | 'email', customEmail?: string, customName?: string) => {
    let email = customEmail || currentUser.email || 'user@biddingwars.com';
    let name = customName || currentUser.name || 'Bidding Member';
    let avatar = currentUser.avatar;

    if (provider === 'google') {
      name = customName || 'Alex Chen (Google User)';
      email = customEmail || 'alex.chen.google@gmail.com';
      avatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250';
    } else if (provider === 'facebook') {
      name = customName || 'Alex Chen (Facebook User)';
      email = customEmail || 'alex.chen.fb@facebook.com';
      avatar = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250';
    }

    const updatedUser: UserProfile = {
      ...currentUser,
      name,
      email,
      avatar,
      authProvider: provider,
      contactDetails: {
        ...currentUser.contactDetails,
        email,
        phone: currentUser.contactDetails?.phone || '+263 77 123 4567',
        preferredContactMethod: currentUser.contactDetails?.preferredContactMethod || 'WhatsApp'
      }
    };

    setCurrentUser(updatedUser);
    setSelectedUserProfile(updatedUser);
    setIsAuthModalOpen(false);

    showToast({
      type: 'verification',
      title: `Welcome, ${name}! 👋`,
      message: `Successfully authenticated via ${provider.toUpperCase()}. Profile ready.`
    });
  };

  // Update User Profile
  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setCurrentUser(prev => {
      const updated = {
        ...prev,
        ...updates,
        location: {
          ...prev.location,
          ...(updates.location || {})
        },
        contactDetails: {
          ...prev.contactDetails,
          ...(updates.contactDetails || {})
        }
      };
      setSelectedUserProfile(updated);
      return updated;
    });

    showToast({
      type: 'verification',
      title: 'Profile Updated ✨',
      message: 'Your profile changes, photo, contact details, and location were saved.'
    });
  };

  // Submit Government ID Verification
  const submitIdVerificationDoc = (data: {
    idType: 'Passport' | 'Driver License' | 'National ID' | 'Voter Card';
    idNumber: string;
    frontDocUrl?: string;
    backDocUrl?: string;
  }) => {
    const docData = {
      idType: data.idType,
      idNumber: data.idNumber,
      frontDocUrl: data.frontDocUrl || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600',
      backDocUrl: data.backDocUrl || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600',
      status: 'verified' as const,
      submittedAt: new Date().toISOString().split('T')[0]
    };

    setCurrentUser(prev => {
      const updated = {
        ...prev,
        idVerificationDoc: docData,
        verification: {
          ...prev.verification,
          idVerified: true,
          idType: `${data.idType} (${data.idNumber})`,
          verificationLevel: prev.verification.verificationLevel === 'Bronze' ? 'Gold' : 'Platinum'
        }
      };
      setSelectedUserProfile(updated);
      return updated;
    });

    showToast({
      type: 'verification',
      title: 'Identity Document Verified 🆔',
      message: `Your ${data.idType} (#${data.idNumber}) was verified! ID Verified badge is now active.`
    });
  };

  // Seller Verification Upgrade
  const submitVerificationDocs = (docs: { idDoc: boolean; addressDoc: boolean; phoneOtp: boolean }) => {
    setCurrentUser(prev => ({
      ...prev,
      verification: {
        ...prev.verification,
        idVerified: prev.verification.idVerified || docs.idDoc,
        addressVerified: prev.verification.addressVerified || docs.addressDoc,
        phoneVerified: prev.verification.phoneVerified || docs.phoneOtp,
        verificationLevel: docs.idDoc && docs.addressDoc && docs.phoneOtp ? 'Platinum' : 'Gold',
        isTopRated: true
      }
    }));

    showToast({
      type: 'verification',
      title: 'Seller Verification Approved! 🛡️',
      message: 'Your Government ID & Local Address have been verified. Verification badge active!'
    });
  };

  // Add Review
  const addReviewForSeller = (sellerId: string, itemTitle: string, rating: number, comment: string) => {
    const newReview: UserReview = {
      id: 'rev_' + Date.now(),
      reviewerName: currentUser.name,
      reviewerAvatar: currentUser.avatar,
      rating,
      comment,
      date: 'Just now',
      itemTitle,
      role: 'Buyer',
      verifiedTrade: true
    };

    if (selectedUserProfile && selectedUserProfile.id === sellerId) {
      setSelectedUserProfile(prev => prev ? {
        ...prev,
        reviews: [newReview, ...prev.reviews],
        totalReviews: prev.totalReviews + 1
      } : null);
    }

    showToast({
      type: 'bid_placed',
      title: 'Rating Submitted ⭐',
      message: `Thank you for rating the seller. Your review helps build community trust.`
    });
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        country,
        setCountry,
        countryConfig,
        countryTheme,
        selectedLanguage,
        setSelectedLanguage,
        formatPrice,
        currentUser,
        items,
        filteredItems,
        filters,
        setFilters,
        resetFilters,
        selectedItem,
        setSelectedItem,
        isSelectionMode,
        setIsSelectionMode,
        selectedItemIds,
        toggleSelectItem,
        selectAllFilteredItems,
        clearSelectedItemIds,
        bulkWatchSelectedItems,
        bulkUnwatchSelectedItems,
        isCompareModalOpen,
        setIsCompareModalOpen,
        bulkClearNotifications,
        userGeolocation,
        requestGeolocation,
        resetToAutoDistance,
        setManualDistanceOverride,
        isAutoAlertEnabled,
        toggleAutoAlerts,
        triggerSimulatedOutbid,
        trackedItemCount,
        placeBid,
        buyItNow,
        toggleWatchItem,
        userAutoBids,
        setAutoBid,
        cancelAutoBid,
        getUserAutoBid,
        isAutoBidManagerOpen,
        setIsAutoBidManagerOpen,
        createListing,
        escrowOrders,
        createEscrowPayment,
        releaseEscrowFunds,
        openEscrowModalForItem,
        setOpenEscrowModalForItem,
        chatThreads,
        activeChatThreadId,
        setActiveChatThreadId,
        openChatForSeller,
        sendMessage,
        respondToOffer,
        notifications,
        unreadNotificationCount,
        markNotificationAsRead,
        clearAllNotifications,
        activeToast,
        dismissToast,
        isCreateListingOpen,
        setIsCreateListingOpen,
        isVerificationModalOpen,
        setIsVerificationModalOpen,
        isEscrowCenterOpen,
        setIsEscrowCenterOpen,
        isMessagingOpen,
        setIsMessagingOpen,
        isUserProfileOpen,
        setIsUserProfileOpen,
        selectedUserProfile,
        setSelectedUserProfile,
        isMapModalOpen,
        setIsMapModalOpen,
        isSafetyModalOpen,
        setIsSafetyModalOpen,
        isTourOpen,
        setIsTourOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        loginWithProvider,
        updateUserProfile,
        submitIdVerificationDoc,
        submitVerificationDocs,
        addReviewForSeller,
        priceDropAlertRules,
        addPriceDropAlertRule,
        deletePriceDropAlertRule,
        togglePriceDropAlertRule,
        simulateCategoryPriceDrop
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
