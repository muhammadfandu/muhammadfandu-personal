import React, { useState } from 'react';
import Image, { StaticImageData } from 'next/image';

interface AppleCardProps {
  image?: string | StaticImageData;
  title: string;
  description: string;
  kicker?: string;
  meta?: string;
  footer?: React.ReactNode;
  onClick?: () => void;
  featured?: boolean;
  visualAccent?: 'teal' | 'slate' | 'amber';
  className?: string;
}

export const ArtworkFallback: React.FC<{ title: string; accent?: 'teal' | 'slate' | 'amber' }> = ({
  title,
  accent = 'teal',
}) => {
  const gradientMap = {
    teal: 'from-[#F0FDFA] via-[#F5F5F7] to-[#CCFBF1]/70 dark:from-[#102624] dark:via-[#141418] dark:to-[#0F2F2B]',
    slate: 'from-[#F5F5F7] via-[#FAFAFC] to-[#E5E5EA]/80 dark:from-[#16161B] dark:via-[#141418] dark:to-[#1F1F26]',
    amber: 'from-[#FAFAFC] via-[#F5F5F7] to-[#E6F4F1] dark:from-[#15181C] dark:via-[#141418] dark:to-[#132624]',
  };

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${gradientMap[accent]} flex flex-col justify-between p-6 select-none`}
    >
      <div className="flex items-center justify-between">
        <span className="w-8 h-8 rounded-lg bg-surface-elevated border border-hairline flex items-center justify-center text-primary">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h10M4 18h14" />
          </svg>
        </span>
        <span className="font-mono text-[11px] text-ink-muted tracking-wider">STUDIO ARCHIVE</span>
      </div>
      <div>
        <div className="w-10 h-[1.5px] bg-primary/50 mb-3" />
        <p className="font-serif text-lg text-ink leading-snug line-clamp-2">{title}</p>
      </div>
    </div>
  );
};

const AppleCard: React.FC<AppleCardProps> = ({
  image,
  title,
  description,
  kicker,
  meta,
  footer,
  onClick,
  featured = false,
  visualAccent = 'teal',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      onClick={onClick}
      className={`
        group flex flex-col h-full overflow-hidden rounded-apple-lg bg-surface-elevated
        border border-hairline transition-all duration-apple ease-apple
        ${onClick ? 'cursor-pointer hover:shadow-apple-lg hover:-translate-y-0.5' : ''}
        ${featured ? 'shadow-apple' : ''}
        ${className}
      `}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        {image && !imgError ? (
          <Image
            src={image}
            alt={title}
            fill
            onError={() => setImgError(true)}
            className="object-cover object-top transition-transform duration-apple-slow ease-apple group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <ArtworkFallback title={title} accent={visualAccent} />
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        {(kicker || meta) && (
          <div className="flex items-center gap-2 text-xs text-ink-muted mb-2.5">
            {kicker && <span className="font-medium text-primary">{kicker}</span>}
            {kicker && meta && <span aria-hidden="true">·</span>}
            {meta && <span className="font-mono tabular-nums">{meta}</span>}
          </div>
        )}

        <h3 className="text-lg font-semibold text-ink tracking-tight mb-2 group-hover:text-primary transition-colors duration-apple">
          {title}
        </h3>
        <p className="text-ink-muted text-sm leading-relaxed line-clamp-3 flex-1">
          {description}
        </p>

        {footer && (
          <div className="mt-5 pt-4 border-t border-hairline">
            {footer}
          </div>
        )}
      </div>
    </article>
  );
};

export default AppleCard;
export type { AppleCardProps };
