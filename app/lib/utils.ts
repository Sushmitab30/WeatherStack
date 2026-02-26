import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Weather code to icon mapping
export function getWeatherIcon(code: number, isDay: boolean = true): string {
  const iconMap: Record<number, { day: string; night: string }> = {
    113: { day: '☀️', night: '🌙' }, // Clear/Sunny
    116: { day: '⛅', night: '☁️' }, // Partly cloudy
    119: { day: '☁️', night: '☁️' }, // Cloudy
    122: { day: '☁️', night: '☁️' }, // Overcast
    143: { day: '🌫️', night: '🌫️' }, // Mist
    176: { day: '🌦️', night: '🌧️' }, // Patchy rain possible
    179: { day: '🌨️', night: '🌨️' }, // Patchy snow possible
    182: { day: '🌨️', night: '🌨️' }, // Patchy sleet possible
    185: { day: '🌨️', night: '🌨️' }, // Patchy freezing drizzle possible
    200: { day: '⛈️', night: '⛈️' }, // Thundery outbreaks possible
    227: { day: '🌨️', night: '🌨️' }, // Blowing snow
    230: { day: '❄️', night: '❄️' }, // Blizzard
    248: { day: '🌫️', night: '🌫️' }, // Fog
    260: { day: '🌫️', night: '🌫️' }, // Freezing fog
    263: { day: '🌦️', night: '🌧️' }, // Patchy light drizzle
    266: { day: '🌧️', night: '🌧️' }, // Light drizzle
    281: { day: '🌧️', night: '🌧️' }, // Freezing drizzle
    284: { day: '🌧️', night: '🌧️' }, // Heavy freezing drizzle
    293: { day: '🌦️', night: '🌧️' }, // Patchy light rain
    296: { day: '🌧️', night: '🌧️' }, // Light rain
    299: { day: '🌧️', night: '🌧️' }, // Moderate rain at times
    302: { day: '🌧️', night: '🌧️' }, // Moderate rain
    305: { day: '🌧️', night: '🌧️' }, // Heavy rain at times
    308: { day: '🌧️', night: '🌧️' }, // Heavy rain
    311: { day: '🌧️', night: '🌧️' }, // Light freezing rain
    314: { day: '🌧️', night: '🌧️' }, // Moderate or heavy freezing rain
    317: { day: '🌨️', night: '🌨️' }, // Light sleet
    320: { day: '🌨️', night: '🌨️' }, // Moderate or heavy sleet
    323: { day: '🌨️', night: '🌨️' }, // Patchy light snow
    326: { day: '🌨️', night: '🌨️' }, // Light snow
    329: { day: '❄️', night: '❄️' }, // Patchy moderate snow
    332: { day: '❄️', night: '❄️' }, // Moderate snow
    335: { day: '❄️', night: '❄️' }, // Patchy heavy snow
    338: { day: '❄️', night: '❄️' }, // Heavy snow
    350: { day: '🧊', night: '🧊' }, // Ice pellets
    353: { day: '🌦️', night: '🌧️' }, // Light rain shower
    356: { day: '🌧️', night: '🌧️' }, // Moderate or heavy rain shower
    359: { day: '🌧️', night: '🌧️' }, // Torrential rain shower
    362: { day: '🌨️', night: '🌨️' }, // Light sleet showers
    365: { day: '🌨️', night: '🌨️' }, // Moderate or heavy sleet showers
    368: { day: '🌨️', night: '🌨️' }, // Light snow showers
    371: { day: '❄️', night: '❄️' }, // Moderate or heavy snow showers
    374: { day: '🧊', night: '🧊' }, // Light showers of ice pellets
    377: { day: '🧊', night: '🧊' }, // Moderate or heavy showers of ice pellets
    386: { day: '⛈️', night: '⛈️' }, // Patchy light rain with thunder
    389: { day: '⛈️', night: '⛈️' }, // Moderate or heavy rain with thunder
    392: { day: '⛈️', night: '⛈️' }, // Patchy light snow with thunder
    395: { day: '⛈️', night: '⛈️' }, // Moderate or heavy snow with thunder
  };

  const icon = iconMap[code];
  if (icon) {
    return isDay ? icon.day : icon.night;
  }
  return isDay ? '☀️' : '🌙';
}

// Format temperature with unit
export function formatTemp(temp: number, unit: 'm' | 's' | 'f' = 'm'): string {
  const unitSymbol = unit === 'f' ? '°F' : unit === 's' ? 'K' : '°C';
  return `${Math.round(temp)}${unitSymbol}`;
}

// Format wind speed
export function formatWindSpeed(speed: number, unit: 'm' | 's' | 'f' = 'm'): string {
  const unitSymbol = unit === 'f' ? 'mph' : unit === 's' ? 'km/h' : 'km/h';
  return `${speed} ${unitSymbol}`;
}

// Format date
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

// Format time
export function formatTime(timeString: string): string {
  const date = new Date(timeString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Get day name from date
export function getDayName(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { weekday: 'long' });
}
