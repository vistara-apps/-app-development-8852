import React from 'react';
import { cn } from '../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated';
}

export function Card({ children, className, variant = 'default' }: CardProps) {
  return (
    <div className={cn(
      'bg-surface rounded-lg p-lg',
      variant === 'default' && 'shadow-card',
      variant === 'elevated' && 'shadow-card border border-primary/20',
      className
    )}>
      {children}
    </div>
  );
}