import React, { useState } from 'react';
import { 
  Sprout, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  RotateCcw, 
  Sliders, 
  Info, 
  Sparkles,
  Droplet,
  Thermometer,
  Calendar,
  Layers,
  ChevronDown,
  ChevronUp,
  Bookmark,
  Share2
} from 'lucide-react';
import { CropRecommendationInput, RecommendedCrop } from '../types';
import { calculateCropRecommendations } from '../services/cropRecommendationEngine';

interface PresetScenario {
  name: string;
  description: string;
  input: CropRecommendationInput;
}

const PRESET_SCENARIOS: PresetScenario[] = [
  {
    name: 'Indo-Gangetic Alluvial (Wheat / Rice Belt)',
    description: 'Fertile alluvial soil, neutral pH, balanced NPK, moderate winter temperatures.',
    input: {
      soilType: 'Alluvial',
      soilPh: 6.8,
      nitrogen: 125,
      phosphorus: 55,
      potassium: 45,
      temperature: 20,
      humidity: 55,
      rainfall: 650,
      location: 'Punjab & Haryana Plains',
    },
  },
  {
    name: 'Deccan Plateau Black Soil (Cotton / Soybean)',
    description: 'Deep clayey black regur soil with high moisture retention, slight alkaline pH.',
    input: {
      soilType: 'Black / Regur',
      soilPh: 7.4,
      nitrogen: 85,
      phosphorus: 40,
      potassium: 50,
      temperature: 28,
      humidity: 62,
      rainfall: 850,
      location: 'Maharashtra & Gujarat Plateau',
    },
  },
  {
    name: 'Semi-Arid Sandy Loam (Chickpea / Mustard)',
    description: 'Light sandy loam, low rainfall, moderate nitrogen, cool sunny winter.',
    input: {
      soilType: 'Sandy Loam',
      soilPh: 7.2,
      nitrogen: 50,
      phosphorus: 35,
      potassium: 30,
      temperature: 18,
      humidity: 42,
      rainfall: 380,
      location: 'Rajasthan & Central India',
    },
  },
  {
    name: 'Humid Sub-Tropical Wet Basin (Rice / Sugarcane)',
    description: 'Heavy clay soil, high rainfall, high relative humidity, warm temperatures.',
    input: {
      soilType: 'Clayey',
      soilPh: 6.2,
      nitrogen: 140,
      phosphorus: 60,
      potassium: 70,
      temperature: 29,
      humidity: 82,
      rainfall: 1450,
      location: 'Coastal & Delta Regions',
    },
  },
];

export const CropRecommendation: React.FC = () => {
  const [formData, setFormData] = useState<CropRecommendationInput>({
    soilType: 'Alluvial',
    soilPh: 6.8,
    nitrogen: 120,
    phosphorus: 50,
    potassium: 40,
    temperature: 22,
    humidity: 55,
    rainfall: 600,
    location: 'Central Agricultural Valley',
  });

  const [results, setResults] = useState<{
    recommendedCrops: RecommendedCrop[];
    evaluatedCount: number;
    methodologyNotes: string;
  } | null>(() => calculateCropRecommendations(formData));

  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);
  const [savedCrops, setSavedCrops] = useState<string[]>([]);
  const [expandedCropId, setExpandedCropId] = useState<string | null>(null);

  const handlePresetSelect = (preset: PresetScenario) => {
    setFormData(preset.input);
    const res = calculateCropRecommendations(preset.input);
    setResults(res);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const res = calculateCropRecommendations(formData);
    setResults(res);
  };

  const toggleSaveCrop = (id: string) => {
    if (savedCrops.includes(id)) {
      setSavedCrops(savedCrops.filter((c) => c !== id));
    } else {
      setSavedCrops([...savedCrops, id]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Introduction */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <Sprout className="w-3.5 h-3.5" />
          <span>Scientific Agronomy Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          Smart Crop Recommendation System
        </h1>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          Input your farm's soil chemical parameters, regional climate metrics, and geographic location. 
          Our agronomic matching model evaluates suitability against FAO crop envelopes and ranks the highest-potential crops.
        </p>

        {/* Disclaimer Banner */}
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs text-left flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Agronomic Advisory Disclaimer:</span> Recommendations provided by AgriVision are scientific estimates based on supplied field variables and general ecological envelopes. They do not constitute a guaranteed yield or commercial contract. Farmers should always cross-verify crucial decisions with certified regional agricultural extension officers and local soil testing laboratories.
          </div>
        </div>
      </div>

      {/* Preset Fast-Loader Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Quick-Load Regional Farming Presets</span>
          </span>
          <button
            onClick={() => setIsMethodologyOpen(!isMethodologyOpen)}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Documented Methodology</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {PRESET_SCENARIOS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => handlePresetSelect(preset)}
              className="p-3 rounded-xl border border-gray-200 hover:border-emerald-400 hover:bg-emerald-50/40 text-left transition-all group"
            >
              <p className="text-xs font-bold text-gray-900 group-hover:text-emerald-800">
                {preset.name}
              </p>
              <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">
                {preset.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Documented Methodology Collapsible Details */}
      {isMethodologyOpen && (
        <div className="bg-emerald-950 text-white rounded-2xl p-6 border border-emerald-800 shadow-xl space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-800">
            <h3 className="font-bold text-lg text-emerald-300 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-emerald-400" />
              <span>AgriVision Agronomic Scoring Methodology</span>
            </h3>
            <button
              onClick={() => setIsMethodologyOpen(false)}
              className="text-xs text-emerald-400 hover:text-white"
            >
              Close ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
            <div className="p-3 rounded-lg bg-emerald-900/40 border border-emerald-700/50">
              <p className="font-bold text-emerald-300 mb-1">1. Soil Texture (25%)</p>
              <p className="text-emerald-100/70">
                Matches mechanical root anchorage, internal drainage, and clay-humus complex compatibility.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-900/40 border border-emerald-700/50">
              <p className="font-bold text-emerald-300 mb-1">2. Soil pH Range (20%)</p>
              <p className="text-emerald-100/70">
                Evaluates micro-nutrient bioavailability curve using Gaussian decay outside optimal buffer.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-900/40 border border-emerald-700/50">
              <p className="font-bold text-emerald-300 mb-1">3. N-P-K Balance (20%)</p>
              <p className="text-emerald-100/70">
                Scores Nitrogen, Phosphorus, and Potassium ratios against crop target extraction requirements.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-900/40 border border-emerald-700/50">
              <p className="font-bold text-emerald-300 mb-1">4. Temperature Envelope (15%)</p>
              <p className="text-emerald-100/70">
                Validates base vegetative and anthesis temperature thresholds required for vernalization and flowering.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-900/40 border border-emerald-700/50">
              <p className="font-bold text-emerald-300 mb-1">5. Rainfall & Moisture (20%)</p>
              <p className="text-emerald-100/70">
                Assesses moisture adequacy vs evapotranspiration demand to prevent vegetative water stress.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Form and Output Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 5 Columns: Parameter Inputs */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-600" />
              <span>Soil & Field Parameters</span>
            </h3>
            <span className="text-xs text-gray-400">9 Variables</span>
          </div>

          <form onSubmit={handleCalculate} className="space-y-4 text-xs">
            
            {/* Location & Soil Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Farm Location / Region</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Punjab, Fresno, Iowa"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Soil Type</label>
                <select
                  value={formData.soilType}
                  onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none text-xs"
                >
                  <option value="Alluvial">Alluvial Soil</option>
                  <option value="Black / Regur">Black / Regur Soil</option>
                  <option value="Clayey">Clayey Soil</option>
                  <option value="Sandy Loam">Sandy Loam</option>
                  <option value="Loamy">Loamy Soil</option>
                  <option value="Red Soil">Red Soil</option>
                  <option value="Clayey Loam">Clayey Loam</option>
                </select>
              </div>
            </div>

            {/* Soil pH Slider */}
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 space-y-2">
              <div className="flex justify-between items-center">
                <label className="font-semibold text-gray-800">
                  Soil pH Level: <span className="text-emerald-700 font-bold">{formData.soilPh.toFixed(1)}</span>
                </label>
                <span className="text-[10px] text-gray-500 font-medium">
                  {formData.soilPh < 6.0 ? 'Acidic' : formData.soilPh > 7.5 ? 'Alkaline' : 'Neutral (Ideal)'}
                </span>
              </div>
              <input
                type="range"
                min="4.5"
                max="9.0"
                step="0.1"
                value={formData.soilPh}
                onChange={(e) => setFormData({ ...formData, soilPh: parseFloat(e.target.value) })}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>4.5 (Acidic)</span>
                <span>6.8 (Neutral)</span>
                <span>9.0 (Alkaline)</span>
              </div>
            </div>

            {/* N-P-K Nutrients */}
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
              <span className="font-semibold text-gray-800 block">Available N-P-K Nutrients (kg/ha)</span>
              
              {/* Nitrogen */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-600">Nitrogen (N)</span>
                  <span className="font-bold text-emerald-800">{formData.nitrogen} kg/ha</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="280"
                  step="5"
                  value={formData.nitrogen}
                  onChange={(e) => setFormData({ ...formData, nitrogen: parseInt(e.target.value) })}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              {/* Phosphorus */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-600">Phosphorus (P)</span>
                  <span className="font-bold text-emerald-800">{formData.phosphorus} kg/ha</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="140"
                  step="5"
                  value={formData.phosphorus}
                  onChange={(e) => setFormData({ ...formData, phosphorus: parseInt(e.target.value) })}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              {/* Potassium */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-600">Potassium (K)</span>
                  <span className="font-bold text-emerald-800">{formData.potassium} kg/ha</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="160"
                  step="5"
                  value={formData.potassium}
                  onChange={(e) => setFormData({ ...formData, potassium: parseInt(e.target.value) })}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Climate & Weather Parameters */}
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
              <span className="font-semibold text-gray-800 block">Climate & Weather Variables</span>
              
              {/* Temperature */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-600">Average Growing Temp (°C)</span>
                  <span className="font-bold text-amber-700">{formData.temperature}°C</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="42"
                  value={formData.temperature}
                  onChange={(e) => setFormData({ ...formData, temperature: parseInt(e.target.value) })}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              {/* Humidity */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-600">Relative Humidity (%)</span>
                  <span className="font-bold text-blue-700">{formData.humidity}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="95"
                  value={formData.humidity}
                  onChange={(e) => setFormData({ ...formData, humidity: parseInt(e.target.value) })}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              {/* Rainfall */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-gray-600">Seasonal Rainfall (mm)</span>
                  <span className="font-bold text-teal-700">{formData.rainfall} mm</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="2200"
                  step="50"
                  value={formData.rainfall}
                  onChange={(e) => setFormData({ ...formData, rainfall: parseInt(e.target.value) })}
                  className="w-full accent-teal-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Sprout className="w-4 h-4" />
                <span>Calculate Crop Recommendations</span>
              </button>

              <button
                type="button"
                onClick={() => handlePresetSelect(PRESET_SCENARIOS[0])}
                className="p-3 rounded-xl border border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                title="Reset to default"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

          </form>
        </div>

        {/* Right 7 Columns: Ranked Crop Recommendations */}
        <div className="lg:col-span-7 space-y-5">
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-gray-900">
                Recommended Crops for Your Field
              </h3>
              <p className="text-xs text-gray-500">
                Showing top evaluated matches based on soil & meteorological compatibility
              </p>
            </div>
            {results && (
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                {results.recommendedCrops.length} Crops Evaluated
              </span>
            )}
          </div>

          {results && results.recommendedCrops.slice(0, 4).map((crop, index) => {
            const isTopMatch = index === 0;
            const isExpanded = expandedCropId === crop.id;
            const isSaved = savedCrops.includes(crop.id);

            return (
              <div
                key={crop.id}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md ${
                  isTopMatch
                    ? 'border-emerald-500 ring-2 ring-emerald-500/20'
                    : 'border-gray-200'
                }`}
              >
                {/* Top Match Ribbon */}
                {isTopMatch && (
                  <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[11px] font-bold px-4 py-1.5 flex items-center justify-between tracking-wide uppercase">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                      Highest Agronomic Match ({crop.compatibilityScore}%)
                    </span>
                    <span>Top Recommendation</span>
                  </div>
                )}

                <div className="p-5 sm:p-6 space-y-4">
                  
                  {/* Crop Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <img
                        src={crop.image}
                        alt={crop.name}
                        className="w-16 h-16 rounded-xl object-cover border border-gray-200 shadow-sm shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-lg font-bold text-gray-900">{crop.name}</h4>
                          <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {crop.category}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 italic">{crop.botanicalName}</p>
                        <p className="text-xs text-emerald-700 font-semibold mt-1">
                          Optimal Season: {crop.optimalSeason}
                        </p>
                      </div>
                    </div>

                    {/* Compatibility Score Circle / Badge */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-emerald-600">{crop.compatibilityScore}%</span>
                        <span className="text-[11px] text-gray-500 font-medium">Match</span>
                      </div>
                      <div className="w-24 bg-gray-100 h-2 rounded-full overflow-hidden mt-1">
                        <div
                          className={`h-full rounded-full ${
                            crop.compatibilityScore >= 80
                              ? 'bg-emerald-500'
                              : crop.compatibilityScore >= 60
                              ? 'bg-amber-500'
                              : 'bg-red-400'
                          }`}
                          style={{ width: `${crop.compatibilityScore}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Recommendation Reason Narrative */}
                  <div className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-100 text-xs text-emerald-950 leading-relaxed">
                    <span className="font-bold text-emerald-900">Agronomic Rationale: </span>
                    {crop.reason}
                  </div>

                  {/* Summary Metric Pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs text-gray-600">
                    <div className="p-2 rounded-lg bg-gray-50 border border-gray-100">
                      <span className="text-[10px] text-gray-400 block">Growth Duration</span>
                      <span className="font-bold text-gray-800">{crop.growingDurationDays}</span>
                    </div>

                    <div className="p-2 rounded-lg bg-gray-50 border border-gray-100">
                      <span className="text-[10px] text-gray-400 block">Expected Yield</span>
                      <span className="font-bold text-gray-800">{crop.expectedYield}</span>
                    </div>

                    <div className="p-2 rounded-lg bg-gray-50 border border-gray-100">
                      <span className="text-[10px] text-gray-400 block">Water Need</span>
                      <span className="font-bold text-blue-700">{crop.waterRequirement}</span>
                    </div>

                    <div className="p-2 rounded-lg bg-gray-50 border border-gray-100">
                      <span className="text-[10px] text-gray-400 block">Market Demand</span>
                      <span className="font-bold text-emerald-700">{crop.marketDemand}</span>
                    </div>
                  </div>

                  {/* Toggle Detailed Cultivation Considerations */}
                  <div>
                    <button
                      onClick={() => setExpandedCropId(isExpanded ? null : crop.id)}
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 transition-colors"
                    >
                      <span>{isExpanded ? 'Hide Cultivation Guidance' : 'View Key Cultivation Considerations & Practices'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-gray-100 space-y-3 animate-in fade-in text-xs">
                        <div>
                          <h5 className="font-bold text-gray-900 mb-1.5">Key Cultivation Considerations:</h5>
                          <ul className="space-y-1.5 pl-1">
                            {crop.cultivationConsiderations.map((c, i) => (
                              <li key={i} className="flex items-start gap-2 text-gray-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 grid grid-cols-2 gap-2 text-[11px]">
                          <div>
                            <span className="text-gray-500 block">Optimal pH Range:</span>
                            <span className="font-bold text-gray-800">
                              {crop.optimalConditions.pHRange[0]} – {crop.optimalConditions.pHRange[1]}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Optimal Temp:</span>
                            <span className="font-bold text-gray-800">
                              {crop.optimalConditions.tempRange[0]}°C – {crop.optimalConditions.tempRange[1]}°C
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Rainfall Range:</span>
                            <span className="font-bold text-gray-800">
                              {crop.optimalConditions.rainfallRange[0]} – {crop.optimalConditions.rainfallRange[1]} mm
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500 block">Target NPK Extraction:</span>
                            <span className="font-bold text-gray-800">
                              {crop.optimalConditions.npkRatio}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer actions on card */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                    <button
                      onClick={() => toggleSaveCrop(crop.id)}
                      className={`flex items-center gap-1.5 font-semibold transition-colors ${
                        isSaved ? 'text-emerald-700' : 'text-gray-500 hover:text-gray-800'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-emerald-600' : ''}`} />
                      <span>{isSaved ? 'Saved to Farm Plan' : 'Save Crop to Plan'}</span>
                    </button>

                    <span className="text-[11px] text-gray-400">
                      FAO Eco-Zone Model v2
                    </span>
                  </div>

                </div>
              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
};
