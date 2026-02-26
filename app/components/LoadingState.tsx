'use client';

import { Loader2, Cloud } from 'lucide-react';
import { GlassContainer } from './GlassContainer';

interface LoadingStateProps {
  message?: string;
  subMessage?: string;
}

export function LoadingState({ 
  message = 'Loading weather data...',
  subMessage = 'Fetching the latest information'
}: LoadingStateProps) {
  return (
    <GlassContainer className="flex flex-col items-center justify-center py-16 px-8">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)] rounded-full blur-xl opacity-30 animate-pulse" />
        <div className="relative p-6 rounded-full bg-gradient-to-br from-[var(--glass-bg-secondary)] to-[var(--glass-bg-tertiary)] border border-[var(--glass-border)]">
          <Cloud className="h-12 w-12 text-[var(--accent-cyan)]" />
        </div>
        <div className="absolute -bottom-1 -right-1">
          <Loader2 className="h-6 w-6 text-[var(--accent-blue)] spinner" />
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
        {message}
      </h3>
      <p className="text-[var(--text-muted)] text-center max-w-md">
        {subMessage}
      </p>

      {/* Loading Skeleton */}
      <div className="w-full max-w-md mt-8 space-y-3">
        <div className="h-4 bg-[var(--glass-bg-tertiary)] rounded-lg animate-pulse" />
        <div className="h-4 bg-[var(--glass-bg-tertiary)] rounded-lg animate-pulse w-3/4 mx-auto" />
        <div className="h-4 bg-[var(--glass-bg-tertiary)] rounded-lg animate-pulse w-1/2 mx-auto" />
      </div>
    </GlassContainer>
  );
}
