import React from 'react';

interface AppleTypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'xl' | 'lg' | 'base' | 'sm' | 'xs';
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
  color?: 'foreground' | 'primary' | 'neutral' | 'white' | 'muted-light';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
  as?: keyof JSX.IntrinsicElements;
}

const AppleTypography: React.FC<AppleTypographyProps> = ({
  variant = 'base',
  children,
  className = '',
  gradient = false,
  color = 'foreground',
  weight,
  as,
}) => {
  const defaultTagMap: Record<string, keyof JSX.IntrinsicElements> = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    h6: 'h6',
  };
  const Component = as || defaultTagMap[variant] || 'p';

  const variantClasses = {
    h1: 'text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-balance',
    h2: 'text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-balance',
    h3: 'text-2xl md:text-3xl font-semibold tracking-tight leading-snug',
    h4: 'text-xl md:text-2xl font-semibold tracking-tight leading-snug',
    h5: 'text-lg md:text-xl font-medium leading-snug',
    h6: 'text-base md:text-lg font-medium leading-snug',
    xl: 'text-lg md:text-xl leading-relaxed',
    lg: 'text-base md:text-lg leading-relaxed',
    base: 'text-[15px] md:text-base leading-relaxed',
    sm: 'text-sm leading-relaxed',
    xs: 'text-xs leading-normal',
  };

  const weightClasses = weight
    ? {
        light: 'font-light',
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
      }[weight]
    : '';

  const colorClasses = {
    foreground: 'text-ink',
    primary: 'text-primary',
    neutral: 'text-ink-muted',
    white: 'text-white',
    'muted-light': 'text-neutral-300',
  };

  const gradientClasses = gradient ? 'text-gradient' : '';

  const combinedClasses = [
    variantClasses[variant],
    weightClasses,
    gradient ? '' : colorClasses[color],
    gradientClasses,
    'font-sans',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return React.createElement(Component, { className: combinedClasses }, children);
};

export default AppleTypography;
export type { AppleTypographyProps };
