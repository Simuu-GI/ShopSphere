import React from 'react';

/**
 * HeroLightShape Component
 * Replicates the iconic luminous white upward fluted light beam / curtain flare
 * from the reference image at the bottom center of the Midnight Black (#0B0B0C) hero section.
 */
const HeroLightShape = () => {
  // Generate fluted vertical rays with varying heights and opacities
  const totalRays = 72;
  const rays = Array.from({ length: totalRays }, (_, i) => {
    // Parabolic distribution: rays are taller in the center, shorter on the sides
    const normalizedPos = (i - totalRays / 2) / (totalRays / 2); // -1 to 1
    const parabolicFactor = Math.max(0, 1 - Math.pow(normalizedPos, 2) * 1.15);
    const heightPercent = 40 + parabolicFactor * 55; // 40% to 95% height
    const baseOpacity = 0.2 + parabolicFactor * 0.75; // higher in center
    // Add micro jitter to make fluted glass look natural
    const width = (i % 3 === 0) ? 3 : (i % 2 === 0) ? 2 : 1.5;
    const opacity = Math.min(1, baseOpacity * (0.8 + (i % 5) * 0.05));

    return {
      id: i,
      x: `${(i / (totalRays - 1)) * 100}%`,
      height: `${heightPercent}%`,
      width: `${width}px`,
      opacity: opacity,
    };
  });

  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none overflow-hidden select-none z-0 h-[280px] sm:h-[360px] md:h-[420px] lg:h-[460px]">
      {/* Outer ambient blur glow for gentle light dispersion */}
      <div className="absolute bottom-0 w-[95%] max-w-5xl h-[75%] rounded-t-[100%] bg-white/10 blur-[90px] transform-gpu" />

      {/* Mid-layer radiant white dome glow */}
      <div className="absolute bottom-0 w-[80%] max-w-4xl h-[65%] rounded-t-[100%] bg-gradient-to-t from-white/70 via-white/25 to-transparent blur-[45px] transform-gpu" />

      {/* Intense Pure White luminous core at the bottom center */}
      <div className="absolute -bottom-10 w-[60%] max-w-2xl h-[50%] rounded-t-[100%] bg-radial from-white via-white/80 to-transparent blur-[25px] transform-gpu opacity-95" />

      {/* SVG Fluted Ray Curtain: Precision vertical light flutes replicating the video's fluted glass reflection */}
      <svg
        className="absolute inset-x-0 bottom-0 w-full h-full"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Vertical fading gradient for fluted rays */}
          <linearGradient id="whiteRayGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.7" />
            <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Core arched parabolic clip path */}
          <clipPath id="heroArchClip">
            <path d="M 0 400 Q 600 -40 1200 400 Z" />
          </clipPath>

          {/* Mask to smoothly fade the sides into Midnight Black */}
          <mask id="fadeSidesMask">
            <radialGradient id="maskRadial" cx="50%" cy="100%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="50%" stopColor="white" stopOpacity="0.8" />
              <stop offset="85%" stopColor="white" stopOpacity="0.2" />
              <stop offset="100%" stopColor="black" stopOpacity="0" />
            </radialGradient>
            <rect width="1200" height="400" fill="url(#maskRadial)" />
          </mask>
        </defs>

        {/* Fluted Rays Group with parabolic arch and fade mask */}
        <g clipPath="url(#heroArchClip)" mask="url(#fadeSidesMask)">
          {Array.from({ length: 80 }).map((_, i) => {
            const x = (i / 79) * 1200;
            const distFromCenter = Math.abs(x - 600) / 600;
            const rayHeight = 400 * Math.max(0.2, 1 - Math.pow(distFromCenter, 1.8) * 0.85);
            const rayWidth = (i % 4 === 0) ? 4.5 : (i % 2 === 0) ? 3 : 2;
            const rayOpacity = Math.max(0.15, (1 - distFromCenter * 0.85) * (0.55 + (i % 3) * 0.15));

            return (
              <rect
                key={i}
                x={x - rayWidth / 2}
                y={400 - rayHeight}
                width={rayWidth}
                height={rayHeight}
                fill="url(#whiteRayGrad)"
                opacity={rayOpacity}
              />
            );
          })}
        </g>

        {/* Inner high-intensity bottom flare line */}
        <ellipse
          cx="600"
          cy="400"
          rx="450"
          ry="70"
          fill="#FFFFFF"
          opacity="0.35"
          filter="blur(18px)"
        />
        <ellipse
          cx="600"
          cy="400"
          rx="250"
          ry="35"
          fill="#FFFFFF"
          opacity="0.8"
          filter="blur(8px)"
        />
      </svg>

      {/* Fine-pitch CSS fluted overlay for high-DPI micro-texture */}
      <div className="absolute inset-x-0 bottom-0 h-full hero-fluted-bars opacity-40 pointer-events-none" />

      {/* Ground transition fade: subtle gradient at bottom edge */}
      <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-white/30 to-transparent pointer-events-none" />
    </div>
  );
};

export default HeroLightShape;
