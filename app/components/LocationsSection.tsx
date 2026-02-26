'use client';

import { useState } from 'react';
import { 
  MapPin, 
  Search, 
  Globe, 
  Compass,
  Building2,
  Navigation,
  Star,
  Clock,
  Check
} from 'lucide-react';
import { LocationsResponse, LocationResult } from '../types/weather';
import { GlassContainer } from './GlassContainer';
import { weatherstackAPI } from '../lib/weatherstack';

interface LocationsSectionProps {
  data?: LocationsResponse;
  onSelectLocation: (location: LocationResult) => void;
}

// Popular cities for quick access
const popularLocations = [
  { name: 'London', country: 'United Kingdom', region: 'City of London, Greater London', lat: '51.52', lon: '-0.11' },
  { name: 'New York', country: 'United States of America', region: 'New York', lat: '40.71', lon: '-74.01' },
  { name: 'Tokyo', country: 'Japan', region: 'Tokyo', lat: '35.69', lon: '139.69' },
  { name: 'Paris', country: 'France', region: 'Île-de-France', lat: '48.87', lon: '2.33' },
  { name: 'Sydney', country: 'Australia', region: 'New South Wales', lat: '-33.87', lon: '151.21' },
  { name: 'Dubai', country: 'United Arab Emirates', region: 'Dubai', lat: '25.26', lon: '55.30' },
  { name: 'Singapore', country: 'Singapore', region: 'Singapore', lat: '1.29', lon: '103.85' },
  { name: 'Mumbai', country: 'India', region: 'Maharashtra', lat: '19.07', lon: '72.88' },
];

export function LocationsSection({ data, onSelectLocation }: LocationsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<LocationResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setHasSearched(true);
    try {
      const response = await weatherstackAPI.getLocations(searchQuery);
      setSearchResults(response.results || []);
    } catch {
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <GlassContainer>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--accent-emerald)]/20 to-[var(--accent-cyan)]/20">
            <Globe className="h-5 w-5 text-[var(--accent-emerald)]" />
          </div>
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">Location Search</h3>
            <p className="text-sm text-[var(--text-muted)]">
              Find weather for any city, region, or coordinates
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search for a city, town, or region..."
              className="w-full pl-12"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={!searchQuery.trim() || loading}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-cyan)] text-[#0f172a] font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-[#0f172a]/30 border-t-[#0f172a] rounded-full spinner" />
            ) : (
              <>
                <Search className="h-4 w-4" />
                Search
              </>
            )}
          </button>
        </div>
      </GlassContainer>

      {/* Search Results */}
      {hasSearched && (
        <GlassContainer>
          <h4 className="font-medium text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <Compass className="h-4 w-4 text-[var(--accent-cyan)]" />
            Search Results
          </h4>
          
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchResults.map((location, index) => (
                <LocationCard 
                  key={`${location.name}-${index}`} 
                  location={location} 
                  onSelect={onSelectLocation}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <MapPin className="h-12 w-12 mx-auto mb-3 text-[var(--text-muted)]" />
              <p className="text-[var(--text-muted)]">No locations found</p>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                Try searching for a different city or region
              </p>
            </div>
          )}
        </GlassContainer>
      )}

      {/* Popular Locations */}
      <GlassContainer>
        <h4 className="font-medium text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <Star className="h-4 w-4 text-[var(--accent-amber)]" />
          Popular Locations
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {popularLocations.map((location, index) => (
            <button
              key={`${location.name}-${index}`}
              onClick={() => onSelectLocation(location)}
              className="location-item text-left"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[var(--glass-bg-tertiary)]">
                  <Building2 className="h-4 w-4 text-[var(--accent-cyan)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[var(--text-primary)] truncate">
                    {location.name}
                  </p>
                  <p className="text-sm text-[var(--text-muted)] truncate">
                    {location.country}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Navigation className="h-3 w-3 text-[var(--text-muted)]" />
                    <span className="text-xs text-[var(--text-muted)] font-mono">
                      {parseFloat(location.lat).toFixed(2)}, {parseFloat(location.lon).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </GlassContainer>

      {/* Current Location Info */}
      {data && data.results && data.results.length > 0 && (
        <GlassContainer variant="light">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-[var(--accent-cyan)]/10">
              <Check className="h-5 w-5 text-[var(--accent-cyan)]" />
            </div>
            <div>
              <h4 className="font-medium text-[var(--text-primary)]">Current Selection</h4>
              <p className="text-sm text-[var(--text-muted)]">
                Weather data available for this location
              </p>
            </div>
          </div>
          
          <div className="space-y-3">
            {data.results.slice(0, 3).map((location, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 rounded-xl bg-[var(--glass-bg-secondary)]"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[var(--accent-cyan)]" />
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">{location.name}</p>
                    <p className="text-sm text-[var(--text-muted)]">
                      {location.region && `${location.region}, `}{location.country}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onSelectLocation(location)}
                  className="px-4 py-2 rounded-lg bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)] text-sm font-medium hover:bg-[var(--accent-cyan)]/20 transition-colors"
                >
                  View Weather
                </button>
              </div>
            ))}
          </div>
        </GlassContainer>
      )}

      {/* Tips */}
      <GlassContainer variant="subtle">
        <div className="flex items-start gap-3">
          <Clock className="h-5 w-5 text-[var(--text-muted)] mt-0.5" />
          <div>
            <h5 className="font-medium text-[var(--text-primary)] mb-1">Search Tips</h5>
            <ul className="text-sm text-[var(--text-muted)] space-y-1">
              <li>• Enter city names like &quot;London&quot; or &quot;New York&quot;</li>
              <li>• Use coordinates like &quot;40.7128,-74.0060&quot;</li>
              <li>• Search by region like &quot;California&quot; or &quot;Bavaria&quot;</li>
              <li>• Try airport codes like &quot;JFK&quot; or &quot;LHR&quot;</li>
            </ul>
          </div>
        </div>
      </GlassContainer>
    </div>
  );
}

interface LocationCardProps {
  location: LocationResult;
  onSelect: (location: LocationResult) => void;
  index: number;
}

function LocationCard({ location, onSelect, index }: LocationCardProps) {
  return (
    <button
      onClick={() => onSelect(location)}
      className="location-item text-left group"
    >
      <div className="flex items-start gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent-cyan)]/20 to-[var(--accent-blue)]/20 text-[var(--accent-cyan)] font-semibold text-sm">
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
            {location.name}
          </p>
          <p className="text-sm text-[var(--text-muted)]">
            {location.region && `${location.region}, `}{location.country}
          </p>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-[var(--text-muted)] font-mono">
              {parseFloat(location.lat).toFixed(4)}°
            </span>
            <span className="text-xs text-[var(--text-muted)] font-mono">
              {parseFloat(location.lon).toFixed(4)}°
            </span>
          </div>
        </div>
        <MapPin className="h-4 w-4 text-[var(--accent-cyan)] opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </button>
  );
}
