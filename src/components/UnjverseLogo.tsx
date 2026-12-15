import React from 'react';

const EMBLEM_SRC = '/assets/unj-orbit-emblem.png';
const WORDMARK_LIGHT_SRC = '/assets/unjverse-wordmark-light.png';
const WORDMARK_DARK_SRC = '/assets/unjverse-wordmark-dark.png';

interface EmblemProps {
  className?: string;
}

/**
 * Exact transparent UNJ Orbit Emblem asset.
 * Blends directly onto any surface (#0D3B28 / #085E45 / white) without any background box.
 */
export const UnjOrbitEmblem: React.FC<EmblemProps> = ({
  className = 'w-36 h-24',
}) => {
  return (
    <div
      className={`relative flex items-center justify-center shrink-0 ${className}`}
    >
      <img
        src={EMBLEM_SRC}
        alt="Lambang UNJVERSE"
        className="w-full h-full object-contain select-none pointer-events-none"
      />
    </div>
  );
};

interface WordmarkProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Exact transparent UNJVERSE Wordmark asset.
 * Zero background container — blends seamlessly onto dark green headers (variant="light")
 * and light surfaces (variant="dark").
 */
export const UnjverseWordmark: React.FC<WordmarkProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const sizeClass =
    size === 'lg'
      ? 'h-14 sm:h-16 w-auto'
      : size === 'sm'
      ? 'h-8 sm:h-9 w-auto'
      : 'h-11 sm:h-12 w-auto';

  return (
    <div className="inline-flex items-center justify-center shrink-0">
      <img
        src={variant === 'light' ? WORDMARK_LIGHT_SRC : WORDMARK_DARK_SRC}
        alt="UNJVERSE — Every Events, One Universe."
        className={`${sizeClass} object-contain select-none pointer-events-none`}
      />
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
  size = 'md',
}) => {
  const emblemSize =
    size === 'lg'
      ? 'w-16 h-10 sm:w-20 sm:h-12'
      : size === 'sm'
      ? 'w-11 h-7 sm:w-12 sm:h-8'
      : 'w-14 h-9 sm:w-16 sm:h-10';

  return (
    <div className="inline-flex items-center gap-1.5 sm:gap-2 shrink-0">
      <UnjOrbitEmblem className={emblemSize} />
      <UnjverseWordmark variant={variant} size={size} />
    </div>
  );
};
