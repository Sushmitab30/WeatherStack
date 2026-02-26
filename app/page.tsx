'use client';

import { useState, useCallback, useEffect } from 'react';
import { Cloud, Settings2 } from 'lucide-react';
import { weatherstackAPI } from './lib/weatherstack';
import { 
  CurrentWeatherResponse, 
  ForecastResponse, 
  HistoricalResponse, 
  MarineResponse, 
  LocationsResponse,
  WeatherTab,
  LocationResult
} from './types/weather';
import { GlassContainer } from './components/GlassContainer';
import { SearchBar } from './components/SearchBar';
import { FilterTabs } from './components/FilterTabs';
import { CurrentWeather } from './components/CurrentWeather';
import { ForecastSection } from './components/ForecastSection';
import { HistoricalSection } from './components/HistoricalSection';
import { MarineSection } from './components/MarineSection';
import { LocationsSection } from './components/LocationsSection';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';

export default function Home() {
  // State
  const [activeTab, setActiveTab] = useState<WeatherTab>('current');
  const [searchQuery, setSearchQuery] = useState('');
  const [units, setUnits] = useState<'m' | 's' | 'f'>('m');
  
  // Data states
  const [currentWeather, setCurrentWeather] = useState<CurrentWeatherResponse | null>(null);
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);
  const [historical, setHistorical] = useState<HistoricalResponse | null>(null);
  const [marine, setMarine] = useState<MarineResponse | null>(null);
  const [locations, setLocations] = useState<LocationsResponse | null>(null);
  
  // Loading states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch current weather
  const fetchCurrentWeather = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await weatherstackAPI.getCurrentWeather(query, units);
      setCurrentWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch current weather');
    } finally {
      setLoading(false);
    }
  }, [units]);

  // Fetch forecast
  const fetchForecast = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await weatherstackAPI.getForecast(query, 7, false, units);
      setForecast(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch forecast');
    } finally {
      setLoading(false);
    }
  }, [units]);

  // Fetch historical
  const fetchHistorical = useCallback(async (query: string, date: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await weatherstackAPI.getHistoricalWeather(query, date, false, units);
      setHistorical(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch historical data');
    } finally {
      setLoading(false);
    }
  }, [units]);

  // Fetch marine
  const fetchMarine = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await weatherstackAPI.getMarineWeather(query, units);
      setMarine(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch marine data');
    } finally {
      setLoading(false);
    }
  }, [units]);

  // Fetch locations
  const fetchLocations = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await weatherstackAPI.getLocations(query);
      setLocations(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch locations');
    } finally {
      setLoading(false);
    }
  }, []);

  // Handle search
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    
    switch (activeTab) {
      case 'current':
        fetchCurrentWeather(query);
        break;
      case 'forecast':
        fetchForecast(query);
        break;
      case 'historical':
        // Historical requires a date, so we just set the query for now
        break;
      case 'marine':
        fetchMarine(query);
        break;
      case 'locations':
        fetchLocations(query);
        break;
    }
  }, [activeTab, fetchCurrentWeather, fetchForecast, fetchMarine, fetchLocations]);

  // Handle location selection from locations tab
  const handleLocationSelect = useCallback((location: LocationResult) => {
    const query = `${location.name}, ${location.country}`;
    setSearchQuery(query);
    setActiveTab('current');
    fetchCurrentWeather(query);
  }, [fetchCurrentWeather]);

  // Handle historical date fetch
  const handleHistoricalFetch = useCallback((date: string) => {
    if (searchQuery) {
      fetchHistorical(searchQuery, date);
    }
  }, [searchQuery, fetchHistorical]);

  // Fetch data when tab changes if we have a search query
  useEffect(() => {
    if (searchQuery) {
      handleSearch(searchQuery);
    }
  }, [activeTab]); // eslint-disable-line react-hooks/exhaustive-deps

  // Initial load with a default city
  useEffect(() => {
    fetchCurrentWeather('London');
    setSearchQuery('London');
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Render content based on active tab
  const renderContent = () => {
    if (loading) {
      return <LoadingState />;
    }

    if (error) {
      return <ErrorState message={error} onRetry={() => handleSearch(searchQuery)} />;
    }

    switch (activeTab) {
      case 'current':
        return currentWeather ? (
          <CurrentWeather data={currentWeather} units={units} />
        ) : (
          <GlassContainer className="text-center py-16">
            <Cloud className="h-16 w-16 mx-auto mb-4 text-[var(--text-muted)]" />
            <p className="text-[var(--text-muted)]">Search for a location to view current weather</p>
          </GlassContainer>
        );

      case 'forecast':
        return forecast ? (
          <ForecastSection data={forecast} units={units} />
        ) : (
          <GlassContainer className="text-center py-16">
            <Cloud className="h-16 w-16 mx-auto mb-4 text-[var(--text-muted)]" />
            <p className="text-[var(--text-muted)]">Search for a location to view forecast</p>
          </GlassContainer>
        );

      case 'historical':
        return (
          <HistoricalSection 
            data={historical || undefined}
            onFetchHistorical={handleHistoricalFetch}
            loading={loading}
            units={units}
          />
        );

      case 'marine':
        return marine ? (
          <MarineSection data={marine} units={units} />
        ) : (
          <GlassContainer className="text-center py-16">
            <Cloud className="h-16 w-16 mx-auto mb-4 text-[var(--text-muted)]" />
            <p className="text-[var(--text-muted)]">Search for a coastal location to view marine weather</p>
          </GlassContainer>
        );

      case 'locations':
        return (
          <LocationsSection 
            data={locations || undefined}
            onSelectLocation={handleLocationSelect}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-blue)]">
                <Cloud className="h-8 w-8 text-[#0f172a]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text">WeatherStack</h1>
                <p className="text-sm text-[var(--text-muted)]">
                  Professional Weather Intelligence Platform
                </p>
              </div>
            </div>

            {/* Units Toggle */}
            <div className="flex items-center gap-2">
              <Settings2 className="h-4 w-4 text-[var(--text-muted)]" />
              <span className="text-sm text-[var(--text-muted)]">Units:</span>
              <div className="flex bg-[var(--glass-bg-secondary)] rounded-lg p-1">
                {(['m', 's', 'f'] as const).map((u) => (
                  <button
                    key={u}
                    onClick={() => setUnits(u)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                      units === u
                        ? 'bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)] text-[#0f172a]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {u === 'm' ? 'Metric' : u === 's' ? 'Scientific' : 'Imperial'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Search Section */}
        <section className="mb-6">
          <SearchBar 
            onSearch={handleSearch}
            loading={loading}
          />
        </section>

        {/* Filter Tabs */}
        <section className="mb-8">
          <FilterTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </section>

        {/* Content */}
        <main>
          {renderContent()}
        </main>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-[var(--glass-border)]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2">
              <Cloud className="h-5 w-5 text-[var(--accent-cyan)]" />
              <span className="text-[var(--text-secondary)]">Powered by Weatherstack API</span>
            </div>
            <div className="flex gap-6 text-sm text-[var(--text-muted)]">
              <span>Current Weather</span>
              <span>Forecast</span>
              <span>Historical</span>
              <span>Marine</span>
              <span>Locations</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-[var(--text-muted)] text-center md:text-left">
            Data provided by Weatherstack. For accurate and up-to-date weather information.
          </p>
        </footer>
      </div>
    </div>
  );
}
