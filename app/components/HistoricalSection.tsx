'use client';

import { useState } from 'react';
import { 
  History, 
  Calendar, 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun,
  Cloud,
  Search
} from 'lucide-react';
import { HistoricalResponse } from '../types/weather';
import { GlassContainer } from './GlassContainer';
import { getWeatherIcon, formatTemp, formatWindSpeed } from '../lib/utils';

interface HistoricalSectionProps {
  data?: HistoricalResponse;
  onFetchHistorical: (date: string) => void;
  loading?: boolean;
  units?: 'm' | 's' | 'f';
}

export function HistoricalSection({ 
  data, 
  onFetchHistorical, 
  loading = false,
  units = 'm' 
}: HistoricalSectionProps) {
  const [selectedDate, setSelectedDate] = useState('');

  const handleFetch = () => {
    if (selectedDate) {
      onFetchHistorical(selectedDate);
    }
  };

  // Get yesterday's date as default max
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const maxDate = yesterday.toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      {/* Date Selection */}
      <GlassContainer>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--accent-purple)]/20 to-[var(--accent-indigo)]/20">
            <History className="h-5 w-5 text-[var(--accent-purple)]" />
          </div>
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">Historical Weather</h3>
            <p className="text-sm text-[var(--text-muted)]">
              View past weather data for any date
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-muted)]" />
            <input
              type="date"
              value={selectedDate}
              max={maxDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full pl-12"
            />
          </div>
          <button
            onClick={handleFetch}
            disabled={!selectedDate || loading}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-indigo)] text-white font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full spinner" />
            ) : (
              <>
                <Search className="h-4 w-4" />
                Fetch History
              </>
            )}
          </button>
        </div>

        <p className="mt-3 text-xs text-[var(--text-muted)]">
          Note: Historical data is available for dates in the past. Select any date to view weather conditions.
        </p>
      </GlassContainer>

      {/* Historical Data Display */}
      {data && (
        <div className="space-y-6">
          {Object.entries(data.historical).map(([date, historicalData]) => (
            <GlassContainer key={date}>
              {/* Date Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--glass-border)]">
                <div>
                  <h4 className="text-xl font-semibold text-[var(--text-primary)]">
                    {new Date(date).toLocaleDateString('en-US', { 
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </h4>
                  <p className="text-sm text-[var(--text-muted)]">
                    {data.location.name}, {data.location.country}
                  </p>
                </div>
                <div className="text-5xl">
                  {historicalData.hourly && historicalData.hourly[0] && 
                    getWeatherIcon(historicalData.hourly[0].weather_code, true)
                  }
                </div>
              </div>

              {/* Temperature Summary */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
                  <Thermometer className="h-5 w-5 mx-auto mb-2 text-[var(--accent-rose)]" />
                  <p className="text-xs text-[var(--text-muted)]">Max Temp</p>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">
                    {formatTemp(historicalData.maxtemp, units)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
                  <Thermometer className="h-5 w-5 mx-auto mb-2 text-[var(--accent-cyan)]" />
                  <p className="text-xs text-[var(--text-muted)]">Avg Temp</p>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">
                    {formatTemp(historicalData.avgtemp, units)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--glass-bg-tertiary)] text-center">
                  <Thermometer className="h-5 w-5 mx-auto mb-2 text-[var(--accent-blue)]" />
                  <p className="text-xs text-[var(--text-muted)]">Min Temp</p>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">
                    {formatTemp(historicalData.mintemp, units)}
                  </p>
                </div>
              </div>

              {/* Additional Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-3 rounded-xl bg-[var(--glass-bg-secondary)]">
                  <div className="flex items-center gap-2 mb-1">
                    <Sun className="h-4 w-4 text-[var(--accent-amber)]" />
                    <span className="text-xs text-[var(--text-muted)]">Sun Hours</span>
                  </div>
                  <p className="text-lg font-semibold text-[var(--text-primary)]">
                    {historicalData.sunhour}h
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[var(--glass-bg-secondary)]">
                  <div className="flex items-center gap-2 mb-1">
                    <Cloud className="h-4 w-4 text-[var(--text-muted)]" />
                    <span className="text-xs text-[var(--text-muted)]">Snow</span>
                  </div>
                  <p className="text-lg font-semibold text-[var(--text-primary)]">
                    {historicalData.totalsnow} cm
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[var(--glass-bg-secondary)]">
                  <div className="flex items-center gap-2 mb-1">
                    <Droplets className="h-4 w-4 text-[var(--accent-blue)]" />
                    <span className="text-xs text-[var(--text-muted)]">UV Index</span>
                  </div>
                  <p className="text-lg font-semibold text-[var(--text-primary)]">
                    {historicalData.uv_index}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[var(--glass-bg-secondary)]">
                  <div className="flex items-center gap-2 mb-1">
                    <Wind className="h-4 w-4 text-[var(--accent-cyan)]" />
                    <span className="text-xs text-[var(--text-muted)]">Moon Phase</span>
                  </div>
                  <p className="text-sm font-semibold text-[var(--text-primary)] capitalize">
                    {historicalData.astro.moon_phase}
                  </p>
                </div>
              </div>

              {/* Astro Data */}
              <div className="p-4 rounded-xl bg-[var(--glass-bg-secondary)] mb-6">
                <h5 className="text-sm font-medium text-[var(--text-primary)] mb-3">Sun & Moon Times</h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-[var(--text-muted)]">Sunrise</span>
                    <p className="text-[var(--text-primary)] font-medium">{historicalData.astro.sunrise}</p>
                  </div>
                  <div>
                    <span className="text-[var(--text-muted)]">Sunset</span>
                    <p className="text-[var(--text-primary)] font-medium">{historicalData.astro.sunset}</p>
                  </div>
                  <div>
                    <span className="text-[var(--text-muted)]">Moonrise</span>
                    <p className="text-[var(--text-primary)] font-medium">{historicalData.astro.moonrise}</p>
                  </div>
                  <div>
                    <span className="text-[var(--text-muted)]">Moonset</span>
                    <p className="text-[var(--text-primary)] font-medium">{historicalData.astro.moonset}</p>
                  </div>
                </div>
              </div>

              {/* Hourly Data */}
              {historicalData.hourly && historicalData.hourly.length > 0 && (
                <div>
                  <h5 className="text-sm font-medium text-[var(--text-primary)] mb-4">Hourly Breakdown</h5>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-[var(--text-muted)]">
                          <th className="pb-3 font-medium">Time</th>
                          <th className="pb-3 font-medium">Temp</th>
                          <th className="pb-3 font-medium">Condition</th>
                          <th className="pb-3 font-medium">Wind</th>
                          <th className="pb-3 font-medium">Humidity</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--glass-border)]">
                        {historicalData.hourly.slice(0, 8).map((hour, idx) => (
                          <tr key={idx} className="group">
                            <td className="py-3 text-[var(--text-primary)]">{hour.time}</td>
                            <td className="py-3">
                              <span className="font-medium text-[var(--text-primary)]">
                                {formatTemp(hour.temperature, units)}
                              </span>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <span className="text-lg">{getWeatherIcon(hour.weather_code, true)}</span>
                                <span className="text-[var(--text-secondary)] hidden sm:inline">
                                  {hour.weather_descriptions[0]}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 text-[var(--text-secondary)]">
                              {formatWindSpeed(hour.wind_speed, units)}
                            </td>
                            <td className="py-3 text-[var(--text-secondary)]">
                              {hour.humidity}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </GlassContainer>
          ))}
        </div>
      )}
    </div>
  );
}
