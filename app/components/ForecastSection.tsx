'use client';

import { useState } from 'react';
import { 
  CalendarDays, 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun,
  ChevronLeft,
  ChevronRight,
  Clock
} from 'lucide-react';
import { ForecastResponse, ForecastDay, HourlyWeather } from '../types/weather';
import { GlassContainer } from './GlassContainer';
import { getWeatherIcon, formatTemp, getDayName } from '../lib/utils';

interface ForecastSectionProps {
  data: ForecastResponse;
  units?: 'm' | 's' | 'f';
}

export function ForecastSection({ data, units = 'm' }: ForecastSectionProps) {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  const forecastDays = Object.values(data.forecast);
  const selectedDayData = selectedDay 
    ? forecastDays.find(day => day.date === selectedDay)
    : null;

  const scrollContainer = (direction: 'left' | 'right') => {
    const container = document.getElementById('forecast-scroll');
    if (container) {
      const scrollAmount = 200;
      const newPosition = direction === 'left' 
        ? scrollPosition - scrollAmount 
        : scrollPosition + scrollAmount;
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassContainer variant="subtle" padding="sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--accent-cyan)]/20 to-[var(--accent-blue)]/20">
              <CalendarDays className="h-5 w-5 text-[var(--accent-cyan)]" />
            </div>
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">Weather Forecast</h3>
              <p className="text-sm text-[var(--text-muted)]">
                {forecastDays.length} days • {data.location.name}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scrollContainer('left')}
              className="p-2 rounded-xl bg-[var(--glass-bg-tertiary)] hover:bg-[var(--glass-bg-secondary)] transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-[var(--text-secondary)]" />
            </button>
            <button
              onClick={() => scrollContainer('right')}
              className="p-2 rounded-xl bg-[var(--glass-bg-tertiary)] hover:bg-[var(--glass-bg-secondary)] transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-[var(--text-secondary)]" />
            </button>
          </div>
        </div>
      </GlassContainer>

      {/* Forecast Days Scroll */}
      <div className="relative">
        <div 
          id="forecast-scroll"
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {forecastDays.map((day, index) => (
            <button
              key={day.date}
              onClick={() => setSelectedDay(selectedDay === day.date ? null : day.date)}
              className={`
                forecast-card flex-shrink-0
                ${selectedDay === day.date ? 'ring-2 ring-[var(--accent-cyan)] bg-[var(--glass-bg-primary)]' : ''}
              `}
            >
              <p className="text-sm text-[var(--text-muted)] mb-2">
                {index === 0 ? 'Today' : getDayName(day.date)}
              </p>
              <p className="text-xs text-[var(--text-muted)] mb-3">
                {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
              <div className="text-4xl mb-3">
                {getWeatherIcon(day.hourly?.[0]?.weather_code || 113, true)}
              </div>
              <div className="space-y-1">
                <p className="text-lg font-semibold text-[var(--text-primary)]">
                  {Math.round(day.maxtemp)}°
                </p>
                <p className="text-sm text-[var(--text-muted)]">
                  {Math.round(day.mintemp)}°
                </p>
              </div>
              {day.hourly && day.hourly[0] && (
                <div className="mt-3 pt-3 border-t border-[var(--glass-border)]">
                  <div className="flex items-center justify-center gap-1 text-xs text-[var(--accent-blue)]">
                    <Droplets className="h-3 w-3" />
                    <span>{day.hourly[0].chanceofrain}%</span>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Day Details */}
      {selectedDayData && (
        <GlassContainer>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[var(--accent-cyan)]/10">
                <Sun className="h-5 w-5 text-[var(--accent-cyan)]" />
              </div>
              <div>
                <h4 className="font-semibold text-[var(--text-primary)]">
                  {getDayName(selectedDayData.date)} Details
                </h4>
                <p className="text-sm text-[var(--text-muted)]">
                  {new Date(selectedDayData.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedDay(null)}
              className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              Close
            </button>
          </div>

          {/* Day Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
              <Thermometer className="h-5 w-5 mx-auto mb-2 text-[var(--accent-amber)]" />
              <p className="text-xs text-[var(--text-muted)]">Max Temp</p>
              <p className="text-xl font-semibold text-[var(--text-primary)]">
                {formatTemp(selectedDayData.maxtemp, units)}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
              <Thermometer className="h-5 w-5 mx-auto mb-2 text-[var(--accent-cyan)]" />
              <p className="text-xs text-[var(--text-muted)]">Min Temp</p>
              <p className="text-xl font-semibold text-[var(--text-primary)]">
                {formatTemp(selectedDayData.mintemp, units)}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
              <Sun className="h-5 w-5 mx-auto mb-2 text-[var(--accent-amber)]" />
              <p className="text-xs text-[var(--text-muted)]">Sun Hours</p>
              <p className="text-xl font-semibold text-[var(--text-primary)]">
                {selectedDayData.sunhour}h
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
              <Wind className="h-5 w-5 mx-auto mb-2 text-[var(--accent-blue)]" />
              <p className="text-xs text-[var(--text-muted)]">UV Index</p>
              <p className="text-xl font-semibold text-[var(--text-primary)]">
                {selectedDayData.uv_index}
              </p>
            </div>
          </div>

          {/* Astro Data */}
          <div className="p-4 rounded-xl bg-[var(--glass-bg-secondary)] mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="h-4 w-4 text-[var(--accent-cyan)]" />
              <span className="text-sm font-medium text-[var(--text-primary)]">Sun & Moon</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-[var(--text-muted)]">Sunrise</span>
                <p className="text-[var(--text-primary)] font-medium">{selectedDayData.astro.sunrise}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">Sunset</span>
                <p className="text-[var(--text-primary)] font-medium">{selectedDayData.astro.sunset}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">Moon Phase</span>
                <p className="text-[var(--text-primary)] font-medium capitalize">{selectedDayData.astro.moon_phase}</p>
              </div>
              <div>
                <span className="text-[var(--text-muted)]">Moon Illumination</span>
                <p className="text-[var(--text-primary)] font-medium">{selectedDayData.astro.moon_illumination}%</p>
              </div>
            </div>
          </div>

          {/* Hourly Forecast */}
          {selectedDayData.hourly && selectedDayData.hourly.length > 0 && (
            <div>
              <h5 className="text-sm font-medium text-[var(--text-primary)] mb-4">Hourly Forecast</h5>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-2">
                {selectedDayData.hourly.slice(0, 12).map((hour, idx) => (
                  <HourlyCard key={idx} hour={hour} units={units} />
                ))}
              </div>
            </div>
          )}
        </GlassContainer>
      )}
    </div>
  );
}

function HourlyCard({ hour, units }: { hour: HourlyWeather; units: 'm' | 's' | 'f' }) {
  return (
    <div className="p-2 rounded-lg bg-[var(--glass-bg-tertiary)] text-center">
      <p className="text-xs text-[var(--text-muted)] mb-1">{hour.time}</p>
      <div className="text-xl mb-1">{getWeatherIcon(hour.weather_code, true)}</div>
      <p className="text-sm font-medium text-[var(--text-primary)]">
        {Math.round(hour.temperature)}°
      </p>
      <div className="flex items-center justify-center gap-1 mt-1">
        <Droplets className="h-3 w-3 text-[var(--accent-blue)]" />
        <span className="text-xs text-[var(--text-muted)]">{hour.chanceofrain}%</span>
      </div>
    </div>
  );
}
