'use client';

import { cn } from '../lib/utils';
import { ReactNode } from 'react';

interface GlassContainerProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'light' | 'subtle';
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export function GlassContainer({
  children,
  className,
  variant = 'default',
  hover = false,
  padding = 'md',
  radius = 'xl',
}: GlassContainerProps) {
  const variantClasses = {
    default: 'glass',
    light: 'glass-light',
    subtle: 'glass-subtle',
  };

  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const radiusClasses = {
    none: 'rounded-none',
    sm: 'rounded-lg',
    md: 'rounded-xl',
    lg: 'rounded-2xl',
    xl: 'rounded-3xl',
  };

  return (
    <div
      className={cn(
        variantClasses[variant],
        paddingClasses[padding],
        radiusClasses[radius],
        hover && 'glass-hover',
        className
      )}
    >
      {children}
    </div>
  );
}
