import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const paddingSizes = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  glass = false,
  padding = 'lg',
  onClick,
}) => {
  const Component = hover || onClick ? motion.div : 'div';

  return (
    <Component
      className={cn(
        'rounded-2xl',
        paddingSizes[padding],
        glass
          ? 'bg-white/60 dark:bg-secondary-800/50 backdrop-blur-xl border border-white/30 dark:border-secondary-700/40'
          : 'bg-white/80 dark:bg-secondary-800/60 border border-secondary-200/50 dark:border-secondary-700/40',
        'shadow-premium',
        hover && 'transition-all duration-300 hover:shadow-premium-lg cursor-pointer',
        className
      )}
      onClick={onClick}
      {...(hover || onClick
        ? {
            whileHover: { y: -4 },
            transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
          }
        : {})}
    >
      {children}
    </Component>
  );
};

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({ children, className }) => (
  <div className={cn('mb-4', className)}>{children}</div>
);

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const CardTitle: React.FC<CardTitleProps> = ({ children, className }) => (
  <h3 className={cn('text-lg font-semibold text-secondary-900 dark:text-white tracking-tight', className)}>
    {children}
  </h3>
);

interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const CardDescription: React.FC<CardDescriptionProps> = ({ children, className }) => (
  <p className={cn('text-sm text-secondary-500 dark:text-secondary-400 mt-1', className)}>
    {children}
  </p>
);

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContent: React.FC<CardContentProps> = ({ children, className }) => (
  <div className={cn('', className)}>{children}</div>
);

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({ children, className }) => (
  <div className={cn('mt-4 pt-4 border-t border-secondary-200/50 dark:border-secondary-700/50', className)}>
    {children}
  </div>
);
