import { CategoryType, FeeStructure } from '../types';

export const CATEGORY_FEES: Record<CategoryType, FeeStructure> = {
  'Vintage & Antiques': {
    category: 'Vintage & Antiques',
    feePercentage: 3.5,
    description: 'Reduced rate for rare, vintage & antique collectibles.'
  },
  'Electronics & Tech': {
    category: 'Electronics & Tech',
    feePercentage: 5.0,
    description: 'Standard tech processing & buyer protection fee.'
  },
  'Fashion & Luxury': {
    category: 'Fashion & Luxury',
    feePercentage: 6.0,
    description: 'Includes authenticity guarantee and seller protection.'
  },
  'Collectibles & Art': {
    category: 'Collectibles & Art',
    feePercentage: 4.0,
    description: 'Dedicated escrow protection for high-value artwork & cards.'
  },
  'Home & Furniture': {
    category: 'Home & Furniture',
    feePercentage: 4.5,
    description: 'Optimized rate for bulky item local pickup guarantees.'
  },
  'Vehicles & Motors': {
    category: 'Vehicles & Motors',
    feePercentage: 2.0,
    cappedFee: 250,
    description: 'Low 2% rate capped at $250 max for auto & vehicle trades.'
  },
  'Sports & Outdoors': {
    category: 'Sports & Outdoors',
    feePercentage: 4.5,
    description: 'Standard local sporting gear escrow rate.'
  }
};

export const FIXED_ESCROW_FEE = 0.99; // Standard flat escrow holding fee

export function calculatePlatformFee(category: CategoryType, itemPrice: number): {
  feePercentage: number;
  platformFee: number;
  escrowFee: number;
  totalFee: number;
  totalWithItem: number;
} {
  const feeInfo: FeeStructure = CATEGORY_FEES[category] || { 
    category, 
    feePercentage: 4.5, 
    description: 'Standard marketplace fee' 
  };
  let platformFee = (itemPrice * feeInfo.feePercentage) / 100;
  if (feeInfo.cappedFee && platformFee > feeInfo.cappedFee) {
    platformFee = feeInfo.cappedFee;
  }
  // round to 2 decimal places
  platformFee = Math.round(platformFee * 100) / 100;
  const escrowFee = FIXED_ESCROW_FEE;
  const totalFee = Math.round((platformFee + escrowFee) * 100) / 100;
  const totalWithItem = Math.round((itemPrice + totalFee) * 100) / 100;

  return {
    feePercentage: feeInfo.feePercentage,
    platformFee,
    escrowFee,
    totalFee,
    totalWithItem
  };
}
