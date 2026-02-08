'use client';

import { useEffect, useState } from 'react';

import { Celebration } from '@/components/Celebration';
import { messages } from '@/lib/messages-john';
import { images, imageAlts } from '@/lib/images-john';

export default function JohnYesPage(): JSX.Element {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Small delay for dramatic entrance
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-5 text-center relative">
      <Celebration active={true} />

      {/* Background gradient animation */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-valentine-light via-valentine-pink to-valentine-red opacity-30 animate-pulse-slow" />

      {showContent && (
        <div className="animate-fade-in relative z-10 max-w-[700px]">
          {/* Success header with emojis */}
          <div className="text-[80px] mb-6 animate-float">
            🎉 💕 🌹
          </div>

          {/* Main success title */}
          <h1 className="text-[64px] mb-6 text-valentine-dark drop-shadow-[3px_3px_6px_rgba(255,179,198,0.7)]">
            {messages.success.title}
          </h1>

          {/* Main message */}
          <p className="text-[32px] text-valentine-red font-bold mb-4 font-script">
            {messages.success.message}
          </p>

          {/* Subtext */}
          <p className="text-xl text-valentine-dark opacity-80 mb-12 italic">
            {messages.success.subtext}
          </p>

          {/* Celebration images */}
          <div className="flex gap-6 justify-center flex-wrap mb-12">
            {images.celebration.map((img, index) => (
              <div
                key={index}
                className="animate-float"
                style={{
                  animationDelay: `${index * 0.3}s`,
                  animationDuration: `${3 + index * 0.5}s`,
                }}
              >
                <img
                  src={img}
                  alt={imageAlts.celebration[index] || 'Celebration'}
                  className="w-[180px] h-[180px] object-cover rounded-[20px] border-4 border-white shadow-[0_15px_40px_rgba(255,77,109,0.3)]"
                />
              </div>
            ))}
          </div>

          {/* Big heart */}
          <div className="text-[120px] animate-pulse-fast mb-8">
            {messages.success.heartEmoji}
          </div>
        </div>
      )}
    </main>
  );
}
