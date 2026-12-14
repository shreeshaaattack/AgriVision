import React, { useState } from 'react';
import { 
  Sun, 
  Droplets, 
  Wind, 
  CloudRain, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowUpRight, 
  Sprout, 
  Activity, 
  Bell, 
  Clock, 
  User, 
  ChevronRight,
  TrendingUp,
  MapPin,
  RefreshCw,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { FarmerProfile, WeatherData } from '../types';
import { DEMO_FARMER_PROFILES } from '../data/mockData';

interface FarmerDashboardProps {
  weather: WeatherData;
  activeProfile: FarmerProfile;
  setActiveProfile: (profile: FarmerProfile) => void;
  setActiveTab: (tab: string) => void;
  onRefreshWeather: () => void;
}

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
  weather,
  activeProfile,
  setActiveProfile,
  setActiveTab,
  onRefreshWeather,
}) => {
  const [completedReminders, setCompletedReminders] = useState<number[]>([]);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState<FarmerProfile>(activeProfile);

  const toggleReminder = (id: number) => {
    if (completedReminders.includes(id)) {
      setCompletedReminders(completedReminders.filter((item) => item !== id));
    } else {
      setCompletedReminders([...completedReminders, id]);
    }
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveProfile(profileForm);
    setIsEditingProfile(false);
  };

  // Activity Reminders
  const reminders = [
    {
      id: 1,
      title: 'Fertilizer Top-Dressing for Wheat',
      due: 'Tomorrow, Early Morning',
      priority: 'High',
      tag: 'Nutrition',
      description: 'Apply 35 kg/ha Urea broadcast before the scheduled light irrigation.',
    },
    {
      id: 2,
      title: 'Inspect Pheromone Traps in Cotton Sector 2',
      due: 'In 2 days',
      priority: 'Medium',
      tag: 'Pest Scouting',
      description: 'Check moth counts for Pink Bollworm; count average catches per trap.',
    },
    {
      id: 3,
      title: 'Clean Screen Filters on Drip Head Unit',
      due: 'In 3 days',
      priority: 'Routine',
      tag: 'Maintenance',
      description: 'Backflush sand media filters and check system manifold pressure.',
    },
    {
      id: 4,
      title: 'Foliar Zinc Sulphate + Boron Spray',
      due: 'Friday Morning',
      priority: 'High',
      tag: 'Crop Health',
      description: 'Favorable spray window open; wind speed projected under 12 km/h.',
    },
  ];

  // Recommended farming actions based on current weather/season
  const recommendedActions = [
    {
      title: 'Favorable Spray Window Active',
      status: 'Open Today',
      type: 'optimal',
      detail: 'Wind is currently calm at ' + weather.current.windSpeed + ' km/h with 0% precipitation. Ideal for bio-pesticide or micronutrient sprays.',
      actionText: 'View Spray Forecast',
      tab: 'weather',
    },
    {
      title: 'Soil Moisture Replenishment Advisory',
      status: 'Advisory',
      type: 'warning',
      detail: 'Upper root zone moisture at 68%. High daytime solar radiation will accelerate evapotranspiration. Schedule micro-drip cycle for 45 minutes.',
      actionText: 'Irrigation Guide',
      tab: 'knowledge',
    },
    {
      title: 'Mandi Selling Opportunity Alert',
      status: 'Price Spike',
      type: 'market',
      detail: 'Regional spot market prices for Wheat jumped +1.8% today to ₹2,480/Qtl. Favorable selling window for remaining stored buffer stock.',
      actionText: 'Check Market Rates',
      tab: 'market',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner & Profile Overview */}
      <div className="bg-gradient-to-r from-[#082819] via-[#0f3d26] to-[#0a2e1d] rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-emerald-800/50 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-400 to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-400/30 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Farm Operations
              </span>
              <span className="text-xs text-emerald-200/70">
                {weather.isLive ? 'Connected to Open-Meteo Satellite Feed' : 'Demonstration Data Mode'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, <span className="text-emerald-300">{activeProfile.name}</span>
            </h1>

            <p className="text-emerald-100/80 text-sm max-w-2xl flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{activeProfile.farmName} • {activeProfile.location} • {activeProfile.sizeHectares} Hectares ({activeProfile.soilType})</span>
            </p>
          </div>

          {/* Quick Profile Switcher & Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-black/25 backdrop-blur-md rounded-xl p-2 border border-emerald-700/50 flex items-center gap-2">
              <User className="w-4 h-4 text-emerald-300 ml-1" />
              <select
                aria-label="Select farmer profile"
                value={activeProfile.name}
                onChange={(e) => {
                  const found = DEMO_FARMER_PROFILES.find((p) => p.name === e.target.value);
                  if (found) {
                    setActiveProfile(found);
                    setProfileForm(found);
                  }
                }}
                className="bg-transparent text-xs text-emerald-100 font-medium focus:outline-none cursor-pointer pr-2"
              >
                {DEMO_FARMER_PROFILES.map((p) => (
                  <option key={p.name} value={p.name} className="bg-[#082819] text-white">
                    {p.name} ({p.farmName})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setIsEditingProfile(!isEditingProfile)}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white border border-emerald-500/30 transition-colors"
            >
              {isEditingProfile ? 'Cancel' : 'Edit Farm'}
            </button>

            <button
              onClick={onRefreshWeather}
              title="Refresh telemetry"
              className="p-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Primary Crops Badges */}
        <div className="mt-5 pt-4 border-t border-emerald-800/40 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-emerald-300/80 font-medium">Primary Monitored Crops:</span>
          {activeProfile.primaryCrops.map((crop) => (
            <span key={crop} className="px-2.5 py-0.5 rounded-md bg-emerald-900/60 border border-emerald-600/40 text-emerald-200 font-semibold">
              {crop}
            </span>
          ))}
          <button 
            onClick={() => setActiveTab('recommendation')}
            className="ml-auto text-emerald-300 hover:text-white flex items-center gap-1 font-semibold text-xs transition-colors"
          >
            <span>Run New Soil Analysis</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Edit Profile Form Modal / Drawer */}
      {isEditingProfile && (
        <form onSubmit={handleProfileSave} className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-xl space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h3 className="font-bold text-gray-800 text-lg">Customise Farm Profile</h3>
            <span className="text-xs text-gray-500">Updates farm configuration across all dashboard modules</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Farmer Name</label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Farm Name</label>
              <input
                type="text"
                value={profileForm.farmName}
                onChange={(e) => setProfileForm({ ...profileForm, farmName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Location</label>
              <input
                type="text"
                value={profileForm.location}
                onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Farm Size (Hectares)</label>
              <input
                type="number"
                step="0.5"
                value={profileForm.sizeHectares}
                onChange={(e) => setProfileForm({ ...profileForm, sizeHectares: parseFloat(e.target.value) || 1 })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsEditingProfile(false)}
              className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      )}

      {/* Primary 4-Metric Weather & Sensor Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1: Temperature & Condition */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Live Temperature</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Sun className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-gray-900">{weather.current.temperature}°C</span>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              {weather.current.weatherDescription}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Range today: {weather.daily.temperatureMin[0] ?? 16}°C – {weather.daily.temperatureMax[0] ?? 28}°C
          </p>
        </div>

        {/* Metric 2: Relative Humidity */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Relative Humidity</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Droplets className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-gray-900">{weather.current.humidity}%</span>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              {weather.current.humidity > 70 ? 'High' : weather.current.humidity < 40 ? 'Dry' : 'Balanced'}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Canopy micro-humidity optimal for low fungal risk
          </p>
        </div>

        {/* Metric 3: Rainfall Forecast */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Rainfall Probability</span>
            <div className="p-2 rounded-xl bg-teal-50 text-teal-600">
              <CloudRain className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-gray-900">{weather.current.precipitationProbability}%</span>
            <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">
              {weather.current.precipitationProbability > 50 ? 'Rain Likely' : 'Dry Skies'}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Expected today: {weather.daily.precipitationSum[0] ?? 0} mm precipitation
          </p>
        </div>

        {/* Metric 4: Crop Health Index (NDVI) */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Crop Health (NDVI)</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-emerald-600">0.74</span>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              Robust Canopy
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            +6% photosynthetic vigor vs. 14-day rolling baseline
          </p>
        </div>

      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 Columns: Actionable Recommendations & Alerts */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Recommended Farming Actions */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                  <Sprout className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Recommended Farming Actions</h3>
                  <p className="text-xs text-gray-500">Calculated from micro-weather & seasonal phenology</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                {recommendedActions.length} Actions Active
              </span>
            </div>

            <div className="space-y-3.5">
              {recommendedActions.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-gray-100 bg-gray-50/70 hover:bg-emerald-50/30 hover:border-emerald-200 transition-all duration-200 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-gray-900">{item.title}</span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      item.type === 'optimal'
                        ? 'bg-emerald-100 text-emerald-800'
                        : item.type === 'warning'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.detail}
                  </p>
                  <div className="pt-1 flex justify-end">
                    <button
                      onClick={() => setActiveTab(item.tab)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                    >
                      <span>{item.actionText}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Farming Updates & Agronomic News */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
                <Bell className="w-4 h-4 text-emerald-600" />
                <span>Regional Agricultural Updates</span>
              </h3>
              <span className="text-[11px] text-gray-400">Updated 2h ago</span>
            </div>

            <div className="divide-y divide-gray-100 text-xs">
              <div className="py-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-800">State Seed Corporation Wheat Subsidy Scheme</span>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">Govt Program</span>
                </div>
                <p className="text-gray-500">
                  Certified rust-resistant seed varieties (HD-3086 & PBW-824) available at 40% subsidized rate through local cooperative societies.
                </p>
              </div>

              <div className="py-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-800">Fall Armyworm Early Scouting Advisory</span>
                  <span className="text-[10px] text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded">Pest Alert</span>
                </div>
                <p className="text-gray-500">
                  Department of Agriculture alerts growers in adjoining districts to inspect late-sown maize whorls early in the morning.
                </p>
              </div>

              <div className="py-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-800">PM Kusum Solar Irrigation Pump Subsidy Window</span>
                  <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded">Infrastructure</span>
                </div>
                <p className="text-gray-500">
                  Applications open for standalone 5HP and 7.5HP solar photovoltaic water pumps with up to 60% capital grant.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Right 5 Columns: Activity Reminders & Interactive Tools */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Farming Activity Reminders (Interactive Checklist) */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-base">Farm Task Reminders</h3>
                  <p className="text-xs text-gray-500">
                    {completedReminders.length} of {reminders.length} completed
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-600">
                {Math.round((completedReminders.length / reminders.length) * 100)}%
              </span>
            </div>

            <div className="space-y-3">
              {reminders.map((r) => {
                const isDone = completedReminders.includes(r.id);
                return (
                  <div
                    key={r.id}
                    onClick={() => toggleReminder(r.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer select-none flex items-start gap-3 ${
                      isDone
                        ? 'bg-emerald-50/50 border-emerald-200 opacity-60'
                        : 'bg-white border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <div className="pt-0.5">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-gray-300 bg-white'
                      }`}>
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>

                    <div className="flex-1 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${isDone ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {r.title}
                        </span>
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                          r.priority === 'High'
                            ? 'bg-red-50 text-red-600'
                            : r.priority === 'Medium'
                            ? 'bg-amber-50 text-amber-600'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {r.due}
                        </span>
                      </div>
                      <p className={`text-[11px] ${isDone ? 'line-through text-gray-400' : 'text-gray-500'}`}>
                        {r.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Launchpad to Core Tools */}
          <div className="bg-gradient-to-br from-[#082819] to-[#041a0f] rounded-2xl p-6 text-white border border-emerald-800 shadow-md space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <Sprout className="w-4 h-4 text-emerald-400" />
              <span>Smart Agritech Shortcuts</span>
            </h4>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <button
                onClick={() => setActiveTab('agribot')}
                className="p-3 rounded-xl bg-white/10 hover:bg-emerald-600/30 border border-emerald-500/20 text-left transition-all group"
              >
                <div className="font-bold text-white group-hover:text-emerald-300 flex items-center justify-between">
                  <span>AgriBot AI</span>
                  <ExternalLink className="w-3 h-3 text-emerald-400" />
                </div>
                <p className="text-[11px] text-emerald-200/70 mt-1">Instant soil & fertilizer answers</p>
              </button>

              <button
                onClick={() => setActiveTab('disease')}
                className="p-3 rounded-xl bg-white/10 hover:bg-emerald-600/30 border border-emerald-500/20 text-left transition-all group"
              >
                <div className="font-bold text-white group-hover:text-emerald-300 flex items-center justify-between">
                  <span>Disease Scan</span>
                  <ExternalLink className="w-3 h-3 text-emerald-400" />
                </div>
                <p className="text-[11px] text-emerald-200/70 mt-1">AI leaf symptom diagnosis</p>
              </button>

              <button
                onClick={() => setActiveTab('market')}
                className="p-3 rounded-xl bg-white/10 hover:bg-emerald-600/30 border border-emerald-500/20 text-left transition-all group"
              >
                <div className="font-bold text-white group-hover:text-emerald-300 flex items-center justify-between">
                  <span>Mandi Rates</span>
                  <ExternalLink className="w-3 h-3 text-emerald-400" />
                </div>
                <p className="text-[11px] text-emerald-200/70 mt-1">Live commodity price trends</p>
              </button>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
