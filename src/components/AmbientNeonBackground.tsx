import React from 'react';

/**
 * Dark mode full-viewport Milky Way background using the real photo at
 * `/milky-way-bg.jpg` (`public/milky-way-bg.jpg`) with cover sizing,
 * centered framing, and a balanced dark gradient scrim so white text,
 * cards, buttons, and modals remain crisp and readable.
 * Hidden in light/day mode and strictly pointer-events-none.
 */
export const AmbientNeonBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none transition-opacity duration-500 opacity-0 dark:opacity-100 bg-[#0a0e17]"
      style={{ contain: 'strict' }}
    >
      {/* Real Milky Way Night Sky Photo */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/milky-way-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Subtle Dark Gradient Scrims for Text, Card & Modal Readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10, 14, 23, 0.56) 0%, rgba(10, 14, 23, 0.44) 45%, rgba(10, 14, 23, 0.68) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 75% at 50% 42%, rgba(10, 14, 23, 0.16) 0%, rgba(10, 14, 23, 0.54) 100%)',
        }}
      />
    </div>
  );
};
