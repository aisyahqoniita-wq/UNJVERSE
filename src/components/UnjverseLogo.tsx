import React from 'react';

const EMBLEM_SRC =
  '/assets/aistudio/Gemini_Generated_Image_h1n5nah1n5nah1n5_8acad9f7.jpeg';
const WORDMARK_SRC =
  '/assets/aistudio/Gemini_Generated_Image_5mvmg05mvmg05mvm_49f7476b.jpeg';

interface EmblemProps {
  className?: string;
}

/**
 * Exact UNJ Orbit Emblem asset from user reference.
 * Blends seamlessly into dark-green (#0D3B28 / #085E45) surfaces without altering any detail or color.
 */
export const UnjOrbitEmblem: React.FC<EmblemProps> = ({
  className = 'w-32 h-24',
}) => {
  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center shrink-0 ${className}`}
    >
      <img
        src={EMBLEM_SRC}
        alt="Lambang UNJVERSE"
        className="w-full h-full object-contain scale-[1.32] select-none pointer-events-none"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 65% at 50% 50%, black 65%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 72% 65% at 50% 50%, black 65%, transparent 100%)',
        }}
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
 * Exact UNJVERSE Wordmark asset from user reference.
 * Preserves exact typography, gold/green gradients, shooting-star V, 4-point star, and tagline.
 */
export const UnjverseWordmark: React.FC<WordmarkProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const sizeClass =
    size === 'lg'
      ? 'h-16 w-48'
      : size === 'sm'
      ? 'h-9 w-28'
      : 'h-12 w-36';

  if (variant === 'light') {
    return (
      <div
        className={`bg-white rounded-xl px-2 py-0.5 flex items-center justify-center overflow-hidden shadow-xs shrink-0 ${sizeClass}`}
      >
        <img
          src={WORDMARK_SRC}
          alt="UNJVERSE — Every Events, One Universe."
          className="w-full h-full object-contain scale-[1.45] select-none pointer-events-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center overflow-hidden shrink-0 ${sizeClass}`}
    >
      <img
        src={WORDMARK_SRC}
        alt="UNJVERSE — Every Events, One Universe."
        className="w-full h-full object-contain scale-[1.48] mix-blend-multiply select-none pointer-events-none"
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
    size === 'lg' ? 'w-16 h-12' : size === 'sm' ? 'w-11 h-9' : 'w-14 h-11';

  return (
    <div className="inline-flex items-center gap-1.5 shrink-0">
      <UnjOrbitEmblem className={emblemSize} />
      <UnjverseWordmark variant={variant} size={size} />
    </div>
  );
};
