import React from 'react';

export function WinnysLogo({ variant = 'default', showSubtitle = false, className = '' }) {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={isLight ? '#FFFFFF' : 'var(--winnys-red, #D92332)'}
        />
        <path
          d="M14.5 21L21.8 44H27.3L32 29.8L36.7 44H42.2L49.5 21H43.4L39.3 35.8L34.7 21H29.3L24.7 35.8L20.6 21H14.5Z"
          fill={isLight ? '#D92332' : '#FFFFFF'}
        />
        <circle cx="49.5" cy="44" r="4.5" fill="var(--winnys-yellow, #FFC928)" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-extrabold tracking-tight ${
            isLight ? 'text-white' : 'text-winnys-charcoal'
          }`}
        >
          WINNYS<span className="text-winnys-red">.</span>
        </span>
        {showSubtitle && (
          <span
            className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${
              isLight ? 'text-white/75' : 'text-winnys-muted'
            }`}
          >
            Mart &amp; Meals
          </span>
        )}
      </div>
    </div>
  );
}
