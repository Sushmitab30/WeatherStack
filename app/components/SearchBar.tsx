'use client';

import { useState, useCallback, useEffect } from 'react';
import { Search, MapPin, X, Loader2 } from 'lucide-react';
import { weatherstackAPI } from '../lib/weatherstack';
import { LocationResult } from '../types/weather';
import { GlassContainer } from './GlassContainer';

interface SearchBarProps {
  onSearch: (query: string) => void;
  loading?: boolean;
  placeholder?: string;
}

export function SearchBar({
  onSearch,
  loading = false,
  placeholder = 'Search for a city, region, or coordinates...',
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<LocationResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [fetchingSuggestions, setFetchingSuggestions] = useState(false);

  const fetchSuggestions = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    setFetchingSuggestions(true);
    try {
      const response = await weatherstackAPI.getLocations(searchQuery);
      setSuggestions(response.results || []);
    } catch {
      setSuggestions([]);
    } finally {
      setFetchingSuggestions(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (query.length >= 2) {
        fetchSuggestions(query);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, fetchSuggestions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (location: LocationResult) => {
    const locationQuery = `${location.name}, ${location.country}`;
    setQuery(locationQuery);
    onSearch(locationQuery);
    setShowSuggestions(false);
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 h-5 w-5 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder={placeholder}
            className="w-full pl-12 pr-24 py-4 text-base"
            disabled={loading}
          />
          <div className="absolute right-3 flex items-center gap-2">
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                className="p-2 rounded-full hover:bg-[var(--glass-bg-tertiary)] transition-colors"
              >
                <X className="h-4 w-4 text-[var(--text-muted)]" />
              </button>
            )}
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)] text-[#0f172a] font-semibold text-sm disabled:opacity-50 hover:opacity-90 transition-opacity"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 spinner" />
              ) : (
                'Search'
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && (suggestions.length > 0 || fetchingSuggestions) && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50">
          <GlassContainer variant="default" padding="sm" radius="lg">
            {fetchingSuggestions ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="h-5 w-5 spinner text-[var(--accent-cyan)]" />
              </div>
            ) : (
              <ul className="space-y-1 max-h-64 overflow-y-auto">
                {suggestions.map((location, index) => (
                  <li
                    key={`${location.name}-${location.lat}-${location.lon}-${index}`}
                    onClick={() => handleSuggestionClick(location)}
                    className="location-item flex items-center gap-3"
                  >
                    <MapPin className="h-4 w-4 text-[var(--accent-cyan)] flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[var(--text-primary)] truncate">
                        {location.name}
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        {location.region && `${location.region}, `}{location.country}
                      </p>
                    </div>
                    <span className="text-xs text-[var(--text-muted)] font-mono">
                      {parseFloat(location.lat).toFixed(2)}, {parseFloat(location.lon).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </GlassContainer>
        </div>
      )}

      {/* Click outside to close suggestions */}
      {showSuggestions && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowSuggestions(false)}
        />
      )}
    </div>
  );
}
