'use client';

import { 
  Waves, 
  Thermometer, 
  Wind, 
  Navigation,
  Droplets,
  Compass,
  Anchor,
  Info
} from 'lucide-react';
import { MarineResponse } from '../types/weather';
import { GlassContainer } from './GlassContainer';
import { getWeatherIcon, formatTemp, formatWindSpeed } from '../lib/utils';

interface MarineSectionProps {
  data: MarineResponse;
  units?: 'm' | 's' | 'f';
}

export function MarineSection({ data, units = 'm' }: MarineSectionProps) {
  const { location, current } = data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassContainer variant="subtle" padding="sm">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--accent-blue)]/20 to-[var(--accent-cyan)]/20">
            <Waves className="h-5 w-5 text-[var(--accent-blue)]" />
          </div>
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">Marine Weather</h3>
            <p className="text-sm text-[var(--text-muted)]">
              {location.name} • {location.country}
            </p>
          </div>
        </div>
      </GlassContainer>

      {/* Main Marine Data */}
      <GlassContainer>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-8">
          {/* Location & Time */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Marine Conditions
            </h2>
            <p className="text-[var(--text-muted)]">
              Coordinates: {location.lat}, {location.lon}
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Local time: {new Date(location.localtime).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
              })}
            </p>
          </div>

          {/* Weather Overview */}
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-6xl font-bold gradient-text">
                {formatTemp(current.water_temperature, units)}
              </div>
              <p className="text-[var(--text-secondary)] mt-1">Water Temperature</p>
            </div>
            <div className="text-7xl weather-icon">
              {getWeatherIcon(current.weather_code, true)}
            </div>
          </div>
        </div>

        {/* Wave Information */}
        <div className="section-divider" />

        <div className="mb-6">
          <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <Waves className="h-5 w-5 text-[var(--accent-blue)]" />
            Wave Conditions
          </h4>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <GlassContainer variant="light" className="text-center">
              <Waves className="h-6 w-6 mx-auto mb-2 text-[var(--accent-blue)]" />
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Wave Height</p>
              <p className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                {current.wave_height} m
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {getWaveHeightDescription(current.wave_height)}
              </p>
            </GlassContainer>

            <GlassContainer variant="light" className="text-center">
              <Compass className="h-6 w-6 mx-auto mb-2 text-[var(--accent-cyan)]" />
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Wave Direction</p>
              <p className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                {current.wave_direction}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                From {current.wave_direction}
              </p>
            </GlassContainer>

            <GlassContainer variant="light" className="text-center">
              <Anchor className="h-6 w-6 mx-auto mb-2 text-[var(--accent-indigo)]" />
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Wave Period</p>
              <p className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                {current.wave_period} s
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {getWavePeriodDescription(current.wave_period)}
              </p>
            </GlassContainer>

            <GlassContainer variant="light" className="text-center">
              <Droplets className="h-6 w-6 mx-auto mb-2 text-[var(--accent-purple)]" />
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Air Temp</p>
              <p className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                {formatTemp(current.temperature, units)}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Feels {formatTemp(current.feelslike, units)}
              </p>
            </GlassContainer>
          </div>
        </div>

        {/* Swell Information */}
        <div className="section-divider" />

        <div className="mb-6">
          <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <Navigation className="h-5 w-5 text-[var(--accent-cyan)]" />
            Swell Data
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[var(--glass-bg-secondary)]">
              <div className="flex items-center gap-3 mb-2">
                <Waves className="h-5 w-5 text-[var(--accent-blue)]" />
                <span className="text-sm text-[var(--text-muted)]">Swell Height</span>
              </div>
              <p className="text-3xl font-bold text-[var(--text-primary)]">
                {current.swell_height} m
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--glass-bg-secondary)]">
              <div className="flex items-center gap-3 mb-2">
                <Compass className="h-5 w-5 text-[var(--accent-cyan)]" />
                <span className="text-sm text-[var(--text-muted)]">Swell Direction</span>
              </div>
              <p className="text-3xl font-bold text-[var(--text-primary)]">
                {current.swell_direction}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--glass-bg-secondary)]">
              <div className="flex items-center gap-3 mb-2">
                <Anchor className="h-5 w-5 text-[var(--accent-indigo)]" />
                <span className="text-sm text-[var(--text-muted)]">Swell Period</span>
              </div>
              <p className="text-3xl font-bold text-[var(--text-primary)]">
                {current.swell_period} s
              </p>
            </div>
          </div>
        </div>

        {/* Wind Information */}
        <div className="section-divider" />

        <div>
          <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <Wind className="h-5 w-5 text-[var(--accent-emerald)]" />
            Wind Conditions
          </h4>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
              <Wind className="h-5 w-5 mx-auto mb-2 text-[var(--accent-emerald)]" />
              <p className="text-xs text-[var(--text-muted)]">Wind Speed</p>
              <p className="text-xl font-bold text-[var(--text-primary)]">
                {formatWindSpeed(current.wind_speed, units)}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
              <Navigation 
                className="h-5 w-5 mx-auto mb-2 text-[var(--accent-cyan)]" 
                style={{ transform: `rotate(${current.wind_degree}deg)` }}
              />
              <p className="text-xs text-[var(--text-muted)]">Direction</p>
              <p className="text-xl font-bold text-[var(--text-primary)]">
                {current.wind_dir}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
              <Droplets className="h-5 w-5 mx-auto mb-2 text-[var(--accent-blue)]" />
              <p className="text-xs text-[var(--text-muted)]">Humidity</p>
              <p className="text-xl font-bold text-[var(--text-primary)]">
                {current.humidity}%
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
              <Thermometer className="h-5 w-5 mx-auto mb-2 text-[var(--accent-amber)]" />
              <p className="text-xs text-[var(--text-muted)]">Visibility</p>
              <p className="text-xl font-bold text-[var(--text-primary)]">
                {current.visibility} km
              </p>
            </div>
          </div>
        </div>
      </GlassContainer>

      {/* Marine Safety Info */}
      <GlassContainer variant="light">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-[var(--accent-amber)]/10">
            <Info className="h-5 w-5 text-[var(--accent-amber)]" />
          </div>
          <div>
            <h5 className="font-medium text-[var(--text-primary)] mb-1">Marine Conditions Summary</h5>
            <p className="text-sm text-[var(--text-secondary)]">
              {getMarineSummary(current)}
            </p>
          </div>
        </div>
      </GlassContainer>
    </div>
  );
}

function getWaveHeightDescription(height: number): string {
  if (height < 0.5) return 'Calm';
  if (height < 1.0) return 'Light';
  if (height < 2.0) return 'Moderate';
  if (height < 3.0) return 'Rough';
  if (height < 4.0) return 'Very Rough';
  return 'High';
}

function getWavePeriodDescription(period: number): string {
  if (period < 5) return 'Wind Waves';
  if (period < 8) return 'Short Swell';
  if (period < 12) return 'Medium Swell';
  if (period < 16) return 'Long Swell';
  return 'Ground Swell';
}

function getMarineSummary(current: MarineResponse['current']): string {
  const conditions = [];
  
  if (current.wave_height < 1) {
    conditions.push('calm seas');
  } else if (current.wave_height < 2) {
    conditions.push('moderate wave activity');
  } else {
    conditions.push('rough seas');
  }

  if (current.wind_speed < 10) {
    conditions.push('light winds');
  } else if (current.wind_speed < 20) {
    conditions.push('moderate winds');
  } else {
    conditions.push('strong winds');
  }

  if (current.water_temperature > 20) {
    conditions.push('warm water temperatures');
  } else if (current.water_temperature > 15) {
    conditions.push('mild water temperatures');
  } else {
    conditions.push('cool water temperatures');
  }

  return `Current conditions show ${conditions.join(', ')}. ${current.weather_descriptions[0]}.`;
}
