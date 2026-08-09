import { useId } from 'react';
import type { ArtScene, ArtTone } from '@/data/content';
import { cn } from '@/lib/cn';

/**
 * The design system is photography-first, but this build ships no photos.
 * These six scenes are the stand-in: flat pitch geometry on a single-hue
 * ground, so a thumbnail reads as a deliberate editorial crop rather than a
 * placeholder box. Each scene fills its container edge to edge — no padding,
 * matching the "the photograph is the card" rule.
 */

interface Palette {
  from: string;
  to: string;
  line: string;
  wash: string;
  mark: string;
}

const TONES: Record<ArtTone, Palette> = {
  ink: {
    from: '#333734',
    to: '#0b0d0c',
    line: 'rgba(255,255,255,0.30)',
    wash: 'rgba(255,255,255,0.07)',
    mark: '#ffffff',
  },
  teal: {
    from: '#0f8b9e',
    to: '#04333b',
    line: 'rgba(255,255,255,0.32)',
    wash: 'rgba(255,255,255,0.10)',
    mark: '#ffffff',
  },
  cloud: {
    from: '#f5f5f5',
    to: '#d4d4d4',
    line: 'rgba(17,17,17,0.24)',
    wash: 'rgba(17,17,17,0.05)',
    mark: '#111111',
  },
  plum: {
    from: '#6f0743',
    to: '#2c011a',
    line: 'rgba(255,255,255,0.30)',
    wash: 'rgba(255,255,255,0.09)',
    mark: '#ffb0dd',
  },
  slate: {
    from: '#55555a',
    to: '#191a1c',
    line: 'rgba(255,255,255,0.28)',
    wash: 'rgba(255,255,255,0.08)',
    mark: '#ffffff',
  },
};

function Scene({ scene, p }: { scene: ArtScene; p: Palette }) {
  switch (scene) {
    /* Mowed stripes and a corner arc — the "standing on the pitch" crop. */
    case 'turf':
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={i * 80} y="0" width="40" height="300" fill={p.wash} />
          ))}
          <path d="M0 214h400" stroke={p.line} strokeWidth="2" fill="none" />
          <path d="M0 244a30 30 0 0 0 30-30" stroke={p.line} strokeWidth="2" fill="none" />
          <circle cx="322" cy="150" r="9" fill={p.mark} opacity="0.9" />
        </>
      );

    /* Floodlight bloom over a bank of towers. */
    case 'floodlight':
      return (
        <>
          <circle cx="300" cy="52" r="120" fill={p.wash} />
          <circle cx="300" cy="52" r="66" fill={p.wash} />
          <path d="M0 236h400" stroke={p.line} strokeWidth="2" fill="none" />
          {[72, 132, 192].map((x) => (
            <g key={x} stroke={p.line} strokeWidth="2" fill="none">
              <path d={`M${x} 236V96`} />
              <rect x={x - 26} y="72" width="52" height="24" />
            </g>
          ))}
        </>
      );

    /* Centre circle over the halfway line. */
    case 'circle':
      return (
        <>
          <path d="M200 0v300" stroke={p.line} strokeWidth="2" fill="none" />
          <circle cx="200" cy="150" r="86" stroke={p.line} strokeWidth="2" fill="none" />
          <circle cx="200" cy="150" r="140" stroke={p.line} strokeWidth="1" fill="none" opacity="0.5" />
          <circle cx="200" cy="150" r="7" fill={p.mark} />
        </>
      );

    /* Dashed ball flight with the strike point marked. */
    case 'trajectory':
      return (
        <>
          <path d="M0 262h400" stroke={p.line} strokeWidth="2" fill="none" />
          <path
            d="M34 258C120 96 268 74 372 158"
            stroke={p.line}
            strokeWidth="2"
            strokeDasharray="10 12"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="34" cy="258" r="6" fill={p.mark} opacity="0.55" />
          <circle cx="372" cy="158" r="13" fill={p.mark} />
          <path d="M262 300V206h138" stroke={p.line} strokeWidth="2" fill="none" opacity="0.6" />
        </>
      );

    /* Goal frame with net mesh. */
    case 'net':
      return (
        <>
          <g stroke={p.line} strokeWidth="1" opacity="0.75">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <path key={`v${i}`} d={`M${64 + i * 34} 78V246`} />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={`h${i}`} d={`M64 ${78 + i * 34}H336`} />
            ))}
          </g>
          <path d="M64 246V78h272v168" stroke={p.line} strokeWidth="4" fill="none" />
          <path d="M0 246h400" stroke={p.line} strokeWidth="2" fill="none" />
          <circle cx="200" cy="190" r="12" fill={p.mark} />
        </>
      );

    /* Tactical board — dots, runs, a coach's grid. */
    case 'grid':
      return (
        <>
          <g stroke={p.line} strokeWidth="1" opacity="0.4">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <path key={`c${i}`} d={`M${i * 50} 0V300`} />
            ))}
            {[1, 2, 3, 4, 5].map((i) => (
              <path key={`r${i}`} d={`M0 ${i * 50}H400`} />
            ))}
          </g>
          <path
            d="M78 232 148 152l74 46 84-104"
            stroke={p.line}
            strokeWidth="2.5"
            strokeDasharray="8 10"
            fill="none"
          />
          {[
            [78, 232],
            [148, 152],
            [222, 198],
            [306, 94],
          ].map(([cx, cy]) => (
            <circle key={`${cx}`} cx={cx} cy={cy} r="9" fill={p.mark} />
          ))}
        </>
      );
  }
}

interface EditorialArtProps {
  scene: ArtScene;
  tone: ArtTone;
  className?: string;
}

export function EditorialArt({ scene, tone, className }: EditorialArtProps) {
  const gradientId = useId();
  const p = TONES[tone];

  return (
    <svg
      className={cn('h-full w-full', className)}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.from} />
          <stop offset="100%" stopColor={p.to} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${gradientId})`} />
      <Scene scene={scene} p={p} />
    </svg>
  );
}
