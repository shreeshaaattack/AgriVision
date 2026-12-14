import { WeatherData } from '../types';

// WMO Weather interpretation codes (WW)
export function getWeatherDescription(code: number): { text: string; icon: string } {
  switch (code) {
    case 0:
      return { text: 'Clear Sky', icon: 'Sun' };
    case 1:
      return { text: 'Mainly Clear', icon: 'SunDim' };
    case 2:
      return { text: 'Partly Cloudy', icon: 'CloudSun' };
    case 3:
      return { text: 'Overcast', icon: 'Cloud' };
    case 45:
    case 48:
      return { text: 'Fog / Depositing Rime Fog', icon: 'CloudFog' };
    case 51:
    case 53:
    case 55:
      return { text: 'Drizzle', icon: 'CloudDrizzle' };
    case 61:
    case 63:
    case 65:
      return { text: 'Rain Shower', icon: 'CloudRain' };
    case 71:
    case 73:
    case 75:
      return { text: 'Snow Fall', icon: 'Snowflake' };
    case 80:
    case 81:
    case 82:
      return { text: 'Heavy Rain Showers', icon: 'CloudRainWind' };
    case 95:
    case 96:
    case 99:
      return { text: 'Thunderstorm', icon: 'CloudLightning' };
    default:
      return { text: 'Fair Weather', icon: 'Sun' };
  }
}

export interface PresetLocation {
  name: string;
  region: string;
  latitude: number;
  longitude: number;
}

export const PRESET_AGRICULTURAL_HUBS: PresetLocation[] = [
  { name: 'Ludhiana, Punjab', region: 'India (Wheat & Rice Belt)', latitude: 30.9010, longitude: 75.8573 },
  { name: 'Fresno, California', region: 'USA (Central Valley Agritech)', latitude: 36.7468, longitude: -119.7726 },
  { name: 'Des Moines, Iowa', region: 'USA (Corn & Soybean Belt)', latitude: 41.5868, longitude: -93.6250 },
  { name: 'Nashik, Maharashtra', region: 'India (Horticulture & Vineyards)', latitude: 19.9975, longitude: 73.7898 },
  { name: 'Nairobi Region', region: 'Kenya (East Africa Agritech)', latitude: -1.2921, longitude: 36.8219 },
  { name: 'Ribeirão Preto', region: 'Brazil (Sugarcane & Grain Hub)', latitude: -21.1767, longitude: -47.8208 },
];

export async function searchLocation(query: string): Promise<PresetLocation[]> {
  try {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
    if (!res.ok) throw new Error('Geocoding request failed');
    const data = await res.json();
    if (!data.results || data.results.length === 0) return [];

    return data.results.map((item: any) => ({
      name: `${item.name}, ${item.admin1 || item.country || ''}`.replace(/,\s*$/, ''),
      region: item.country || '',
      latitude: item.latitude,
      longitude: item.longitude,
    }));
  } catch (err) {
    console.warn('Geocoding search error:', err);
    return [];
  }
}

export async function fetchLiveWeatherData(
  latitude: number,
  longitude: number,
  locationName: string
): Promise<WeatherData> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=auto`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Weather API returned ${res.status}`);

    const data = await res.json();
    const current = data.current;
    const daily = data.daily;

    const weatherInfo = getWeatherDescription(current.weather_code ?? 0);

    // Compute agricultural alerts
    const alerts: WeatherData['alerts'] = [];

    // Wind & spray alert
    if (current.wind_speed_10m < 15 && current.precipitation === 0) {
      alerts.push({
        type: 'success',
        title: 'Favorable Spraying Window Open',
        description: `Current wind speed is ${current.wind_speed_10m.toFixed(1)} km/h with no immediate precipitation. Excellent conditions for foliar nutrient sprays or bio-pesticide applications.`,
      });
    } else if (current.wind_speed_10m >= 22) {
      alerts.push({
        type: 'warning',
        title: 'High Wind Velocity Alert',
        description: `Wind speed is ${current.wind_speed_10m.toFixed(1)} km/h. Avoid aerial or boom spraying to prevent chemical drift and wasted inputs.`,
      });
    }

    // Rain alert
    const rainProbNext24 = daily?.precipitation_probability_max?.[0] ?? 0;
    if (rainProbNext24 > 60 || current.precipitation > 2) {
      alerts.push({
        type: 'info',
        title: 'Imminent Rain Expected (' + rainProbNext24 + '%)',
        description: 'Postpone irrigation and fertilizer top-dressing to prevent nutrient leaching and surface runoff.',
      });
    }

    // Heat stress
    if (current.temperature_2m > 36) {
      alerts.push({
        type: 'danger',
        title: 'Severe Crop Heat Stress Advisory',
        description: 'Temperatures exceed 36°C. High evapotranspiration rate. Ensure early morning drip replenishment for shallow-rooted crops and monitor flowering stage plants.',
      });
    } else if (current.temperature_2m < 4) {
      alerts.push({
        type: 'danger',
        title: 'Frost Risk Advisory',
        description: 'Sub-4°C chill detected. Risk of frost damage to young vegetable seedlings and orchard blossoms. Consider light protective evening irrigation or row covers.',
      });
    }

    return {
      locationName,
      latitude,
      longitude,
      current: {
        temperature: Math.round(current.temperature_2m),
        humidity: Math.round(current.relative_humidity_2m),
        windSpeed: parseFloat(current.wind_speed_10m.toFixed(1)),
        weatherCode: current.weather_code,
        weatherDescription: weatherInfo.text,
        precipitationProbability: rainProbNext24,
        uvIndex: 6,
        isDay: current.is_day === 1,
      },
      daily: {
        time: daily.time || [],
        temperatureMax: daily.temperature_2m_max?.map((t: number) => Math.round(t)) || [],
        temperatureMin: daily.temperature_2m_min?.map((t: number) => Math.round(t)) || [],
        precipitationProbabilityMax: daily.precipitation_probability_max || [],
        precipitationSum: daily.precipitation_sum?.map((p: number) => parseFloat(p.toFixed(1))) || [],
        weatherCode: daily.weather_code || [],
      },
      alerts,
      isLive: true,
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  } catch (error) {
    console.warn('Using fallback realistic demonstration weather data:', error);
    return getDemonstrationWeatherData(locationName, latitude, longitude);
  }
}

export function getDemonstrationWeatherData(
  locationName = 'Ludhiana, Punjab',
  lat = 30.901,
  lon = 75.8573
): WeatherData {
  return {
    locationName,
    latitude: lat,
    longitude: lon,
    current: {
      temperature: 27,
      humidity: 58,
      windSpeed: 9.4,
      weatherCode: 1,
      weatherDescription: 'Mainly Clear & Mild',
      precipitationProbability: 15,
      uvIndex: 6,
      isDay: true,
    },
    daily: {
      time: ['Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
      temperatureMax: [28, 29, 31, 30, 27, 26, 28],
      temperatureMin: [16, 17, 18, 17, 15, 14, 15],
      precipitationProbabilityMax: [15, 20, 10, 45, 70, 30, 10],
      precipitationSum: [0, 0, 0, 1.2, 12.5, 3.0, 0],
      weatherCode: [1, 2, 0, 2, 61, 80, 0],
    },
    alerts: [
      {
        type: 'success',
        title: 'Optimal Spray Window Active',
        description: 'Winds under 10 km/h and dry canopy make today ideal for protective micronutrient spray.',
      },
      {
        type: 'info',
        title: 'Moderate Rainfall In 4 Days (70% Prob)',
        description: 'Plan harvest and avoid heavy pre-monsoon basal fertilizer applications on Day 5.',
      },
    ],
    isLive: false,
    lastUpdated: 'Demonstration Mode (Ready to connect)',
  };
}
