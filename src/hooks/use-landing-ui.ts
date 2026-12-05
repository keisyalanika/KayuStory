"use client";

import { create } from "zustand";

type LandingUiState = {
  isMobileMenuOpen: boolean;
  isVideoOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  openVideo: () => void;
  closeVideo: () => void;
};

export const useLandingUi = create<LandingUiState>((set) => ({
  isMobileMenuOpen: false,
  isVideoOpen: false,
  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  openVideo: () => set({ isVideoOpen: true }),
  closeVideo: () => set({ isVideoOpen: false }),
}));
