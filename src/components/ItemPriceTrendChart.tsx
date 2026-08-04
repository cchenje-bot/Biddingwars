import React, { useState } from 'react';
import { Item } from '../types';
import { useApp } from '../context/AppContext';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  ReferenceLine 
} from 'recharts';
import { TrendingUp, ArrowUpRight, ShieldCheck, DollarSign, Activity, Zap } from 'lucide-react';

interface ItemPriceTrendChartProps {
  item: Item;
}

export const ItemPriceTrendChart: React.FC<ItemPriceTrendChartProps> = ({ item }) => {
  const { formatPrice, countryTheme } = useApp();
  const [chartType, setChartType] = useState<'area' | 'linear'>('area');

  // Prepare chronological bidding data
  const rawBids = [...(item.bids || [])];
  
  // Sort bids chronologically (oldest to newest) based on bid amount or order
  const sortedBids = rawBids.sort((a, b) => a.amount - b.amount);

  const chartData = [
    {
      timeLabel: 'Start',
      amount: item.startingBid,
      bidder: 'Starting Price',
      isVerified: true,
      increase: 0,
    },
    ...sortedBids.map((b, idx) => {
      const prevAmount = idx === 0 ? item.startingBid : sortedBids[idx - 1].amount;
      return {
        timeLabel: b.timestamp || `Bid #${idx + 1}`,
        amount: b.amount,
        bidder: b.bidderName,
        isVerified: b.bidderVerified,
        increase: b.amount - prevAmount,
      };
    })
  ];

  // If currentBid is higher than last data point, append it
  const lastPointAmount = chartData[chartData.length - 1]?.amount || 0;
  if (item.currentBid > lastPointAmount) {
    chartData.push({
      timeLabel: 'Current',
      amount: item.currentBid,
      bidder: 'Top Bidder',
      isVerified: true,
      increase: item.currentBid - lastPointAmount,
    });
  }

  const totalGrowth = item.currentBid - item.startingBid;
  const growthPercentage = item.startingBid > 0 
    ? ((totalGrowth / item.startingBid) * 100).toFixed(1)
    : '0.0';

  const bidCount = item.bidsCount || sortedBids.length;
  const avgIncrement = bidCount > 0 ? Math.round(totalGrowth / Math.max(1, bidCount)) : 0;

  const primaryColor = countryTheme?.primaryColor || '#F59E0B';

  // Custom Tooltip for Recharts
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#18181F]/95 backdrop-blur-md border border-white/15 p-3 rounded-xl shadow-2xl text-xs space-y-1.5 z-50">
          <div className="flex items-center justify-between space-x-3 pb-1 border-b border-white/10">
            <span className="text-white/60 font-mono text-[11px]">{data.timeLabel}</span>
            <span className="text-emerald-400 font-bold font-mono text-sm">
              {formatPrice(data.amount)}
            </span>
          </div>
          <div className="flex items-center space-x-1.5 text-white/90">
            <span className="font-semibold">{data.bidder}</span>
            {data.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />}
          </div>
          {data.increase > 0 && (
            <div className="text-[10px] text-emerald-400 font-mono flex items-center space-x-1">
              <ArrowUpRight className="w-3 h-3" />
              <span>+{formatPrice(data.increase)} over previous</span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-4 rounded-2xl bg-slate-800/60 dark:bg-slate-800/60 border border-slate-700/80 space-y-3.5">
      
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <div 
            className="w-7 h-7 rounded-lg flex items-center justify-center text-black font-bold shadow-sm"
            style={{ backgroundColor: primaryColor }}
          >
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center space-x-1.5">
              <span>Price Trend & Bidding History</span>
            </h4>
            <p className="text-[10px] text-slate-400">Visual price trajectory from start to highest bid</p>
          </div>
        </div>

        {/* View Toggle Buttons */}
        <div className="flex items-center space-x-1 bg-slate-900/80 p-0.5 rounded-lg border border-slate-800 text-[11px]">
          <button
            onClick={() => setChartType('area')}
            className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
              chartType === 'area'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Area Trend
          </button>
          <button
            onClick={() => setChartType('linear')}
            className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
              chartType === 'linear'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Line Step
          </button>
        </div>
      </div>

      {/* Analytics Summary Badges */}
      <div className="grid grid-cols-3 gap-2 pt-0.5">
        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-0.5">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Price Growth</span>
          <div className="flex items-center space-x-1 font-mono font-bold text-emerald-400">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+{growthPercentage}%</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">+{formatPrice(totalGrowth)}</span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-0.5">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Starting Price</span>
          <div className="font-mono font-bold text-slate-200">
            {formatPrice(item.startingBid)}
          </div>
          <span className="text-[10px] text-slate-400 font-mono">Floor Level</span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-0.5">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Avg Boost / Bid</span>
          <div className="font-mono font-bold text-amber-400 flex items-center space-x-0.5">
            <Zap className="w-3 h-3" />
            <span>+{formatPrice(avgIncrement)}</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">{bidCount} total bids</span>
        </div>
      </div>

      {/* Recharts Chart Visualization */}
      <div className="w-full h-48 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={primaryColor} stopOpacity={0.4} />
                <stop offset="95%" stopColor={primaryColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" vertical={false} />

            <XAxis 
              dataKey="timeLabel" 
              stroke="#64748b" 
              tick={{ fontSize: 10, fill: '#94a3b8' }} 
              tickLine={false}
              axisLine={{ stroke: 'rgba(255, 255, 255, 0.1)' }}
            />

            <YAxis 
              stroke="#64748b" 
              tick={{ fontSize: 10, fill: '#94a3b8' }} 
              tickFormatter={(val) => `${val}`}
              tickLine={false}
              axisLine={false}
              domain={['dataMin - 10', 'dataMax + 20']}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Reference Line for Starting Bid */}
            <ReferenceLine 
              y={item.startingBid} 
              stroke="#64748b" 
              strokeDasharray="4 4" 
              label={{ value: 'Start', fill: '#64748b', fontSize: 10, position: 'insideBottomRight' }} 
            />

            {/* Reference Line for Buy It Now if present */}
            {item.buyItNowPrice && (
              <ReferenceLine 
                y={item.buyItNowPrice} 
                stroke="#10b981" 
                strokeDasharray="3 3" 
                label={{ value: 'Buyout', fill: '#10b981', fontSize: 10, position: 'insideTopRight' }} 
              />
            )}

            <Area 
              type={chartType === 'area' ? 'monotone' : 'stepAfter'} 
              dataKey="amount" 
              stroke={primaryColor} 
              strokeWidth={2.5}
              fillOpacity={1} 
              fill="url(#priceGradient)"
              dot={{ r: 4, fill: primaryColor, stroke: '#0F172A', strokeWidth: 2 }}
              activeDot={{ r: 6, fill: '#FFFFFF', stroke: primaryColor, strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};
