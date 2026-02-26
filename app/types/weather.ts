// Weatherstack API Response Types

export interface CurrentWeatherRequest {
  query: string;
  units?: 'm' | 's' | 'f';
  language?: string;
  callback?: string;
}

export interface ForecastRequest {
  query: string;
  forecast_days?: number;
  hourly?: 0 | 1;
  units?: 'm' | 's' | 'f';
  language?: string;
}

export interface HistoricalRequest {
  query: string;
  historical_date: string;
  hourly?: 0 | 1;
  units?: 'm' | 's' | 'f';
  language?: string;
}

export interface MarineRequest {
  query: string;
  units?: 'm' | 's' | 'f';
  language?: string;
}

export interface LocationRequest {
  query: string;
}

// Location Data
export interface Location {
  name: string;
  country: string;
  region: string;
  lat: string;
  lon: string;
  timezone_id: string;
  localtime: string;
  localtime_epoch: number;
  utc_offset: string;
}

// Current Weather
export interface CurrentWeather {
  observation_time: string;
  temperature: number;
  weather_code: number;
  weather_icons: string[];
  weather_descriptions: string[];
  wind_speed: number;
  wind_degree: number;
  wind_dir: string;
  pressure: number;
  precip: number;
  humidity: number;
  cloudcover: number;
  feelslike: number;
  uv_index: number;
  visibility: number;
  is_day: string;
}

// Forecast
export interface ForecastDay {
  date: string;
  date_epoch: number;
  astro: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: number;
  };
  mintemp: number;
  maxtemp: number;
  avgtemp: number;
  totalsnow: number;
  sunhour: number;
  uv_index: number;
  hourly?: HourlyWeather[];
}

export interface HourlyWeather {
  time: string;
  temperature: number;
  wind_speed: number;
  wind_degree: number;
  wind_dir: string;
  weather_code: number;
  weather_icons: string[];
  weather_descriptions: string[];
  precip: number;
  humidity: number;
  visibility: number;
  pressure: number;
  cloudcover: number;
  heatindex: number;
  dewpoint: number;
  windchill: number;
  windgust: number;
  feelslike: number;
  chanceofrain: number;
  chanceofremdry: number;
  chanceofwindy: number;
  chanceofovercast: number;
  chanceofsunshine: number;
  chanceoffrost: number;
  chanceofhightemp: number;
  chanceoffog: number;
  chanceofsnow: number;
  chanceofthunder: number;
  uv_index: number;
}

// Historical
export interface HistoricalWeather {
  date: string;
  date_epoch: number;
  astro: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: number;
  };
  mintemp: number;
  maxtemp: number;
  avgtemp: number;
  totalsnow: number;
  sunhour: number;
  uv_index: number;
  hourly?: HourlyWeather[];
}

// Marine
export interface MarineWeather {
  observation_time: string;
  temperature: number;
  weather_code: number;
  weather_icons: string[];
  weather_descriptions: string[];
  wind_speed: number;
  wind_degree: number;
  wind_dir: string;
  pressure: number;
  precip: number;
  humidity: number;
  cloudcover: number;
  feelslike: number;
  uv_index: number;
  visibility: number;
  is_day: string;
  water_temperature: number;
  wave_height: number;
  wave_direction: string;
  wave_period: number;
  swell_height: number;
  swell_direction: string;
  swell_period: number;
}

// Location Autocomplete
export interface LocationResult {
  name: string;
  country: string;
  region: string;
  lat: string;
  lon: string;
}

// API Responses
export interface CurrentWeatherResponse {
  request: {
    type: string;
    query: string;
    language: string;
    unit: string;
  };
  location: Location;
  current: CurrentWeather;
}

export interface ForecastResponse {
  request: {
    type: string;
    query: string;
    language: string;
    unit: string;
  };
  location: Location;
  current: CurrentWeather;
  forecast: {
    [date: string]: ForecastDay;
  };
}

export interface HistoricalResponse {
  request: {
    type: string;
    query: string;
    language: string;
    unit: string;
  };
  location: Location;
  historical: {
    [date: string]: HistoricalWeather;
  };
}

export interface MarineResponse {
  request: {
    type: string;
    query: string;
    language: string;
    unit: string;
  };
  location: Location;
  current: MarineWeather;
}

export interface LocationsResponse {
  request: {
    type: string;
    query: string;
    language: string;
    unit: string;
  };
  results: LocationResult[];
}

export interface WeatherstackError {
  success: false;
  error: {
    code: number;
    type: string;
    info: string;
  };
}

// App-specific types
export type WeatherTab = 'current' | 'forecast' | 'historical' | 'marine' | 'locations';

export interface WeatherState {
  current: CurrentWeatherResponse | null;
  forecast: ForecastResponse | null;
  historical: HistoricalResponse | null;
  marine: MarineResponse | null;
  locations: LocationsResponse | null;
  loading: boolean;
  error: string | null;
  activeTab: WeatherTab;
  searchQuery: string;
}
