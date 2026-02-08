'use client';

import { useState, useRef, useCallback } from 'react';

interface GuiltTripMessage {
  message: string;
  subtext: string;
}

interface Messages {
  buttons: {
    yes: string;
    no: string;
  };
  guiltTrip: readonly GuiltTripMessage[];
}

interface Images {
  guiltTrip: readonly string[];
}

interface ImageAlts {
  guiltTrip: readonly string[];
}

interface DodgyButtonProps {
  onGuiltTrip: (level: number) => void;
  guiltLevel: number;
  messages: Messages;
  images: Images;
  imageAlts: ImageAlts;
}

export function DodgyButton({ onGuiltTrip, guiltLevel, messages, images, imageAlts }: DodgyButtonProps): JSX.Element {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showGuiltMessage, setShowGuiltMessage] = useState(false);

  const moveButton = useCallback(() => {
    const buttonWidth = 120;
    const buttonHeight = 60;
    const padding = 20;
    
    const maxX = window.innerWidth - buttonWidth - padding * 2;
    const maxY = window.innerHeight - buttonHeight - padding * 2;
    
    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;
    
    setPosition({ x: newX, y: newY });
  }, []);

  const handleMouseEnter = useCallback(() => {
    moveButton();
  }, [moveButton]);

  const handleClick = useCallback(() => {
    const newLevel = Math.min(guiltLevel + 1, messages.guiltTrip.length - 1);
    onGuiltTrip(newLevel);
    setShowGuiltMessage(true);
    
    setTimeout(() => {
      setShowGuiltMessage(false);
    }, 3000);
  }, [guiltLevel, onGuiltTrip, messages]);

  const currentGuiltMessage = messages.guiltTrip[Math.min(guiltLevel, messages.guiltTrip.length - 1)];
  const currentImage = images.guiltTrip[Math.min(guiltLevel, images.guiltTrip.length - 1)];
  const currentAlt = imageAlts.guiltTrip[Math.min(guiltLevel, imageAlts.guiltTrip.length - 1)];

  return (
    <div 
      ref={containerRef}
      className="relative inline-block min-w-[150px] min-h-[60px]"
    >
      {/* Guilt trip popup */}
      {showGuiltMessage && (
        <div 
          className="animate-fade-in absolute bottom-full left-1/2 -translate-x-1/2 mb-5 bg-white p-4 rounded-2xl text-center min-w-[280px] z-[100] border-[3px] border-valentine-red shadow-[0_10px_40px_rgba(255,77,109,0.3)]"
        >
          <img 
            src={currentImage}
            alt={currentAlt}
            className="w-[100px] h-[100px] rounded-full object-cover mb-3 border-[3px] border-valentine-pink mx-auto"
          />
          <p className="text-base font-semibold text-valentine-dark mb-2">
            {currentGuiltMessage.message}
          </p>
          <p className="text-sm text-valentine-red italic">
            {currentGuiltMessage.subtext}
          </p>
          <div className="absolute -bottom-[10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[10px] border-l-transparent border-r-transparent border-t-valentine-red" />
        </div>
      )}

      {/* The dodgy button */}
      <button
        ref={buttonRef}
        onMouseEnter={handleMouseEnter}
        onTouchStart={handleMouseEnter}
        onClick={handleClick}
        className="relative z-10 px-12 py-4 text-xl font-semibold bg-white text-valentine-dark border-[3px] border-valentine-pink rounded-full transition-transform duration-300 hover:bg-valentine-cream shadow-[0_4px_15px_rgba(0,0,0,0.1)]"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
          transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        }}
      >
        {messages.buttons.no}
      </button>
    </div>
  );
}
