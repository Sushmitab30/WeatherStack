'use client';

import { 
  Cloud, 
  CalendarDays, 
  History, 
  Waves, 
  MapPin,
  type LucideIcon 
} from 'lucide-react';
import { WeatherTab } from '../types/weather';

interface Tab {
  id: WeatherTab;
  label: string;
  icon: LucideIcon;
  description: string;
}

const tabs: Tab[] = [
  {
    id: 'current',
    label: 'Current',
    icon: Cloud,
    description: 'Real-time weather conditions',
  },
  {
    id: 'forecast',
    label: 'Forecast',
    icon: CalendarDays,
    description: 'Up to 14-day weather forecast',
  },
  {
    id: 'historical',
    label: 'Historical',
    icon: History,
    description: 'Past weather data',
  },
  {
    id: 'marine',
    label: 'Marine',
    icon: Waves,
    description: 'Marine and ocean conditions',
  },
  {
    id: 'locations',
    label: 'Locations',
    icon: MapPin,
    description: 'Search and browse locations',
  },
];

interface FilterTabsProps {
  activeTab: WeatherTab;
  onTabChange: (tab: WeatherTab) => void;
}

export function FilterTabs({ activeTab, onTabChange }: FilterTabsProps) {
  return (
    <div className="w-full">
      {/* Desktop Tabs */}
      <div className="hidden md:flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                relative flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm
                transition-all duration-300 ease-out
                ${isActive 
                  ? 'tab-active' 
                  : 'tab-inactive'
                }
              `}
              title={tab.description}
            >
              <Icon className={`h-4 w-4 ${isActive ? 'text-[#0f172a]' : 'text-[var(--accent-cyan)]'}`} />
              <span>{tab.label}</span>
              {isActive && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#0f172a]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Mobile Dropdown */}
      <div className="md:hidden">
        <select
          value={activeTab}
          onChange={(e) => onTabChange(e.target.value as WeatherTab)}
          className="w-full"
        >
          {tabs.map((tab) => (
            <option key={tab.id} value={tab.id}>
              {tab.label} - {tab.description}
            </option>
          ))}
        </select>
      </div>

      {/* Active Tab Description */}
      <div className="mt-3 text-sm text-[var(--text-muted)]">
        {tabs.find(t => t.id === activeTab)?.description}
      </div>
    </div>
  );
}
