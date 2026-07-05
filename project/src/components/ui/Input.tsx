import React, { forwardRef } from 'react';
import { cn } from '@/utils/helpers';

interface InputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'default' | 'filled';
  className?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPaste?: (e: React.ClipboardEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  rows?: number;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, variant = 'default', className, ...props }, ref) => {
    const inputClassName = cn(
      'w-full rounded-xl border transition-all duration-200',
      variant === 'default'
        ? 'bg-white dark:bg-secondary-900 border-secondary-300 dark:border-secondary-600'
        : 'bg-secondary-100 dark:bg-secondary-800 border-transparent',
      'text-secondary-900 dark:text-white placeholder:text-secondary-400',
      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
      error && 'border-red-500 focus:ring-red-500',
      leftIcon ? 'pl-10' : '',
      rightIcon ? 'pr-10' : '',
      'px-4 py-2.5 text-sm',
      className
    );

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400">
              {leftIcon}
            </div>
          )}
          <input ref={ref} className={inputClassName} {...props} />
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-400">
              {rightIcon}
            </div>
          )}
        </div>
        {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
        {helperText && !error && (
          <p className="mt-1.5 text-sm text-secondary-500 dark:text-secondary-400">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

interface TextareaProps {
  label?: string;
  error?: string;
  helperText?: string;
  className?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onPaste?: (e: React.ClipboardEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  required?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className, ...props }, ref) => {
    const textareaClassName = cn(
      'w-full rounded-xl border border-secondary-300 dark:border-secondary-600',
      'bg-white dark:bg-secondary-900',
      'text-secondary-900 dark:text-white placeholder:text-secondary-400',
      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
      error && 'border-red-500 focus:ring-red-500',
      'px-4 py-3 text-sm min-h-[120px] resize-none',
      className
    );

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1.5">
            {label}
          </label>
        )}
        <textarea ref={ref} className={textareaClassName} {...props} />
        {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
        {helperText && !error && (
          <p className="mt-1.5 text-sm text-secondary-500 dark:text-secondary-400">{helperText}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
