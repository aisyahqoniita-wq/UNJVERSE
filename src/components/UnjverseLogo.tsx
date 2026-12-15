import React from 'react';

interface UnjverseLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const UnjverseLogo: React.FC<UnjverseLogoProps> = ({
  variant = 'light',
  showTagline = false,
  size = 'md',
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0B2E22]';
  const subColor = variant === 'light' ? 'text-white/80' : 'text-[#085E45]';

  const emblemSize =
    size === 'lg' ? 'w-14 h-14' : size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const titleSize =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <div className={`${emblemSize} relative flex items-center justify-center shrink-0`}>
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="unjOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F7DC3D" />
              <stop offset="100%" stopColor="#085E45" />
            </linearGradient>
          </defs>
          {/* Orbit ring matching UNJVERSE crest */}
          <ellipse
            cx="32"
            cy="32"
            rx="28"
            ry="13"
            transform="rotate(-24 32 32)"
            fill="none"
            stroke="#F7DC3D"
            strokeWidth="3.5"
          />
          <circle cx="32" cy="32" r="20" fill="#F7DC3D" />
          <circle cx="32" cy="32" r="16" fill="#085E45" />
          {/* Campus torch / book / lotus motif inspired by UNJ emblem */}
          <path
            d="M32 19 C28 24, 26 28, 26 33 C26 37.5, 28.8 41, 32 42 C35.2 41, 38 37.5, 38 33 C38 28, 36 24, 32 19 Z"
            fill="#F7DC3D"
          />
          <path
            d="M22 33 C22 38.5, 26.5 43, 32 43 C37.5 43, 42 38.5, 42 33"
            fill="none"
            stroke="#F7DC3D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M32 23 L32 38 M28 29 L32 26 L36 29"
            stroke="#085E45"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${titleSize} ${textColor}`}
        >
          UNJ<span className="text-[#F7DC3D]">VERSE</span>
        </span>
        {showTagline && (
          <span className={`text-[10px] font-medium mt-0.5 whitespace-nowrap ${subColor}`}>
            Every Campus Event, One Universe.
          </span>
        )}
      </div>
    </div>
  );
};
