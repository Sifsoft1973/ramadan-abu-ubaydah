import { useId } from 'react';

export function CrescentMark({ className = 'w-16 h-16' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const maskId = `crescent-mask-${uid}`;
  const goldGradId = `crescent-grad-${uid}`;
  const starGradId = `star-grad-${uid}`;
  const glowFilterId = `crescent-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        {/* Exact circular geometry: outer circle (30,34 r=23.5) minus inner circle (36.8,28.2 r=20.2) */}
        <mask id={maskId}>
          <rect width="64" height="64" fill="black" />
          <circle cx="30" cy="34" r="23.5" fill="white" />
          <circle cx="36.8" cy="28.2" r="20.2" fill="black" />
        </mask>

        <linearGradient id={goldGradId} x1="10" y1="12" x2="50" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: 'var(--accent-highlight)', transition: 'stop-color 420ms ease' }} />
          <stop offset="32%" style={{ stopColor: 'var(--accent-bright)', transition: 'stop-color 420ms ease' }} />
          <stop offset="68%" style={{ stopColor: 'var(--accent-main)', transition: 'stop-color 420ms ease' }} />
          <stop offset="100%" style={{ stopColor: 'var(--accent-deep)', transition: 'stop-color 420ms ease' }} />
        </linearGradient>

        <radialGradient id={starGradId} cx="45%" cy="40%" r="60%">
          <stop offset="0%" style={{ stopColor: 'var(--accent-highlight)', transition: 'stop-color 420ms ease' }} />
          <stop offset="55%" style={{ stopColor: 'var(--accent-bright)', transition: 'stop-color 420ms ease' }} />
          <stop offset="100%" style={{ stopColor: 'var(--accent-main)', transition: 'stop-color 420ms ease' }} />
        </radialGradient>

        <filter id={glowFilterId} x="-45%" y="-45%" width="190%" height="190%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="2.6"
            style={{ floodColor: 'var(--accent-main)', floodOpacity: 0.52 }}
          />
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="5.8"
            style={{ floodColor: 'var(--accent-main)', floodOpacity: 0.24 }}
          />
        </filter>
      </defs>

      <g filter={`url(#${glowFilterId})`}>
        <rect width="64" height="64" fill={`url(#${goldGradId})`} mask={`url(#${maskId})`} />

        <g transform="translate(44.2, 21.8)">
          <path
            d="M0 -6.4 L1.5 -1.9 L5.2 -4.2 L2.1 -0.9 L6.4 0 L2.1 0.9 L5.2 4.2 L1.5 1.9 L0 6.4 L-1.5 1.9 L-5.2 4.2 L-2.1 0.9 L-6.4 0 L-2.1 -0.9 L-5.2 -4.2 L-1.5 -1.9 Z"
            fill={`url(#${starGradId})`}
          />
        </g>
      </g>
    </svg>
  );
}

export function GeometricDivider({ className = 'w-full' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className="h-px flex-1 theme-transition"
        style={{ background: 'linear-gradient(to left, rgba(var(--accent-rgb), 0.45), transparent)' }}
      />
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 shrink-0 theme-transition"
        style={{ color: 'var(--accent-main)' }}
        fill="none"
      >
        <rect x="6" y="6" width="12" height="12" stroke="currentColor" strokeWidth="1.2" />
        <rect
          x="6"
          y="6"
          width="12"
          height="12"
          stroke="currentColor"
          strokeWidth="1.2"
          transform="rotate(45 12 12)"
        />
        <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      </svg>
      <span
        className="h-px flex-1 theme-transition"
        style={{ background: 'linear-gradient(to right, rgba(var(--accent-rgb), 0.45), transparent)' }}
      />
    </div>
  );
}
