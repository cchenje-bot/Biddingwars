/**
 * Mobile Haptic Vibration Utilities using navigator.vibrate()
 * Provides physical tactile feedback for key marketplace interactions.
 */

export const isVibrationSupported = (): boolean => {
  return typeof window !== 'undefined' && 'navigator' in window && typeof navigator.vibrate === 'function';
};

export const triggerHaptic = (pattern: number | number[]): boolean => {
  if (isVibrationSupported()) {
    try {
      return navigator.vibrate(pattern);
    } catch (e) {
      // Ignore vibration permissions or hardware errors gracefully
      return false;
    }
  }
  return false;
};

// Preset tactile vibration patterns
export const HapticPatterns = {
  // Light tap for general UI button clicks & selection
  lightTap: [15],
  
  // Confirmatory pulse for placing a bid
  bidPlaced: [40, 60, 40],
  
  // Victory celebration rhythm for winning an auction or completing Buy-It-Now
  auctionWon: [100, 50, 100, 50, 200],
  
  // Alert rhythm for outbid warning or maximum budget reached
  outbidWarning: [80, 50, 80, 50, 120],
  
  // Secure vault rhythm for funding or releasing escrow funds
  escrowSecured: [50, 50, 100],
  
  // Category price drop threshold alert pattern
  priceDropAlert: [60, 40, 60, 40, 60],
  
  // General push notification buzz
  notificationAlert: [30, 40, 30]
};

// Named helper functions
export const vibrateBidPlaced = () => triggerHaptic(HapticPatterns.bidPlaced);
export const vibrateAuctionWon = () => triggerHaptic(HapticPatterns.auctionWon);
export const vibrateOutbid = () => triggerHaptic(HapticPatterns.outbidWarning);
export const vibrateEscrow = () => triggerHaptic(HapticPatterns.escrowSecured);
export const vibratePriceDrop = () => triggerHaptic(HapticPatterns.priceDropAlert);
export const vibrateNotification = () => triggerHaptic(HapticPatterns.notificationAlert);
export const vibrateButtonTap = () => triggerHaptic(HapticPatterns.lightTap);
