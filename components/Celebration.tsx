'use client';

import { useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';

interface CelebrationProps {
  active: boolean;
}

export function Celebration({ active }: CelebrationProps): JSX.Element {
  const fireConfetti = useCallback(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4d6d', '#ffb3c6', '#ffccd5', '#fff'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4d6d', '#ffb3c6', '#ffccd5', '#fff'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  useEffect(() => {
    if (active) {
      fireConfetti();
    }
  }, [active, fireConfetti]);

  if (!active) return <></>;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Floating hearts */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-float opacity-60"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 30 + 20}px`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${Math.random() * 3 + 2}s`,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}
