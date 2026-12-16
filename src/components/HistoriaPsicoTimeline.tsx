import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles, History, ArrowUpRight } from 'lucide-react';
import { AUTORES, AutorProfile } from '../data/autores';
import { cn } from '../lib/utils';

type EtapaId =
  | 'todas'
  | 'raices'
  | 'filo'
  | 'resistencia'
  | 'independencia'
  | 'presente';

interface HitoHistorico {
  id: string;
  year: string;
  title: string;
  etapa: Exclude<EtapaId, 'todas'>;
  etapaLabel: string;
  destacado?: boolean;
  summary: string;
  perlita?: string;
  autorIds?: string[];
}

const ETAPAS: readonly { id: EtapaId; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'raices', label: '1898–1930 · Raíces' },
  { id: 'filo', label: '1942–1957 · Nace en Filo' },
  { id: 'resistencia', label: '1961–1983 · Efervescencia y resistencia' },
  { id: 'independencia', label: '1985 · Independencia UBA' },
  { id: 'presente', label: '1990–hoy · Presente' }
] as const;

const HITOS_HISTORIA: readonly HitoHistorico[] = [
  {
    id: 'pinero-1898',
    year: '1898–1901',
    title: 'Primeros laboratorios de psicología experimental en Buenos Aires',
    etapa: 'raices',
    etapaLabel: 'Raíces pre-profesionales',
    summary:
      'Horacio Piñero funda el primer laboratorio de psicología experimental en el Colegio Nacional de Buenos Aires (1898) y luego en la Facultad de Filosofía y Letras de la UBA (1901), siguiendo la tradición clínica francesa (Charcot, Ribot) y experimental alemana (Wundt).',
    perlita:
      'Mucho antes de que existiera la carrera, Psicología ya se enseñaba como cátedra dentro de Filosofía y Letras.'
  },
  {
    id: 'sociedad-1908',
    year: '1908',
    title: 'Sociedad de Psicología de Buenos Aires y generación del centenario',
    etapa: 'raices',
    etapaLabel: 'Raíces pre-profesionales',
    summary:
      'Horacio Piñero, José Ingenieros y Francisco de Veyga impulsan la primera sociedad psicológica de América Latina, articulando psicopatología, criminología, medicina legal y filosofía.',
    perlita:
      'Hacia fines de los años 20 llega la reacción antipositivista (Alejandro Korn, Coriolano Alberini) y en 1930 visita Buenos Aires Wolfgang Köhler, difundiendo la Psicología de la Gestalt.',
    autorIds: ['kohler']
  },
  {
    id: 'apa-1942',
    year: '1942',
    title: 'Fundación de la Asociación Psicoanalítica Argentina (APA)',
    etapa: 'filo',
    etapaLabel: 'Psicoanálisis y nacimiento en Filo',
    summary:
      'Ángel Garma, Celes Cárcamo, Enrique Pichon-Rivière, Arnaldo Rascovsky, Guillermo Ferrari Hardoy y Marie Langer fundan la APA, primera institución psicoanalítica de habla hispana reconocida por la IPA.',
    perlita:
      'Arminda Aberastury ("la Negra"), compañera de Pichon-Rivière, introduce a Melanie Klein y funda el psicoanálisis de niños y adolescentes en el Río de la Plata.',
    autorIds: ['pichon-riviere', 'aberastury', 'klein']
  },
  {
    id: 'tucuman-1954',
    year: '1954',
    title: 'Primer Congreso Argentino de Psicología (Tucumán)',
    etapa: 'filo',
    etapaLabel: 'Psicoanálisis y nacimiento en Filo',
    summary:
      'Reúne a académicos de todo el país y aprueba la recomendación histórica de crear la carrera universitaria de Psicología en las universidades nacionales (Rosario abre en 1955; UBA, en 1957).'
  },
  {
    id: 'creacion-uba-1957',
    year: '1957',
    title: 'Nace la Licenciatura en Psicología en la UBA (dentro de Filosofía y Letras)',
    etapa: 'filo',
    etapaLabel: 'Psicoanálisis y nacimiento en Filo',
    destacado: true,
    summary:
      'El 14 de marzo de 1957 se crea oficialmente la carrera de Psicología en la UBA bajo el ala de la Facultad de Filosofía y Letras. Sus primeros profesores (José Bleger, Fernando Ulloa, Arminda Aberastury, Telma Reca, Marcos Victoria, Enrique Butelman) sellan una impronta clínica, filosófica y social única.',
    perlita:
      'Durante 28 años (1957–1985), Psicología convivió con Filosofía, Letras, Historia y Antropología: de ahí viene el fuerte puente filosófico que todavía se respira en la cursada.',
    autorIds: ['bleger', 'ulloa', 'aberastury']
  },
  {
    id: 'primeros-graduados-1961',
    year: '1961–1962',
    title: 'Primeras camadas de psicólogos graduados y expansión hospitalaria',
    etapa: 'resistencia',
    etapaLabel: 'Efervescencia y resistencia',
    summary:
      'Egresan las primeras promociones de Psicología UBA e irrumpen en servicios hospitalarios (como el mítico Servicio de Psicopatología del Policlínico de Lanús dirigido por Mauricio Goldenberg), escuelas e instituciones comunitarias.',
    autorIds: ['bleger', 'pavlovsky', 'knobel']
  },
  {
    id: 'masotta-lacan-1964',
    year: '1964–1974',
    title: 'Oscar Masotta introduce a Jacques Lacan en Buenos Aires',
    etapa: 'resistencia',
    etapaLabel: 'Efervescencia y resistencia',
    summary:
      'Desde la filosofía, la semiología y el arte de vanguardia, Oscar Masotta difunde la enseñanza de Jacques Lacan en conferencias, grupos de estudio y libros, hasta fundar en 1974 la Escuela Freudiana de Buenos Aires (EFBA).',
    perlita:
      'Argentina se convierte así en uno de los mayores polos mundiales de lectura y práctica del psicoanálisis lacaniano.',
    autorIds: ['masotta', 'lacan']
  },
  {
    id: 'bastones-ley17132-1966',
    year: '1966–1967',
    title: 'Noche de los Bastones Largos y Ley 17.132 ("auxiliar del médico")',
    etapa: 'resistencia',
    etapaLabel: 'Efervescencia y resistencia',
    summary:
      'La intervención de la UBA en 1966 provoca la renuncia masiva de profesores fundadores. Al año siguiente, el decreto-ley 17.132 de la dictadura de Onganía subordina al psicólogo como "auxiliar" del médico y le prohíbe ejercer psicoterapia o psicoanálisis de modo autónomo.',
    perlita:
      'Durante casi dos décadas, los psicólogos lucharon gremial y académicamente contra esa prohibición absurda.'
  },
  {
    id: 'dictadura-1976',
    year: '1976–1983',
    title: 'Dictadura, "universidad de las catacumbas" y memoria',
    etapa: 'resistencia',
    etapaLabel: 'Efervescencia y resistencia',
    summary:
      'La última dictadura cívico-militar cierra temporalmente la inscripción, interviene planes, cesantea docentes y secuestra a decenas de estudiantes y profesionales —entre ellos Beatriz Perosio, presidenta de la APBA y la FePRA. La formación crítica sobrevive en grupos de estudio privados.',
    autorIds: ['ulloa', 'galende', 'bleichmar']
  },
  {
    id: 'ley-23277-1985',
    year: 'Sept. 1985',
    title: 'Ley 23.277: autonomía plena del ejercicio profesional',
    etapa: 'independencia',
    etapaLabel: 'El año bisagra (1985)',
    destacado: true,
    summary:
      'Con la recuperación democrática se sanciona la Ley Nacional 23.277 de Ejercicio Profesional de la Psicología: reconoce al psicólogo como profesional autónomo habilitado para el diagnóstico, la psicoterapia, la prevención y la investigación en todas las áreas.',
    perlita:
      'Termina oficialmente la era de la Ley 17.132 y nace el marco legal que todavía se estudia en Ética y Deontología.'
  },
  {
    id: 'facultad-plan-1985',
    year: 'Nov. 1985',
    title: 'Creación de la Facultad de Psicología UBA y Plan de Estudios 1985',
    etapa: 'independencia',
    etapaLabel: 'El año bisagra (1985)',
    destacado: true,
    summary:
      'El Consejo Superior de la UBA crea la Facultad de Psicología como unidad académica independiente de Filosofía y Letras y aprueba el Plan de Estudios 1985 (CBC + Ciclo de Formación General + Ciclo de Formación Profesional), con sedes en Independencia e Hipólito Yrigoyen.',
    perlita:
      'Ese Plan 1985 —con la posterior incorporación de las Prácticas y la Tesis— es el tronco exacto de las 28 materias que recorrés en este mapa.',
    autorIds: ['stolkiner', 'ana-maria-fernandez', 'samaja']
  },
  {
    id: 'salud-mental-2010',
    year: '2010',
    title: 'Ley Nacional de Salud Mental N° 26.657',
    etapa: 'presente',
    etapaLabel: 'Expansión y presente',
    summary:
      'Consagra el enfoque de derechos humanos, el abordaje interdisciplinario en pie de igualdad, la presunción de capacidad y el horizonte de desmanicomialización y dispositivos comunitarios.',
    autorIds: ['galende', 'stolkiner', 'basaglia']
  },
  {
    id: 'tesis-2013',
    year: '2013',
    title: 'Incorporación de la Tesis de Licenciatura (Res. CS 6768/13)',
    etapa: 'presente',
    etapaLabel: 'Expansión y presente',
    summary:
      'Se formaliza la Tesis de Licenciatura como instancia integradora obligatoria para ingresantes desde 2011, coronando el recorrido de Prácticas Profesionales y de Investigación.'
  },
  {
    id: 'pluralismo-hoy',
    year: 'Hoy',
    title: 'Pluralismo teórico y nuevos cruces contemporáneos',
    etapa: 'presente',
    etapaLabel: 'Expansión y presente',
    summary:
      'La Facultad convive hoy con una diversidad cada vez más marcada: psicoanálisis (freudiano, lacaniano, inglés, grupal), TCC, neurociencias, sistémica, salud colectiva, estudios de género, bioética y tecnologías digitales (IA y subjetividad).',
    autorIds: ['keegan', 'schejtman', 'segato', 'baquero']
  }
];

interface HistoriaPsicoTimelineProps {
  onSelectAutor: (autor: AutorProfile) => void;
}

export function HistoriaPsicoTimeline({ onSelectAutor }: HistoriaPsicoTimelineProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedEtapa, setSelectedEtapa] = useState<EtapaId>('todas');

  const autoresById = useMemo(() => {
    const map = new Map<string, AutorProfile>();
    for (const autor of AUTORES) {
      map.set(autor.id, autor);
    }
    return map;
  }, []);

  const visibleHitos = useMemo(() => {
    if (selectedEtapa === 'todas') return HITOS_HISTORIA;
    return HITOS_HISTORIA.filter((h) => h.etapa === selectedEtapa);
  }, [selectedEtapa]);

  return (
    <div className="mt-8 rounded-2xl border border-violeta/20 bg-gradient-to-br from-violeta/[0.03] via-paper to-bordo/[0.03] overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full p-5 sm:p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-violeta/[0.03] transition-colors cursor-pointer"
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-violeta/10 text-violeta flex items-center justify-center shrink-0 mt-0.5">
            <History size={18} />
          </div>
          <div className="min-w-0 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-violeta flex items-center gap-1.5">
              <Sparkles size={12} className="shrink-0" />
              Bonus track · Gema histórica
            </p>
            <h3 className="text-base sm:text-lg font-serif font-bold text-ink leading-snug">
              Línea histórica de la Psicología en Argentina y Psico UBA (1898 – hoy)
            </h3>
            <p className="text-xs text-muted leading-relaxed max-w-2xl">
              De los primeros laboratorios en Filosofía y Letras (1898) y la creación de la carrera
              (1957) hasta la Ley 23.277, la independencia de la Facultad y el Plan 1985.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-violeta/25 text-violeta text-xs font-bold whitespace-nowrap shrink-0 self-start sm:self-center shadow-xs">
          {isOpen ? 'Ocultar línea histórica' : 'Abrir línea histórica'}
          <ChevronDown
            size={14}
            className={cn('transition-transform duration-200', isOpen && 'rotate-180')}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-ink/8 space-y-5">
              {/* Era Filters */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {ETAPAS.map((etapa) => {
                  const active = selectedEtapa === etapa.id;
                  return (
                    <button
                      key={etapa.id}
                      type="button"
                      onClick={() => setSelectedEtapa(etapa.id)}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-[11px] font-bold transition-all border whitespace-nowrap cursor-pointer',
                        active
                          ? 'bg-violeta border-violeta text-white'
                          : 'bg-white border-ink/10 text-muted hover:border-violeta/40 hover:text-violeta'
                      )}
                    >
                      {etapa.label}
                    </button>
                  );
                })}
              </div>

              {/* Vertical Editorial Timeline */}
              <ol className="relative border-l-2 border-bordo/20 ml-2.5 sm:ml-3 space-y-5">
                {visibleHitos.map((hito) => {
                  const linkedAutores = (hito.autorIds ?? [])
                    .map((id) => autoresById.get(id))
                    .filter((a): a is AutorProfile => Boolean(a));

                  return (
                    <li key={hito.id} className="pl-5 sm:pl-6 relative">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -left-[7px] top-1.5 w-3 h-3 rounded-full border-2',
                          hito.destacado
                            ? 'bg-bordo border-bordo ring-4 ring-bordo/15'
                            : 'bg-white border-bordo/60'
                        )}
                      />

                      <div
                        className={cn(
                          'p-4 sm:p-5 rounded-2xl border transition-colors space-y-2.5',
                          hito.destacado
                            ? 'bg-white border-bordo/30 shadow-xs'
                            : 'bg-white/85 border-ink/8'
                        )}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={cn(
                              'px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums',
                              hito.destacado
                                ? 'bg-bordo text-white'
                                : 'bg-bordo/10 text-bordo'
                            )}
                          >
                            {hito.year}
                          </span>
                          <span className="text-[11px] font-semibold text-muted">
                            {hito.etapaLabel}
                          </span>
                        </div>

                        <h4 className="text-sm sm:text-base font-serif font-bold text-ink leading-snug">
                          {hito.title}
                        </h4>

                        <p className="text-xs sm:text-sm text-muted leading-relaxed">
                          {hito.summary}
                        </p>

                        {hito.perlita && (
                          <p className="text-xs text-ink/90 bg-paper border border-ink/8 rounded-xl px-3.5 py-2 leading-relaxed">
                            <span className="font-bold text-violeta">Dato nerd:</span>{' '}
                            {hito.perlita}
                          </p>
                        )}

                        {linkedAutores.length > 0 && (
                          <div className="pt-1 flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-semibold text-muted mr-1">
                              Ver ficha:
                            </span>
                            {linkedAutores.map((autor) => (
                              <button
                                key={autor.id}
                                type="button"
                                onClick={() => onSelectAutor(autor)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-paper border border-ink/10 text-[11px] font-bold text-ink hover:border-bordo hover:text-bordo transition-colors cursor-pointer"
                              >
                                {autor.apellidoCorto}
                                <ArrowUpRight size={11} className="text-bordo" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
