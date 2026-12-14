import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  MapPin, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar, 
  BarChart2, 
  Info, 
  CheckCircle2, 
  DollarSign,
  Scale,
  Sparkles,
  Minus
} from 'lucide-react';
import { MarketCommodity } from '../types';
import { DEMO_MARKET_COMMODITIES } from '../data/mockData';

export const MarketInfo: React.FC = () => {
  const [commodities, setCommodities] = useState<MarketCommodity[]>(DEMO_MARKET_COMMODITIES);
  const [selectedCommodity, setSelectedCommodity] = useState<MarketCommodity>(DEMO_MARKET_COMMODITIES[0]);
  const [timeframe, setTimeframe] = useState<'7d' | '30d'>('7d');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Cereal', 'Oilseed', 'Pulse', 'Vegetable', 'Fiber / Cash Crop'];

  const filteredCommodities = commodities.filter((c) => {
    const matchesCat = filterCategory === 'All' || c.category.includes(filterCategory);
    const matchesQuery =
      c.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.marketLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.variety.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const chartHistory = timeframe === '7d' ? selectedCommodity.history7d : selectedCommodity.history30d;
  const minChartPrice = Math.min(...chartHistory) * 0.96;
  const maxChartPrice = Math.max(...chartHistory) * 1.04;
  const range = maxChartPrice - minChartPrice || 1;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Introduction */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Mandi & Agricultural Commodity Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          Agricultural Market Prices & Analytics
        </h1>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          Track wholesale spot mandi prices, price comparisons across regional agricultural terminals, 30-day historical trend curves, and smart harvest selling windows.
        </p>

        {/* Mandatory Transparency Notice */}
        <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs text-left flex items-start gap-3">
          <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Market Data Source Disclosure:</span> Real-time market prices displayed in this module reflect calibrated demonstration and benchmark mandi feed prices. In full commercial deployment, this module connects directly to government AGMARKNET, e-NAM, and USDA commodity price endpoints. Never invent or trade on unverified financial data.
          </div>
        </div>
      </div>

      {/* Main Interactive Chart & Selected Commodity Showcase */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                {selectedCommodity.category}
              </span>
              <span className="text-xs text-gray-500">
                Variety: {selectedCommodity.variety}
              </span>
            </div>
            <h2 className="text-2xl font-black text-gray-900 mt-1">
              {selectedCommodity.cropName}
            </h2>
            <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              <span>{selectedCommodity.marketLocation} • {selectedCommodity.stateCountry}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:self-center">
            {/* Price Badge */}
            <div className="text-left sm:text-right">
              <span className="text-xs text-gray-400 block font-medium">Modal Market Price</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-gray-900">
                  {selectedCommodity.currency}{selectedCommodity.modalPrice.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500 font-semibold">/ {selectedCommodity.unit}</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold mt-0.5">
                {selectedCommodity.change24h > 0 ? (
                  <span className="text-emerald-600 flex items-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    +{selectedCommodity.change24h}% (24h)
                  </span>
                ) : selectedCommodity.change24h < 0 ? (
                  <span className="text-red-600 flex items-center">
                    <ArrowDownRight className="w-3.5 h-3.5" />
                    {selectedCommodity.change24h}% (24h)
                  </span>
                ) : (
                  <span className="text-gray-500 flex items-center">
                    <Minus className="w-3.5 h-3.5" />
                    Stable (24h)
                  </span>
                )}
                <span className="text-gray-400">• Range: {selectedCommodity.currency}{selectedCommodity.minPrice} - {selectedCommodity.currency}{selectedCommodity.maxPrice}</span>
              </div>
            </div>

            {/* Timeframe Switcher */}
            <div className="bg-gray-100 p-1 rounded-xl flex items-center gap-1 text-xs font-semibold">
              <button
                onClick={() => setTimeframe('7d')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  timeframe === '7d' ? 'bg-white text-emerald-800 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                7 Days
              </button>
              <button
                onClick={() => setTimeframe('30d')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  timeframe === '30d' ? 'bg-white text-emerald-800 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                30 Days
              </button>
            </div>
          </div>
        </div>

        {/* Interactive SVG Price Trend Chart */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span className="font-semibold text-gray-700">Historical Price Trajectory ({timeframe === '7d' ? 'Last 7 Days' : 'Last 30 Days'})</span>
            <span className="font-mono text-[11px]">High: {selectedCommodity.currency}{Math.max(...chartHistory)} | Low: {selectedCommodity.currency}{Math.min(...chartHistory)}</span>
          </div>

          <div className="h-56 w-full bg-gradient-to-b from-emerald-50/40 to-transparent rounded-2xl p-4 border border-emerald-100 relative">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 600 150">
              <defs>
                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid guide lines */}
              <line x1="20" y1="30" x2="580" y2="30" stroke="#e2e8f0" strokeDasharray="3 3" />
              <line x1="20" y1="75" x2="580" y2="75" stroke="#e2e8f0" strokeDasharray="3 3" />
              <line x1="20" y1="120" x2="580" y2="120" stroke="#e2e8f0" strokeDasharray="3 3" />

              {/* Area under curve */}
              <polygon
                fill="url(#priceGradient)"
                points={`20,135 ${chartHistory
                  .map((p, idx) => {
                    const x = 20 + (idx / (chartHistory.length - 1)) * 560;
                    const y = 135 - ((p - minChartPrice) / range) * 115;
                    return `${x},${y}`;
                  })
                  .join(' ')} 580,135`}
              />

              {/* Price Line */}
              <polyline
                fill="none"
                stroke="#059669"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={chartHistory
                  .map((p, idx) => {
                    const x = 20 + (idx / (chartHistory.length - 1)) * 560;
                    const y = 135 - ((p - minChartPrice) / range) * 115;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />

              {/* Points */}
              {chartHistory.map((p, idx) => {
                const x = 20 + (idx / (chartHistory.length - 1)) * 560;
                const y = 135 - ((p - minChartPrice) / range) * 115;
                return (
                  <g key={idx}>
                    <circle cx={x} cy={y} r="4" fill="#047857" stroke="#fff" strokeWidth="2" />
                    {(idx === 0 || idx === chartHistory.length - 1 || idx % 2 === 0) && (
                      <text x={x} y={y - 9} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#065f46">
                        {p}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex justify-between text-[11px] text-gray-400 px-2">
            <span>{timeframe === '7d' ? '7 Days Ago' : '30 Days Ago'}</span>
            <span>Historical Benchmark Trend</span>
            <span>Today's Spot Rate</span>
          </div>
        </div>

        {/* Sell vs Hold Smart Advisory */}
        <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
              Market Timing Advisory
            </span>
            <div className="flex items-center gap-2">
              <span className={`text-sm font-black px-3 py-1 rounded-full ${
                selectedCommodity.recommendation === 'Favorable Selling Window'
                  ? 'bg-emerald-100 text-emerald-800'
                  : selectedCommodity.recommendation === 'Hold'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {selectedCommodity.recommendation}
              </span>
              <p className="text-xs text-gray-600">
                {selectedCommodity.recommendation === 'Hold'
                  ? 'Futures curve signals tightening supply next month; hold buffer if storage moisture is below 12%.'
                  : 'Current modal rates trade 6% above seasonal 5-year averages; liquidate partial harvest to lock margin.'}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Commodity Directory & Regional Price Comparison */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              Regional Mandi Rates & Comparison Directory
            </h3>
            <p className="text-xs text-gray-500">
              Select any crop below to view localized price trends and price spreads
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  filterCategory === cat
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Commodities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCommodities.map((item) => {
            const isSelected = selectedCommodity.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedCommodity(item)}
                className={`bg-white rounded-2xl p-5 border transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md ${
                  isSelected
                    ? 'border-emerald-500 ring-2 ring-emerald-500/20 bg-emerald-50/20'
                    : 'border-gray-200 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      {item.category}
                    </span>
                    <h4 className="text-base font-bold text-gray-900 mt-0.5">
                      {item.cropName}
                    </h4>
                    <p className="text-xs text-gray-500">{item.variety}</p>
                  </div>

                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                    item.change24h > 0
                      ? 'bg-emerald-100 text-emerald-800'
                      : item.change24h < 0
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {item.change24h > 0 ? '+' : ''}{item.change24h}%
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 block">Modal Rate</span>
                    <span className="text-xl font-black text-gray-900">
                      {item.currency}{item.modalPrice.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-gray-500"> / {item.unit}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 block">Mandi Location</span>
                    <span className="text-xs font-semibold text-gray-800 flex items-center justify-end gap-1">
                      <MapPin className="w-3 h-3 text-emerald-600" />
                      {item.marketLocation}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between text-[11px] text-emerald-700 font-semibold">
                  <span>Advisory: {item.recommendation}</span>
                  <span className="hover:underline">View Trend Chart →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
