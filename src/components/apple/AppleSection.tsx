import React from 'react';

interface AppleSectionProps {
  children: React.ReactNode;
  className?: string;
  background?: 'default' | 'primary' | 'secondary' | 'obsidian';
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  id?: string;
}

const AppleSection: React.FC<AppleSectionProps> = ({
  children,
  className = '',
  background = 'default',
  padding = 'lg',
  fullWidth = false,
  id,
}) => {
  const bgClasses = {
    default: 'bg-canvas text-ink',
    primary: 'bg-canvas text-ink',
    secondary: 'bg-surface text-ink border-y border-hairline',
    obsidian: 'bg-surface text-ink border-y border-hairline',
  };

  const paddingClasses = {
    none: '',
    xs: 'py-8',
    sm: 'py-12 md:py-16',
    md: 'py-16 md:py-24',
    lg: 'py-20 md:py-28',
    xl: 'py-24 md:py-32',
  };

  const containerClass = fullWidth ? '' : 'container-apple';

  return (
    <section id={id} className={`${paddingClasses[padding]} ${bgClasses[background]}`}>
      <div className={`${containerClass} ${className}`}>{children}</div>
    </section>
  );
};

export default AppleSection;
export type { AppleSectionProps };
