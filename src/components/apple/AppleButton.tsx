import React from 'react';
import Link from 'next/link';

interface AppleButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'glass' | 'dark-primary' | 'dark-secondary';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  href?: string;
  onClick?: (e?: React.MouseEvent) => void;
  className?: string;
  disabled?: boolean;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
}

const AppleButton: React.FC<AppleButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  href,
  onClick,
  className = '',
  disabled = false,
  target,
  type = 'button',
}) => {
  const baseClasses =
    'inline-flex items-center justify-center rounded-apple font-medium whitespace-nowrap shrink-0 transition-all duration-apple ease-apple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2';

  // Horizontal padding ~ 2x vertical padding
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs gap-1.5 min-h-[36px]',
    md: 'px-6 py-3 text-sm gap-2 min-h-[44px]',
    lg: 'px-7 py-3.5 text-sm font-semibold gap-2 min-h-[48px]',
  };

  const variantClasses = {
    primary:
      'bg-primary text-white hover:bg-primary-hover active:scale-[0.99] shadow-sm',
    secondary:
      'bg-white text-ink border border-hairline hover:bg-surface hover:border-neutral-300',
    tertiary:
      'text-primary hover:text-primary-hover hover:bg-primary-50/70',
    glass:
      'bg-white/10 text-white border border-white/20 backdrop-blur-md hover:bg-white/15',
    'dark-primary':
      'bg-primary-500 text-obsidian font-semibold hover:bg-primary-400 active:scale-[0.99]',
    'dark-secondary':
      'bg-white/10 text-white border border-white/15 hover:bg-white/15',
  };

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer';

  const combinedClasses = [
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    disabledClasses,
    className,
  ].join(' ');

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto:') || target === '_blank';
    if (isExternal) {
      return (
        <a
          href={href}
          className={combinedClasses}
          onClick={onClick}
          aria-disabled={disabled}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClasses} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses} disabled={disabled}>
      {children}
    </button>
  );
};

export default AppleButton;
export type { AppleButtonProps };
