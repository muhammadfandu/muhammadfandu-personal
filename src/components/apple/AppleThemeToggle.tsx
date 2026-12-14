"use client";
import React from 'react';
import { useTheme } from 'next-themes';
import { useMounted } from '@/hooks/useMounted';

interface AppleThemeToggleProps {
  variant?: 'icon' | 'segmented';
}

export const AppleThemeToggle: React.FC<AppleThemeToggleProps> = ({ variant = 'icon' }) => {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();

  if (!mounted) {
    return variant === 'segmented' ? (
      <div className="h-8 w-28 rounded-apple-sm bg-surface border border-hairline" aria-hidden="true" />
    ) : (
      <div className="w-9 h-9 rounded-lg bg-surface border border-hairline" aria-hidden="true" />
    );
  }

  const isDark = resolvedTheme === 'dark';

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label="Color theme"
        className="inline-flex items-center p-0.5 rounded-apple-sm bg-canvas border border-hairline"
      >
        <button
          type="button"
          onClick={() => setTheme('light')}
          aria-pressed={!isDark}
          className={`px-2.5 py-1 rounded-[6px] text-xs font-medium transition-colors duration-apple whitespace-nowrap shrink-0 ${
            !isDark
              ? 'bg-surface text-ink shadow-sm'
              : 'text-ink-muted hover:text-ink'
          }`}
        >
          Light
        </button>
        <button
          type="button"
          onClick={() => setTheme('dark')}
          aria-pressed={isDark}
          className={`px-2.5 py-1 rounded-[6px] text-xs font-medium transition-colors duration-apple whitespace-nowrap shrink-0 ${
            isDark
              ? 'bg-surface text-ink shadow-sm'
              : 'text-ink-muted hover:text-ink'
          }`}
        >
          Dark
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-ink-muted hover:text-ink hover:bg-surface border border-transparent hover:border-hairline transition-colors duration-apple shrink-0"
    >
      {isDark ? (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v1.5M12 19.5V21M4.22 4.22l1.06 1.06M18.72 18.72l1.06 1.06M3 12h1.5M19.5 12H21M4.22 19.78l1.06-1.06M18.72 5.28l1.06-1.06M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
          />
        </svg>
      ) : (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
          />
        </svg>
      )}
    </button>
  );
};

export default AppleThemeToggle;
