import { CropRecommendationInput, RecommendedCrop } from '../types';

interface CropAgronomyProfile {
  id: string;
  name: string;
  botanicalName: string;
  category: 'Cereal' | 'Pulse' | 'Cash Crop' | 'Vegetable' | 'Oilseed' | 'Plantation';
  optimalSoilTypes: string[];
  minPh: number;
  maxPh: number;
  idealPh: number;
  targetN: number;
  targetP: number;
  targetK: number;
  minTemp: number;
  maxTemp: number;
  idealTemp: number;
  minHumidity: number;
  maxHumidity: number;
  minRainfall: number;
  maxRainfall: number;
  growingDurationDays: string;
  optimalSeason: string;
  expectedYield: string;
  waterRequirement: 'Low' | 'Moderate' | 'High';
  marketDemand: 'High' | 'Very High' | 'Moderate';
  cultivationConsiderations: string[];
  image: string;
  notes: string;
}

export const CROP_AGRONOMY_DATABASE: CropAgronomyProfile[] = [
  {
    id: 'wheat',
    name: 'Wheat (Triticum aestivum)',
    botanicalName: 'Triticum aestivum',
    category: 'Cereal',
    optimalSoilTypes: ['Alluvial', 'Clayey Loam', 'Loamy', 'Black / Regur'],
    minPh: 5.8,
    maxPh: 7.8,
    idealPh: 6.8,
    targetN: 120,
    targetP: 60,
    targetK: 40,
    minTemp: 12,
    maxTemp: 26,
    idealTemp: 20,
    minHumidity: 40,
    maxHumidity: 70,
    minRainfall: 350,
    maxRainfall: 850,
    growingDurationDays: '110 - 135 Days',
    optimalSeason: 'Rabi (Winter season)',
    expectedYield: '4.5 - 5.5 Tons / Hectare',
    waterRequirement: 'Moderate',
    marketDemand: 'Very High',
    cultivationConsiderations: [
      'First irrigation at Crown Root Initiation (CRI) 21 days after sowing is critical for tiller count.',
      'Maintain balanced Nitrogen top-dressing; avoid excessive N during grain fill to prevent lodging.',
      'Sow when average daily temperature drops below 23°C for optimal vernalization.',
      'Monitor for stripe/yellow rust if foggy or moist conditions prevail in early winter.',
    ],
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    notes: 'Excels in well-drained loamy to alluvial soils with moderate winter temperatures and regulated irrigation.',
  },
  {
    id: 'rice-paddy',
    name: 'Rice / Paddy (Oryza sativa)',
    botanicalName: 'Oryza sativa',
    category: 'Cereal',
    optimalSoilTypes: ['Clayey', 'Alluvial', 'Clayey Loam'],
    minPh: 5.0,
    maxPh: 7.5,
    idealPh: 6.2,
    targetN: 110,
    targetP: 50,
    targetK: 50,
    minTemp: 22,
    maxTemp: 36,
    idealTemp: 28,
    minHumidity: 65,
    maxHumidity: 95,
    minRainfall: 950,
    maxRainfall: 2200,
    growingDurationDays: '115 - 150 Days',
    optimalSeason: 'Kharif (Monsoon / Wet season)',
    expectedYield: '5.0 - 6.5 Tons / Hectare',
    waterRequirement: 'High',
    marketDemand: 'Very High',
    cultivationConsiderations: [
      'Puddling is essential in clay soils to create an impervious hardpan that prevents percolation loss.',
      'Maintain 2–5 cm standing water from tillering to panicle initiation.',
      'Incorporate zinc sulphate (25 kg/ha) basally to prevent Khaira disease in high-pH calcareous soils.',
      'Alternate Wetting and Drying (AWD) can save up to 30% water without yield penalty.',
    ],
    image: 'https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=800&q=80',
    notes: 'Thrives in water-retentive clayey and alluvial soils with warm temperatures and abundant rainfall or irrigation.',
  },
  {
    id: 'maize',
    name: 'Maize / Corn (Zea mays)',
    botanicalName: 'Zea mays',
    category: 'Cereal',
    optimalSoilTypes: ['Loamy', 'Sandy Loam', 'Alluvial', 'Red Soil'],
    minPh: 5.8,
    maxPh: 7.5,
    idealPh: 6.5,
    targetN: 120,
    targetP: 60,
    targetK: 60,
    minTemp: 18,
    maxTemp: 32,
    idealTemp: 24,
    minHumidity: 45,
    maxHumidity: 80,
    minRainfall: 500,
    maxRainfall: 900,
    growingDurationDays: '90 - 110 Days',
    optimalSeason: 'Kharif, Rabi or Spring (Flexible)',
    expectedYield: '6.0 - 8.0 Tons / Hectare',
    waterRequirement: 'Moderate',
    marketDemand: 'Very High',
    cultivationConsiderations: [
      'Highly sensitive to waterlogging; ensure proper field drainage channels.',
      'Silking and tasseling periods are moisture-critical; drought stress at this point aborts grain filling.',
      'Deploy pheromone traps early to scout and manage Fall Armyworm (Spodoptera frugiperda).',
      'Split nitrogen application: 1/3 basal, 1/3 at knee-high, and 1/3 at tasseling stage.',
    ],
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
    notes: 'Versatile cereal responding vigorously to organic manure and balanced NPK in well-aerated fertile soils.',
  },
  {
    id: 'cotton',
    name: 'Cotton (Gossypium hirsutum)',
    botanicalName: 'Gossypium hirsutum',
    category: 'Cash Crop',
    optimalSoilTypes: ['Black / Regur', 'Alluvial', 'Clayey Loam'],
    minPh: 6.0,
    maxPh: 8.2,
    idealPh: 7.2,
    targetN: 90,
    targetP: 45,
    targetK: 45,
    minTemp: 21,
    maxTemp: 35,
    idealTemp: 28,
    minHumidity: 45,
    maxHumidity: 75,
    minRainfall: 500,
    maxRainfall: 1100,
    growingDurationDays: '150 - 180 Days',
    optimalSeason: 'Kharif (Semi-arid warm)',
    expectedYield: '2.0 - 3.2 Tons / Hectare',
    waterRequirement: 'Moderate',
    marketDemand: 'High',
    cultivationConsiderations: [
      'Deep black cotton soil with high moisture retention capacity is ideal for rainfed crops.',
      'Requires frost-free season of at least 200 days with bright sunny weather during boll opening.',
      'Strict Integrated Pest Management (IPM) needed for pink bollworm and sucking pests like jassids.',
      'Avoid high nitrogen late in the season to prevent excessive vegetative growth over boll formation.',
    ],
    image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=800&q=80',
    notes: 'Premier industrial fiber crop well-suited to deep cracking black soils and semi-arid conditions.',
  },
  {
    id: 'soybean',
    name: 'Soybean (Glycine max)',
    botanicalName: 'Glycine max',
    category: 'Oilseed',
    optimalSoilTypes: ['Loamy', 'Black / Regur', 'Alluvial', 'Clayey Loam'],
    minPh: 6.0,
    maxPh: 7.2,
    idealPh: 6.5,
    targetN: 30,
    targetP: 60,
    targetK: 40,
    minTemp: 20,
    maxTemp: 32,
    idealTemp: 25,
    minHumidity: 50,
    maxHumidity: 80,
    minRainfall: 600,
    maxRainfall: 1000,
    growingDurationDays: '85 - 105 Days',
    optimalSeason: 'Kharif (Monsoon)',
    expectedYield: '2.5 - 3.5 Tons / Hectare',
    waterRequirement: 'Moderate',
    marketDemand: 'High',
    cultivationConsiderations: [
      'Being a legume, inoculate seed with Bradyrhizobium japonicum to fix 70-80% of its own Nitrogen.',
      'Responsive to basal Phosphorus and Sulphur; application of gypsum promotes oil synthesis.',
      'Pod filling stage is most vulnerable to moisture stress; ensure supplemental irrigation if dry spell.',
      'Maintain 30-45 cm row spacing to establish dense canopy cover that smothers weeds naturally.',
    ],
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80',
    notes: 'Dual-purpose protein and oilseed crop that revitalizes soil nitrogen for subsequent rotations.',
  },
  {
    id: 'chickpea',
    name: 'Chickpea / Bengal Gram (Cicer arietinum)',
    botanicalName: 'Cicer arietinum',
    category: 'Pulse',
    optimalSoilTypes: ['Sandy Loam', 'Loamy', 'Black / Regur', 'Red Soil'],
    minPh: 6.0,
    maxPh: 8.0,
    idealPh: 7.0,
    targetN: 20,
    targetP: 40,
    targetK: 20,
    minTemp: 14,
    maxTemp: 28,
    idealTemp: 21,
    minHumidity: 30,
    maxHumidity: 65,
    minRainfall: 350,
    maxRainfall: 600,
    growingDurationDays: '90 - 120 Days',
    optimalSeason: 'Rabi (Dry winter)',
    expectedYield: '1.8 - 2.5 Tons / Hectare',
    waterRequirement: 'Low',
    marketDemand: 'Very High',
    cultivationConsiderations: [
      'Extremely drought hardy; ideal for rainfed regions utilizing residual soil moisture.',
      'Sensitive to water stagnation and wet soils which cause Fusarium wilt and root rot.',
      'Nipping (pinching top shoot at 30-40 days) encourages profuse lateral branching and higher pod sets.',
      'Seed treatment with Trichoderma viride and Rhizobium is highly recommended.',
    ],
    image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=800&q=80',
    notes: 'Drought-tolerant staple pulse with low water footprint that restores soil biological vitality.',
  },
  {
    id: 'tomato',
    name: 'Tomato (Solanum lycopersicum)',
    botanicalName: 'Solanum lycopersicum',
    category: 'Vegetable',
    optimalSoilTypes: ['Sandy Loam', 'Loamy', 'Alluvial'],
    minPh: 6.0,
    maxPh: 7.0,
    idealPh: 6.5,
    targetN: 140,
    targetP: 90,
    targetK: 140,
    minTemp: 18,
    maxTemp: 30,
    idealTemp: 23,
    minHumidity: 50,
    maxHumidity: 75,
    minRainfall: 450,
    maxRainfall: 800,
    growingDurationDays: '100 - 130 Days',
    optimalSeason: 'Autumn / Spring / Protected',
    expectedYield: '35 - 55 Tons / Hectare',
    waterRequirement: 'Moderate',
    marketDemand: 'Very High',
    cultivationConsiderations: [
      'Staking with bamboo trellises keeps foliage dry and reduces soil-borne early/late blight.',
      'Consistent drip irrigation prevents physiological disorders like blossom end rot and fruit splitting.',
      'Heavy consumer of Potassium and Calcium for fruit firmness and shelf life.',
      'Mulch with organic straw or plastic to suppress weeds and stabilize soil root temperature.',
    ],
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    notes: 'High-value horticultural crop with strong recurring market liquidity and multiple harvest flushes.',
  },
  {
    id: 'potato',
    name: 'Potato (Solanum tuberosum)',
    botanicalName: 'Solanum tuberosum',
    category: 'Vegetable',
    optimalSoilTypes: ['Sandy Loam', 'Loamy', 'Alluvial'],
    minPh: 5.0,
    maxPh: 6.5,
    idealPh: 5.8,
    targetN: 120,
    targetP: 80,
    targetK: 120,
    minTemp: 14,
    maxTemp: 24,
    idealTemp: 19,
    minHumidity: 55,
    maxHumidity: 85,
    minRainfall: 400,
    maxRainfall: 750,
    growingDurationDays: '80 - 110 Days',
    optimalSeason: 'Rabi (Mild winter)',
    expectedYield: '25 - 35 Tons / Hectare',
    waterRequirement: 'Moderate',
    marketDemand: 'Very High',
    cultivationConsiderations: [
      'Requires loose, friable, stone-free sandy loam soil for unhindered tuber expansion.',
      'Earthing up (hilling) at 30-35 days prevents tuber exposure to sunlight and solanine greening.',
      'Tuber bulking stops if night temperatures stay consistently above 22°C.',
      'Use certified disease-free seed tubers cut with treated sterile blades.',
    ],
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    notes: 'Short-duration, nutrient-dense tuber crop yielding substantial biomass per unit land area.',
  },
  {
    id: 'mustard',
    name: 'Mustard / Rapeseed (Brassica juncea)',
    botanicalName: 'Brassica juncea',
    category: 'Oilseed',
    optimalSoilTypes: ['Loamy', 'Sandy Loam', 'Alluvial', 'Clayey Loam'],
    minPh: 6.0,
    maxPh: 7.8,
    idealPh: 6.8,
    targetN: 80,
    targetP: 40,
    targetK: 40,
    minTemp: 10,
    maxTemp: 25,
    idealTemp: 18,
    minHumidity: 40,
    maxHumidity: 70,
    minRainfall: 250,
    maxRainfall: 500,
    growingDurationDays: '105 - 125 Days',
    optimalSeason: 'Rabi (Cold dry season)',
    expectedYield: '1.8 - 2.6 Tons / Hectare',
    waterRequirement: 'Low',
    marketDemand: 'High',
    cultivationConsiderations: [
      'Requires low moisture and cool sunny winter days during pod development.',
      'Apply elemental sulphur or single super phosphate (SSP) at 30 kg/ha to boost oil percentage.',
      'Keep watch for mustard aphid (Lipaphis erysimi); spray neem formulation at threshold.',
      'Requires only 2–3 protective irrigations (flowering and siliqua formation stages).',
    ],
    image: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=800&q=80',
    notes: 'High-oil brassica that thrives in cool, sunny winter conditions with minimal irrigation.',
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane (Saccharum officinarum)',
    botanicalName: 'Saccharum officinarum',
    category: 'Cash Crop',
    optimalSoilTypes: ['Alluvial', 'Black / Regur', 'Loamy', 'Clayey Loam'],
    minPh: 6.2,
    maxPh: 8.0,
    idealPh: 7.0,
    targetN: 250,
    targetP: 80,
    targetK: 150,
    minTemp: 24,
    maxTemp: 38,
    idealTemp: 30,
    minHumidity: 60,
    maxHumidity: 88,
    minRainfall: 1100,
    maxRainfall: 2200,
    growingDurationDays: '300 - 365 Days',
    optimalSeason: 'Perennial / Spring / Autumn',
    expectedYield: '80 - 110 Tons / Hectare',
    waterRequirement: 'High',
    marketDemand: 'High',
    cultivationConsiderations: [
      'High biomass perennial requiring reliable perennial water source or drip fertigation.',
      'Trash mulching between cane rows conserves 25-30% soil moisture and enriches humus.',
      'Ratoon management allows 2–3 harvest cycles from a single planting with proper stubble shaving.',
      'Earthing up in 3rd and 5th month supports heavy stalks against wind lodging.',
    ],
    image: 'https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=800&q=80',
    notes: 'Long-duration cash crop producing massive biomass, suited to tropical and sub-tropical irrigated plains.',
  },
];

/**
 * Agronomic Scoring Algorithm
 * Uses weighted multi-variable matching:
 * - Soil Type Match: 25%
 * - Soil pH Compatibility: 20%
 * - NPK Balance Matching: 20%
 * - Temperature Compatibility: 15%
 * - Humidity & Rainfall Envelope: 20%
 */
export function calculateCropRecommendations(
  input: CropRecommendationInput
): {
  recommendedCrops: RecommendedCrop[];
  evaluatedCount: number;
  methodologyNotes: string;
} {
  const scoredCrops = CROP_AGRONOMY_DATABASE.map((crop) => {
    // 1. Soil Type Score (0 to 100)
    let soilScore = 40;
    if (crop.optimalSoilTypes.some((st) => st.toLowerCase().includes(input.soilType.toLowerCase()) || input.soilType.toLowerCase().includes(st.toLowerCase()))) {
      soilScore = 100;
    } else if (input.soilType.toLowerCase().includes('loam') || crop.optimalSoilTypes.some((st) => st.includes('Loam'))) {
      soilScore = 75;
    }

    // 2. pH Score (Gaussian decay outside ideal, hard penalty outside limits)
    let phScore = 0;
    if (input.soilPh >= crop.minPh && input.soilPh <= crop.maxPh) {
      const distFromIdeal = Math.abs(input.soilPh - crop.idealPh);
      phScore = Math.max(50, 100 - distFromIdeal * 40);
    } else {
      const penalty = Math.min(input.soilPh < crop.minPh ? crop.minPh - input.soilPh : input.soilPh - crop.maxPh, 2.0);
      phScore = Math.max(10, 50 - penalty * 25);
    }

    // 3. NPK Matching Score
    // Compare nutrient ratio of input vs target
    const nRatio = Math.min(input.nitrogen / Math.max(crop.targetN, 1), 1.5);
    const pRatio = Math.min(input.phosphorus / Math.max(crop.targetP, 1), 1.5);
    const kRatio = Math.min(input.potassium / Math.max(crop.targetK, 1), 1.5);

    const nScore = nRatio >= 0.7 && nRatio <= 1.3 ? 100 : nRatio < 0.7 ? nRatio * 140 : Math.max(40, 100 - (nRatio - 1.3) * 60);
    const pScore = pRatio >= 0.7 && pRatio <= 1.3 ? 100 : pRatio < 0.7 ? pRatio * 140 : Math.max(40, 100 - (pRatio - 1.3) * 60);
    const kScore = kRatio >= 0.7 && kRatio <= 1.3 ? 100 : kRatio < 0.7 ? kRatio * 140 : Math.max(40, 100 - (kRatio - 1.3) * 60);
    const npkScore = (nScore + pScore + kScore) / 3;

    // 4. Temperature Score
    let tempScore = 30;
    if (input.temperature >= crop.minTemp && input.temperature <= crop.maxTemp) {
      const tempDist = Math.abs(input.temperature - crop.idealTemp);
      tempScore = Math.max(60, 100 - tempDist * 4);
    } else {
      const tempDiff = input.temperature < crop.minTemp ? crop.minTemp - input.temperature : input.temperature - crop.maxTemp;
      tempScore = Math.max(10, 50 - tempDiff * 8);
    }

    // 5. Climate / Water Envelope Score (Rainfall & Humidity)
    let rainScore = 50;
    if (input.rainfall >= crop.minRainfall && input.rainfall <= crop.maxRainfall) {
      rainScore = 100;
    } else if (input.rainfall < crop.minRainfall) {
      rainScore = Math.max(25, 100 - ((crop.minRainfall - input.rainfall) / crop.minRainfall) * 80);
    } else {
      rainScore = Math.max(30, 100 - ((input.rainfall - crop.maxRainfall) / crop.maxRainfall) * 60);
    }

    let humidityScore = 50;
    if (input.humidity >= crop.minHumidity && input.humidity <= crop.maxHumidity) {
      humidityScore = 100;
    } else {
      const diff = input.humidity < crop.minHumidity ? crop.minHumidity - input.humidity : input.humidity - crop.maxHumidity;
      humidityScore = Math.max(20, 100 - diff * 2.5);
    }

    const climateScore = (rainScore * 0.6) + (humidityScore * 0.4);

    // Total weighted score
    const totalScore = Math.round(
      soilScore * 0.25 +
      phScore * 0.20 +
      npkScore * 0.20 +
      tempScore * 0.15 +
      climateScore * 0.20
    );

    // Generate comprehensive reason narrative
    let reason = `${crop.name} matches your field with a ${totalScore}% compatibility rating. `;
    if (soilScore >= 90) {
      reason += `Your ${input.soilType} soil is an ideal mechanical foundation. `;
    }
    if (phScore >= 80) {
      reason += `Your soil pH of ${input.soilPh.toFixed(1)} is within the optimal zone (${crop.minPh}–${crop.maxPh}). `;
    } else {
      reason += `Soil pH ${input.soilPh.toFixed(1)} is slightly offset from ideal ${crop.idealPh}, but manageable with organic amendments. `;
    }

    if (input.temperature >= crop.minTemp && input.temperature <= crop.maxTemp) {
      reason += `Ambient temperature (${input.temperature}°C) supports healthy vegetative growth and flowering.`;
    }

    const recommendedCrop: RecommendedCrop = {
      id: crop.id,
      name: crop.name,
      botanicalName: crop.botanicalName,
      category: crop.category,
      compatibilityScore: Math.min(Math.max(totalScore, 15), 98),
      growingDurationDays: crop.growingDurationDays,
      optimalSeason: crop.optimalSeason,
      expectedYield: crop.expectedYield,
      reason,
      optimalConditions: {
        soilType: crop.optimalSoilTypes,
        pHRange: [crop.minPh, crop.maxPh],
        tempRange: [crop.minTemp, crop.maxTemp],
        rainfallRange: [crop.minRainfall, crop.maxRainfall],
        npkRatio: `N:${crop.targetN} P:${crop.targetP} K:${crop.targetK} kg/ha`,
      },
      cultivationConsiderations: crop.cultivationConsiderations,
      waterRequirement: crop.waterRequirement,
      marketDemand: crop.marketDemand,
      image: crop.image,
    };

    return recommendedCrop;
  });

  // Sort descending by score
  scoredCrops.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

  return {
    recommendedCrops: scoredCrops,
    evaluatedCount: CROP_AGRONOMY_DATABASE.length,
    methodologyNotes:
      'Agronomic evaluation based on FAO Crop Ecological Envelopes, weighted across soil texture affinity (25%), pH curve (20%), NPK sufficiency (20%), thermal requirements (15%), and moisture availability (20%).',
  };
}
