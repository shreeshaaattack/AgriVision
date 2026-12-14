import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FarmerDashboard } from './components/FarmerDashboard';
import { CropRecommendation } from './components/CropRecommendation';
import { WeatherForecast } from './components/WeatherForecast';
import { AgriBotAssistant } from './components/AgriBotAssistant';
import { CropDiseaseHealth } from './components/CropDiseaseHealth';
import { KnowledgeCenter } from './components/KnowledgeCenter';
import { MarketInfo } from './components/MarketInfo';
import { AboutAndContact } from './components/AboutAndContact';
import { Footer } from './components/Footer';
import { WeatherData, FarmerProfile } from './types';
import { DEMO_FARMER_PROFILES } from './data/mockData';
import { getDemonstrationWeatherData, fetchLiveWeatherData } from './services/weatherService';
import { Bot } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [activeProfile, setActiveProfile] = useState<FarmerProfile>(DEMO_FARMER_PROFILES[0]);
  const [weather, setWeather] = useState<WeatherData>(() => getDemonstrationWeatherData());
  const [showFloatingBot, setShowFloatingBot] = useState<boolean>(false);

  // Attempt live initial weather fetch for active profile
  useEffect(() => {
    async function loadInitialWeather() {
      try {
        const live = await fetchLiveWeatherData(30.9010, 75.8573, 'Ludhiana, Punjab');
        setWeather(live);
      } catch (e) {
        console.warn('Initial weather fallback used:', e);
      }
    }
    loadInitialWeather();
  }, []);

  const handleRefreshWeather = async () => {
    try {
      const refreshed = await fetchLiveWeatherData(
        weather.latitude,
        weather.longitude,
        weather.locationName
      );
      setWeather(refreshed);
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white">
      {/* Global Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="space-y-12">
            <HeroSection setActiveTab={setActiveTab} />
            <div className="pt-2">
              <FarmerDashboard
                weather={weather}
                activeProfile={activeProfile}
                setActiveProfile={setActiveProfile}
                setActiveTab={setActiveTab}
                onRefreshWeather={handleRefreshWeather}
              />
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <FarmerDashboard
            weather={weather}
            activeProfile={activeProfile}
            setActiveProfile={setActiveProfile}
            setActiveTab={setActiveTab}
            onRefreshWeather={handleRefreshWeather}
          />
        )}

        {activeTab === 'recommendation' && <CropRecommendation />}

        {activeTab === 'weather' && (
          <WeatherForecast weather={weather} setWeather={setWeather} />
        )}

        {activeTab === 'agribot' && <AgriBotAssistant />}

        {activeTab === 'disease' && <CropDiseaseHealth />}

        {activeTab === 'knowledge' && <KnowledgeCenter />}

        {activeTab === 'market' && <MarketInfo />}


        {activeTab === 'about' && <AboutAndContact />}
      </main>

      {/* Floating AgriBot Launcher (when not on agribot page) */}
      {activeTab !== 'agribot' && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => {
              setActiveTab('agribot');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-2xl shadow-emerald-900/40 border border-emerald-400/40 hover:scale-105 active:scale-95 transition-all group"
            title="Open AgriBot AI Assistant"
          >
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <span>Ask AgriBot AI</span>
            <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
          </button>
        </div>
      )}

      {/* Global Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
