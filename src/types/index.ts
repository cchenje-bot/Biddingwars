export type ItemCondition = 'New' | 'Like New' | 'Good' | 'Vintage & Antique' | 'Refurbished';

export type CategoryType = 
  | 'Vintage & Antiques'
  | 'Electronics & Tech'
  | 'Fashion & Luxury'
  | 'Collectibles & Art'
  | 'Home & Furniture'
  | 'Vehicles & Motors'
  | 'Sports & Outdoors';

export interface FeeStructure {
  category: CategoryType;
  feePercentage: number;
  cappedFee?: number;
  description: string;
}

export interface SellerVerification {
  idVerified: boolean;
  addressVerified: boolean;
  phoneVerified: boolean;
  isTopRated: boolean;
  verificationLevel: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  joinedDate: string;
  idType?: string;
  mobileMoneyVerified?: boolean;
}

export interface UserReview {
  id: string;
  reviewerName: string;
  reviewerAvatar: string;
  rating: number;
  comment: string;
  date: string;
  itemTitle: string;
  role: 'Buyer' | 'Seller';
  verifiedTrade: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  rating: number;
  totalReviews: number;
  ratingBreakdown: {
    itemAccuracy: number;
    communication: number;
    pickupPunctuality: number;
    escrowSpeed: number;
  };
  verification: SellerVerification;
  location: {
    country: string;
    countryCode: string;
    city: string;
    state: string;
    zipCode: string;
    streetAddress?: string;
    lat: number;
    lng: number;
  };
  totalSales: number;
  escrowBalance: number;
  bio: string;
  reviews: UserReview[];
  authProvider?: 'google' | 'facebook' | 'email';
  email?: string;
  contactDetails?: {
    email?: string;
    phone?: string;
    secondaryPhone?: string;
    preferredContactMethod?: 'Email' | 'Phone' | 'WhatsApp' | 'In-App Chat';
  };
  idVerificationDoc?: {
    idType: 'Passport' | 'Driver License' | 'National ID' | 'Voter Card';
    idNumber?: string;
    frontDocUrl?: string;
    backDocUrl?: string;
    status: 'unverified' | 'pending' | 'verified' | 'rejected';
    submittedAt?: string;
  };
}

export interface Bid {
  id: string;
  itemId: string;
  bidderId: string;
  bidderName: string;
  bidderAvatar: string;
  bidderVerified: boolean;
  amount: number;
  timestamp: string;
  isAutoBid?: boolean;
}

export interface AutoBidConfig {
  itemId: string;
  maxAmount: number;
  isActive: boolean;
  createdAt: string;
  lastTriggeredAt?: string;
  totalBidsPlaced?: number;
}

export interface Item {
  id: string;
  title: string;
  category: CategoryType;
  condition: ItemCondition;
  description: string;
  images: string[];
  startingBid: number;
  currentBid: number;
  buyItNowPrice?: number;
  reservePrice?: number;
  bidsCount: number;
  endTime: string; // ISO string
  seller: UserProfile;
  location: {
    country: string;
    countryCode: string;
    addressName: string;
    city: string;
    state: string;
    zipCode: string;
    distanceKm: number;
    lat: number;
    lng: number;
    safeExchangeZone: string;
  };
  deliveryOptions: {
    localPickup: boolean;
    localDelivery: boolean;
    shippingAvailable: boolean;
    shippingCost?: number;
    bodaBodaExpress?: boolean;
  };
  bids: Bid[];
  isWatched?: boolean;
  featured?: boolean;
  status: 'active' | 'ended' | 'sold_escrow' | 'completed';
  winnerId?: string;
  winningBid?: number;
}

export type PaymentGatewayType = 
  | 'card' 
  | 'apple_pay' 
  | 'google_pay' 
  | 'wallet' 
  | 'mPesa' 
  | 'digitalWallet' 
  | 'bankTransfer' 
  | 'mtnMoMo' 
  | 'orangeMoney' 
  | 'airtelMoney' 
  | 'flutterwave' 
  | 'paystack' 
  | 'chipperCash' 
  | 'ussdBankTransfer' 
  | 'telebirr' 
  | 'snapscan';

export interface EscrowOrder {
  id: string;
  itemId: string;
  itemTitle: string;
  itemImage: string;
  itemCategory: CategoryType;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  agreedPrice: number;
  platformFee: number;
  feePercentage: number;
  escrowFee: number; // e.g. $0.99
  totalPaid: number;
  status: 'funded' | 'ready_for_pickup' | 'inspected' | 'funds_released' | 'disputed';
  releaseCode: string;
  ussdOfflineCode?: string;
  paymentMethod: {
    type: PaymentGatewayType;
    providerName?: string;
    accountReference?: string;
    last4?: string;
    cardBrand?: string;
  };
  createdAt: string;
  updatedAt: string;
  pickupLocation: string;
  safeExchangeZone: string;
}

export interface OfferProposal {
  id: string;
  itemId: string;
  amount: number;
  proposedPickupDate?: string;
  proposedLocation?: string;
  status: 'pending' | 'accepted' | 'declined' | 'countered';
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  offer?: OfferProposal;
  systemNotification?: string;
}

export interface ChatThread {
  id: string;
  itemId: string;
  itemTitle: string;
  itemImage: string;
  itemPrice: number;
  otherUser: {
    id: string;
    name: string;
    avatar: string;
    isVerified: boolean;
  };
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface AppNotification {
  id: string;
  type: 'outbid' | 'new_bid' | 'escrow_update' | 'message' | 'watched_item_ending' | 'price_drop';
  title: string;
  message: string;
  timestamp: string;
  itemId?: string;
  read: boolean;
  actionUrl?: string;
}

export interface UserGeolocationState {
  status: 'idle' | 'detecting' | 'granted' | 'denied' | 'unsupported';
  latitude?: number;
  longitude?: number;
  cityName?: string;
  autoDistanceKm: number;
  isManualOverride: boolean;
  errorMessage?: string;
  detectedAt?: string;
}

export interface AutoBidConfig {
  itemId: string;
  maxAmount: number;
  isActive: boolean;
  createdAt: string;
  lastTriggeredAt?: string;
  totalBidsPlaced?: number;
}

export interface PriceDropAlertRule {
  id: string;
  category: CategoryType | 'All';
  maxPriceThreshold: number;
  notifyViaEmail: boolean;
  notifyViaPush: boolean;
  targetEmail: string;
  isActive: boolean;
  createdAt: string;
  lastTriggeredAt?: string;
  triggerCount?: number;
}

export interface FilterState {
  searchQuery: string;
  category: CategoryType | 'All';
  condition: ItemCondition | 'All';
  minPrice: number;
  maxPrice: number;
  maxDistanceKm: number; // e.g., 5, 15, 25, 50, 100, 500
  pickupOnly: boolean;
  verifiedSellersOnly: boolean;
  sortBy: 'ending_soon' | 'distance' | 'highest_bid' | 'lowest_bid' | 'newest';
  country?: string;
}

