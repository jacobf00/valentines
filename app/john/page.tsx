'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { DodgyButton } from '@/components/DodgyButton';
import { messages } from '@/lib/messages-john';
import { images, imageAlts } from '@/lib/images-john';

export default function JohnPage(): JSX.Element {
  const router = useRouter();
  const [guiltLevel, setGuiltLevel] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [showYesMessage, setShowYesMessage] = useState(false);

  const handleGuiltTrip = (level: number) => {
    setGuiltLevel(level);
    // Make Yes button bigger and more appealing
    const newScale = 1 + (level + 1) * 0.25;
    setYesScale(Math.min(newScale, 2.5));
    setShowYesMessage(true);
    
    setTimeout(() => {
      setShowYesMessage(false);
    }, 2000);
  };

  const handleYes = () => {
    router.push('/john/yes');
  };

  const yesGrowthMessage = messages.yesGrowth[Math.min(guiltLevel, messages.yesGrowth.length - 1)];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-5 text-center relative">
      {/* Floating hearts background */}
      <div className="fixed inset-0 pointer-events-none opacity-10 z-0">
        {Array.from({ length: 15 }).map((_, i) => (
          <span
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 40 + 20}px`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${Math.random() * 4 + 3}s`,
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      <div className="relative z-10 max-w-[600px]">
        {/* Main Dog Image */}
        <div className="mb-8 relative inline-block">
          <img
            src={images.mainCat}
            alt={imageAlts.mainCat}
            className="w-[280px] h-[280px] object-cover rounded-full border-[6px] border-valentine-red shadow-[0_20px_60px_rgba(255,77,109,0.3)] animate-pulse-slow"
          />
          <div className="absolute bottom-[10px] right-[10px] text-[60px] animate-float">
            🌹
          </div>
        </div>

        {/* Title */}
        <h1 className="text-[56px] mb-4 text-valentine-dark drop-shadow-[2px_2px_4px_rgba(255,179,198,0.5)]">
          {messages.title}
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-valentine-dark mb-12 opacity-80">
          {messages.subtitle}
        </p>

        {/* Yes growth message */}
        {showYesMessage && guiltLevel > 0 && (
          <p className="animate-fade-in text-lg text-valentine-red font-semibold mb-6 italic">
            {yesGrowthMessage}
          </p>
        )}

        {/* Buttons */}
        <div className="flex gap-8 justify-center items-center flex-wrap min-h-[100px]">
          {/* Yes Button - grows with guilt level */}
          <button
            onClick={handleYes}
            className={`font-bold text-white bg-valentine-red border-0 rounded-full cursor-pointer transition-all duration-300 hover:bg-valentine-red/90 ${
              guiltLevel > 2 ? 'animate-pulse-fast' : ''
            }`}
            style={{
              padding: `${20 * yesScale}px ${60 * yesScale}px`,
              fontSize: `${24 * yesScale}px`,
              transform: `scale(${yesScale > 1.5 ? 1 + (yesScale - 1.5) * 0.2 : 1})`,
              boxShadow: `0 ${8 * yesScale}px ${30 * yesScale}px rgba(255, 77, 109, ${0.3 + guiltLevel * 0.1})`,
              transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            }}
            onMouseEnter={(e) => {
              const scale = yesScale > 1.5 ? 1 + (yesScale - 1.5) * 0.2 : 1.05;
              e.currentTarget.style.transform = `scale(${scale})`;
            }}
            onMouseLeave={(e) => {
              const scale = yesScale > 1.5 ? 1 + (yesScale - 1.5) * 0.2 : 1;
              e.currentTarget.style.transform = `scale(${scale})`;
            }}
          >
            {messages.buttons.yes}
          </button>

          {/* Dodgy No Button */}
          <DodgyButton 
            onGuiltTrip={handleGuiltTrip} 
            guiltLevel={guiltLevel}
            messages={messages}
            images={images}
            imageAlts={imageAlts}
          />
        </div>

        {/* Ryker mention at bottom */}
        <p className="mt-12 text-sm text-valentine-dark opacity-60 italic">
          {messages.footerNote}
        </p>
      </div>
    </main>
  );
}
