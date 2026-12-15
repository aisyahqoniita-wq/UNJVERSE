import React, { useId } from 'react';

interface EmblemProps {
  className?: string;
}

/**
 * Detailed vector recreation of the UNJ Orbit Emblem Crest
 * (scalloped golden-yellow UNJ crest, flaming torch, wings, pen nib,
 * "UNIVERSITAS NEGERI JAKARTA" curved text, gold-emerald cosmic orbital ring, and 4-point stars).
 */
export const UnjOrbitEmblem: React.FC<EmblemProps> = ({ className = 'w-14 h-14' }) => {
  const uid = useId().replace(/:/g, '');
  const orbitGoldId = `orbitGold-${uid}`;
  const orbitTealId = `orbitTeal-${uid}`;
  const crestYellowId = `crestYellow-${uid}`;
  const flameGradId = `flameGrad-${uid}`;
  const textArcId = `textArc-${uid}`;
  const glowFilterId = `starGlow-${uid}`;

  return (
    <svg
      viewBox="0 0 220 150"
      className={className}
      role="img"
      aria-label="Logo Lambang UNJVERSE"
    >
      <defs>
        <linearGradient id={orbitGoldId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F5B82E" />
          <stop offset="45%" stopColor="#F7DC3D" />
          <stop offset="100%" stopColor="#38B296" />
        </linearGradient>
        <linearGradient id={orbitTealId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F7DC3D" />
          <stop offset="50%" stopColor="#5BE2C8" />
          <stop offset="100%" stopColor="#085E45" />
        </linearGradient>
        <radialGradient id={crestYellowId} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFE95C" />
          <stop offset="65%" stopColor="#F7DC3D" />
          <stop offset="100%" stopColor="#E6B800" />
        </radialGradient>
        <linearGradient id={flameGradId} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#D9381E" />
          <stop offset="55%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#F7DC3D" />
        </linearGradient>
        <filter id={glowFilterId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <path id={textArcId} d="M 76,80 A 34,34 0 0,0 144,80" />
      </defs>

      {/* Back half of cosmic orbital ring */}
      <path
        d="M 28,96 C 14,72 48,40 112,26 C 172,13 206,24 202,48"
        fill="none"
        stroke={`url(#${orbitTealId})`}
        strokeWidth="6.5"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M 18,104 C 36,128 112,118 176,82 C 204,66 212,42 194,28"
        fill="none"
        stroke={`url(#${orbitGoldId})`}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Scalloped UNJ Outer Crest */}
      <g transform="translate(110, 74)">
        {/* Outer Dark Green Border */}
        <path
          d="M 0,-52 C 9,-52 14,-46 21,-45 C 29,-44 35,-38 38,-31 C 42,-23 48,-17 48,-9 C 48,-1 51,6 48,14 C 46,22 41,28 36,34 C 31,40 24,45 16,47 C 8,49 4,53 0,53 C -4,53 -8,49 -16,47 C -24,45 -31,40 -36,34 C -41,28 -46,22 -48,14 C -51,6 -48,-1 -48,-9 C -48,-17 -42,-23 -38,-31 C -35,-38 -29,-44 -21,-45 C -14,-46 -9,-52 0,-52 Z"
          fill="#085E45"
          stroke="#F7DC3D"
          strokeWidth="2.2"
        />
        {/* Golden Yellow Scalloped Body */}
        <path
          d="M 0,-47 C 8,-47 13,-42 19,-41 C 26,-40 31,-34 34,-28 C 38,-21 43,-15 43,-8 C 43,-1 46,5 43,12 C 41,19 37,25 32,30 C 28,36 21,40 14,42 C 7,44 3,47 0,47 C -3,47 -7,44 -14,42 C -21,40 -28,36 -32,30 C -37,25 -41,19 -43,12 C -46,5 -43,-1 -43,-8 C -43,-15 -38,-21 -34,-28 C -31,-34 -26,-40 -19,-41 C -13,-42 -8,-47 0,-47 Z"
          fill={`url(#${crestYellowId})`}
          stroke="#0B2E22"
          strokeWidth="1.2"
        />

        {/* Stylized Garuda / Lotus Wings (4 feathers each side) */}
        <g fill="#085E45">
          {/* Left wing */}
          <path d="M -6,14 C -18,12 -28,2 -32,-14 C -24,-9 -17,-3 -11,5 Z" />
          <path d="M -7,18 C -20,17 -30,9 -35,-4 C -26,1 -18,6 -11,12 Z" />
          <path d="M -7,22 C -20,22 -29,16 -33,6 C -25,10 -17,14 -10,18 Z" />
          <path d="M -6,26 C -17,27 -24,23 -28,16 C -21,18 -14,21 -8,23 Z" />
          {/* Right wing */}
          <path d="M 6,14 C 18,12 28,2 32,-14 C 24,-9 17,-3 11,5 Z" />
          <path d="M 7,18 C 20,17 30,9 35,-4 C 26,1 18,6 11,12 Z" />
          <path d="M 7,22 C 20,22 29,16 33,6 C 25,10 17,14 10,18 Z" />
          <path d="M 6,26 C 17,27 24,23 28,16 C 21,18 14,21 8,23 Z" />
        </g>

        {/* Center Flaming Torch Pillar */}
        <path
          d="M -6,-19 L 6,-19 L 4,-14 L 3.5,18 L 6,21 L -6,21 L -3.5,18 L -4,-14 Z"
          fill="#085E45"
        />
        <line x1="-1.5" y1="-13" x2="-1.5" y2="17" stroke="#F7DC3D" strokeWidth="1" opacity="0.7" />
        <line x1="1.5" y1="-13" x2="1.5" y2="17" stroke="#F7DC3D" strokeWidth="1" opacity="0.7" />

        {/* Fountain Pen Nib Base */}
        <path
          d="M -6,21 L 6,21 L 9,26 L 0,34 L -9,26 Z"
          fill="#085E45"
          stroke="#F7DC3D"
          strokeWidth="0.9"
        />
        <circle cx="0" cy="26.5" r="1.6" fill="#F7DC3D" />
        <line x1="0" y1="28" x2="0" y2="33" stroke="#F7DC3D" strokeWidth="0.9" />

        {/* Red-Orange-Yellow Torch Flame */}
        <path
          d="M 0,-40 C 5,-34 7,-27 4,-21 C 2,-19 -2,-19 -4,-21 C -7,-27 -5,-34 0,-40 Z"
          fill={`url(#${flameGradId})`}
        />
        <path
          d="M 0,-34 C 2.5,-30 3,-25 1,-21.5 C 0,-21 -1,-21.5 -1,-21.5 C -3,-25 -2.5,-30 0,-34 Z"
          fill="#F7DC3D"
        />
      </g>

      {/* Curved Text: UNIVERSITAS NEGERI JAKARTA */}
      <text
        fill="#0B2E22"
        fontSize="7.4"
        fontWeight="800"
        letterSpacing="0.85"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        <textPath href={`#${textArcId}`} startOffset="50%" textAnchor="middle">
          UNIVERSITAS NEGERI JAKARTA
        </textPath>
      </text>

      {/* Front luminous Cosmic Orbital Swoosh */}
      <path
        d="M 22,68 C 10,92 38,118 92,118 C 66,112 36,96 34,76 Z"
        fill={`url(#${orbitGoldId})`}
        filter={`url(#${glowFilterId})`}
      />
      <path
        d="M 24,104 C 44,126 114,124 176,84 C 194,72 204,54 198,38 C 192,26 174,24 152,32 C 174,30 186,36 188,46 C 190,62 162,88 112,106 C 68,120 34,114 24,104 Z"
        fill={`url(#${orbitGoldId})`}
        filter={`url(#${glowFilterId})`}
      />

      {/* Glowing 4-Point Cosmic Sparkle Stars */}
      <g filter={`url(#${glowFilterId})`}>
        {/* Gold 4-point star bottom-right */}
        <path
          d="M 164,108 L 167,116 L 175,119 L 167,122 L 164,130 L 161,122 L 153,119 L 161,116 Z"
          fill="#F7DC3D"
        />
        {/* Teal 4-point star top-left */}
        <path
          d="M 52,34 L 54.5,40.5 L 61,43 L 54.5,45.5 L 52,52 L 49.5,45.5 L 43,43 L 49.5,40.5 Z"
          fill="#5BE2C8"
        />
        {/* Small gold star top-left */}
        <path
          d="M 38,52 L 39.5,56 L 43.5,57.5 L 39.5,59 L 38,63 L 36.5,59 L 32.5,57.5 L 36.5,56 Z"
          fill="#F7DC3D"
        />
        {/* Small teal star right */}
        <path
          d="M 178,94 L 180,99 L 185,101 L 180,103 L 178,108 L 176,103 L 171,101 L 176,99 Z"
          fill="#5BE2C8"
        />
      </g>
    </svg>
  );
};

interface WordmarkProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Detailed vector recreation of the UNJVERSE Wordmark
 * ("UNJ" in gold gradient, "V" with shooting-star swoosh + 4-point star & sparkles,
 * "ERSE" in deep green or white/mint, and "Every Events, One Universe." subtitle).
 */
export const UnjverseWordmark: React.FC<WordmarkProps> = ({
  variant = 'light',
  showTagline = false,
  size = 'md',
}) => {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `wmGold-${uid}`;
  const greenGradId = `wmGreen-${uid}`;
  const starGradId = `wmStar-${uid}`;

  const heightClass =
    size === 'lg' ? 'h-14' : size === 'sm' ? 'h-8' : 'h-10';

  return (
    <div className="inline-flex flex-col items-start leading-none shrink-0">
      <svg
        viewBox="0 0 265 76"
        className={`${heightClass} w-auto`}
        role="img"
        aria-label="UNJVERSE"
      >
        <defs>
          <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7DC3D" />
            <stop offset="55%" stopColor="#EBB810" />
            <stop offset="100%" stopColor="#C98A00" />
          </linearGradient>
          <linearGradient id={greenGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={variant === 'light' ? '#FFFFFF' : '#085E45'} />
            <stop offset="100%" stopColor={variant === 'light' ? '#D6F5E8' : '#0B2E22'} />
          </linearGradient>
          <radialGradient id={starGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7B0" />
            <stop offset="65%" stopColor="#F7DC3D" />
            <stop offset="100%" stopColor="#D99B00" />
          </radialGradient>
        </defs>

        {/* UNJ in Slanted Gold Gradient */}
        <text
          x="4"
          y="58"
          transform="skewX(-10)"
          fill={`url(#${goldGradId})`}
          fontSize="41"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="-1"
        >
          UNJ
        </text>

        {/* Signature V with Shooting Star Swash */}
        <g>
          {/* Left stroke of V */}
          <polygon
            points="92,28 103,28 106,58 96,58"
            fill={variant === 'light' ? '#9CF2D5' : '#085E45'}
          />
          {/* Gold inner curved ribbon sweeping up */}
          <path
            d="M 96,58 C 108,45 126,24 152,16 C 132,26 116,44 106,58 Z"
            fill={`url(#${goldGradId})`}
          />
          {/* Primary Emerald/Mint Shooting Star Arc */}
          <path
            d="M 101,58 C 115,40 132,22 155,15 C 136,24 121,42 109,58 Z"
            fill={variant === 'light' ? '#F7DC3D' : '#0B2E22'}
          />
          {/* Glowing 4-point Star at tip */}
          <path
            d="M 157,5 L 160,12.5 L 167.5,15.5 L 160,18.5 L 157,26 L 154,18.5 L 146.5,15.5 L 154,12.5 Z"
            fill={`url(#${starGradId})`}
          />
          {/* 3 small sparkle stars above swoosh */}
          <path d="M 142,4 L 143,7 L 146,8 L 143,9 L 142,12 L 141,9 L 138,8 L 141,7 Z" fill="#F7DC3D" />
          <path d="M 134,11 L 134.8,13 L 137,13.8 L 134.8,14.6 L 134,16.8 L 133.2,14.6 L 131,13.8 L 133.2,13 Z" fill="#F7DC3D" />
          <path d="M 146,12 L 146.6,13.6 L 148.2,14.2 L 146.6,14.8 L 146,16.4 L 145.4,14.8 L 143.8,14.2 L 145.4,13.6 Z" fill="#F7DC3D" />
        </g>

        {/* ERSE in Slanted Green (or White on dark header) */}
        <text
          x="131"
          y="58"
          transform="skewX(-10)"
          fill={`url(#${greenGradId})`}
          fontSize="41"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="-1"
        >
          ERSE
        </text>

        {showTagline && (
          <text
            x="132"
            y="72"
            textAnchor="middle"
            fill={variant === 'light' ? '#F7DC3D' : '#B8860B'}
            fontSize="11.5"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
            letterSpacing="0.2"
          >
            Every Events, One Universe.
          </text>
        )}
      </svg>
    </div>
  );
};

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
  const emblemSize =
    size === 'lg' ? 'w-16 h-12' : size === 'sm' ? 'w-11 h-8' : 'w-13 h-10';

  return (
    <div className="inline-flex items-center gap-1.5 shrink-0">
      <UnjOrbitEmblem className={`${emblemSize} shrink-0`} />
      <UnjverseWordmark variant={variant} showTagline={showTagline} size={size} />
    </div>
  );
};
