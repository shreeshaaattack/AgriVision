import React from 'react';
import { 
  Sprout, 
  ArrowRight, 
  CloudSun, 
  Bot, 
  ShieldCheck, 
  TrendingUp, 
  BarChart3, 
  CheckCircle2, 
  Sparkles,
  Award
} from 'lucide-react';

interface HeroSectionProps {
  setActiveTab: (tab: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ setActiveTab }) => {
  return (
    <div className="relative overflow-hidden bg-[#051c12] text-white">
      {/* Background with overlay gradient and subtle agriculture texture */}
      <div 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center mix-blend-overlay"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=2000&q=80')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#082819]/90 via-[#051c12]/95 to-[#04160e] z-0" />

      {/* Decorative ambient lighting */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-16 lg:pb-28">
        
        {/* Top badge */}
        <div className="flex items-center justify-center sm:justify-start mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
            <span>Next-Generation Smart Agriculture Ecosystem</span>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-emerald-400"></span>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 text-center sm:text-left space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
              Smarter Farming.{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-green-200">
                Better Harvests.
              </span>
              <span className="text-emerald-300 font-serif font-normal italic">
                Brighter Futures.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
              AgriVision empowers farmers, agronomists, and farming communities with precision agricultural intelligence. 
              Seamlessly unify scientific soil crop recommendations, real-time hyper-local meteorological forecasts, 
              instant visual crop disease diagnosis, and 24/7 AI agronomy assistance in one intuitive platform.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-emerald-950 font-bold text-sm tracking-wide shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 active:scale-95"
              >
                <span>Launch Farmer Dashboard</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                onClick={() => setActiveTab('recommendation')}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-emerald-400/30 backdrop-blur-md transition-all hover:border-emerald-400"
              >
                <Sprout className="w-4 h-4 text-emerald-400" />
                <span>Test Crop Advisor</span>
              </button>

            </div>

            {/* Quick check bullets */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 text-xs sm:text-sm text-emerald-200/90 border-t border-emerald-900/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Scientific FAO Models</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Live Open-Meteo Weather</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Gemini 3.8 AI Agronomist</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Live Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl bg-gradient-to-b from-white/15 to-white/5 p-1 border border-emerald-500/30 shadow-2xl backdrop-blur-xl">
              <div className="rounded-xl bg-[#072417]/90 p-5 sm:p-6 space-y-5 text-gray-200">
                
                {/* Header inside card */}
                <div className="flex items-center justify-between pb-4 border-b border-emerald-800/60">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center border border-emerald-400/30">
                      <BarChart3 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-bold tracking-wider text-emerald-400">Live Farm Telemetry</p>
                      <h4 className="text-sm font-semibold text-white">Punjab Harvest Zone 04</h4>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active Field
                  </span>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-800/40">
                    <div className="flex items-center justify-between text-xs text-emerald-300/80 mb-1">
                      <span>Soil Moisture</span>
                      <span className="text-[10px] text-emerald-400 font-bold">Optimal</span>
                    </div>
                    <p className="text-xl font-bold text-white">68%</p>
                    <div className="w-full bg-emerald-900/60 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: '68%' }}></div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-800/40">
                    <div className="flex items-center justify-between text-xs text-emerald-300/80 mb-1">
                      <span>Soil pH Index</span>
                      <span className="text-[10px] text-emerald-400 font-bold">Neutral</span>
                    </div>
                    <p className="text-xl font-bold text-white">6.8 pH</p>
                    <div className="w-full bg-emerald-900/60 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-800/40">
                    <div className="flex items-center justify-between text-xs text-emerald-300/80 mb-1">
                      <span>Nitrogen (N)</span>
                      <span className="text-[10px] text-amber-300 font-bold">Adequate</span>
                    </div>
                    <p className="text-xl font-bold text-white">124 kg/ha</p>
                    <div className="w-full bg-emerald-900/60 h-1.5 rounded-full mt-1.5 overflow-hidden">
                      <div className="bg-amber-400 h-full rounded-full" style={{ width: '82%' }}></div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-800/40">
                    <div className="flex items-center justify-between text-xs text-emerald-300/80 mb-1">
                      <span>Spray Window</span>
                      <span className="text-[10px] text-emerald-400 font-bold">Open</span>
                    </div>
                    <p className="text-xl font-bold text-white">9.4 km/h</p>
                    <p className="text-[10px] text-emerald-300/70 mt-1">Wind calm, 0% rain</p>
                  </div>
                </div>

                {/* AI Recommendation Alert pill */}
                <div 
                  onClick={() => setActiveTab('agribot')}
                  className="p-3 rounded-xl bg-gradient-to-r from-emerald-900/70 to-teal-900/60 border border-emerald-500/40 cursor-pointer hover:border-emerald-400 transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4 text-emerald-300" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-300">AgriBot Advisory Insight</span>
                        <span className="text-[10px] text-emerald-200/60 group-hover:text-emerald-300 transition-colors">Ask AI →</span>
                      </div>
                      <p className="text-xs text-emerald-100/90 leading-tight">
                        "Pre-winter Wheat sowing is optimal this week. Top-dress with 40 kg/ha Potash to guard against early rust."
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Shortcuts */}
                <div className="flex items-center justify-between pt-1 text-xs">
                  <button 
                    onClick={() => setActiveTab('disease')}
                    className="text-emerald-300 hover:text-white transition-colors flex items-center gap-1 font-medium"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Scan Leaf Disease</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('market')}
                    className="text-emerald-300 hover:text-white transition-colors flex items-center gap-1 font-medium"
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Mandi Prices</span>
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Feature Highlight Cards Section */}
        <div className="mt-16 sm:mt-24 pt-12 border-t border-emerald-800/40">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Integrated Agritech Pillars
            </h2>
            <p className="text-sm text-emerald-200/80 mt-2">
              Engineered to replace fragmented farming advice with an integrated decision engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Crop Recommendation */}
            <div 
              onClick={() => setActiveTab('recommendation')}
              className="group p-6 rounded-2xl bg-white/5 border border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-950/40 transition-all duration-300 cursor-pointer shadow-lg hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                Smart Crop Advisory
              </h3>
              <p className="text-xs text-emerald-100/70 mt-2 leading-relaxed">
                Algorithmic N-P-K matching, soil pH sensitivity curves, and regional climate envelopes calculate the highest yield crops.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 mt-4 group-hover:translate-x-1 transition-transform">
                Calculate Recommendations →
              </span>
            </div>

            {/* Card 2: Live Weather */}
            <div 
              onClick={() => setActiveTab('weather')}
              className="group p-6 rounded-2xl bg-white/5 border border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-950/40 transition-all duration-300 cursor-pointer shadow-lg hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 mb-4 group-hover:scale-110 transition-transform">
                <CloudSun className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors">
                Live Farming Weather
              </h3>
              <p className="text-xs text-emerald-100/70 mt-2 leading-relaxed">
                Live 7-day meteorological forecasts, wind velocity spray windows, frost warnings, and rain probability charts for any global farm.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-400 mt-4 group-hover:translate-x-1 transition-transform">
                Explore Weather Radar →
              </span>
            </div>

            {/* Card 3: AgriBot AI */}
            <div 
              onClick={() => setActiveTab('agribot')}
              className="group p-6 rounded-2xl bg-white/5 border border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-950/40 transition-all duration-300 cursor-pointer shadow-lg hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 mb-4 group-hover:scale-110 transition-transform">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-green-300 transition-colors">
                AgriBot 24/7 AI Advisor
              </h3>
              <p className="text-xs text-emerald-100/70 mt-2 leading-relaxed">
                Natural conversational assistant powered by Google Gemini to answer questions on pest attacks, organic solutions, and fertilizer rations.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-400 mt-4 group-hover:translate-x-1 transition-transform">
                Chat With AgriBot →
              </span>
            </div>

            {/* Card 4: Crop Health Scanner */}
            <div 
              onClick={() => setActiveTab('disease')}
              className="group p-6 rounded-2xl bg-white/5 border border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-950/40 transition-all duration-300 cursor-pointer shadow-lg hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                Crop Health & Vision AI
              </h3>
              <p className="text-xs text-emerald-100/70 mt-2 leading-relaxed">
                Visual pathology scanner for leaf blights, rusts, and nutrient deficiencies with step-by-step biological and chemical management.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 mt-4 group-hover:translate-x-1 transition-transform">
                Diagnose Symptoms →
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
