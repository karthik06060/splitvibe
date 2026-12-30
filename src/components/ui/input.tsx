import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'bg-sv-elevated border border-sv-elevated text-sv-text placeholder:text-sv-text-secondary rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sv-violet transition-all',
        className
      )}
      {...props}
    />
  )
);

Input.displayName = 'Input';
