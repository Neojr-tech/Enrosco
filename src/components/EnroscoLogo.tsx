import React from 'react';

interface EnroscoLogoProps {
  variant?: 'horizontal' | 'vertical' | 'symbol-only';
  size?: 'sm' | 'md' | 'lg' | 'gallery';
  className?: string;
}

export const EnroscoLogo: React.FC<EnroscoLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  className = '',
}) => {
  // 1. Apenas o símbolo (para menu recolhido ou compactos)
  if (variant === 'symbol-only') {
    return (
      <div className={`inline-flex items-center justify-center select-none ${className}`}>
        <img
          src="/assets/logo/Logo_Enrosco_image.png"
          alt="Enrosco"
          className="h-8 w-auto object-contain pointer-events-none drop-shadow-[0_2px_12px_rgba(225,29,72,0.25)]"
          draggable={false}
        />
      </div>
    );
  }

  // 2. Composição Vertical (Topo do menu lateral: [SÍMBOLO] acima de [NOME])
  if (variant === 'vertical') {
    const symbolSizes = {
      sm: 'h-9 sm:h-10',
      md: 'h-11 sm:h-12',
      lg: 'h-14 sm:h-16',
      gallery: 'h-16 sm:h-20',
    }[size];

    const nameSizes = {
      sm: 'h-4 sm:h-5',
      md: 'h-5 sm:h-6',
      lg: 'h-6 sm:h-7',
      gallery: 'h-8 sm:h-10',
    }[size];

    return (
      <div className={`flex flex-col items-center justify-center text-center select-none ${className}`}>
        <img
          src="/assets/logo/Logo_Enrosco_image.png"
          alt="Símbolo Enrosco"
          className={`${symbolSizes} w-auto object-contain pointer-events-none drop-shadow-[0_3px_16px_rgba(225,29,72,0.25)]`}
          draggable={false}
        />
        <img
          src="/assets/logo/Logo_Enrosco_nome.png"
          alt="Enrosco"
          className={`${nameSizes} w-auto object-contain mt-1 pointer-events-none drop-shadow-[0_2px_10px_rgba(168,85,247,0.2)]`}
          draggable={false}
        />
      </div>
    );
  }

  // 3. Composição Horizontal (Topo da Galeria: [SÍMBOLO] à esquerda, [NOME] à direita com equilíbrio óptico)
  const isGallery = size === 'gallery' || size === 'lg';
  const symbolHeight = isGallery
    ? 'h-14 sm:h-16 md:h-20 lg:h-22'
    : size === 'sm'
    ? 'h-8 sm:h-9'
    : 'h-10 sm:h-12';

  const nameHeight = isGallery
    ? 'h-12 sm:h-14 md:h-18 lg:h-20'
    : size === 'sm'
    ? 'h-6 sm:h-7'
    : 'h-8 sm:h-9';

  return (
    <div
      className={`inline-flex items-center justify-center gap-2 sm:gap-3 md:gap-3.5 select-none ${className}`}
    >
      <img
        src="/assets/logo/Logo_Enrosco_image.png"
        alt="Símbolo Enrosco"
        className={`${symbolHeight} w-auto object-contain pointer-events-none drop-shadow-[0_4px_24px_rgba(225,29,72,0.28)]`}
        draggable={false}
      />
      <img
        src="/assets/logo/Logo_Enrosco_nome.png"
        alt="Enrosco"
        className={`${nameHeight} w-auto object-contain pointer-events-none drop-shadow-[0_4px_24px_rgba(168,85,247,0.25)]`}
        draggable={false}
      />
    </div>
  );
};



