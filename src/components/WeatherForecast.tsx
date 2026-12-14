import React, { useState } from 'react';
import { 
  Sun, 
  CloudRain, 
  Wind, 
  Droplets, 
  Search, 
  MapPin, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar, 
  RefreshCw, 
  Sparkles,
  CloudSun,
  ShieldAlert,
  Thermometer,
  Eye
} from 'lucide-react';
import { WeatherData } from '../types';
import { 
  searchLocation, 
  fetchLiveWeatherData, 
  PRESET_AGRICULTURAL_HUBS, 
  PresetLocation,
  getWeatherDescription
} from '../services/weatherService';

interface WeatherForecastProps {
  weather: WeatherData;
  setWeather: (data: WeatherData) => void;
}

export const WeatherForecast: React.FC<WeatherForecastProps> = ({ weather, setWeather }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<PresetLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setErrorMessage('');
    try {
      const results = await searchLocation(searchQuery);
      setSearchResults(results);
      if (results.length === 0) {
        setErrorMessage(`No agricultural or municipal coordinates found for "${searchQuery}". Please check the spelling or try a nearby city.`);
      }
    } catch (err) {
      setErrorMessage('Search error occurred. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const selectLocation = async (loc: PresetLocation) => {
    setIsLoading(true);
    setSearchResults([]);
    setSearchQuery('');
    setErrorMessage('');
    try {
      const liveData = await fetchLiveWeatherData(loc.latitude, loc.longitude, loc.name);
      setWeather(liveData);
    } catch (err) {
      setErrorMessage('Failed to fetch live meteorological data. Reverted to cached telemetry.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsLoading(true);
    try {
      const liveData = await fetchLiveWeatherData(weather.latitude, weather.longitude, weather.locationName);
      setWeather(liveData);
    } catch (err) {
      console.warn(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header and Live Search Bar */}
      <div className="bg-gradient-to-r from-[#082819] via-[#0b3320] to-[#082819] rounded-2xl p-6 sm:p-8 text-white border border-emerald-800 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-400/30 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {weather.isLive ? 'Real-Time Open-Meteo Satellite Feed' : 'Demonstration Mode'}
            </span>
            <span className="text-xs text-emerald-200/70">
              Last synced: {weather.lastUpdated}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Agricultural Weather & Hyper-Local Radar
          </h1>

          <p className="text-emerald-100/80 text-sm leading-relaxed">
            Real-time meteorological telemetry engineered for farm management. Track rain windows, canopy micro-humidity, frost hazards, and optimal spraying conditions for any farm coordinate worldwide.
          </p>

          {/* Interactive Search Box */}
          <form onSubmit={handleSearch} className="relative pt-2">
            <div className="flex items-center gap-2 max-w-xl">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter any city, village, or farming region (e.g. Punjab, Fresno, Iowa, Nairobi)..."
                  className="w-full pl-10 pr-4 py-3 bg-black/40 border border-emerald-600/50 rounded-xl text-white placeholder-emerald-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 backdrop-blur-md"
                />
              </div>

              <button
                type="submit"
                disabled={isSearching || isLoading}
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-sm tracking-wide shadow-md transition-all shrink-0 flex items-center gap-1.5"
              >
                {isSearching ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                <span>Locate Farm</span>
              </button>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={isLoading}
                title="Refresh current location forecast"
                className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-emerald-500/30 transition-all shrink-0"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <p className="text-xs text-red-300 mt-2 bg-red-950/60 p-2 rounded-lg border border-red-800">
                {errorMessage}
              </p>
            )}

            {/* Search Results Dropdown */}
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 max-w-xl mt-2 bg-[#061e13] border border-emerald-500/50 rounded-xl shadow-2xl overflow-hidden z-30 divide-y divide-emerald-900/60">
                <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider px-4 py-2 bg-emerald-950/80">
                  Select Matched Coordinate Location:
                </p>
                {searchResults.map((result, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectLocation(result)}
                    className="w-full text-left px-4 py-3 hover:bg-emerald-800/40 text-xs text-white flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="font-bold">{result.name}</span>
                        {result.region && <span className="text-emerald-300/60 block text-[11px]">{result.region}</span>}
                      </div>
                    </div>
                    <span className="text-[10px] text-emerald-400/80 font-mono">
                      {result.latitude.toFixed(2)}°, {result.longitude.toFixed(2)}°
                    </span>
                  </button>
                ))}
              </div>
            )}
          </form>

          {/* Quick Preset Farming Hubs Chips */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-emerald-300/70 font-semibold">Agricultural Hubs:</span>
            {PRESET_AGRICULTURAL_HUBS.map((hub) => (
              <button
                key={hub.name}
                type="button"
                onClick={() => selectLocation(hub)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  weather.locationName.includes(hub.name.split(',')[0])
                    ? 'bg-emerald-500 text-emerald-950 font-bold shadow'
                    : 'bg-white/10 hover:bg-white/20 text-emerald-100 border border-emerald-700/40'
                }`}
              >
                {hub.name.split(',')[0]}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Farming Alerts Banner */}
      {weather.alerts && weather.alerts.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>Farming Weather Advisories</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weather.alerts.map((alert, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border flex items-start gap-3 shadow-sm ${
                  alert.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : alert.type === 'warning'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : alert.type === 'danger'
                    ? 'bg-red-50 border-red-200 text-red-950'
                    : 'bg-blue-50 border-blue-200 text-blue-950'
                }`}
              >
                {alert.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${
                    alert.type === 'warning' ? 'text-amber-600' : alert.type === 'danger' ? 'text-red-600' : 'text-blue-600'
                  }`} />
                )}
                <div className="space-y-0.5">
                  <h4 className="font-bold text-sm">{alert.title}</h4>
                  <p className="text-xs opacity-90 leading-relaxed">{alert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Current Conditions Detailed Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 5 Columns: Large Current Condition Hero Box */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-7 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <h3 className="font-bold text-gray-900 text-base">{weather.locationName}</h3>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
              Current Conditions
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-5xl font-black text-gray-900 tracking-tight">
                {weather.current.temperature}°C
              </span>
              <p className="text-base font-semibold text-gray-700 mt-1">
                {weather.current.weatherDescription}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Daytime High: {weather.daily.temperatureMax[0] ?? 28}°C • Nighttime Low: {weather.daily.temperatureMin[0] ?? 16}°C
              </p>
            </div>

            <div className="w-20 h-20 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-500 shadow-inner">
              <Sun className="w-10 h-10 animate-spin-slow" />
            </div>
          </div>

          {/* Meteorological Parameters 4-Box */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
              <div className="flex items-center gap-1.5 text-gray-500">
                <Droplets className="w-3.5 h-3.5 text-blue-500" />
                <span>Relative Humidity</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{weather.current.humidity}%</p>
              <p className="text-[10px] text-gray-400">Canopy moisture level</p>
            </div>

            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
              <div className="flex items-center gap-1.5 text-gray-500">
                <Wind className="w-3.5 h-3.5 text-teal-500" />
                <span>Wind Velocity</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{weather.current.windSpeed} km/h</p>
              <p className="text-[10px] text-emerald-600 font-semibold">
                {weather.current.windSpeed < 15 ? 'Safe for Spraying' : 'High Drift Risk'}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
              <div className="flex items-center gap-1.5 text-gray-500">
                <CloudRain className="w-3.5 h-3.5 text-indigo-500" />
                <span>Rain Probability</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{weather.current.precipitationProbability}%</p>
              <p className="text-[10px] text-gray-400">Next 24h probability</p>
            </div>

            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
              <div className="flex items-center gap-1.5 text-gray-500">
                <Thermometer className="w-3.5 h-3.5 text-amber-500" />
                <span>UV Radiation Index</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{weather.current.uvIndex} / 10</p>
              <p className="text-[10px] text-gray-400">Moderate solar intensity</p>
            </div>
          </div>

          {/* Spray Window Status Bar */}
          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-950 space-y-1">
            <div className="flex items-center justify-between font-bold">
              <span>Spray Application Window Status:</span>
              <span className="text-emerald-700 bg-emerald-200/60 px-2 py-0.5 rounded">
                RECOMMENDED
              </span>
            </div>
            <p className="text-[11px] text-emerald-800">
              Low wind velocity ({weather.current.windSpeed} km/h) and minimal rain probability ({weather.current.precipitationProbability}%) make conditions optimal for bio-fertilizers and pest foliar treatments.
            </p>
          </div>

        </div>

        {/* Right 7 Columns: 7-Day Forecast & Temperature Trends */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-600" />
                <span>7-Day Agricultural Forecast</span>
              </h3>
              <span className="text-xs text-gray-500">Day & Night Projections</span>
            </div>

            {/* 7-Day Cards List */}
            <div className="space-y-2.5">
              {weather.daily.time.slice(0, 7).map((dayTime, i) => {
                const maxT = weather.daily.temperatureMax[i] ?? 25;
                const minT = weather.daily.temperatureMin[i] ?? 15;
                const rainProb = weather.daily.precipitationProbabilityMax?.[i] ?? 10;
                const rainSum = weather.daily.precipitationSum?.[i] ?? 0;
                const code = weather.daily.weatherCode?.[i] ?? 1;
                const desc = getWeatherDescription(code);

                // Format day label
                let dayLabel = dayTime;
                try {
                  const dateObj = new Date(dayTime);
                  if (!isNaN(dateObj.getTime())) {
                    dayLabel = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : dateObj.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
                  }
                } catch {
                  dayLabel = `Day ${i + 1}`;
                }

                return (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3 w-40">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-700 shrink-0">
                        {code === 0 || code === 1 ? (
                          <Sun className="w-4 h-4 text-amber-500" />
                        ) : code > 50 ? (
                          <CloudRain className="w-4 h-4 text-blue-500" />
                        ) : (
                          <CloudSun className="w-4 h-4 text-gray-500" />
                        )}
                      </div>
                      <div>
                        <span className="font-bold text-gray-900 block">{dayLabel}</span>
                        <span className="text-[11px] text-gray-500">{desc.text}</span>
                      </div>
                    </div>

                    {/* Rain probability */}
                    <div className="flex items-center gap-1.5 w-28 text-gray-600">
                      <CloudRain className="w-3.5 h-3.5 text-blue-500" />
                      <span>{rainProb}% rain</span>
                      {rainSum > 0 && <span className="text-[10px] text-gray-400">({rainSum}mm)</span>}
                    </div>

                    {/* Temperature range bar */}
                    <div className="flex items-center gap-3 flex-1 justify-end">
                      <span className="text-gray-500 font-mono text-[11px]">{minT}°</span>
                      <div className="w-32 bg-gray-200 h-2 rounded-full overflow-hidden relative">
                        <div
                          className="bg-gradient-to-r from-blue-400 via-emerald-400 to-amber-500 h-full rounded-full"
                          style={{
                            marginLeft: `${Math.max(0, (minT - 5) * 2.5)}%`,
                            width: `${Math.max(20, (maxT - minT) * 4)}%`,
                          }}
                        />
                      </div>
                      <span className="font-bold text-gray-900 font-mono text-sm">{maxT}°C</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Visual SVG Temperature Curve */}
            <div className="pt-4 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-700 block mb-2">
                Temperature Progression Curve (7-Day Highs & Lows)
              </span>
              <div className="h-28 w-full bg-gray-50 rounded-xl p-3 border border-gray-100 relative">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 500 80">
                  <defs>
                    <linearGradient id="tempHighGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Draw high line */}
                  <polyline
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeLinecap="round"
                    points={weather.daily.temperatureMax
                      .slice(0, 7)
                      .map((t, idx) => `${(idx / 6) * 460 + 20},${65 - (t - 15) * 2.5}`)
                      .join(' ')}
                  />

                  {/* Draw low line */}
                  <polyline
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    points={weather.daily.temperatureMin
                      .slice(0, 7)
                      .map((t, idx) => `${(idx / 6) * 460 + 20},${75 - (t - 10) * 2.2}`)
                      .join(' ')}
                  />

                  {/* Data points */}
                  {weather.daily.temperatureMax.slice(0, 7).map((t, idx) => (
                    <g key={idx}>
                      <circle
                        cx={(idx / 6) * 460 + 20}
                        cy={65 - (t - 15) * 2.5}
                        r="4"
                        fill="#065f46"
                        stroke="#fff"
                        strokeWidth="1.5"
                      />
                      <text
                        x={(idx / 6) * 460 + 20}
                        y={50 - (t - 15) * 2.5}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="bold"
                        fill="#1f2937"
                      >
                        {t}°
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
              <div className="flex justify-between text-[10px] text-gray-400 mt-2 px-1">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-0.5 bg-emerald-600 inline-block"></span> Daytime High (°C)
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-0.5 border-t border-dashed border-blue-500 inline-block"></span> Nighttime Low (°C)
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
