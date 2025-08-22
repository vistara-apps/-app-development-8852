import React from 'react';
import { cn } from '../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'px-lg py-md rounded-md font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
        variant === 'primary' && 'bg-primary text-white hover:opacity-90 shadow-focus',
        variant === 'secondary' && 'bg-surface text-text hover:bg-opacity-80',
        variant === 'outline' && 'border border-primary text-primary hover:bg-primary hover:text-white',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}