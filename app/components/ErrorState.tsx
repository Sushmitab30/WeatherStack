'use client';

import { AlertCircle, RefreshCw, CloudOff } from 'lucide-react';
import { GlassContainer } from './GlassContainer';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <GlassContainer className="flex flex-col items-center justify-center py-16 px-8">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-[var(--accent-rose)] rounded-full blur-xl opacity-20" />
        <div className="relative p-6 rounded-full bg-gradient-to-br from-[var(--glass-bg-secondary)] to-[var(--glass-bg-tertiary)] border border-[var(--accent-rose)]/30">
          <CloudOff className="h-12 w-12 text-[var(--accent-rose)]" />
        </div>
        <div className="absolute -top-1 -right-1 p-1.5 rounded-full bg-[var(--accent-rose)]/20 border border-[var(--accent-rose)]/30">
          <AlertCircle className="h-4 w-4 text-[var(--accent-rose)]" />
        </div>
      </div>

      <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
        Unable to Load Weather Data
      </h3>
      <p className="text-[var(--text-muted)] text-center max-w-md mb-6">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)] text-[#0f172a] font-semibold hover:opacity-90 transition-opacity"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
      )}

      <div className="mt-6 text-xs text-[var(--text-muted)] text-center">
        <p>Common issues:</p>
        <ul className="mt-2 space-y-1">
          <li>• Invalid API key configuration</li>
          <li>• Network connectivity issues</li>
          <li>• Rate limit exceeded</li>
          <li>• Location not found</li>
        </ul>
      </div>
    </GlassContainer>
  );
}
