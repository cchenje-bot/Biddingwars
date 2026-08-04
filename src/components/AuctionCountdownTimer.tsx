import React, { useState, useEffect } from 'react';
import { Clock, Flame, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface AuctionCountdownTimerProps {
  endTime: string;
  variant?: 'compact' | 'modal' | 'badge';
  className?: string;
  onExpire?: () => void;
}

export const AuctionCountdownTimer: React.FC<AuctionCountdownTimerProps> = ({
  endTime,
  variant = 'compact',
  className = '',
  onExpire
}) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalSeconds: 0,
    isEnded: false,
    isUnderHour: false,
    isUnderTenMins: false
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const end = new Date(endTime).getTime();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft({
          hours: 0,
          minutes: 0,
          seconds: 0,
          totalSeconds: 0,
          isEnded: true,
          isUnderHour: false,
          isUnderTenMins: false
        });
        if (onExpire) onExpire();
        return;
      }

      const totalSec = Math.floor(diff / 1000);
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const isUnderHour = totalSec <= 3600;
      const isUnderTenMins = totalSec <= 600;

      setTimeLeft({
        hours,
        minutes,
        seconds,
        totalSeconds: totalSec,
        isEnded: false,
        isUnderHour,
        isUnderTenMins
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  const pad = (num: number) => num.toString().padStart(2, '0');

  // Variant: BADGE (Overlay badge on card thumbnail)
  if (variant === 'badge') {
    if (timeLeft.isEnded) {
      return (
        <span className="px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-400 font-mono text-[10px] border border-slate-700">
          Ended
        </span>
      );
    }

    if (timeLeft.isUnderHour) {
      return (
        <div className="relative inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-red-600 to-amber-600 text-white font-mono text-[11px] font-black border border-red-400/50 shadow-lg shadow-red-500/20">
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
          </span>
          <Flame className="w-3.5 h-3.5 text-amber-200 animate-bounce" />
          <span>{pad(timeLeft.minutes)}m {pad(timeLeft.seconds)}s</span>
        </div>
      );
    }

    return (
      <div className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-slate-200 font-mono text-[11px] border border-white/10">
        <Clock className="w-3 h-3 text-amber-400" />
        <span>{timeLeft.hours}h {pad(timeLeft.minutes)}m</span>
      </div>
    );
  }

  // Variant: MODAL (Prominent header/card display for ItemDetailModal)
  if (variant === 'modal') {
    if (timeLeft.isEnded) {
      return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-1">
          <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Auction Status</span>
          <div className="text-lg font-black text-slate-400 uppercase">Bidding Closed</div>
          <p className="text-xs text-slate-500">This listing has reached its end time.</p>
        </div>
      );
    }

    return (
      <div className={`relative overflow-hidden rounded-2xl p-4 border transition-all ${
        timeLeft.isUnderTenMins
          ? 'bg-gradient-to-r from-red-950/80 via-slate-900 to-amber-950/80 border-red-500/60 shadow-xl shadow-red-500/10 ring-1 ring-red-500/40'
          : timeLeft.isUnderHour
          ? 'bg-gradient-to-r from-amber-950/70 via-slate-900 to-orange-950/70 border-amber-500/50 shadow-lg shadow-amber-500/10'
          : 'bg-slate-900/90 border-slate-800'
      } ${className}`}>

        {/* Pulse glow background layer for under-1-hour auctions */}
        {timeLeft.isUnderHour && (
          <div className="absolute inset-0 bg-amber-500/5 animate-pulse pointer-events-none" />
        )}

        {/* Header Label Row */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            {timeLeft.isUnderHour ? (
              <div className="relative">
                <div className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center border border-red-500/30">
                  <Flame className="w-4 h-4 animate-pulse text-amber-400" />
                </div>
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                </span>
              </div>
            ) : (
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
                <Clock className="w-4 h-4" />
              </div>
            )}

            <div>
              <span className={`text-[11px] font-black uppercase tracking-wider block ${
                timeLeft.isUnderTenMins
                  ? 'text-red-400 animate-pulse'
                  : timeLeft.isUnderHour
                  ? 'text-amber-400'
                  : 'text-slate-400'
              }`}>
                {timeLeft.isUnderTenMins
                  ? '🚨 Critical Final Minutes!'
                  : timeLeft.isUnderHour
                  ? '🔥 Ending In Under 1 Hour'
                  : 'Auction Time Remaining'}
              </span>
            </div>
          </div>

          {timeLeft.isUnderHour && (
            <span className="px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-[10px] font-extrabold uppercase tracking-wider animate-pulse">
              Live Urgency
            </span>
          )}
        </div>

        {/* Digital Clock Display */}
        <div className="flex items-center justify-center space-x-2 py-1 font-mono">
          <div className="flex flex-col items-center bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className={`text-2xl font-black ${timeLeft.isUnderHour ? 'text-amber-400' : 'text-slate-100'}`}>
              {pad(timeLeft.hours)}
            </span>
            <span className="text-[9px] uppercase font-sans text-slate-500">Hours</span>
          </div>

          <span className={`text-xl font-bold ${timeLeft.isUnderHour ? 'text-amber-400 animate-pulse' : 'text-slate-600'}`}>:</span>

          <div className="flex flex-col items-center bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className={`text-2xl font-black ${timeLeft.isUnderHour ? 'text-amber-400' : 'text-slate-100'}`}>
              {pad(timeLeft.minutes)}
            </span>
            <span className="text-[9px] uppercase font-sans text-slate-500">Mins</span>
          </div>

          <span className={`text-xl font-bold ${timeLeft.isUnderHour ? 'text-amber-400 animate-pulse' : 'text-slate-600'}`}>:</span>

          <div className="flex flex-col items-center bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800 relative">
            <span className={`text-2xl font-black ${timeLeft.isUnderHour ? 'text-red-400' : 'text-amber-400'}`}>
              {pad(timeLeft.seconds)}
            </span>
            <span className="text-[9px] uppercase font-sans text-slate-500">Secs</span>
          </div>
        </div>

        {timeLeft.isUnderHour && (
          <p className="text-[11px] text-amber-200/90 text-center mt-2 font-medium">
            ⚡ High bidding activity detected! Place counter-bids early to avoid sniper lockouts.
          </p>
        )}
      </div>
    );
  }

  // Variant: COMPACT (For ItemCard)
  if (timeLeft.isEnded) {
    return (
      <div className={`p-2 rounded-xl bg-[#1C1C21] border border-white/5 text-white/30 flex items-center justify-between text-xs font-mono ${className}`}>
        <div className="flex items-center space-x-1.5">
          <Clock className="w-3.5 h-3.5 text-white/30" />
          <span className="text-[10px] uppercase font-sans text-white/30">Auction:</span>
        </div>
        <span className="font-bold uppercase text-white/30 text-[10px]">Bidding Ended</span>
      </div>
    );
  }

  if (timeLeft.isUnderHour) {
    return (
      <div className={`relative p-2 rounded-xl bg-gradient-to-r from-red-950/60 via-amber-950/40 to-slate-900 border border-amber-500/50 shadow-md shadow-amber-500/10 flex items-center justify-between text-xs font-mono overflow-hidden ${className}`}>
        {/* Subtle Pulse Animation Effect */}
        <div className="absolute inset-0 bg-amber-500/10 animate-pulse pointer-events-none" />

        <div className="flex items-center space-x-1.5 relative z-10">
          <div className="relative">
            <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
          </div>
          <span className="text-[10px] font-black uppercase font-sans text-amber-300 tracking-wider">
            {timeLeft.isUnderTenMins ? 'Ending Soon!' : 'Ends < 1h:'}
          </span>
        </div>

        <span className="font-mono font-black tracking-wider text-[11px] text-amber-400 relative z-10 animate-pulse">
          {pad(timeLeft.minutes)}m {pad(timeLeft.seconds)}s
        </span>
      </div>
    );
  }

  // Normal > 1 hour compact countdown
  return (
    <div className={`p-2 rounded-xl bg-[#1C1C21] border border-white/5 flex items-center justify-between text-xs font-mono text-white/70 ${className}`}>
      <div className="flex items-center space-x-1.5">
        <Clock className="w-3.5 h-3.5 text-white/40" />
        <span className="text-[10px] uppercase font-sans text-white/40">Ends in:</span>
      </div>
      <span className="font-bold tracking-wider text-[11px] text-slate-200">
        {timeLeft.hours}h {pad(timeLeft.minutes)}m {pad(timeLeft.seconds)}s
      </span>
    </div>
  );
};
