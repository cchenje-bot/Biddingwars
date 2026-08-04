import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Lock, 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  CheckCircle2, 
  Info, 
  MapPin, 
  Key, 
  QrCode, 
  ArrowRight,
  RotateCcw,
  Globe,
  PhoneCall
} from 'lucide-react';
import { calculatePlatformFee } from '../data/categoryFees';
import { PaymentGatewayType } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const EscrowModal: React.FC = () => {
  const { 
    openEscrowModalForItem, 
    setOpenEscrowModalForItem, 
    createEscrowPayment, 
    escrowOrders,
    releaseEscrowFunds,
    isEscrowCenterOpen,
    setIsEscrowCenterOpen,
    setIsMessagingOpen,
    openChatForSeller,
    formatPrice,
    countryConfig,
    countryTheme
  } = useApp();

  const [paymentType, setPaymentType] = useState<PaymentGatewayType>('mPesa');
  const [momoPhoneNumber, setMomoPhoneNumber] = useState('+254 712 345 678');
  const [momoNetwork, setMomoNetwork] = useState('Safaricom M-Pesa');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [isProcessing, setIsProcessing] = useState(false);
  const [fundedReceipt, setFundedReceipt] = useState<any | null>(null);

  // Escrow Center Release Code State
  const [releaseInput, setReleaseInput] = useState('');
  const [releaseStatusMsg, setReleaseStatusMsg] = useState('');

  // IF Checkout Modal is active for item
  const item = openEscrowModalForItem;
  const agreedPrice = item ? (item.buyItNowPrice || item.currentBid) : 0;
  const feeCalc = item ? calculatePlatformFee(item.category, agreedPrice) : null;

  const handlePayAndLockEscrow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;

    setIsProcessing(true);

    setTimeout(() => {
      const newOrder = createEscrowPayment(item.id, agreedPrice, paymentType, {
        providerName: momoNetwork,
        accountReference: momoPhoneNumber,
        last4: '4242',
        cardBrand: 'Visa'
      });
      setIsProcessing(false);
      setFundedReceipt(newOrder);
    }, 1200);
  };

  const handleCloseCheckout = () => {
    setOpenEscrowModalForItem(null);
    setFundedReceipt(null);
  };

  const handleReleaseSubmit = (orderId: string) => {
    setReleaseStatusMsg('');
    const res = releaseEscrowFunds(orderId, releaseInput);
    setReleaseStatusMsg(res.message);
    if (res.success) {
      setReleaseInput('');
    }
  };

  const gateways = countryConfig.paymentGateways.map(gw => ({
    id: gw.type,
    name: gw.name,
    icon: gw.icon,
    provider: gw.provider
  }));

  return (
    <>
      {/* 1. CHECKOUT ESCROW MODAL */}
      <AnimatePresence>
        {item && feeCalc && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-100">Escrow Payment Protection</h3>
                    <p className="text-xs text-slate-400">100% Protected Local Exchange & Safe Pickup</p>
                  </div>
                </div>

                <button
                  onClick={handleCloseCheckout}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-5">
                
                {!fundedReceipt ? (
                  <form onSubmit={handlePayAndLockEscrow} className="space-y-4">
                    
                    {/* Item Summary */}
                    <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center space-x-3">
                      <img src={item.images[0]} alt={item.title} referrerPolicy="no-referrer" className="w-14 h-14 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-slate-200 truncate">{item.title}</h4>
                        <p className="text-[11px] text-slate-400">Seller: {item.seller.name} • {item.location.city}, {item.location.country}</p>
                        <span className="text-xs font-bold text-amber-400 font-mono">{formatPrice(agreedPrice)}</span>
                      </div>
                    </div>

                    {/* Transparent Fee Breakdown */}
                    <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-2 text-xs">
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                        Transparent Category Fee Summary
                      </span>

                      <div className="flex justify-between text-slate-300">
                        <span>Item Subtotal:</span>
                        <span className="font-mono">{formatPrice(agreedPrice)}</span>
                      </div>

                      <div className="flex justify-between text-slate-300">
                        <span>Category Platform Fee ({feeCalc.feePercentage}%):</span>
                        <span className="font-mono">{formatPrice(feeCalc.platformFee)}</span>
                      </div>

                      <div className="flex justify-between text-slate-300">
                        <span>Flat Escrow Protection Fee:</span>
                        <span className="font-mono">{formatPrice(feeCalc.escrowFee)}</span>
                      </div>

                      <div className="flex justify-between pt-2 border-t border-slate-700 font-extrabold text-sm text-emerald-400">
                        <span>Total Paid into Escrow:</span>
                        <span className="font-mono">{formatPrice(feeCalc.totalWithItem)}</span>
                      </div>
                    </div>

                    {/* Payment Gateways Selection */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-300 block">Select Payment Gateway:</label>
                        <span className="text-[10px] text-emerald-400 font-bold">100% Encrypted & Secure</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-2xl border border-slate-800">
                        {gateways.map(gw => (
                          <button
                            key={gw.id}
                            type="button"
                            onClick={() => {
                              setPaymentType(gw.id);
                              setMomoNetwork(gw.name);
                            }}
                            className={`p-2.5 rounded-xl border text-left transition-all ${
                              paymentType === gw.id
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-md'
                                : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center space-x-2">
                              <span>{gw.icon}</span>
                              <span className="text-xs font-bold text-slate-200">{gw.name}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Mobile Money Prompt Input */}
                    {paymentType === 'mPesa' && (
                      <div className="p-3.5 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-[10px] text-emerald-400 font-bold uppercase">Mobile Wallet Number</label>
                          <span className="text-[9px] text-slate-400">STK Push Prompt</span>
                        </div>
                        <input
                          type="text"
                          value={momoPhoneNumber}
                          onChange={(e) => setMomoPhoneNumber(e.target.value)}
                          placeholder="+1 (555) 019-2834"
                          className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    )}

                    {/* Escrow Lock Action */}
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm rounded-2xl shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center space-x-2"
                    >
                      {isProcessing ? (
                        <span>Sending Mobile Money Prompt...</span>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>Lock {formatPrice(feeCalc.totalWithItem)} in Escrow</span>
                        </>
                      )}
                    </button>

                  </form>
                ) : (
                  /* Funded Escrow Receipt Screen */
                  <div className="space-y-4 text-center py-2">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <h3 className="text-xl font-black text-slate-100">Escrow Payment Locked!</h3>
                    <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                      Your funds of <strong className="text-emerald-400">{formatPrice(fundedReceipt.totalPaid)}</strong> are held safely in Bidding Wars Escrow. Meet seller at <strong className="text-amber-400">{fundedReceipt.safeExchangeZone}</strong>.
                    </p>

                    {/* Tokenized Release Code Box */}
                    <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/40 space-y-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 block">Your Escrow Release Code</span>
                      <div className="text-2xl font-black font-mono tracking-widest text-emerald-400 bg-slate-900 py-2 rounded-xl border border-slate-800">
                        {fundedReceipt.releaseCode}
                      </div>
                      <p className="text-[11px] text-slate-400">Provide this code to the seller AFTER inspecting the item in person.</p>
                    </div>

                    <div className="pt-3 flex space-x-2">
                      <button
                        onClick={() => {
                          handleCloseCheckout();
                          openChatForSeller(item.seller.id, item.id);
                        }}
                        className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold text-xs rounded-xl border border-slate-700"
                      >
                        Arrange Meetup in Chat
                      </button>

                      <button
                        onClick={() => {
                          handleCloseCheckout();
                          setIsEscrowCenterOpen(true);
                        }}
                        className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl"
                      >
                        View Escrow Dashboard
                      </button>
                    </div>

                  </div>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. ESCROW CENTER DRAWER */}
      <AnimatePresence>
        {isEscrowCenterOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-end">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full max-w-xl h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Lock className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-lg font-extrabold text-slate-100">Escrow Orders Dashboard</h3>
                </div>

                <button
                  onClick={() => setIsEscrowCenterOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Escrow Orders List */}
              <div className="p-5 flex-1 overflow-y-auto space-y-4">
                
                {escrowOrders.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 space-y-2">
                    <Lock className="w-12 h-12 text-slate-600 mx-auto" />
                    <p className="text-sm font-semibold">No active escrow orders found.</p>
                    <p className="text-xs text-slate-500">When you buy or win an auction, escrow details appear here.</p>
                  </div>
                ) : (
                  escrowOrders.map(order => (
                    <div key={order.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                      
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <img src={order.itemImage} alt={order.itemTitle} referrerPolicy="no-referrer" className="w-12 h-12 rounded-xl object-cover" />
                          <div>
                            <h4 className="text-xs font-bold text-slate-100">{order.itemTitle}</h4>
                            <p className="text-[11px] text-slate-400">Seller: {order.sellerName} • {order.createdAt}</p>
                          </div>
                        </div>

                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase font-mono border ${
                          order.status === 'funded'
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                            : order.status === 'funds_released'
                            ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                            : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                        }`}>
                          {order.status === 'funded' ? '🔒 Escrow Locked' : order.status === 'funds_released' ? '✅ Released' : order.status}
                        </span>
                      </div>

                      {/* Gateway Badge */}
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1 font-mono">
                        <div className="flex justify-between text-slate-300">
                          <span>Gateway Method:</span>
                          <span className="text-emerald-400 font-bold">{order.paymentMethod.providerName}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Agreed Item Price:</span>
                          <span>{formatPrice(order.agreedPrice)}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Category Fee ({order.feePercentage}%):</span>
                          <span>{formatPrice(order.platformFee)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-emerald-400 pt-1 border-t border-slate-800">
                          <span>Total Held in Escrow:</span>
                          <span>{formatPrice(order.totalPaid)}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span>📍 Pickup Spot: <strong className="text-amber-400">{order.safeExchangeZone}</strong></span>
                      </div>

                      {/* Release Code Info */}
                      {order.status === 'funded' && (
                        <div className="space-y-2 pt-2 border-t border-slate-800">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-400">Escrow Release Code:</span>
                            <span className="font-mono font-bold text-emerald-400 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                              {order.releaseCode}
                            </span>
                          </div>

                          {/* Trigger Release Funds */}
                          <div className="flex items-center space-x-2">
                            <input
                              type="text"
                              placeholder="Enter release code..."
                              value={releaseInput}
                              onChange={(e) => setReleaseInput(e.target.value)}
                              className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-slate-200"
                            />
                            <button
                              onClick={() => handleReleaseSubmit(order.id)}
                              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl"
                            >
                              Confirm & Release
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  ))
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

