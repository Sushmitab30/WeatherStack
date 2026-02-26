import {
  CurrentWeatherResponse,
  ForecastResponse,
  HistoricalResponse,
  MarineResponse,
  LocationsResponse,
  WeatherstackError,
} from '../types/weather';

const BASE_URL = 'http://api.weatherstack.com';
const API_KEY = process.env.NEXT_PUBLIC_WEATHERSTACK_API_KEY || 'key';

class WeatherstackAPI {
  private async fetch<T>(endpoint: string, params: Record<string, string | number>): Promise<T> {
    const queryParams = new URLSearchParams({
      access_key: API_KEY,
      ...params,
    });

    const url = `${BASE_URL}/${endpoint}?${queryParams.toString()}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();

      if ('error' in data) {
        throw new Error((data as WeatherstackError).error.info);
      }

      return data as T;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch weather data');
    }
  }

  // Get current weather for a location
  async getCurrentWeather(
    query: string,
    units: 'm' | 's' | 'f' = 'm'
  ): Promise<CurrentWeatherResponse> {
    return this.fetch<CurrentWeatherResponse>('current', {
      query,
      units,
    });
  }

  // Get weather forecast
  async getForecast(
    query: string,
    forecastDays: number = 7,
    hourly: boolean = false,
    units: 'm' | 's' | 'f' = 'm'
  ): Promise<ForecastResponse> {
    return this.fetch<ForecastResponse>('forecast', {
      query,
      forecast_days: forecastDays,
      hourly: hourly ? 1 : 0,
      units,
    });
  }

  // Get historical weather data
  async getHistoricalWeather(
    query: string,
    historicalDate: string,
    hourly: boolean = false,
    units: 'm' | 's' | 'f' = 'm'
  ): Promise<HistoricalResponse> {
    return this.fetch<HistoricalResponse>('historical', {
      query,
      historical_date: historicalDate,
      hourly: hourly ? 1 : 0,
      units,
    });
  }

  // Get marine weather
  async getMarineWeather(
    query: string,
    units: 'm' | 's' | 'f' = 'm'
  ): Promise<MarineResponse> {
    return this.fetch<MarineResponse>('marine', {
      query,
      units,
    });
  }

  // Get location autocomplete
  async getLocations(query: string): Promise<LocationsResponse> {
    return this.fetch<LocationsResponse>('autocomplete', {
      query,
    });
  }
}

export const weatherstackAPI = new WeatherstackAPI();
