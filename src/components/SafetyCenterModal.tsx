import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldAlert, 
  ShieldCheck, 
  X, 
  AlertTriangle, 
  PhoneCall, 
  MapPin, 
  CheckCircle2, 
  HelpCircle, 
  Send, 
  FileWarning, 
  Lock, 
  Eye, 
  Smartphone, 
  Check, 
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SafetyCenterModal: React.FC = () => {
  const { 
    isSafetyModalOpen, 
    setIsSafetyModalOpen, 
    countryConfig, 
    countryTheme, 
    setIsMapModalOpen,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'rules' | 'locations' | 'checklist' | 'report'>('rules');

  // Report Form State
  const [reportType, setReportType] = useState('fake_sms');
  const [targetName, setTargetName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [details, setDetails] = useState('');
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);

  // Safety Checklist State
  const [checklist, setChecklist] = useState({
    safeLocation: false,
    daylight: false,
    inspectFirst: false,
    noOffPlatform: false,
  });

  if (!isSafetyModalOpen) return null;

  const toggleChecklistItem = (key: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const checklistCount = Object.values(checklist).filter(Boolean).length;
  const safetyScorePercent = (checklistCount / 4) * 100;

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetName.trim() || !details.trim()) {
      showToast?.({
        type: 'outbid',
        title: 'Missing Information',
        message: 'Please provide the user name or details regarding the incident.'
      });
      return;
    }

    setIsSubmittingReport(true);
    setTimeout(() => {
      setIsSubmittingReport(false);
      setReportSubmitted(true);
      showToast?.({
        type: 'verification',
        title: '🔒 Fraud Report Logged',
        message: 'Our Trust & Safety team and local partner authorities have been notified.'
      });
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-3xl bg-[#141418] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-8"
        >
          {/* Header Bar */}
          <div className="relative p-6 border-b border-white/10 bg-gradient-to-r from-[#181820] to-[#121216] overflow-hidden">
            <div 
              className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ backgroundColor: countryTheme.primaryColor }}
            />

            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center space-x-3.5">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-black font-extrabold shadow-lg"
                  style={{ backgroundColor: countryTheme.primaryColor }}
                >
                  <ShieldAlert className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-black text-white tracking-tight">Safety First & Scam Prevention</span>
                    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-md border ${countryTheme.badgeBg} ${countryTheme.badgeText} ${countryTheme.badgeBorder}`}>
                      {countryConfig.flag} {countryConfig.code}
                    </span>
                  </div>
                  <p className="text-xs text-white/60">
                    Protecting bidders & sellers across {countryConfig.name} with verified escrow & police-backed safe hubs.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsSafetyModalOpen(false)}
                className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Emergency Hotline Banner */}
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-between text-xs text-red-300">
              <div className="flex items-center space-x-2">
                <PhoneCall className="w-4 h-4 text-red-400 shrink-0" />
                <span>
                  <strong>{countryConfig.name} Emergency Police Helpline:</strong> Dial <strong className="text-white font-mono text-sm">{countryConfig.policeNumber}</strong>
                </span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-red-500/20 text-red-200 rounded">
                24/7 Active
              </span>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center space-x-2 mt-5 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setActiveTab('rules')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeTab === 'rules'
                    ? 'bg-white text-black shadow-md'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Escrow Rules</span>
              </button>

              <button
                onClick={() => setActiveTab('locations')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeTab === 'locations'
                    ? 'bg-white text-black shadow-md'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Safe Zones ({countryConfig.capital})</span>
              </button>

              <button
                onClick={() => setActiveTab('checklist')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeTab === 'checklist'
                    ? 'bg-white text-black shadow-md'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Pre-Meetup Checklist</span>
              </button>

              <button
                onClick={() => setActiveTab('report')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeTab === 'report'
                    ? 'bg-red-500 text-white shadow-md shadow-report'
                    : 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20'
                }`}
              >
                <FileWarning className="w-3.5 h-3.5" />
                <span>Report Fraud</span>
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">

            {/* TAB 1: GOLDEN RULES */}
            {activeTab === 'rules' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-200 leading-relaxed">
                    <strong className="block text-white font-bold mb-1">Golden Rule #1: Never share release codes in advance</strong>
                    Your 6-digit Escrow Release Code is like cash in hand. Never share it over WhatsApp, phone call, or message until you have physically inspected and tested the item.
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#1C1C22] border border-white/5 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm">
                      1
                    </div>
                    <h4 className="text-sm font-bold text-white">Beware Fake Mobile Money SMS</h4>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Scammers send fake SMS notifications pretending to be EcoCash, M-Pesa, Orange Money, or banks. <strong>Always check your actual wallet balance inside your bank app</strong> before handing over goods.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#1C1C22] border border-white/5 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm">
                      2
                    </div>
                    <h4 className="text-sm font-bold text-white">No "Bus / Fuel" Transport Fees</h4>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Never send advance bus fare or courier money to a seller before seeing the item. Genuine sellers on Bidding Wars use our locked Escrow system.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#1C1C22] border border-white/5 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm">
                      3
                    </div>
                    <h4 className="text-sm font-bold text-white">Look for Verification Badges</h4>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Verified sellers have uploaded national ID cards or passports and confirmed their phone numbers via OTP. Prioritize bidding on items from verified users.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#1C1C22] border border-white/5 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm">
                      4
                    </div>
                    <h4 className="text-sm font-bold text-white">Meet at Designated Safe Zones</h4>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Avoid secluded spots, back alleys, or private residences. Meet at central police station lobbies, bank branches, or major shopping malls in {countryConfig.capital}.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: SAFE PICKUP LOCATIONS */}
            {activeTab === 'locations' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[#1C1C22] border border-white/10 rounded-2xl">
                  <div>
                    <h4 className="text-sm font-bold text-white">{countryConfig.name} Verified Safe Exchange Hubs</h4>
                    <p className="text-xs text-white/50">Partnered public hubs with CCTV, lighting, and security guard presence.</p>
                  </div>
                  <button
                    onClick={() => {
                      setIsSafetyModalOpen(false);
                      setIsMapModalOpen(true);
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold text-black flex items-center space-x-1.5 transition-transform hover:scale-105"
                    style={{ backgroundColor: countryTheme.primaryColor }}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Open Interactive Map</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {Object.entries(countryConfig.safeExchangeZones).map(([city, zones]) => (
                    <div key={city} className="p-4 rounded-2xl bg-[#18181D] border border-white/5 space-y-2">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-bold text-white uppercase tracking-wider">{city} Safe Pickup Zones</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {(zones as string[]).map((zoneName, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-[#202026] text-xs text-white/80 flex items-center space-x-2 border border-white/5">
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{zoneName}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: PRE-MEETUP CHECKLIST */}
            {activeTab === 'checklist' && (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-[#1C1C22] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-white/50 uppercase font-mono tracking-wider">Interactive Meetup Preparedness</span>
                    <h4 className="text-base font-extrabold text-white">Pre-Exchange Safety Rating</h4>
                  </div>
                  <div className="text-right">
                    <span className={`text-2xl font-black font-mono ${safetyScorePercent === 100 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {safetyScorePercent}%
                    </span>
                    <p className="text-[10px] text-white/40">
                      {safetyScorePercent === 100 ? '✅ 100% Safe to proceed' : '⚠️ Complete all checks'}
                    </p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full transition-all duration-300 rounded-full"
                    style={{ 
                      width: `${safetyScorePercent}%`,
                      backgroundColor: safetyScorePercent === 100 ? '#10B981' : countryTheme.primaryColor
                    }}
                  />
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => toggleChecklistItem('safeLocation')}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      checklist.safeLocation 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-white' 
                        : 'bg-[#18181D] border-white/5 text-white/60 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                        checklist.safeLocation ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20'
                      }`}>
                        {checklist.safeLocation && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">1. Meeting at an Official Safe Exchange Zone?</span>
                        <span className="text-[11px] text-white/50">Police lobby, bank hall, or major mall security area in {countryConfig.capital}.</span>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => toggleChecklistItem('daylight')}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      checklist.daylight 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-white' 
                        : 'bg-[#18181D] border-white/5 text-white/60 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                        checklist.daylight ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20'
                      }`}>
                        {checklist.daylight && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">2. Meeting during daylight hours (9:00 AM – 5:00 PM)?</span>
                        <span className="text-[11px] text-white/50">Avoid night meetups or private dimly lit alleys.</span>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => toggleChecklistItem('inspectFirst')}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      checklist.inspectFirst 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-white' 
                        : 'bg-[#18181D] border-white/5 text-white/60 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                        checklist.inspectFirst ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20'
                      }`}>
                        {checklist.inspectFirst && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">3. Will test and inspect the item before releasing Escrow PIN?</span>
                        <span className="text-[11px] text-white/50">Power on phones/laptops, check solar batteries, verify IMEI.</span>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => toggleChecklistItem('noOffPlatform')}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      checklist.noOffPlatform 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-white' 
                        : 'bg-[#18181D] border-white/5 text-white/60 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                        checklist.noOffPlatform ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20'
                      }`}>
                        {checklist.noOffPlatform && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">4. All communications & payments remain inside Bidding Wars?</span>
                        <span className="text-[11px] text-white/50">Refuse requests to send cash directly outside the platform.</span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: REPORT FRAUD */}
            {activeTab === 'report' && (
              <div>
                {reportSubmitted ? (
                  <div className="p-8 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-black text-white">Incident Case Logged #BW-SCAM-{Math.floor(100000 + Math.random() * 900000)}</h3>
                    <p className="text-xs text-white/70 max-w-md mx-auto">
                      Thank you for helping keep the {countryConfig.name} marketplace safe. Our Trust & Safety team has temporarily suspended the reported phone/account and alerted local cybercrime officers.
                    </p>
                    <button
                      onClick={() => {
                        setReportSubmitted(false);
                        setTargetName('');
                        setPhoneNumber('');
                        setDetails('');
                      }}
                      className="px-5 py-2.5 bg-emerald-500 text-black font-bold text-xs rounded-xl hover:bg-emerald-400 transition-colors"
                    >
                      File Another Report
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleReportSubmit} className="space-y-4">
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-2xl text-xs text-red-300 flex items-center space-x-2">
                      <FileWarning className="w-4 h-4 shrink-0 text-red-400" />
                      <span>Submitting a report triggers an emergency freeze on the user's bids & payouts pending investigation.</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-white/70 mb-1.5">Violation Type</label>
                        <select
                          value={reportType}
                          onChange={(e) => setReportType(e.target.value)}
                          className="w-full bg-[#1C1C22] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                        >
                          <option value="fake_sms">Fake Mobile Money / EcoCash SMS</option>
                          <option value="advance_fee">Asked for advance fuel/bus money</option>
                          <option value="fake_item">Counterfeit / Fake tech product</option>
                          <option value="off_platform">Attempted off-platform deal</option>
                          <option value="harassment">Threats or Harassment</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-white/70 mb-1.5">Reported Username / ID</label>
                        <input
                          type="text"
                          placeholder="e.g. @Tinashe_Solar or John M."
                          value={targetName}
                          onChange={(e) => setTargetName(e.target.value)}
                          className="w-full bg-[#1C1C22] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-red-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white/70 mb-1.5">Suspect Phone Number / Mobile Wallet</label>
                      <input
                        type="text"
                        placeholder={`e.g. +263 77 123 4567 or ${countryConfig.phonePrefix} ...`}
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full bg-[#1C1C22] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-red-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white/70 mb-1.5">Incident Details & Evidence Description</label>
                      <textarea
                        rows={3}
                        placeholder="Describe what happened, location, messages exchanged..."
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        className="w-full bg-[#1C1C22] border border-white/10 rounded-xl p-3 text-xs text-white placeholder-white/30 focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingReport}
                      className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/20 transition-all flex items-center justify-center space-x-2"
                    >
                      {isSubmittingReport ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Fraud Case to Trust & Safety Team</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="p-4 border-t border-white/10 bg-[#0E0E12] flex items-center justify-between text-xs text-white/40">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Bidding Wars Escrow Guarantee Active</span>
            </div>
            <button
              onClick={() => setIsSafetyModalOpen(false)}
              className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
