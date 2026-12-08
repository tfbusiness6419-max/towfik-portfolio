import React from 'react';

const DISTANT_PEAKS = [
  { top: '14%', left: '12%', opacity: 0.35 },
  { top: '11%', left: '29%', opacity: 0.25 },
  { top: '18%', left: '44%', opacity: 0.30 },
  { top: '9%', left: '63%', opacity: 0.38 },
  { top: '16%', left: '78%', opacity: 0.24 },
  { top: '21%', left: '89%', opacity: 0.32 },
  { top: '24%', left: '6%', opacity: 0.22 },
  { top: '13%', left: '51%', opacity: 0.20 },
];

/**
 * Deep midnight-slate (#0a0e17 to #0c111d) hero backdrop with a subtle,
 * atmospheric misty dark mountain silhouette landscape in the top/hero region
 * that seamlessly dissolves into solid #0a0e17 for lower sections.
 * Active only in dark mode and strictly pointer-events-none.
 */
export const AmbientNeonBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute top-0 inset-x-0 h-[112vh] min-h-[760px] max-h-[1120px] z-0 overflow-hidden pointer-events-none select-none transition-opacity duration-500 opacity-0 dark:opacity-100"
      style={{ contain: 'strict' }}
    >
      {/* Base Deep Charcoal / Midnight-Slate Sky Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0c111d 0%, #0f1728 34%, #0c1220 66%, #0a0e17 100%)',
        }}
      />

      {/* Subtle Cool Moonlit / Atmospheric Horizon Glow Behind the Peaks */}
      <div
        className="absolute inset-x-0 top-0 h-[78%]"
        style={{
          background:
            'radial-gradient(ellipse 76% 48% at 52% 38%, rgba(56, 189, 248, 0.085) 0%, rgba(16, 185, 129, 0.045) 36%, rgba(30, 41, 59, 0.14) 58%, rgba(10, 14, 23, 0) 78%)',
        }}
      />

      {/* Sparse Faint Night Stars in Upper Midnight Sky */}
      {DISTANT_PEAKS.map((star, idx) => (
        <span
          key={idx}
          className="absolute w-[1.5px] h-[1.5px] rounded-full bg-slate-200"
          style={{
            top: star.top,
            left: star.left,
            opacity: star.opacity,
          }}
        />
      ))}

      {/* Multi-Layered Atmospheric Misty Dark Mountain Silhouettes */}
      <div className="absolute inset-x-0 bottom-[14%] h-[68%] flex items-end">
        <svg
          viewBox="0 0 1440 640"
          preserveAspectRatio="xMidYMax slice"
          className="w-full h-full block"
        >
          <defs>
            {/* Distant Ridge Slate Gradient */}
            <linearGradient id="mountainFarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1c273d" stopOpacity="0.82" />
              <stop offset="55%" stopColor="#131c2e" stopOpacity="0.90" />
              <stop offset="100%" stopColor="#0d1320" stopOpacity="1" />
            </linearGradient>

            {/* Mid-Ground Ridge Midnight Charcoal Gradient */}
            <linearGradient id="mountainMidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#151f33" stopOpacity="0.96" />
              <stop offset="48%" stopColor="#0e1524" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#0a0f1a" stopOpacity="1" />
            </linearGradient>

            {/* Foreground Silhouette Deep Charcoal-Obsidian Gradient */}
            <linearGradient id="mountainNearGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0e1523" />
              <stop offset="60%" stopColor="#0b101b" />
              <stop offset="100%" stopColor="#0a0e17" />
            </linearGradient>

            {/* Atmospheric Valley Mist Gradient */}
            <linearGradient id="valleyMistBand" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" stopOpacity="0" />
              <stop offset="45%" stopColor="#64748b" stopOpacity="0.14" />
              <stop offset="75%" stopColor="#1e293b" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0a0e17" stopOpacity="0" />
            </linearGradient>

            {/* Soft Crest Rim Glow */}
            <linearGradient id="crestHazeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="35%" stopColor="#94a3b8" stopOpacity="0.16" />
              <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Far Mountain Range */}
          <path
            d="M-40,640 L-40,365 L95,295 L188,332 L292,226 L410,298 L512,248 L628,176 L748,258 L865,204 L980,274 L1095,188 L1212,262 L1338,214 L1480,295 L1480,640 Z"
            fill="url(#mountainFarGrad)"
          />

          {/* Soft Upper Valley Fog Layer */}
          <rect x="-40" y="210" width="1520" height="220" fill="url(#valleyMistBand)" />

          {/* Mid-Ground Alpine Mountain Silhouette */}
          <path
            d="M-40,640 L-40,420 L68,362 L175,402 L276,304 L364,344 L455,274 L564,352 L668,292 L784,368 L908,266 L1018,340 L1140,282 L1246,356 L1365,296 L1480,372 L1480,640 Z"
            fill="url(#mountainMidGrad)"
          />

          {/* Subtle Horizon Rim Highlight Along Mid Peaks */}
          <path
            d="M68,362 L175,402 L276,304 L364,344 L455,274 L564,352 L668,292 L784,368 L908,266 L1018,340 L1140,282 L1246,356 L1365,296"
            fill="none"
            stroke="url(#crestHazeGrad)"
            strokeWidth="1.5"
          />

          {/* Lower Foothill Mist Band */}
          <rect x="-40" y="320" width="1520" height="210" fill="url(#valleyMistBand)" />

          {/* Foreground Dark Charcoal Mountain Ridge */}
          <path
            d="M-40,640 L-40,486 L122,434 L248,476 L390,398 L536,466 L678,412 L826,472 L964,404 L1112,468 L1254,418 L1382,464 L1480,432 L1480,640 Z"
            fill="url(#mountainNearGrad)"
          />
        </svg>
      </div>

      {/* Subtle Drifting Mist Veil Over Mountain Foothills (desktop only; static on mobile) */}
      <div
        className="mountain-mist-drift hidden md:block absolute inset-x-[-10%] bottom-[16%] h-[28%]"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(148, 163, 184, 0.08) 0%, rgba(30, 41, 59, 0.10) 48%, transparent 76%)',
        }}
      />

      {/* Side Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 92% 72% at 50% 42%, transparent 45%, rgba(10, 14, 23, 0.58) 100%)',
        }}
      />

      {/* Smooth Bottom Fade-Out Into Solid #0a0e17 For All Lower Sections */}
      <div
        className="absolute inset-x-0 bottom-0 h-[44%]"
        style={{
          background:
            'linear-gradient(180deg, rgba(10, 14, 23, 0) 0%, rgba(10, 14, 23, 0.48) 36%, rgba(10, 14, 23, 0.88) 72%, #0a0e17 100%)',
        }}
      />
    </div>
  );
};
