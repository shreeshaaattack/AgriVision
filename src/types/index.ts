export interface FarmerProfile {
  name: string;
  farmName: string;
  location: string;
  sizeHectares: number;
  soilType: string;
  primaryCrops: string[];
}

export interface WeatherData {
  locationName: string;
  latitude: number;
  longitude: number;
  current: {
    temperature: number;
    humidity: number;
    windSpeed: number;
    weatherCode: number;
    weatherDescription: string;
    precipitationProbability: number;
    uvIndex: number;
    isDay: boolean;
  };
  daily: {
    time: string[];
    temperatureMax: number[];
    temperatureMin: number[];
    precipitationProbabilityMax: number[];
    precipitationSum: number[];
    weatherCode: number[];
  };
  alerts: {
    type: 'success' | 'warning' | 'info' | 'danger';
    title: string;
    description: string;
  }[];
  isLive: boolean;
  lastUpdated: string;
}

export interface CropRecommendationInput {
  soilType: string;
  soilPh: number;
  nitrogen: number; // kg/ha
  phosphorus: number; // kg/ha
  potassium: number; // kg/ha
  temperature: number; // °C
  humidity: number; // %
  rainfall: number; // mm
  location: string;
}

export interface RecommendedCrop {
  id: string;
  name: string;
  botanicalName: string;
  category: 'Cereal' | 'Pulse' | 'Cash Crop' | 'Vegetable' | 'Oilseed' | 'Plantation';
  compatibilityScore: number; // 0 - 100
  growingDurationDays: string;
  optimalSeason: string;
  expectedYield: string;
  reason: string;
  optimalConditions: {
    soilType: string[];
    pHRange: [number, number];
    tempRange: [number, number];
    rainfallRange: [number, number];
    npkRatio: string;
  };
  cultivationConsiderations: string[];
  waterRequirement: 'Low' | 'Moderate' | 'High';
  marketDemand: 'High' | 'Very High' | 'Moderate';
  image: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  source?: string;
  suggestedActions?: string[];
}

export interface CropDisease {
  id: string;
  cropName: string;
  diseaseName: string;
  scientificName: string;
  pathogenType: 'Fungal' | 'Bacterial' | 'Viral' | 'Pest' | 'Nutrient';
  severity: 'Low' | 'Moderate' | 'Severe' | 'Critical';
  image: string;
  symptoms: string[];
  possibleCauses: string[];
  prevention: string[];
  organicTreatment: string[];
  chemicalControl: string[];
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: 'Modern Techniques' | 'Organic Farming' | 'Soil Management' | 'Irrigation Methods' | 'Fertilizer Management' | 'Pest Management' | 'Sustainable Agriculture' | 'Seasonal Tips';
  readTime: string;
  summary: string;
  iconName: string;
  keyPoints: string[];
  detailedContent: string[];
  actionChecklist: string[];
}

export interface MarketCommodity {
  id: string;
  cropName: string;
  variety: string;
  category: string;
  modalPrice: number; // e.g. $/quintal or $/cwt
  minPrice: number;
  maxPrice: number;
  currency: string;
  unit: string;
  marketLocation: string;
  stateCountry: string;
  change24h: number; // percentage
  trend: 'up' | 'down' | 'stable';
  history7d: number[];
  history30d: number[];
  recommendation: 'Strong Sell' | 'Hold' | 'Favorable Selling Window';
  lastUpdated: string;
}

export interface InvestorPitchData {
  problemSummary: string[];
  solutionSummary: string[];
  marketSize: {
    tam: string;
    sam: string;
    som: string;
  };
  revenueStreams: {
    title: string;
    model: string;
    pricing: string;
    description: string;
  }[];
  competitiveAdvantages: string[];
  roadmap: {
    quarter: string;
    milestone: string;
    status: 'completed' | 'in-progress' | 'planned';
  }[];
}
