import React from 'react';

/**
 * Dark mode full-viewport Milky Way background using `/milky-way-bg.jpg`
 * (`public/milky-way-bg.jpg`) over a `#0a0e17` base with a subtle dark scrim
 * (`rgba(10, 14, 23, 0.45)`) so the Milky Way stars and mountain silhouette are
 * clearly visible while keeping text, cards, and modals crisp and readable.
 * Hidden in light/day mode and strictly pointer-events-none.
 */
export const AmbientNeonBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none transition-opacity duration-500 opacity-0 dark:opacity-100 bg-[#0a0e17]"
      style={{ contain: 'strict' }}
    >
      {/* Real Milky Way & Mountain Silhouette Photo */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/milky-way-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Subtle Dark Overlay for Text, Card & Admin Dashboard Readability */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: 'rgba(10, 14, 23, 0.45)',
        }}
      />
    </div>
  );
};
