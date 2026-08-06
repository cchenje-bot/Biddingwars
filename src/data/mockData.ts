import { Item, UserProfile, ChatThread, EscrowOrder, AppNotification } from '../types';

export const CURRENT_USER: UserProfile = {
  id: 'usr_me',
  name: 'Tendai Mutasa',
  username: 'tendai_trader',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  rating: 4.95,
  totalReviews: 42,
  ratingBreakdown: {
    itemAccuracy: 5.0,
    communication: 4.9,
    pickupPunctuality: 5.0,
    escrowSpeed: 4.9,
  },
  verification: {
    idVerified: true,
    addressVerified: true,
    phoneVerified: true,
    isTopRated: true,
    verificationLevel: 'Platinum',
    joinedDate: 'March 2024',
    idType: 'National ID (Zimbabwe)',
    mobileMoneyVerified: true
  },
  location: {
    country: 'Zimbabwe',
    countryCode: 'ZW',
    city: 'Harare',
    state: 'Harare Province',
    zipCode: '00263',
    lat: -17.8252,
    lng: 31.0335
  },
  totalSales: 28,
  escrowBalance: 450.00,
  bio: 'Southern African tech & solar gear trader. EcoCash, PayShap, Airtel Money & Mobile Wallet Escrow user. Safe pickup at police lobbies.',
  authProvider: 'google',
  email: 'tendai.mutasa@gmail.com',
  contactDetails: {
    email: 'tendai.mutasa@gmail.com',
    phone: '+263 77 123 4567',
    secondaryPhone: '+263 71 987 6543',
    preferredContactMethod: 'WhatsApp'
  },
  idVerificationDoc: {
    idType: 'National ID',
    idNumber: '63-209124-A-18',
    frontDocUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600',
    backDocUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600',
    status: 'verified',
    submittedAt: '2024-03-15'
  },
  reviews: [
    {
      id: 'rev_1',
      reviewerName: 'Farai Chitepo',
      reviewerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      rating: 5,
      comment: 'Super smooth escrow payout! Inspected the Leica camera at Harare Central Police Lobby.',
      date: '2 days ago',
      itemTitle: 'Fujifilm X-T4 Mirrorless Camera',
      role: 'Buyer',
      verifiedTrade: true
    },
    {
      id: 'rev_2',
      reviewerName: 'Chipo Banda',
      reviewerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      rating: 5,
      comment: 'Great seller in Lusaka! Kwacha payment stayed locked in Escrow until in-person check.',
      date: '1 week ago',
      itemTitle: 'MacBook Pro M2',
      role: 'Buyer',
      verifiedTrade: true
    }
  ]
};

export const MOCK_SELLERS: Record<string, UserProfile> = {
  seller_zw: {
    id: 'seller_zw',
    name: 'Rutendo Moyo',
    username: 'rutendo_harare',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
    rating: 4.98,
    totalReviews: 64,
    ratingBreakdown: { itemAccuracy: 5.0, communication: 5.0, pickupPunctuality: 4.9, escrowSpeed: 5.0 },
    verification: {
      idVerified: true, addressVerified: true, phoneVerified: true, isTopRated: true,
      verificationLevel: 'Platinum', joinedDate: 'Jan 2023', idType: 'National ID (Zimbabwe)', mobileMoneyVerified: true
    },
    location: { country: 'Zimbabwe', countryCode: 'ZW', city: 'Harare', state: 'Harare', zipCode: '00263', lat: -17.8252, lng: 31.0335 },
    totalSales: 89, escrowBalance: 1250.00,
    bio: 'Curator of authentic Southern African antiques, vintage cameras, and classic audio equipment.',
    reviews: []
  },
  seller_zm: {
    id: 'seller_zm',
    name: 'Mwiinga Mwale',
    username: 'mwiinga_lusaka',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
    rating: 4.91,
    totalReviews: 53,
    ratingBreakdown: { itemAccuracy: 4.9, communication: 4.9, pickupPunctuality: 4.8, escrowSpeed: 5.0 },
    verification: {
      idVerified: true, addressVerified: true, phoneVerified: true, isTopRated: true,
      verificationLevel: 'Gold', joinedDate: 'Nov 2023', idType: 'National Registration Card (NRC Zambia)', mobileMoneyVerified: true
    },
    location: { country: 'Zambia', countryCode: 'ZM', city: 'Lusaka', state: 'Lusaka Province', zipCode: '10101', lat: -15.3875, lng: 28.3228 },
    totalSales: 71, escrowBalance: 1820.00,
    bio: 'Lusaka solar inverter specialist & tech merchant. Airtel Money & MTN MoMo Escrow supported.',
    reviews: []
  },
  seller_za: {
    id: 'seller_za',
    name: 'Sipho Ndlovu',
    username: 'sipho_joburg',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    rating: 4.94,
    totalReviews: 78,
    ratingBreakdown: { itemAccuracy: 5.0, communication: 4.9, pickupPunctuality: 4.9, escrowSpeed: 4.9 },
    verification: {
      idVerified: true, addressVerified: true, phoneVerified: true, isTopRated: true,
      verificationLevel: 'Platinum', joinedDate: 'Feb 2023', idType: 'Smart ID Card (South Africa)', mobileMoneyVerified: true
    },
    location: { country: 'South Africa', countryCode: 'ZA', city: 'Johannesburg', state: 'Gauteng', zipCode: '2196', lat: -26.1462, lng: 28.0436 },
    totalSales: 112, escrowBalance: 3200.00,
    bio: 'Luxury timepieces, designer goods & high-end audio gear. Meetups at Rosebank SAPS precinct.',
    reviews: []
  },
  seller_bw: {
    id: 'seller_bw',
    name: 'Kago Kgosi',
    username: 'kago_gaborone',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    rating: 4.96,
    totalReviews: 31,
    ratingBreakdown: { itemAccuracy: 5.0, communication: 4.9, pickupPunctuality: 5.0, escrowSpeed: 4.9 },
    verification: {
      idVerified: true, addressVerified: true, phoneVerified: true, isTopRated: true,
      verificationLevel: 'Gold', joinedDate: 'Jan 2024', idType: 'Botswana Omang Identity Card', mobileMoneyVerified: true
    },
    location: { country: 'Botswana', countryCode: 'BW', city: 'Gaborone', state: 'South-East', zipCode: '0000', lat: -24.6282, lng: 25.9231 },
    totalSales: 38, escrowBalance: 940.00,
    bio: 'Gaborone electronics dealer, cameras & Botswana diamond jewelry.',
    reviews: []
  },
  seller_na: {
    id: 'seller_na',
    name: 'Helena Shilongo',
    username: 'helena_windhoek',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=250',
    rating: 4.92,
    totalReviews: 29,
    ratingBreakdown: { itemAccuracy: 4.9, communication: 5.0, pickupPunctuality: 4.9, escrowSpeed: 4.8 },
    verification: {
      idVerified: true, addressVerified: true, phoneVerified: true, isTopRated: true,
      verificationLevel: 'Gold', joinedDate: 'Mar 2024', idType: 'Namibian Identity Document (ID)', mobileMoneyVerified: true
    },
    location: { country: 'Namibia', countryCode: 'NA', city: 'Windhoek', state: 'Khomas', zipCode: '9000', lat: -22.5609, lng: 17.0658 },
    totalSales: 44, escrowBalance: 1100.00,
    bio: 'Windhoek photo gear, outdoor optics & safari gear. NAMPOL Central Station safe pickup.',
    reviews: []
  },
  seller_mz: {
    id: 'seller_mz',
    name: 'Mateus Cossa',
    username: 'mateus_maputo',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250',
    rating: 4.88,
    totalReviews: 36,
    ratingBreakdown: { itemAccuracy: 4.8, communication: 4.9, pickupPunctuality: 4.9, escrowSpeed: 4.9 },
    verification: {
      idVerified: true, addressVerified: true, phoneVerified: true, isTopRated: true,
      verificationLevel: 'Silver', joinedDate: 'Apr 2024', idType: 'Bilhete de Identidade (BI Moçambicano)', mobileMoneyVerified: true
    },
    location: { country: 'Mozambique', countryCode: 'MZ', city: 'Maputo', state: 'Maputo Cidade', zipCode: '1100', lat: -25.9692, lng: 32.5732 },
    totalSales: 31, escrowBalance: 870.00,
    bio: 'Equipamento de energia solar, drones & eletrónicos em Maputo. M-Pesa Vodacom Moçambique.',
    reviews: []
  }
};

const now = new Date();
const hoursFromNow = (h: number) => new Date(now.getTime() + h * 3600 * 1000).toISOString();

export const INITIAL_ITEMS: Item[] = [
  // ZIMBABWE (ZW)
  {
    id: 'item_zw_1',
    title: '1962 Leica M3 Rangefinder + Summicron 50mm f/2 Lens',
    category: 'Vintage & Antiques',
    condition: 'Vintage & Antique',
    description: 'Authentic 1962 German Leica M3 double-stroke rangefinder with clean optical glass Summicron 50mm f/2 lens. Tested and maintained at Harare Optics Hub. EcoCash & USD Escrow lock available.',
    images: [
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000'
    ],
    startingBid: 850,
    currentBid: 1240,
    buyItNowPrice: 1650,
    reservePrice: 1100,
    bidsCount: 18,
    endTime: hoursFromNow(0.45),
    seller: MOCK_SELLERS.seller_zw,
    location: {
      country: 'Zimbabwe',
      countryCode: 'ZW',
      addressName: 'Avondale Shopping Centre Safe Hub',
      city: 'Harare',
      state: 'Harare',
      zipCode: '00263',
      distanceKm: 2.1,
      lat: -17.8252,
      lng: 31.0335,
      safeExchangeZone: 'Harare Central Police Station Lobby'
    },
    deliveryOptions: { localPickup: true, localDelivery: true, bodaBodaExpress: true, shippingAvailable: true, shippingCost: 15.00 },
    bids: [
      { id: 'b_101', itemId: 'item_zw_1', bidderId: 'usr_me', bidderName: 'Tendai Mutasa', bidderAvatar: CURRENT_USER.avatar, bidderVerified: true, amount: 1240, timestamp: '12 mins ago' },
      { id: 'b_102', itemId: 'item_zw_1', bidderId: 'usr_2', bidderName: 'Tinashe B.', bidderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150', bidderVerified: true, amount: 1200, timestamp: '45 mins ago' }
    ],
    isWatched: true,
    featured: true,
    status: 'active'
  },
  {
    id: 'item_zw_2',
    title: '5.5kW Growatt Hybrid Solar Inverter + 100Ah Lithium Battery',
    category: 'Electronics & Tech',
    condition: 'New',
    description: 'High efficiency 5.5kW Hybrid Solar Inverter with dual MPPT controllers and 48V 100Ah Lithium LiFePO4 rack battery. Perfect backup for load shedding in Harare and Bulawayo.',
    images: [
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1000'
    ],
    startingBid: 950,
    currentBid: 1180,
    buyItNowPrice: 1400,
    reservePrice: 1050,
    bidsCount: 12,
    endTime: hoursFromNow(6.0),
    seller: MOCK_SELLERS.seller_zw,
    location: {
      country: 'Zimbabwe',
      countryCode: 'ZW',
      addressName: 'Sam Levy\'s Village Safe Haven',
      city: 'Harare',
      state: 'Harare',
      zipCode: '00263',
      distanceKm: 4.2,
      lat: -17.7558,
      lng: 31.0864,
      safeExchangeZone: 'Avondale Shopping Centre Security Zone'
    },
    deliveryOptions: { localPickup: true, localDelivery: true, bodaBodaExpress: false, shippingAvailable: true, shippingCost: 30.00 },
    bids: [],
    isWatched: false,
    featured: true,
    status: 'active'
  },

  // ZAMBIA (ZM)
  {
    id: 'item_zm_1',
    title: 'Apple MacBook Pro 16" M3 Max (36GB RAM, 1TB SSD) - Space Black',
    category: 'Electronics & Tech',
    condition: 'Like New',
    description: 'Space Black M3 Max 16-inch MacBook Pro with 14-core CPU, 30-core GPU. Only 12 battery cycles! Includes original 140W USB-C GaN charger. Airtel Money & MTN MoMo Kwacha Escrow protected.',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=1000'
    ],
    startingBid: 1800,
    currentBid: 2150,
    buyItNowPrice: 2490,
    reservePrice: 2000,
    bidsCount: 14,
    endTime: hoursFromNow(5.2),
    seller: MOCK_SELLERS.seller_zm,
    location: {
      country: 'Zambia',
      countryCode: 'ZM',
      addressName: 'East Park Mall Tech Hub',
      city: 'Lusaka',
      state: 'Lusaka Province',
      zipCode: '10101',
      distanceKm: 3.8,
      lat: -15.3875,
      lng: 28.3228,
      safeExchangeZone: 'Lusaka Central Police Station Hub'
    },
    deliveryOptions: { localPickup: true, localDelivery: true, bodaBodaExpress: true, shippingAvailable: true, shippingCost: 25.00 },
    bids: [
      { id: 'b_zm1', itemId: 'item_zm_1', bidderId: 'usr_zm2', bidderName: 'Bwalya K.', bidderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150', bidderVerified: true, amount: 2150, timestamp: '18 mins ago' }
    ],
    isWatched: true,
    featured: true,
    status: 'active'
  },
  {
    id: 'item_zm_2',
    title: 'DJI Mavic 3 Pro Cine Drone Premium Combo + Smart Controller',
    category: 'Electronics & Tech',
    condition: 'Like New',
    description: 'DJI Mavic 3 Pro Cine with Hasselblad Triple Camera system, Apple ProRes recording, 1TB internal SSD, 3 flight batteries, ND filters and DJI RC Pro controller. Tested over Victoria Falls.',
    images: [
      'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1000'
    ],
    startingBid: 1600,
    currentBid: 1950,
    buyItNowPrice: 2200,
    bidsCount: 11,
    endTime: hoursFromNow(12.0),
    seller: MOCK_SELLERS.seller_zm,
    location: {
      country: 'Zambia',
      countryCode: 'ZM',
      addressName: 'Mosi-oa-Tunya Mall',
      city: 'Livingstone',
      state: 'Southern Province',
      zipCode: '10101',
      distanceKm: 6.5,
      lat: -17.8419,
      lng: 25.8544,
      safeExchangeZone: 'Livingstone Central Police Post'
    },
    deliveryOptions: { localPickup: true, localDelivery: true, shippingAvailable: true, shippingCost: 20.00 },
    bids: [],
    isWatched: false,
    featured: false,
    status: 'active'
  },

  // SOUTH AFRICA (ZA)
  {
    id: 'item_za_1',
    title: 'Rolex Submariner Date 126610LN (Full Set 2023 Guarantee)',
    category: 'Fashion & Luxury',
    condition: 'Like New',
    description: 'Rolex Oyster Perpetual Submariner Date 41mm stainless steel ref. 126610LN. Black ceramic Cerachrom bezel. Full box, green tag, booklet, and original 2023 warranty card. Inspected at Rosebank Police Precinct before Escrow release.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1547996160-012745cc583b?auto=format&fit=crop&q=80&w=1000'
    ],
    startingBid: 10500,
    currentBid: 11800,
    buyItNowPrice: 12900,
    bidsCount: 16,
    endTime: hoursFromNow(18),
    seller: MOCK_SELLERS.seller_za,
    location: {
      country: 'South Africa',
      countryCode: 'ZA',
      addressName: 'Rosebank Mall Precinct',
      city: 'Johannesburg',
      state: 'Gauteng',
      zipCode: '2196',
      distanceKm: 5.2,
      lat: -26.1462,
      lng: 28.0436,
      safeExchangeZone: 'SAPS Sandton Police Station'
    },
    deliveryOptions: { localPickup: true, localDelivery: false, shippingAvailable: true, shippingCost: 50.00 },
    bids: [
      { id: 'b_za1', itemId: 'item_za_1', bidderId: 'usr_za2', bidderName: 'Pieter V.', bidderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', bidderVerified: true, amount: 11800, timestamp: '30 mins ago' }
    ],
    isWatched: true,
    featured: true,
    status: 'active'
  },
  {
    id: 'item_za_2',
    title: 'Sony Alpha A7 IV Full-Frame Mirrorless + FE 24-70mm f/2.8 GM II',
    category: 'Electronics & Tech',
    condition: 'Like New',
    description: 'Sony A7 IV 33MP full-frame hybrid camera paired with the razor-sharp G Master 24-70mm f/2.8 II zoom lens. Includes 2x NP-FZ100 batteries, dual Sony Tough SD cards, and peak design strap. V&A Waterfront meetup.',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=1000'
    ],
    startingBid: 2400,
    currentBid: 2850,
    buyItNowPrice: 3200,
    bidsCount: 19,
    endTime: hoursFromNow(4.1),
    seller: MOCK_SELLERS.seller_za,
    location: {
      country: 'South Africa',
      countryCode: 'ZA',
      addressName: 'V&A Waterfront Safe Zone',
      city: 'Cape Town',
      state: 'Western Cape',
      zipCode: '8001',
      distanceKm: 3.1,
      lat: -33.9036,
      lng: 18.4205,
      safeExchangeZone: 'SAPS Cape Town Central Station'
    },
    deliveryOptions: { localPickup: true, localDelivery: true, shippingAvailable: true, shippingCost: 20.00 },
    bids: [],
    isWatched: false,
    featured: true,
    status: 'active'
  },

  // BOTSWANA (BW)
  {
    id: 'item_bw_1',
    title: 'Samsung Galaxy Z Fold 5 5G (512GB) - Phantom Black',
    category: 'Electronics & Tech',
    condition: 'Like New',
    description: 'Galaxy Z Fold 5 with 512GB storage, S-Pen fold edition, and original Samsung Standing Slim Case. Screen crease immaculate. Orange Money & FNB eWallet Escrow supported.',
    images: [
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1000'
    ],
    startingBid: 780,
    currentBid: 920,
    buyItNowPrice: 1100,
    bidsCount: 8,
    endTime: hoursFromNow(7.5),
    seller: MOCK_SELLERS.seller_bw,
    location: {
      country: 'Botswana',
      countryCode: 'BW',
      addressName: 'Airport Junction Mall Safe Zone',
      city: 'Gaborone',
      state: 'South-East',
      zipCode: '0000',
      distanceKm: 2.9,
      lat: -24.6282,
      lng: 25.9231,
      safeExchangeZone: 'Gaborone Central Police Station Hub'
    },
    deliveryOptions: { localPickup: true, localDelivery: true, shippingAvailable: true, shippingCost: 15.00 },
    bids: [],
    isWatched: true,
    featured: true,
    status: 'active'
  },

  // NAMIBIA (NA)
  {
    id: 'item_na_1',
    title: 'Swarovski EL 10x42 Swarovision Safari Binoculars',
    category: 'Sports & Outdoors',
    condition: 'Like New',
    description: 'Precision optics Swarovski 10x42 Swarovision binoculars. Incredible edge-to-edge sharpness and light transmission for wildlife tracking in Etosha. Includes field bag and rain guard.',
    images: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=1000'
    ],
    startingBid: 1100,
    currentBid: 1380,
    buyItNowPrice: 1600,
    bidsCount: 10,
    endTime: hoursFromNow(9.2),
    seller: MOCK_SELLERS.seller_na,
    location: {
      country: 'Namibia',
      countryCode: 'NA',
      addressName: 'Grove Mall of Namibia Safe Area',
      city: 'Windhoek',
      state: 'Khomas',
      zipCode: '9000',
      distanceKm: 4.1,
      lat: -22.5609,
      lng: 17.0658,
      safeExchangeZone: 'NAMPOL Central Police Station'
    },
    deliveryOptions: { localPickup: true, localDelivery: true, shippingAvailable: true, shippingCost: 18.00 },
    bids: [],
    isWatched: false,
    featured: true,
    status: 'active'
  },

  // MOZAMBIQUE (MZ)
  {
    id: 'item_mz_1',
    title: 'Kit Solar Fotovoltaico 3kWp + Inversor Híbrido Must 3KVA',
    category: 'Electronics & Tech',
    condition: 'New',
    description: 'Kit Solar completo com 6x Painéis Fotovoltaicos 550W Monocristalinos + Inversor Híbrido Must 3KVA 24V + 2x Baterias Gel 200Ah. Garantia de fábrica. Entrega e inspeção em Maputo.',
    images: [
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1000'
    ],
    startingBid: 820,
    currentBid: 990,
    buyItNowPrice: 1200,
    bidsCount: 13,
    endTime: hoursFromNow(3.7),
    seller: MOCK_SELLERS.seller_mz,
    location: {
      country: 'Mozambique',
      countryCode: 'MZ',
      addressName: 'Maputo Shopping Centre Safe Zone',
      city: 'Maputo',
      state: 'Maputo Cidade',
      zipCode: '1100',
      distanceKm: 3.5,
      lat: -25.9692,
      lng: 32.5732,
      safeExchangeZone: 'Comando da Polícia da Cidade de Maputo'
    },
    deliveryOptions: { localPickup: true, localDelivery: true, shippingAvailable: true, shippingCost: 20.00 },
    bids: [],
    isWatched: true,
    featured: true,
    status: 'active'
  }
];

export const INITIAL_ESCROW_ORDERS: EscrowOrder[] = [
  {
    id: 'esc_101',
    itemId: 'item_zw_1',
    itemTitle: '1962 Leica M3 Rangefinder + Summicron 50mm f/2',
    itemImage: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=400',
    itemCategory: 'Vintage & Antiques',
    buyerId: 'usr_me',
    buyerName: 'Tendai Mutasa',
    sellerId: 'seller_zw',
    sellerName: 'Rutendo Moyo',
    agreedPrice: 1240.00,
    platformFee: 62.00,
    feePercentage: 5.0,
    escrowFee: 0.99,
    totalPaid: 1302.99,
    status: 'funded',
    releaseCode: 'BW-8942-X9',
    ussdOfflineCode: '*384*88*8942#',
    paymentMethod: {
      type: 'mPesa',
      providerName: 'EcoCash / Mobile Money',
      accountReference: '+263771234567',
      last4: '4567'
    },
    createdAt: '1 hour ago',
    updatedAt: '1 hour ago',
    pickupLocation: 'Avondale Shopping Centre Safe Hub',
    safeExchangeZone: 'Harare Central Police Station Lobby'
  }
];

export const INITIAL_CHAT_THREADS: ChatThread[] = [
  {
    id: 'th_1',
    itemId: 'item_zw_1',
    itemTitle: '1962 Leica M3 Rangefinder',
    itemImage: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=200',
    itemPrice: 1240,
    otherUser: {
      id: 'seller_zw',
      name: 'Rutendo Moyo',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
      isVerified: true
    },
    lastMessage: 'Perfect! I deposited funds in Escrow. Let us meet at Harare Central Police Lobby.',
    lastMessageTime: '15 mins ago',
    unreadCount: 0,
    messages: [
      {
        id: 'm_1',
        threadId: 'th_1',
        senderId: 'seller_zw',
        senderName: 'Rutendo Moyo',
        senderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
        text: 'Hello Tendai, the shutter speed on the Leica was tested at 1/1000s and works smoothly.',
        timestamp: '1 hour ago'
      },
      {
        id: 'm_2',
        threadId: 'th_1',
        senderId: 'usr_me',
        senderName: 'Tendai Mutasa',
        senderAvatar: CURRENT_USER.avatar,
        text: 'Perfect! I deposited funds in Escrow. Let us meet at Harare Central Police Lobby.',
        timestamp: '15 mins ago'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n_1',
    type: 'escrow_update',
    title: 'Escrow Funds Locked',
    message: 'Your payment for Leica M3 is locked in Bidding Wars Escrow.',
    timestamp: '1 hour ago',
    itemId: 'item_zw_1',
    read: false
  },
  {
    id: 'n_2',
    type: 'outbid',
    title: 'Auction Alert',
    message: 'You have been outbid on M3 Max MacBook Pro in Lusaka.',
    timestamp: '2 hours ago',
    itemId: 'item_zm_1',
    read: true
  }
];
