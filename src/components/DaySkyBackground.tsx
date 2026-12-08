import React from 'react';

interface AirplaneConfig {
  id: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  direction: 'ltr' | 'rtl';
  tilt: number;
}

interface CloudConfig {
  id: string;
  top: string;
  left: string;
  width: number;
  height: number;
  opacity: number;
  driftClass: string;
  delay: string;
  variant: 'cumulus' | 'billow' | 'wispy';
}

const CLOUDS: CloudConfig[] = [
  { id: 'cloud-1', top: '4%', left: '-4%', width: 460, height: 155, opacity: 0.92, driftClass: 'sky-cloud-drift-1', delay: '0s', variant: 'cumulus' },
  { id: 'cloud-2', top: '10%', left: '54%', width: 520, height: 170, opacity: 0.90, driftClass: 'sky-cloud-drift-2', delay: '-16s', variant: 'billow' },
  { id: 'cloud-3', top: '34%', left: '66%', width: 450, height: 150, opacity: 0.86, driftClass: 'sky-cloud-drift-1', delay: '-20s', variant: 'cumulus' },
  { id: 'cloud-4', top: '61%', left: '38%', width: 540, height: 135, opacity: 0.76, driftClass: 'sky-cloud-drift-3', delay: '-30s', variant: 'wispy' },
  { id: 'cloud-5', top: '23%', left: '22%', width: 560, height: 120, opacity: 0.72, driftClass: 'sky-cloud-drift-3', delay: '-24s', variant: 'wispy' },
  { id: 'cloud-6', top: '47%', left: '2%', width: 480, height: 160, opacity: 0.84, driftClass: 'sky-cloud-drift-2', delay: '-9s', variant: 'billow' },
  { id: 'cloud-7', top: '74%', left: '-6%', width: 500, height: 165, opacity: 0.88, driftClass: 'sky-cloud-drift-1', delay: '-12s', variant: 'cumulus' },
  { id: 'cloud-8', top: '80%', left: '58%', width: 520, height: 160, opacity: 0.85, driftClass: 'sky-cloud-drift-2', delay: '-27s', variant: 'billow' },
];

const AIRPLANES: AirplaneConfig[] = [
  { id: 'plane-1', top: '11%', size: 22, duration: '38s', delay: '-6s', opacity: 0.48, direction: 'ltr', tilt: -3 },
  { id: 'plane-2', top: '18%', size: 16, duration: '48s', delay: '-24s', opacity: 0.36, direction: 'rtl', tilt: 2 },
  { id: 'plane-3', top: '36%', size: 18, duration: '44s', delay: '-15s', opacity: 0.44, direction: 'ltr', tilt: -2 },
  { id: 'plane-4', top: '56%', size: 20, duration: '46s', delay: '-29s', opacity: 0.42, direction: 'rtl', tilt: 3 },
  { id: 'plane-5', top: '76%', size: 19, duration: '42s', delay: '-11s', opacity: 0.40, direction: 'ltr', tilt: -2 },
  { id: 'plane-6', top: '27%', size: 20, duration: '42s', delay: '-38s', opacity: 0.44, direction: 'ltr', tilt: -1 },
  { id: 'plane-7', top: '45%', size: 23, duration: '36s', delay: '-19s', opacity: 0.46, direction: 'rtl', tilt: 3 },
  { id: 'plane-8', top: '67%', size: 19, duration: '40s', delay: '-32s', opacity: 0.42, direction: 'ltr', tilt: -3 },
  { id: 'plane-9', top: '86%', size: 21, duration: '44s', delay: '-7s', opacity: 0.40, direction: 'ltr', tilt: -2 },
];

/**
 * Lossless volumetric white cloud formation.
 * On mobile (<768px), limits secondary overlapping blur domes so GPU fill-rate stays fast.
 */
const CloudFormation: React.FC<{ cloud: CloudConfig; className?: string }> = ({
  cloud,
  className = '',
}) => {
  return (
    <div
      className={`${cloud.driftClass} ${className} absolute pointer-events-none`}
      style={{
        top: cloud.top,
        left: cloud.left,
        width: `${cloud.width}px`,
        height: `${cloud.height}px`,
        opacity: cloud.opacity,
        animationDelay: cloud.delay,
      }}
    >
      {cloud.variant === 'cumulus' && (
        <div className="relative w-full h-full">
          <div
            className="hidden md:block absolute bottom-[4%] left-[8%] w-[84%] h-[42%] rounded-full blur-[20px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(186,220,252,0.68) 100%)',
            }}
          />
          <div className="absolute bottom-[16%] left-[5%] w-[34%] h-[62%] rounded-full bg-white/95 blur-md md:blur-[14px]" />
          <div className="absolute top-[2%] left-[24%] w-[44%] h-[82%] rounded-full bg-white blur-md md:blur-[13px]" />
          <div className="hidden md:block absolute top-[12%] right-[16%] w-[34%] h-[70%] rounded-full bg-white/95 blur-[15px]" />
          <div className="absolute bottom-[14%] right-[4%] w-[28%] h-[54%] rounded-full bg-white/90 blur-md md:blur-[16px]" />
          <div className="hidden md:block absolute inset-x-[4%] bottom-0 h-[55%] rounded-full bg-white/55 blur-[32px]" />
        </div>
      )}

      {cloud.variant === 'billow' && (
        <div className="relative w-full h-full">
          <div
            className="hidden md:block absolute bottom-[6%] left-[6%] w-[88%] h-[40%] rounded-full blur-[22px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.86) 0%, rgba(176,214,250,0.62) 100%)',
            }}
          />
          <div className="absolute top-[10%] left-[12%] w-[38%] h-[72%] rounded-full bg-white/95 blur-md md:blur-[15px]" />
          <div className="absolute top-[2%] left-[38%] w-[40%] h-[80%] rounded-full bg-white blur-md md:blur-[14px]" />
          <div className="hidden md:block absolute bottom-[18%] right-[6%] w-[32%] h-[58%] rounded-full bg-white/90 blur-[17px]" />
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-[52%] rounded-full bg-white/50 blur-[34px]" />
        </div>
      )}

      {cloud.variant === 'wispy' && (
        <div className="relative w-full h-full">
          <div className="absolute top-[20%] left-[6%] w-[64%] h-[34%] rounded-full bg-white/80 blur-lg md:blur-[22px] -rotate-2" />
          <div className="hidden md:block absolute bottom-[16%] right-[6%] w-[58%] h-[36%] rounded-full bg-white/75 blur-[24px] rotate-1" />
          <div className="absolute inset-x-[14%] top-[28%] h-[42%] rounded-full bg-sky-50/75 blur-lg md:blur-[28px]" />
        </div>
      )}
    </div>
  );
};

/**
 * Smooth, grain-free vibrant blue daytime sky with volumetric white clouds and
 * airplanes emitting wingtip & tail smoke trails ('dhoa').
 * Scales particle & blur complexity down smoothly on mobile (<768px) for 60fps
 * while keeping full detail on desktop.
 */
export const DaySkyBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none transition-opacity duration-500 opacity-100 dark:opacity-0"
      style={{ contain: 'strict' }}
    >
      {/* Grain-Free Smooth Daytime Blue Sky Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #2563eb 0%, #3b82f6 22%, #38bdf8 54%, #7dd3fc 82%, #bae6fd 100%)',
        }}
      />

      {/* Soft Upper-Sky Sunlight Atmospheric Glow (no heavy CSS blur on mobile) */}
      <div
        className="absolute -top-32 right-[6%] w-[460px] h-[460px] md:w-[680px] md:h-[680px] rounded-full md:blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255, 255, 255, 0.36) 0%, rgba(224, 242, 254, 0.22) 45%, transparent 74%)',
        }}
      />

      {/* Soft Lower-Left Sky Depth Cushion (desktop only) */}
      <div
        className="hidden md:block absolute -bottom-36 -left-24 w-[620px] h-[620px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(224, 242, 254, 0.45) 0%, rgba(186, 230, 253, 0.2) 50%, transparent 75%)',
        }}
      />

      {/* Smooth Drifting Volumetric White Clouds (4 on mobile, all 8 on md+ desktop) */}
      {CLOUDS.map((cloud, index) => (
        <CloudFormation
          key={cloud.id}
          cloud={cloud}
          className={index >= 4 ? 'hidden md:block' : ''}
        />
      ))}

      {/* Airplanes With Wingtip & Tail Smoke Trails (5 on mobile, all 9 on md+ desktop) */}
      {AIRPLANES.map((plane, index) => {
        const isRtl = plane.direction === 'rtl';
        const wingTrailWidth = Math.round(plane.size * 6.4);
        const tailTrailWidth = Math.round(plane.size * 8.4);
        const layerOpacity = Math.min(0.96, +(plane.opacity + 0.46).toFixed(2));
        const mobileVisibility = index >= 5 ? 'hidden md:flex' : 'flex';

        return (
          <div
            key={plane.id}
            className={`sky-plane ${isRtl ? 'sky-plane-rtl' : 'sky-plane-ltr'} ${mobileVisibility} absolute items-center`}
            style={{
              top: plane.top,
              left: isRtl ? undefined : '-14%',
              right: isRtl ? '-14%' : undefined,
              opacity: layerOpacity,
              animationDuration: plane.duration,
              animationDelay: plane.delay,
            }}
          >
            <div
              className="relative overflow-visible flex items-center"
              style={{
                width: `${plane.size}px`,
                height: `${plane.size}px`,
                transform: `rotate(${plane.tilt}deg) ${isRtl ? 'scaleX(-1)' : ''}`,
              }}
            >
              {/* Top Wingtip Contrail / Smoke ('Dhoa') */}
              <span
                className="sky-wing-smoke pointer-events-none absolute rounded-full md:drop-shadow-[0_1px_2px_rgba(30,58,138,0.28)]"
                style={{
                  top: '11%',
                  right: '66%',
                  width: `${wingTrailWidth}px`,
                  height: '2.5px',
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(224,242,254,0.62) 35%, rgba(255,255,255,0.96) 82%, rgba(248,250,252,1) 100%)',
                }}
              />

              {/* Bottom Wingtip Contrail / Smoke ('Dhoa') */}
              <span
                className="sky-wing-smoke pointer-events-none absolute rounded-full md:drop-shadow-[0_1px_2px_rgba(30,58,138,0.28)]"
                style={{
                  top: '89%',
                  right: '66%',
                  width: `${wingTrailWidth}px`,
                  height: '2.5px',
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(224,242,254,0.62) 35%, rgba(255,255,255,0.96) 82%, rgba(248,250,252,1) 100%)',
                }}
              />

              {/* Center Fuselage / Tail Soft Diffuse Smoke Halo (desktop only) */}
              <span
                className="hidden md:block sky-tail-smoke pointer-events-none absolute rounded-full blur-[2.5px] drop-shadow-[0_1px_3px_rgba(30,58,138,0.20)]"
                style={{
                  top: '50%',
                  right: '82%',
                  width: `${tailTrailWidth}px`,
                  height: `${Math.max(6, Math.round(plane.size * 0.38))}px`,
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(224,242,254,0.60) 32%, rgba(255,255,255,0.90) 78%, rgba(248,250,252,0.98) 100%)',
                }}
              />

              {/* Center Tail Crisp Ice-White Contrail Core */}
              <span
                className="pointer-events-none absolute rounded-full md:drop-shadow-[0_1px_2px_rgba(30,58,138,0.30)]"
                style={{
                  top: '50%',
                  right: '85%',
                  width: `${Math.round(tailTrailWidth * 0.88)}px`,
                  height: '2.5px',
                  transform: 'translateY(-50%)',
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(224,242,254,0.72) 42%, rgba(255,255,255,1) 100%)',
                }}
              />

              {/* Airy Dissipating Smoke Puffs Trailing Behind Plane (desktop only to keep mobile FPS high) */}
              <span
                className="hidden md:block sky-smoke-puff pointer-events-none absolute rounded-full bg-white/90 blur-[2.5px] drop-shadow-[0_1px_2px_rgba(30,58,138,0.20)]"
                style={{
                  top: '50%',
                  right: `${Math.round(plane.size * 1.1)}px`,
                  width: `${Math.max(7, Math.round(plane.size * 0.48))}px`,
                  height: `${Math.max(6, Math.round(plane.size * 0.4))}px`,
                  animationDelay: '0s',
                }}
              />
              <span
                className="hidden md:block sky-smoke-puff pointer-events-none absolute rounded-full bg-sky-50/85 blur-[3px] drop-shadow-[0_1px_2px_rgba(30,58,138,0.18)]"
                style={{
                  top: '50%',
                  right: `${Math.round(plane.size * 1.9)}px`,
                  width: `${Math.max(8, Math.round(plane.size * 0.56))}px`,
                  height: `${Math.max(7, Math.round(plane.size * 0.46))}px`,
                  animationDelay: '-0.85s',
                }}
              />
              <span
                className="hidden md:block sky-smoke-puff pointer-events-none absolute rounded-full bg-white/75 blur-[3.5px]"
                style={{
                  top: '50%',
                  right: `${Math.round(plane.size * 2.8)}px`,
                  width: `${Math.max(9, Math.round(plane.size * 0.65))}px`,
                  height: `${Math.max(8, Math.round(plane.size * 0.52))}px`,
                  animationDelay: '-1.7s',
                }}
              />

              {/* Crisp Minimalist Airplane Silhouette Facing Right */}
              <svg
                width={plane.size}
                height={plane.size}
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ opacity: Math.min(0.88, plane.opacity + 0.28) }}
                className="relative z-10 text-slate-800 md:drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]"
              >
                <path d="M21.8 12c0-.85-.72-1.5-1.6-1.5h-5.35L9.9 2.75A.9.9 0 0 0 9.14 2.3H7.75c-.35 0-.6.34-.5.68l2.22 7.52H4.95l-1.9-2.55a.65.65 0 0 0-.52-.26H1.5c-.28 0-.48.27-.39.54L2.35 12l-1.24 3.77c-.09.27.11.54.39.54h1.03c.2 0 .4-.1.52-.26l1.9-2.55h4.52l-2.22 7.52c-.1.34.15.68.5.68h1.39c.31 0 .6-.16.76-.45l4.95-7.75h5.35c.88 0 1.6-.65 1.6-1.5Z" />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
};
