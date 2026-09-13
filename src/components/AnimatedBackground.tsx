import React from 'react';

export const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#020617]">
      
      {/* Base Dark Blue Midnight Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020a24] via-[#041544] to-[#010921]" />

      {/* Layer 1: Vivid Cyan Top-Left Light Wave (Matching top left of image) */}
      <div 
        className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full blur-[110px] animate-aurora-1 opacity-90 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.85) 0%, rgba(0, 119, 182, 0.6) 45%, rgba(2, 14, 40, 0) 75%)',
        }}
      />

      {/* Layer 2: Deep Cobalt Blue Center & Right Fluid Wave (Matching center right of image) */}
      <div 
        className="absolute top-[15%] -right-[15%] w-[80vw] h-[80vw] rounded-full blur-[140px] animate-aurora-2 opacity-85 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(0, 85, 255, 0.8) 0%, rgba(3, 4, 94, 0.7) 50%, rgba(2, 10, 36, 0) 80%)',
        }}
      />

      {/* Layer 3: Electric Blue Bottom Fluid Wave */}
      <div 
        className="absolute -bottom-[25%] left-[15%] w-[75vw] h-[75vw] rounded-full blur-[130px] animate-aurora-3 opacity-80 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(0, 180, 216, 0.7) 0%, rgba(0, 53, 84, 0.6) 50%, rgba(1, 9, 33, 0) 75%)',
        }}
      />

      {/* Retro CRT Scanline Overlay Effect */}
      <div className="absolute inset-0 retro-crt-overlay" />
    </div>
  );
};
