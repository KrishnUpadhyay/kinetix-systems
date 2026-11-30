import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showWordmark = true,
}) => {
  const iconDimensions = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  }[size];

  const textSize = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  }[size];

  return (
    <div className={`flex items-center space-x-3 group select-none ${className}`}>
      {/* Custom Geometric K Monogram */}
      <div className={`relative ${iconDimensions} shrink-0`}>
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full transition-transform duration-300 group-hover:scale-105">
          {/* Background facet */}
          <rect width="100" height="100" rx="18" fill="#10182B" stroke="#38D9FF" strokeOpacity="0.25" strokeWidth="2"/>
          
          {/* Vertical Structural Pillar */}
          <path d="M28 22L38 18V82L28 78V22Z" fill="url(#logoColGrad)" />
          
          {/* Upper Kinetic Vector */}
          <path d="M42 46L68 22H78L52 50L42 46Z" fill="url(#logoUpperGrad)" />
          
          {/* Lower Kinetic Vector */}
          <path d="M48 54L78 78H68L38 58L48 54Z" fill="url(#logoLowerGrad)" />

          {/* Central Nexus Connection Node */}
          <circle cx="50" cy="52" r="3.5" fill="#38D9FF" />
          <circle cx="50" cy="52" r="7" stroke="#38D9FF" strokeOpacity="0.45" strokeWidth="1.5" />

          <defs>
            <linearGradient id="logoColGrad" x1="28" y1="18" x2="38" y2="82" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38D9FF" />
              <stop offset="1" stopColor="#4263FF" />
            </linearGradient>
            <linearGradient id="logoUpperGrad" x1="42" y1="22" x2="78" y2="50" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38D9FF" />
              <stop offset="1" stopColor="#4263FF" />
            </linearGradient>
            <linearGradient id="logoLowerGrad" x1="38" y1="54" x2="78" y2="78" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4263FF" />
              <stop offset="1" stopColor="#38D9FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Editorial Wordmark */}
      {showWordmark && (
        <div className="flex flex-col">
          <div className="flex items-center space-x-1.5">
            <span className={`${textSize} font-extrabold tracking-tight text-[#F5F7FA] font-display uppercase`}>
              KINETIX
            </span>
            <span className="text-[9px] font-mono-tech tracking-widest px-1.5 py-0.5 rounded bg-[#10182B] text-[#38D9FF] border border-[#38D9FF]/30 uppercase">
              SYS
            </span>
          </div>
          <span className="text-[9px] font-mono-tech tracking-[0.25em] text-[#8993A8] uppercase">
            Engineering What's Next
          </span>
        </div>
      )}
    </div>
  );
};
