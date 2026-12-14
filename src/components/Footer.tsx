import React from 'react';
import { Sprout, Phone, Mail, MapPin, Heart, ShieldAlert, Award } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#04160e] text-gray-300 border-t border-emerald-900/60 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
          
          {/* Brand info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-emerald-950 shadow-md">
                <Sprout className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-extrabold text-xl text-white tracking-tight font-serif">
                  AGRI<span className="text-emerald-400">VISION</span>
                </span>
                <p className="text-[11px] text-emerald-300/80">
                  Smarter Farming. Better Harvests. Brighter Futures.
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              An intelligent, full-stack smart farming ecosystem engineered to empower smallholder and commercial growers through scientific soil matching, live meteorological radar, multimodal disease diagnosis, and Gemini AI assistance.
            </p>

            <div className="flex items-center gap-2 pt-1 text-emerald-400 font-semibold">
              <Award className="w-4 h-4" />
            </div>
          </div>

          {/* Quick Platform Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Platform Modules
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => { setActiveTab('dashboard'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-emerald-300 transition-colors">
                  Farmer Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('recommendation'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-emerald-300 transition-colors">
                  Crop Recommendation Engine
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('weather'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-emerald-300 transition-colors">
                  Hyper-Local Weather Radar
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('agribot'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-emerald-300 transition-colors">
                  AgriBot 24/7 AI Advisor
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('disease'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-emerald-300 transition-colors">
                  Crop Disease & Vision Scanner
                </button>
              </li>
            </ul>
          </div>

          {/* Resources & Insights */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Agronomy Resources
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => { setActiveTab('knowledge'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-emerald-300 transition-colors">
                  Knowledge Centre Guides
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('market'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-emerald-300 transition-colors">
                  Spot Mandi & Market Prices
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-emerald-300 transition-colors">
                  About Our Mission
                </button>
              </li>
            </ul>
          </div>

          {/* Emergency Helplines & Support */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Helplines & Support
            </h4>
            <div className="space-y-2 text-gray-400">
              <p className="flex items-center gap-1.5 text-gray-300">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>+1 (800) 555-AGRI</span>
              </p>
              <p className="flex items-center gap-1.5 text-gray-300">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>1800-180-1551 (Kisan Toll-Free)</span>
              </p>
              <p className="flex items-center gap-1.5 text-gray-300">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>support@agrivision-tech.org</span>
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950 border border-emerald-700/60 text-emerald-300 text-[10px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  All Systems Operational
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal & Educational Disclaimer */}
        <div className="pt-6 border-t border-emerald-900/60 text-[11px] text-gray-500 space-y-2 leading-relaxed">
          <p>
            <strong className="text-gray-400">Agricultural & Legal Notice:</strong> AgriVision provides analytical agronomic estimations, meteorological forecasts, and preliminary photographic pathogen classifications based on computational FAO models and Gemini artificial intelligence. Field weather micro-climates, soil biological variations, and unobserved abiotic stressors may affect real crop outcomes. Important capital, seed sowing, fertilizer rationing, and chemical pesticide decisions should always be verified with qualified regional agricultural extension officers and local soil testing laboratories.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 border-t border-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} AgriVision Technologies Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for growers and agronomists worldwide
          </p>
        </div>

      </div>
    </footer>
  );
};
