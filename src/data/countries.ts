export type CountryCode = 'ZW' | 'ZM' | 'ZA' | 'BW' | 'NA' | 'MZ';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export interface CountryTheme {
  name: string;
  primaryColor: string; // Hex color
  primaryRgb: string;
  secondaryColor: string;
  accentGradient: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  textAccent: string;
  textSubtleAccent: string;
  borderAccent: string;
  buttonBg: string;
  buttonHoverBg: string;
  buttonText: string;
  ringColor: string;
}

export interface CountryConfig {
  code: CountryCode;
  name: string;
  nativeName: string;
  flag: string;
  capital: string;
  dialCode: string;
  currency: {
    code: string;
    symbol: string;
    name: string;
    rateToUSD: number; // 1 USD = X Local Currency
    decimals: number;
    symbolPrefix: boolean;
  };
  languages: Language[];
  cities: string[];
  safeExchangeZones: Record<string, string[]>;
  idDocuments: string[];
  paymentGateways: {
    id: string;
    name: string;
    icon: string;
    description: string;
    type: 'mobile_money' | 'card' | 'bank_transfer' | 'digital_wallet';
  }[];
  emergencyPoliceNumber: string;
  theme: CountryTheme;
}

export const COUNTRIES: Record<CountryCode, CountryConfig> = {
  ZW: {
    code: 'ZW',
    name: 'Zimbabwe',
    nativeName: 'Zimbabwe',
    flag: '🇿🇼',
    capital: 'Harare',
    dialCode: '+263',
    currency: {
      code: 'USD',
      symbol: '$',
      name: 'US Dollar / ZiG',
      rateToUSD: 1,
      decimals: 2,
      symbolPrefix: true,
    },
    languages: [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'sn', name: 'Shona', nativeName: 'chiShona' },
      { code: 'nd', name: 'Ndebele', nativeName: 'isiNdebele' },
    ],
    cities: ['Harare', 'Bulawayo', 'Mutare', 'Gweru', 'Victoria Falls', 'Chinhoyi', 'Masvingo', 'Kwekwe'],
    safeExchangeZones: {
      'Harare': ['Harare Central Police Station Lobby', 'Avondale Shopping Centre Security Zone', 'Sam Levy\'s Village Safe Haven', 'Joina City Main Arcade'],
      'Bulawayo': ['Bulawayo Central Police Station', 'Ascot Shopping Centre Entrance', 'Tredgold Building Public Hub'],
      'Mutare': ['Mutare Main Police Hub', 'Meikles Park Security Desk'],
      'Victoria Falls': ['Victoria Falls Police Post', 'Elephant\'s Walk Shopping Village'],
    },
    idDocuments: [
      'National ID (Metal / Plastic Card)',
      'Zimbabwean Passport',
      'Driver\'s License (VID)',
    ],
    paymentGateways: [
      { id: 'ecocash', name: 'EcoCash Mobile Wallet', icon: '📱', description: 'Instant USD & ZiG Wallet STK Push', type: 'mobile_money' },
      { id: 'innbucks', name: 'Insimbi / InnBucks', icon: '🪙', description: 'Simba / Simbisa Express Deposit', type: 'digital_wallet' },
      { id: 'card', name: 'Visa & Mastercard', icon: '💳', description: 'International & Local Debit Cards', type: 'card' },
      { id: 'bank_transfer', name: 'ZIPIT / Local Bank Wire', icon: '🏦', description: 'CBZ, Stanbic, CBOZ & Ecobank', type: 'bank_transfer' },
    ],
    emergencyPoliceNumber: '999',
    theme: {
      name: 'Zimbabwe Gold & Crimson',
      primaryColor: '#f59e0b', // Amber 500
      primaryRgb: '245, 158, 11',
      secondaryColor: '#dc2626', // Red 600
      accentGradient: 'from-amber-500 via-amber-600 to-red-600',
      badgeBg: 'bg-amber-500/10',
      badgeText: 'text-amber-400',
      badgeBorder: 'border-amber-500/30',
      textAccent: 'text-amber-400',
      textSubtleAccent: 'text-amber-500/80',
      borderAccent: 'border-amber-500/40',
      buttonBg: 'bg-amber-500',
      buttonHoverBg: 'hover:bg-amber-400',
      buttonText: 'text-black',
      ringColor: 'focus:ring-amber-500',
    },
  },

  ZM: {
    code: 'ZM',
    name: 'Zambia',
    nativeName: 'Zambia',
    flag: '🇿🇲',
    capital: 'Lusaka',
    dialCode: '+260',
    currency: {
      code: 'ZMW',
      symbol: 'K',
      name: 'Zambian Kwacha',
      rateToUSD: 27.2,
      decimals: 2,
      symbolPrefix: true,
    },
    languages: [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'bem', name: 'Bemba', nativeName: 'Ichibemba' },
      { code: 'nya', name: 'Nyanja', nativeName: 'Chinyanja' },
      { code: 'ton', name: 'Tonga', nativeName: 'Chitonga' },
    ],
    cities: ['Lusaka', 'Kitwe', 'Ndola', 'Livingstone', 'Kabwe', 'Chingola', 'Mufulira', 'Solwezi'],
    safeExchangeZones: {
      'Lusaka': ['Lusaka Central Police Station Hub', 'East Park Mall Safe Exchange Point', 'Manda Hill Mall Main Lobby', 'Levy Junction Security Zone'],
      'Kitwe': ['Kitwe Central Police Station', 'Mukuba Mall Guard Desk'],
      'Ndola': ['Ndola Central Police Station', 'Kafubu Mall Entrance'],
      'Livingstone': ['Livingstone Central Police Post', 'Mosi-oa-Tunya Mall Security'],
    },
    idDocuments: [
      'National Registration Card (NRC)',
      'Zambian Passport',
      'RTSA Driver\'s License',
    ],
    paymentGateways: [
      { id: 'airtel_zm', name: 'Airtel Money Zambia', icon: '🔴', description: 'Direct Kwacha STK Push (*778#)', type: 'mobile_money' },
      { id: 'mtn_zm', name: 'MTN MoMo Zambia', icon: '💛', description: 'Instant MoMo Deposit (*303#)', type: 'mobile_money' },
      { id: 'zamtel', name: 'Zamtel Kwacha', icon: '🟢', description: 'Zamtel Mobile Wallet (*344#)', type: 'mobile_money' },
      { id: 'card', name: 'Zanaco & Stanbic Visa/Mastercard', icon: '💳', description: 'Local Kwacha & USD Debit Cards', type: 'card' },
    ],
    emergencyPoliceNumber: '991',
    theme: {
      name: 'Zambian Emerald & Copper',
      primaryColor: '#10b981', // Emerald 500
      primaryRgb: '16, 185, 129',
      secondaryColor: '#f97316', // Orange 500
      accentGradient: 'from-emerald-500 via-teal-600 to-orange-500',
      badgeBg: 'bg-emerald-500/10',
      badgeText: 'text-emerald-400',
      badgeBorder: 'border-emerald-500/30',
      textAccent: 'text-emerald-400',
      textSubtleAccent: 'text-emerald-500/80',
      borderAccent: 'border-emerald-500/40',
      buttonBg: 'bg-emerald-500',
      buttonHoverBg: 'hover:bg-emerald-400',
      buttonText: 'text-black',
      ringColor: 'focus:ring-emerald-500',
    },
  },

  ZA: {
    code: 'ZA',
    name: 'South Africa',
    nativeName: 'Mzansi / South Africa',
    flag: '🇿🇦',
    capital: 'Pretoria',
    dialCode: '+27',
    currency: {
      code: 'ZAR',
      symbol: 'R',
      name: 'South African Rand',
      rateToUSD: 18.5,
      decimals: 2,
      symbolPrefix: true,
    },
    languages: [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'zu', name: 'Zulu', nativeName: 'isiZulu' },
      { code: 'xh', name: 'Xhosa', nativeName: 'isiXhosa' },
      { code: 'af', name: 'Afrikaans', nativeName: 'Afrikaans' },
    ],
    cities: ['Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Gqeberha (Port Elizabeth)', 'Bloemfontein', 'Polokwane', 'Mbombela'],
    safeExchangeZones: {
      'Johannesburg': ['SAPS Sandton Police Station', 'Rosebank Mall Security Desk', 'Mall of Africa Safe Exchange Hub', 'Cresta Shopping Centre Guard Desk'],
      'Cape Town': ['SAPS Cape Town Central Station', 'V&A Waterfront Safe Zone', 'Canal Walk Security Centre'],
      'Durban': ['SAPS Durban Central', 'Gateway Theatre of Shopping Guard Post'],
      'Pretoria': ['SAPS Brooklyn Police Hub', 'Menlyn Park Mall Safe Haven'],
    },
    idDocuments: [
      'Smart ID Card',
      'Green Barcoded ID Book',
      'South African Passport',
    ],
    paymentGateways: [
      { id: 'capitec', name: 'Capitec Pay & PayShap', icon: '⚡', description: 'Instant PayShap Real-time Rand Clearance', type: 'bank_transfer' },
      { id: 'snapscan', name: 'SnapScan & Zapper', icon: '📱', description: 'Instant QR Escrow Transfer', type: 'digital_wallet' },
      { id: 'ozow', name: 'Ozow EFT / PayFast', icon: '🏦', description: 'FNB, Absa, Standard Bank & Nedbank', type: 'bank_transfer' },
      { id: 'card', name: 'Visa, Mastercard & Amex', icon: '💳', description: '3D Secure SA Card Payment', type: 'card' },
    ],
    emergencyPoliceNumber: '10111',
    theme: {
      name: 'Rainbow Nation Gold & Emerald',
      primaryColor: '#eab308', // Yellow/Gold 500
      primaryRgb: '234, 179, 8',
      secondaryColor: '#059669', // Emerald 600
      accentGradient: 'from-yellow-500 via-amber-500 to-emerald-600',
      badgeBg: 'bg-yellow-500/10',
      badgeText: 'text-yellow-400',
      badgeBorder: 'border-yellow-500/30',
      textAccent: 'text-yellow-400',
      textSubtleAccent: 'text-yellow-500/80',
      borderAccent: 'border-yellow-500/40',
      buttonBg: 'bg-yellow-500',
      buttonHoverBg: 'hover:bg-yellow-400',
      buttonText: 'text-black',
      ringColor: 'focus:ring-yellow-500',
    },
  },

  BW: {
    code: 'BW',
    name: 'Botswana',
    nativeName: 'Botswana',
    flag: '🇧🇼',
    capital: 'Gaborone',
    dialCode: '+267',
    currency: {
      code: 'BWP',
      symbol: 'P',
      name: 'Botswana Pula',
      rateToUSD: 13.6,
      decimals: 2,
      symbolPrefix: true,
    },
    languages: [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'tn', name: 'Setswana', nativeName: 'Setswana' },
    ],
    cities: ['Gaborone', 'Francistown', 'Maun', 'Lobatse', 'Selebi-Phikwe', 'Kasane', 'Palapye', 'Jwaneng'],
    safeExchangeZones: {
      'Gaborone': ['Gaborone Central Police Station Hub', 'Airport Junction Shopping Mall Guard Zone', 'Game City Mall Security Lobby', 'Fields Mall Safe Zone'],
      'Francistown': ['Francistown Central Police Post', 'Nswazwi Mall Security Desk'],
      'Maun': ['Maun Police Station Lobby', 'Maun Mall Public Safe Hub'],
    },
    idDocuments: [
      'Botswana Omang Identity Card',
      'Botswana Passport',
      'Department of Transport Driver\'s License',
    ],
    paymentGateways: [
      { id: 'orange_money_bw', name: 'Orange Money Botswana', icon: '🟧', description: 'Orange MoMo STK Push (*145#)', type: 'mobile_money' },
      { id: 'ewallet_fnb', name: 'FNB eWallet & MyZaka', icon: '📱', description: 'Instant FNB Pula PIN Transfer', type: 'digital_wallet' },
      { id: 'card', name: 'FNB & Absa Visa/Mastercard', icon: '💳', description: 'Botswana Pula Debit & Credit Cards', type: 'card' },
      { id: 'bank_transfer', name: 'EFT Instant Clearance', icon: '🏦', description: 'Stanbic, Bank Gaborone & Barclays/Absa', type: 'bank_transfer' },
    ],
    emergencyPoliceNumber: '999',
    theme: {
      name: 'Kalahari Sky Blue & Platinum',
      primaryColor: '#06b6d4', // Cyan 500
      primaryRgb: '6, 182, 212',
      secondaryColor: '#3b82f6', // Blue 500
      accentGradient: 'from-cyan-400 via-sky-500 to-blue-600',
      badgeBg: 'bg-cyan-500/10',
      badgeText: 'text-cyan-400',
      badgeBorder: 'border-cyan-500/30',
      textAccent: 'text-cyan-400',
      textSubtleAccent: 'text-cyan-500/80',
      borderAccent: 'border-cyan-500/40',
      buttonBg: 'bg-cyan-400',
      buttonHoverBg: 'hover:bg-cyan-300',
      buttonText: 'text-black',
      ringColor: 'focus:ring-cyan-400',
    },
  },

  NA: {
    code: 'NA',
    name: 'Namibia',
    nativeName: 'Namibia',
    flag: '🇳🇦',
    capital: 'Windhoek',
    dialCode: '+264',
    currency: {
      code: 'NAD',
      symbol: 'N$',
      name: 'Namibian Dollar',
      rateToUSD: 18.5,
      decimals: 2,
      symbolPrefix: true,
    },
    languages: [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'ng', name: 'Oshiwambo', nativeName: 'Oshiwambo' },
      { code: 'af', name: 'Afrikaans', nativeName: 'Afrikaans' },
      { code: 'de', name: 'German', nativeName: 'Deutsch' },
    ],
    cities: ['Windhoek', 'Walvis Bay', 'Swakopmund', 'Oshakati', 'Rundu', 'Keetmanshoop', 'Katima Mulilo', 'Otjiwarongo'],
    safeExchangeZones: {
      'Windhoek': ['NAMPOL Central Police Station', 'Maerua Mall Security Hub', 'Grove Mall of Namibia Safe Area', 'Wernhil Park Security Desk'],
      'Walvis Bay': ['Walvis Bay Police Station', 'Dune Mall Security Desk'],
      'Swakopmund': ['Swakopmund Police Post', 'Platz am Meer Mall Lobby'],
    },
    idDocuments: [
      'Namibian Identity Document (ID)',
      'Namibian Passport',
      'NATIS Driver\'s License',
    ],
    paymentGateways: [
      { id: 'paytoday', name: 'PayToday & EasyWallet', icon: '📱', description: 'MTC EasyWallet (*140#) Instant Escrow', type: 'mobile_money' },
      { id: 'fnb_namibia', name: 'FNB Namibia eWallet', icon: '🟢', description: 'Bank Windhoek & FNB eWallet', type: 'digital_wallet' },
      { id: 'card', name: 'Visa & Mastercard Namibia', icon: '💳', description: 'Namibian Dollar Debit Cards', type: 'card' },
      { id: 'bank_transfer', name: 'NamPay Instant EFT', icon: '🏦', description: 'Nedbank Namibia, Standard Bank, FNB', type: 'bank_transfer' },
    ],
    emergencyPoliceNumber: '10111',
    theme: {
      name: 'Namib Royal Blue & Sun Gold',
      primaryColor: '#3b82f6', // Blue 500
      primaryRgb: '59, 130, 246',
      secondaryColor: '#eab308', // Gold 500
      accentGradient: 'from-blue-600 via-indigo-600 to-amber-400',
      badgeBg: 'bg-blue-500/10',
      badgeText: 'text-blue-400',
      badgeBorder: 'border-blue-500/30',
      textAccent: 'text-blue-400',
      textSubtleAccent: 'text-blue-500/80',
      borderAccent: 'border-blue-500/40',
      buttonBg: 'bg-blue-500',
      buttonHoverBg: 'hover:bg-blue-400',
      buttonText: 'text-white',
      ringColor: 'focus:ring-blue-500',
    },
  },

  MZ: {
    code: 'MZ',
    name: 'Mozambique',
    nativeName: 'Moçambique',
    flag: '🇲🇿',
    capital: 'Maputo',
    dialCode: '+258',
    currency: {
      code: 'MZN',
      symbol: 'MT',
      name: 'Metical Moçambicano',
      rateToUSD: 63.8,
      decimals: 2,
      symbolPrefix: false, // E.g., 500 MT
    },
    languages: [
      { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
      { code: 'vm', name: 'Emakhuwa', nativeName: 'Emakhuwa' },
      { code: 'tsc', name: 'Xichangana', nativeName: 'Xichangana' },
    ],
    cities: ['Maputo', 'Beira', 'Nampula', 'Matola', 'Tete', 'Pemba', 'Quelimane', 'Chimoio'],
    safeExchangeZones: {
      'Maputo': ['Comando da Polícia da Cidade de Maputo', 'Maputo Shopping Centre Safe Zone', 'Baía Mall Posto de Segurança', 'Polana Shopping Lobby'],
      'Beira': ['Comando Provincial da PRM Beira', 'Beira Mall Entrance'],
      'Nampula': ['Polícia da República de Moçambique Nampula', 'Nampula Shopping Centre'],
    },
    idDocuments: [
      'Bilhete de Identidade (BI Moçambicano)',
      'Passaporte da República de Moçambique',
      'Carta de Condução (INATTER)',
    ],
    paymentGateways: [
      { id: 'mpesa_mz', name: 'M-Pesa Vodacom Moçambique', icon: '🔴', description: 'Transferência Segura (*150#)', type: 'mobile_money' },
      { id: 'emola', name: 'e-Mola Movitel', icon: '🟧', description: 'Carteira Móvel e-Mola (*868#)', type: 'mobile_money' },
      { id: 'card', name: 'Cartões BCI, Millennium BIM e Standard Bank', icon: '💳', description: 'Cartões de Débito Visa & Mastercard', type: 'card' },
      { id: 'bank_transfer', name: 'Transferência Bancária SIMO', icon: '🏦', description: 'Rede Única de Pagamentos Moçambique', type: 'bank_transfer' },
    ],
    emergencyPoliceNumber: '112',
    theme: {
      name: 'Mozambican Ruby & Palm Emerald',
      primaryColor: '#f43f5e', // Rose/Crimson 500
      primaryRgb: '244, 63, 94',
      secondaryColor: '#10b981', // Emerald 500
      accentGradient: 'from-rose-500 via-pink-600 to-emerald-500',
      badgeBg: 'bg-rose-500/10',
      badgeText: 'text-rose-400',
      badgeBorder: 'border-rose-500/30',
      textAccent: 'text-rose-400',
      textSubtleAccent: 'text-rose-500/80',
      borderAccent: 'border-rose-500/40',
      buttonBg: 'bg-rose-500',
      buttonHoverBg: 'hover:bg-rose-400',
      buttonText: 'text-white',
      ringColor: 'focus:ring-rose-500',
    },
  },
};

export const DEFAULT_COUNTRY: CountryCode = 'ZW';

export function formatCountryPrice(amountUSD: number, countryCode: CountryCode): string {
  const config = COUNTRIES[countryCode] || COUNTRIES.ZW;
  const converted = amountUSD * config.currency.rateToUSD;

  // Formatting with commas
  const formattedNumber = converted.toLocaleString('en-US', {
    minimumFractionDigits: config.currency.decimals,
    maximumFractionDigits: config.currency.decimals,
  });

  if (config.currency.symbolPrefix) {
    return `${config.currency.symbol}${formattedNumber}`;
  } else {
    return `${formattedNumber} ${config.currency.symbol}`;
  }
}
