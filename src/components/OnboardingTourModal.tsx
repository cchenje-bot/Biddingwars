import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Gavel, 
  Lock, 
  Zap, 
  MapPin, 
  QrCode, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Globe, 
  Layers,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TourStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  badge: string;
  badgeColor: string;
  highlightKey: string;
  features: string[];
  actionButton?: {
    label: string;
    onClick: (app: any) => void;
  };
}

export const OnboardingTourModal: React.FC = () => {
  const app = useApp();
  const { isTourOpen, setIsTourOpen, formatPrice } = app;

  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!isTourOpen) return null;

  const steps: TourStep[] = [
    {
      id: 1,
      title: "Welcome to Bidding Wars",
      subtitle: "The Premier Local Auction & Verified Escrow Marketplace",
      description: "Buy and sell items locally with confidence. Enjoy real-time bidding, AI-suggested valuation, secure escrow protection, and local distance filters.",
      icon: <Gavel className="w-8 h-8 text-amber-400" />,
      badge: "Local & Regional",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      highlightKey: "General Marketplace",
      features: [
        "Real-time local auctions & instant Buy-It-Now",
        "Multi-currency support across 10 regions",
        "Direct peer-to-peer negotiation & offer messaging"
      ]
    },
    {
      id: 2,
      title: "Escrow Protection Vault",
      subtitle: "Bank-Grade Buyer & Seller Escrow Security",
      description: "Funds are held securely in the Bidding Wars Escrow Vault during local meetups. Money is only released when the buyer enters their 6-digit PIN code upon inspection.",
      icon: <Lock className="w-8 h-8 text-emerald-400" />,
      badge: "Zero Risk Guarantee",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      highlightKey: "Escrow Protection",
      features: [
        "6-Digit PIN handover release mechanism",
        "Full dispute protection & transaction insurance",
        "Supports credit cards, Google Pay & Crypto payments"
      ],
      actionButton: {
        label: "Preview Escrow Center",
        onClick: (appContext) => appContext.setIsEscrowCenterOpen(true)
      }
    },
    {
      id: 3,
      title: "Auto-Bid Proxy Bidding",
      subtitle: "24/7 Automated Smart Outbidding Agent",
      description: "Never lose an auction at the last second! Set your maximum ceiling price once. Our proxy agent automatically places incremental outbids on your behalf.",
      icon: <Zap className="w-8 h-8 text-amber-400 fill-amber-400/30" />,
      badge: "24/7 Proxy Bids",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      highlightKey: "Auto-Bid Proxy",
      features: [
        "Set maximum budget limits per item",
        "Auto-outbids in minimum increments",
        "Real-time push alerts when outbid or winning"
      ],
      actionButton: {
        label: "Open Auto-Bid Manager",
        onClick: (appContext) => appContext.setIsAutoBidManagerOpen(true)
      }
    },
    {
      id: 4,
      title: "Local Distance & Regional Engine",
      subtitle: "Smart Geolocation & Multi-Currency Switcher",
      description: "Find items within driving distance (e.g., 15km). Switch your country region anytime to instantly see localized prices, currencies, and verified pickup spots.",
      icon: <MapPin className="w-8 h-8 text-cyan-400" />,
      badge: "GPS Radius Filter",
      badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
      highlightKey: "Distance & Currencies",
      features: [
        "GPS Auto-detection with customizable radius slider",
        "10+ localized currency formats ($ USD, £ GBP, € EUR, etc.)",
        "Local pickup map overlay with privacy obfuscation"
      ],
      actionButton: {
        label: "Open Local Distance Map",
        onClick: (appContext) => appContext.setIsMapModalOpen(true)
      }
    },
    {
      id: 5,
      title: "AI Barcode Scanner & Verified Sellers",
      subtitle: "Instant Item Pre-filling & Trust Badges",
      description: "Creating a listing is effortless! Scan any item box barcode with your camera to auto-fill title, specs, and AI price estimates. Trade only with verified sellers.",
      icon: <QrCode className="w-8 h-8 text-purple-400" />,
      badge: "Verified Trust",
      badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
      highlightKey: "Verification & AI",
      features: [
        "Browser camera barcode & QR scanner",
        "Verified seller identity badges & safety scoring",
        "Bulk power-user watchlists & price comparison"
      ],
      actionButton: {
        label: "Scan Barcode / Create Listing",
        onClick: (appContext) => appContext.setIsCreateListingOpen(true)
      }
    }
  ];

  const currentStep = steps[currentStepIndex];

  const handleFinish = () => {
    localStorage.setItem('bw_onboarding_completed', 'true');
    setIsTourOpen(false);
  };

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      handleFinish();
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md">
        
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-mono text-[11px] font-bold">
                Step {currentStepIndex + 1} of {steps.length}
              </span>
              <span className={`px-2.5 py-1 rounded-full border text-[10px] font-extrabold uppercase font-mono ${currentStep.badgeColor}`}>
                {currentStep.badge}
              </span>
            </div>

            <button
              onClick={handleFinish}
              className="text-xs font-semibold text-slate-400 hover:text-white px-2 py-1 rounded-lg hover:bg-slate-800 transition-colors flex items-center space-x-1"
            >
              <span>Skip Tour</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Indicator Bar */}
          <div className="w-full h-1 bg-slate-800">
            <motion.div 
              className="h-full bg-gradient-to-r from-amber-500 to-emerald-400"
              initial={{ width: `${(currentStepIndex / steps.length) * 100}%` }}
              animate={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Step Content */}
          <div className="p-6 space-y-5">
            <div className="flex items-start space-x-4">
              <div className="p-3.5 rounded-2xl bg-slate-800 border border-slate-700/80 shadow-lg shrink-0">
                {currentStep.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-100">
                  {currentStep.title}
                </h3>
                <p className="text-xs font-bold text-amber-400">
                  {currentStep.subtitle}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
              {currentStep.description}
            </p>

            {/* Feature Bullet Points */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Key Highlights
              </span>
              <div className="grid grid-cols-1 gap-2">
                {currentStep.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 text-xs text-slate-200 bg-slate-800/60 p-2.5 rounded-xl border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Optional Feature Shortcut Button */}
            {currentStep.actionButton && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    currentStep.actionButton?.onClick(app);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-750 border border-amber-500/40 text-amber-300 font-bold text-xs transition-all flex items-center justify-center space-x-2 shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{currentStep.actionButton.label}</span>
                </button>
              </div>
            )}
          </div>

          {/* Footer Controls */}
          <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
            <button
              onClick={handleBack}
              disabled={currentStepIndex === 0}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-slate-800 text-slate-300 text-xs font-bold transition-all flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {/* Step Dots */}
            <div className="flex items-center space-x-1.5">
              {steps.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentStepIndex 
                      ? 'w-6 bg-amber-500' 
                      : 'w-2 bg-slate-700 hover:bg-slate-600'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center space-x-1.5"
            >
              <span>{currentStepIndex === steps.length - 1 ? 'Get Started!' : 'Next'}</span>
              {currentStepIndex < steps.length - 1 ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <CheckCircle2 className="w-4 h-4" />
              )}
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
