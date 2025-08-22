import React from 'react';
import { cn } from '../utils/cn';

interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  variant?: 'default' | 'textarea';
  label?: string;
}

export function InputText({ variant = 'default', label, className, ...props }: InputTextProps) {
  const Component = variant === 'textarea' ? 'textarea' : 'input';
  
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      <Component
        className={cn(
          'w-full bg-bg border border-surface rounded-md px-md py-sm text-text placeholder-zinc-400',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          variant === 'textarea' && 'min-h-[100px] resize-vertical',
          className
        )}
        {...(props as any)}
      />
    </div>
  );
}