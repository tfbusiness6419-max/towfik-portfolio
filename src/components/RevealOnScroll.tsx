import React, { useEffect, useRef, useState } from 'react';

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  from?: 'left' | 'right';
  distance?: number;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}

const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Lightweight GPU-composited horizontal scroll-reveal wrapper using IntersectionObserver.
 * Slides elements in horizontally (`from="left"` or `from="right"`) whenever they enter
 * the viewport on both scroll-down and scroll-up, and silently resets when completely
 * outside the viewport so the entrance animation replays cleanly on every visit.
 */
export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  className = '',
  from = 'left',
  distance = 44,
  delay = 0,
  duration = 650,
  immediate = false,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (prefersReducedMotion()) return true;
    if (typeof IntersectionObserver === 'undefined') return true;
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      const matches = mq.matches;
      setReducedMotion(matches);
      if (matches) setIsVisible(true);
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    let outerRaf = 0;
    let innerRaf = 0;

    if (immediate) {
      outerRaf = requestAnimationFrame(() => {
        innerRaf = requestAnimationFrame(() => {
          const rect = node.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            setIsVisible(true);
          }
        });
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        // Completely outside viewport (0px visible) -> reset instantly without jarring exit animation
        if (!entry.isIntersecting || entry.intersectionRatio === 0) {
          setIsVisible(false);
          return;
        }

        // Entering viewport (scrolling down or scrolling up) -> animate smoothly into place
        if (entry.intersectionRatio >= 0.04 || entry.boundingClientRect.height >= window.innerHeight * 0.85) {
          setIsVisible(true);
        }
      },
      {
        threshold: [0, 0.04],
        rootMargin: '0px',
      }
    );

    observer.observe(node);

    return () => {
      cancelAnimationFrame(outerRaf);
      cancelAnimationFrame(innerRaf);
      observer.disconnect();
    };
  }, [immediate, reducedMotion]);

  const initialX = from === 'left' ? -Math.abs(distance) : Math.abs(distance);

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : `translate3d(${initialX}px, 0, 0)`,
        transitionProperty: 'opacity, transform',
        transitionDuration: reducedMotion ? '0ms' : isVisible ? `${duration}ms` : '0ms',
        transitionTimingFunction: isVisible ? 'cubic-bezier(0.22, 1, 0.36, 1)' : 'linear',
        transitionDelay: reducedMotion ? '0ms' : isVisible ? `${delay}ms` : '0ms',
        willChange: reducedMotion ? 'auto' : 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
};
