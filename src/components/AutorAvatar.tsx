import React, { useState } from 'react';
import { cn } from '../lib/utils';

/**
 * Autores que cuentan con retrato ilustrado en tinta china (`public/autores/<id>.webp`).
 * Para sumar nuevos retratos en futuras tandas, basta con agregar el WebP y su id acá.
 */
export const AUTOR_PORTRAITS: ReadonlySet<string> = new Set([
  // Psicoanálisis
  'freud',
  'lacan',
  'klein',
  'winnicott',
  'anna-freud',
  // Desarrollo y Cognición
  'piaget',
  'vygotsky',
  // TCC y Neurociencias
  'beck',
  'luria',
  // Social e Institucional
  'lewin',
  'milgram',
  // Sistémica y Humanista
  'bateson',
  'rogers',
  // Epistemología y Lenguaje
  'saussure',
  'kuhn',
  // Filosofía y Fenomenología
  'hegel',
  'foucault',
  'arendt',
  // Referentes UBA / Argentina
  'pichon-riviere',
  'bleger',
]);

export function getAutorPortraitUrl(autorId: string): string | null {
  return AUTOR_PORTRAITS.has(autorId) ? `/autores/${autorId}.webp` : null;
}

function getInitials(nombre: string, apellidoCorto: string): string {
  const cleaned = nombre
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0 && !/^(de|del|la|las|los|y|e|von|van)$/i.test(token));

  if (cleaned.length >= 2) {
    const first = cleaned[0][0] ?? '';
    const last = cleaned[cleaned.length - 1][0] ?? '';
    return `${first}${last}`.toUpperCase();
  }
  return apellidoCorto.slice(0, 2).toUpperCase();
}

interface AutorAvatarProps {
  autorId: string;
  nombre: string;
  apellidoCorto: string;
  size?: 'card' | 'modal';
  className?: string;
}

export const AutorAvatar: React.FC<AutorAvatarProps> = ({
  autorId,
  nombre,
  apellidoCorto,
  size = 'card',
  className,
}) => {
  const portraitUrl = getAutorPortraitUrl(autorId);
  const [imgFailed, setImgFailed] = useState(false);

  const isModal = size === 'modal';
  const dimClass = isModal ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-14 h-14 sm:w-16 sm:h-16';
  const px = isModal ? 80 : 64;

  if (portraitUrl && !imgFailed) {
    return (
      <div
        className={cn(
          'relative shrink-0 rounded-2xl bg-[#FDFBF7] border border-ink/12 overflow-hidden shadow-xs',
          dimClass,
          className
        )}
      >
        <img
          src={portraitUrl}
          alt={`Retrato ilustrado de ${nombre}`}
          width={px}
          height={px}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  const initials = getInitials(nombre, apellidoCorto);

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative shrink-0 rounded-2xl bg-[#FDFBF7] border border-ink/12 overflow-hidden flex items-center justify-center select-none',
        dimClass,
        className
      )}
    >
      {/* Aguada dual bordó–violeta clara a juego con la serie de retratos */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_78%,rgba(107,0,26,0.12),transparent_62%),radial-gradient(circle_at_78%_24%,rgba(90,0,153,0.10),transparent_62%)]" />
      {/* Marco interior tipo ex-libris editorial */}
      <div className="absolute inset-1.5 rounded-xl border border-ink/10 pointer-events-none" />
      <span
        className={cn(
          'relative font-serif font-bold tracking-tight text-ink/85 group-hover:text-bordo transition-colors',
          isModal ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
        )}
      >
        {initials}
      </span>
    </div>
  );
};
