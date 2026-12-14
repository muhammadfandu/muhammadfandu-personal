import React from 'react';
import Image, { StaticImageData } from 'next/image';

interface AppleHeroMetric {
  value: string;
  label: string;
}

interface AppleHeroProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  image?: string | StaticImageData;
  imageAlt?: string;
  children?: React.ReactNode;
  metrics?: AppleHeroMetric[];
  className?: string;
}

const AppleHero: React.FC<AppleHeroProps> = ({
  kicker,
  title,
  subtitle,
  image,
  imageAlt = 'Editorial workspace',
  children,
  metrics,
  className = '',
}) => {
  return (
    <section className={`bg-obsidian text-white pt-24 pb-14 md:pt-32 md:pb-20 ${className}`}>
      <div className="container-apple">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            {kicker && (
              <p className="text-xs md:text-sm font-medium text-primary-soft tracking-wide mb-4">
                {kicker}
              </p>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06] text-white text-balance mb-6">
              {title}
            </h1>

            {subtitle && (
              <p className="text-base md:text-lg text-neutral-300 leading-relaxed max-w-xl mb-8">
                {subtitle}
              </p>
            )}

            {children && <div>{children}</div>}
          </div>

          {/* Right Column: Matching-Height Visual Frame */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-apple-xl overflow-hidden border border-white/10 bg-obsidian-surface">
              {image ? (
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-obsidian-elevated to-obsidian" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Full-Width Metric Strip Below the Split */}
        {metrics && metrics.length > 0 && (
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono tabular-nums text-2xl md:text-3xl font-semibold text-white tracking-tight">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs md:text-sm text-neutral-400">{metric.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AppleHero;
export type { AppleHeroProps, AppleHeroMetric };
