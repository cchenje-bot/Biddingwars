import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  Upload, 
  Smartphone, 
  MapPin, 
  FileText,
  Award,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SellerVerificationModal: React.FC = () => {
  const { isVerificationModalOpen, setIsVerificationModalOpen, currentUser, submitVerificationDocs, countryConfig } = useApp();

  const [idUploaded, setIdUploaded] = useState(currentUser.verification.idVerified);
  const [addressUploaded, setAddressUploaded] = useState(currentUser.verification.addressVerified);
  const [phoneVerified, setPhoneVerified] = useState(currentUser.verification.phoneVerified);
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  if (!isVerificationModalOpen) return null;

  const handleSimulateIdUpload = () => {
    setIdUploaded(true);
  };

  const handleSimulateAddressUpload = () => {
    setAddressUploaded(true);
  };

  const handleSendOtp = () => {
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    setPhoneVerified(true);
  };

  const handleSaveVerification = () => {
    submitVerificationDocs({
      idDoc: idUploaded,
      addressDoc: addressUploaded,
      phoneOtp: phoneVerified
    });
    setIsVerificationModalOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 space-y-5"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-100">Integrated Seller Verification</h3>
                <p className="text-xs text-slate-400">Build 100% trust with local buyers in your radius</p>
              </div>
            </div>

            <button
              onClick={() => setIsVerificationModalOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Current Tier Badge */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/50 via-slate-900 to-slate-900 border border-blue-500/30 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Award className="w-8 h-8 text-blue-400" />
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider">Verification Level</span>
                <h4 className="text-sm font-extrabold text-slate-100">{currentUser.verification.verificationLevel} Verified Seller</h4>
              </div>
            </div>

            <span className="px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/40 rounded-full text-xs font-bold">
              Active Badge
            </span>
          </div>

          {/* 3 Step Verification Checks */}
          <div className="space-y-3">
            
            {/* Step 1: Government ID */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-200">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span>1. {countryConfig.name} ID Verification ({countryConfig.idDocuments.join(' / ')})</span>
                </div>
                {idUploaded ? (
                  <span className="text-xs font-bold text-emerald-400 flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Verified
                  </span>
                ) : (
                  <button
                    onClick={handleSimulateIdUpload}
                    className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 font-bold text-xs rounded-lg border border-blue-500/30"
                  >
                    Upload ID
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-400">Verifies legal identity to eliminate fraudulent listings.</p>
            </div>

            {/* Step 2: Local Address Verification */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-200">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>2. Local Address Verification (Utility Bill / Lease)</span>
                </div>
                {addressUploaded ? (
                  <span className="text-xs font-bold text-emerald-400 flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Verified
                  </span>
                ) : (
                  <button
                    onClick={handleSimulateAddressUpload}
                    className="px-3 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 font-bold text-xs rounded-lg border border-amber-500/30"
                  >
                    Upload Bill
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-400">Confirms seller is located within declared neighborhood radius.</p>
            </div>

            {/* Step 3: Mobile Phone OTP */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-200">
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  <span>3. Phone Number SMS OTP</span>
                </div>
                {phoneVerified ? (
                  <span className="text-xs font-bold text-emerald-400 flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Verified
                  </span>
                ) : !otpSent ? (
                  <button
                    onClick={handleSendOtp}
                    className="px-3 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 font-bold text-xs rounded-lg border border-emerald-500/30"
                  >
                    Send OTP SMS
                  </button>
                ) : (
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="Enter 4-digit code"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-28 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs font-mono"
                    />
                    <button
                      onClick={handleVerifyOtp}
                      className="px-2.5 py-1 bg-emerald-500 text-slate-950 font-bold text-xs rounded"
                    >
                      Confirm
                    </button>
                  </div>
                )}
              </div>
              <p className="text-[11px] text-slate-400">Ensures SMS outbid and escrow pickup notification alerts.</p>
            </div>

          </div>

          <button
            onClick={handleSaveVerification}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-blue-500/20"
          >
            Save Verification Credentials & Update Badge
          </button>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
