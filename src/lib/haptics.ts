
/**
 * @fileOverview Haptic Feedback Utility
 * Provides tactile vibration feedback for mobile devices using the Vibration API.
 */

export const Haptics = {
  isSupported: () => typeof navigator !== 'undefined' && 'vibrate' in navigator,

  lightTap: () => {
    if (Haptics.isSupported()) {
      navigator.vibrate(15);
    }
  },

  solidClick: () => {
    if (Haptics.isSupported()) {
      navigator.vibrate([30, 40, 30]);
    }
  },

  successBuzz: () => {
    if (Haptics.isSupported()) {
      navigator.vibrate([50, 30, 50, 30, 100]);
    }
  }
};
