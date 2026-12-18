import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn } from 'lucide-react';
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
  'jung',
  'bion',
  'dolto',
  'aulagnier',
  'ferenczi',
  'horney',
  'fromm',
  'adler',
  'bleuler',
  'rorschach',
  // Desarrollo y Cognición
  'piaget',
  'vygotsky',
  'skinner',
  'bowlby',
  'bruner',
  'erikson',
  'james',
  'kahneman',
  // TCC y Neurociencias
  'beck',
  'luria',
  'pavlov',
  'bandura',
  'kraepelin',
  'watson',
  'ellis',
  'kandel',
  // Social e Institucional
  'lewin',
  'milgram',
  'margaret-mead',
  'wundt',
  'moscovici',
  'castoriadis',
  'bourdieu',
  'asch',
  'goffman',
  'basaglia',
  'bauman',
  // Sistémica y Humanista
  'bateson',
  'rogers',
  'maslow',
  'minuchin',
  'watzlawick',
  'frankl',
  'boss',
  'binswanger',
  'selvini-palazzoli',
  // Epistemología y Lenguaje
  'saussure',
  'kuhn',
  'popper',
  'chomsky',
  'wittgenstein',
  'levi-strauss',
  'bachelard',
  'barthes',
  // Filosofía y Fenomenología
  'platon',
  'aristoteles',
  'descartes',
  'spinoza',
  'hume',
  'kant',
  'hegel',
  'kierkegaard',
  'nietzsche',
  'husserl',
  'jaspers',
  'heidegger',
  'benjamin',
  'horkheimer',
  'sartre',
  'merleau-ponty',
  'adorno',
  'foucault',
  'arendt',
  'deleuze',
  'habermas',
  'derrida',
  'butler',
  // Referentes UBA / Argentina
  'ramos-mejia',
  'korn',
  'pinero',
  'ingenieros',
  'garma',
  'tobar-garcia',
  'telma-reca',
  'marie-langer',
  'pichon-riviere',
  'goldenberg',
  'bleger',
  'ulloa',
  'masotta',
  'aldo-schlemenson',
  'aberastury',
  'galende',
  'bleichmar',
  'samaja',
  'nasio',
  'mazzuca',
  'ferreiro',
  'pavlovsky',
  'knobel',
  'perosio',
  'korman',
  'diana-rabinovich',
  'ana-maria-fernandez',
  'stolkiner',
  'segato',
  'lombardi',
  'elida-fernandez',
  'norberto-rabinovich',
  'omar-mosquera',
  'siquier-de-ocampo',
  'baquero',
  'schejtman',
  'pablo-munoz',
  'keegan',
  'de-lellis',
  'michel-farina',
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
  subtitle?: string;
  size?: 'card' | 'modal';
  expandable?: boolean;
  className?: string;
}

export const AutorAvatar: React.FC<AutorAvatarProps> = ({
  autorId,
  nombre,
  apellidoCorto,
  subtitle,
  size = 'card',
  expandable = false,
  className,
}) => {
  const portraitUrl = getAutorPortraitUrl(autorId);
  const [imgFailed, setImgFailed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setIsExpanded(false);
  }, [autorId]);

  useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        e.preventDefault();
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isExpanded]);

  const isModal = size === 'modal';
  const dimClass = isModal ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-14 h-14 sm:w-16 sm:h-16';
  const px = isModal ? 80 : 64;

  if (portraitUrl && !imgFailed) {
    const imgElement = (
      <img
        src={portraitUrl}
        alt={`Retrato ilustrado de ${nombre}`}
        width={px}
        height={px}
        loading="lazy"
        decoding="async"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 group-hover/avatar:scale-105"
      />
    );

    const lightbox =
      isExpanded && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-ink/75 backdrop-blur-md"
              role="dialog"
              aria-modal="true"
              aria-label={`Retrato ampliado de ${nombre}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(false);
              }}
            >
              <div
                className="relative w-full max-w-md rounded-3xl bg-[#FDFBF7] border border-ink/12 shadow-2xl p-4 sm:p-5 text-ink"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  aria-label="Cerrar retrato ampliado"
                  className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-bordo text-ink hover:text-white border border-ink/10 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>

                <div className="rounded-2xl overflow-hidden border border-ink/10 bg-[#FDFBF7]">
                  <img
                    src={portraitUrl}
                    alt={`Retrato ilustrado de ${nombre}`}
                    width={512}
                    height={512}
                    className="w-full aspect-square object-cover block"
                  />
                </div>

                <div className="mt-3.5 px-1 flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-ink leading-tight">
                      {nombre}
                    </h3>
                    {subtitle && (
                      <p className="text-xs font-medium text-muted mt-0.5 truncate">{subtitle}</p>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold text-bordo/70 shrink-0">
                    Tinta china · Ψ UBA
                  </span>
                </div>
              </div>
            </div>,
            document.body
          )
        : null;

    if (expandable) {
      return (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(true);
            }}
            aria-label={`Ampliar retrato ilustrado de ${nombre}`}
            title="Click para ampliar retrato"
            className={cn(
              'group/avatar relative shrink-0 rounded-2xl bg-[#FDFBF7] border border-ink/12 hover:border-bordo overflow-hidden shadow-xs cursor-zoom-in transition-colors focus:outline-none focus:ring-2 focus:ring-bordo/30',
              dimClass,
              className
            )}
          >
            {imgElement}
            <span
              aria-hidden="true"
              className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-white/90 text-bordo shadow-xs flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity"
            >
              <ZoomIn size={11} />
            </span>
          </button>
          {lightbox}
        </>
      );
    }

    return (
      <div
        className={cn(
          'relative shrink-0 rounded-2xl bg-[#FDFBF7] border border-ink/12 overflow-hidden shadow-xs',
          dimClass,
          className
        )}
      >
        {imgElement}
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
