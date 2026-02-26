'use client';

import { 
  Wind, 
  Droplets, 
  Eye, 
  Gauge, 
  Sun, 
  Thermometer,
  Navigation,
  Cloud,
  Clock,
  MapPin
} from 'lucide-react';
import { CurrentWeatherResponse } from '../types/weather';
import { GlassContainer } from './GlassContainer';
import { getWeatherIcon, formatTemp, formatWindSpeed } from '../lib/utils';

interface CurrentWeatherProps {
  data: CurrentWeatherResponse;
  units?: 'm' | 's' | 'f';
}

export function CurrentWeather({ data, units = 'm' }: CurrentWeatherProps) {
  const { location, current } = data;
  const isDay = current.is_day === 'yes';
  const weatherIcon = getWeatherIcon(current.weather_code, isDay);

  const weatherDetails = [
    {
      icon: Wind,
      label: 'Wind Speed',
      value: formatWindSpeed(current.wind_speed, units),
      subValue: current.wind_dir,
    },
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${current.humidity}%`,
      subValue: 'Relative',
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: `${current.visibility} km`,
      subValue: 'Clear view',
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${current.pressure} mb`,
      subValue: 'Sea level',
    },
    {
      icon: Cloud,
      label: 'Cloud Cover',
      value: `${current.cloudcover}%`,
      subValue: current.cloudcover > 50 ? 'Mostly cloudy' : 'Mostly clear',
    },
    {
      icon: Sun,
      label: 'UV Index',
      value: current.uv_index.toString(),
      subValue: getUVDescription(current.uv_index),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Weather Card */}
      <GlassContainer>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          {/* Location Info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[var(--text-muted)]">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{location.region}, {location.country}</span>
            </div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)]">
              {location.name}
            </h2>
            <div className="flex items-center gap-2 text-[var(--text-muted)]">
              <Clock className="h-4 w-4" />
              <span className="text-sm">
                Local time: {new Date(location.localtime).toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  hour12: true 
                })}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <span className="pulse-dot inline-block w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
              <span className="text-sm text-[var(--accent-emerald)]">Live Data</span>
            </div>
          </div>

          {/* Temperature Display */}
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-7xl font-bold gradient-text">
                {formatTemp(current.temperature, units)}
              </div>
              <p className="text-[var(--text-secondary)] mt-1 capitalize">
                {current.weather_descriptions[0]}
              </p>
            </div>
            <div className="text-8xl weather-icon">
              {weatherIcon}
            </div>
          </div>
        </div>

        {/* Feels Like & Observation */}
        <div className="mt-8 pt-6 border-t border-[var(--glass-border)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--glass-bg-tertiary)]">
              <Thermometer className="h-4 w-4 text-[var(--accent-amber)]" />
              <span className="text-sm text-[var(--text-secondary)]">
                Feels like {formatTemp(current.feelslike, units)}
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--glass-bg-tertiary)]">
              <Navigation 
                className="h-4 w-4 text-[var(--accent-cyan)]" 
                style={{ transform: `rotate(${current.wind_degree}deg)` }}
              />
              <span className="text-sm text-[var(--text-secondary)]">
                Wind {current.wind_dir}
              </span>
            </div>
          </div>
          <div className="text-sm text-[var(--text-muted)]">
            Observed at {current.observation_time}
          </div>
        </div>
      </GlassContainer>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {weatherDetails.map((detail, index) => {
          const Icon = detail.icon;
          return (
            <GlassContainer 
              key={index} 
              variant="light" 
              padding="md" 
              className="text-center glass-hover"
            >
              <Icon className="h-5 w-5 mx-auto mb-3 text-[var(--accent-cyan)]" />
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">
                {detail.label}
              </p>
              <p className="text-lg font-semibold text-[var(--text-primary)]">
                {detail.value}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {detail.subValue}
              </p>
            </GlassContainer>
          );
        })}
      </div>

      {/* Precipitation Info */}
      {current.precip > 0 && (
        <GlassContainer variant="light">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[var(--accent-blue)]/10">
              <Droplets className="h-6 w-6 text-[var(--accent-blue)]" />
            </div>
            <div>
              <p className="text-sm text-[var(--text-muted)]">Precipitation</p>
              <p className="text-xl font-semibold text-[var(--text-primary)]">
                {current.precip} mm
              </p>
            </div>
          </div>
        </GlassContainer>
      )}
    </div>
  );
}

function getUVDescription(uvIndex: number): string {
  if (uvIndex <= 2) return 'Low';
  if (uvIndex <= 5) return 'Moderate';
  if (uvIndex <= 7) return 'High';
  if (uvIndex <= 10) return 'Very High';
  return 'Extreme';
}
