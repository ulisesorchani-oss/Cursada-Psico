import React, { useState, useEffect, useMemo } from 'react';
import {
  FileText,
  ExternalLink,
  BookMarked,
  GraduationCap,
  PlayCircle,
  Calendar,
  Mail,
  Building2,
  FolderOpen,
  Instagram,
  Check,
  RotateCcw,
  AlertTriangle,
  Clock
} from 'lucide-react';
import { cn } from '../lib/utils';

const TESIS_PROGRESS_STORAGE_KEY = 'psi_uba_tesis_progress_v1';

interface TesisMilestone {
  id: string;
  step: string;
  label: string;
  detail: string;
}

const TESIS_MILESTONES: readonly TesisMilestone[] = [
  {
    id: 'tema-tutor',
    step: '01',
    label: 'Tema y Tutor/a acordados',
    detail: 'Definir recorte temático y acordar la dirección con un/a Profesor/a, JTP o ATP 1°.'
  },
  {
    id: 'nota-1',
    step: '02',
    label: 'Nota 1 presentada',
    detail: 'Formalizar el inicio en el Sistema Académico (con Práctica en curso o aprobada).'
  },
  {
    id: 'proyecto-aprobado',
    step: '03',
    label: 'Proyecto aprobado',
    detail: 'Plan de trabajo, objetivos, marco teórico y metodología avalados por tu tutoría.'
  },
  {
    id: 'redaccion-borrador',
    step: '04',
    label: 'Redacción de borrador',
    detail: 'Escritura completa del desarrollo (~25–30 carillas), devoluciones y citas en Normas APA.'
  },
  {
    id: 'entrega-escrita',
    step: '05',
    label: 'Nota 3 y tesis escrita aprobada',
    detail: 'Subir PDF, obtener aval del tutor/a, generar Nota 3 y recibir dictamen favorable del Jurado.'
  },
  {
    id: 'defensa-final',
    step: '06',
    label: 'Defensa final',
    detail: 'Exposición oral ante el Jurado con la totalidad de las materias del plan aprobadas.'
  }
] as const;

function loadTesisCompletedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(TESIS_PROGRESS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const validIds = new Set(TESIS_MILESTONES.map((m) => m.id));
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id))
      : [];
  } catch {
    return [];
  }
}

const UBA_TESIS_URL = 'https://www.psi.uba.ar/estudiantes.php?var=tesis_licenciatura/index.php';
const EDI_TESIS_URL = 'https://edipsicouba.net.ar/academico/que-es-la-tesis/';
const SISTEMA_ACADEMICO_URL = 'http://academica.psi.uba.ar/';
const MAGA_DRIVE_URL = 'https://drive.google.com/drive/folders/1CGyZY7Dl8Vg_QMafk95GGrWiGdAZOP7V';
const MAGA_IG_URL = 'https://www.instagram.com/maga.creaycomunica?cnvx=MWswMWZsMWhneW4zMA==';

const FORMAL_SPECS = [
  '25 a 30 carillas (sin anexos)',
  'Hoja A4',
  'Arial o Times New Roman 12',
  'Interlineado 1.5',
  'Normas APA'
] as const;

const DEFENSE_TURNS = ['Febrero–Marzo', 'Mayo', 'Julio', 'Septiembre', 'Diciembre'] as const;

interface TesisResource {
  title: string;
  source: string;
  format: string;
  description: string;
  url: string;
  kind: 'pdf' | 'video' | 'calendar';
}

const RESOURCES: TesisResource[] = [
  {
    title: 'Reglamento de Tesis de Licenciatura',
    source: 'Facultad de Psicología UBA',
    format: 'PDF oficial',
    description:
      'Marco normativo oficial con requisitos, plazos, conformación de jurados y pautas de evaluación.',
    url: 'https://www.psi.uba.ar/tesis_licenciatura/archivos/reglamento_tesis_licenciatura.pdf',
    kind: 'pdf'
  },
  {
    title: 'Instructivo para Alumnos actualizado',
    source: 'Facultad de Psicología UBA',
    format: 'PDF oficial',
    description:
      'Paso a paso de los trámites administrativos en el Sistema Académico (Nota 1 y entregas) y pautas formales de escritura.',
    url: 'https://www.psi.uba.ar/tesis_licenciatura/instructivo_alumnos.pdf',
    kind: 'pdf'
  },
  {
    title: 'Guía rápida de referencias · Normas APA',
    source: 'Facultad de Psicología UBA',
    format: 'PDF oficial',
    description:
      'Lineamientos oficiales de citación en texto y armado de referencias bibliográficas.',
    url: 'https://www.psi.uba.ar/tesis_licenciatura/archivos/guia_rapida_referencias_apa.pdf',
    kind: 'pdf'
  },
  {
    title: 'Pautas para un Lenguaje Inclusivo y No Discriminatorio',
    source: 'Facultad de Psicología UBA',
    format: 'PDF oficial',
    description:
      'Recomendaciones institucionales de redacción académica vigentes para la presentación de tesis.',
    url: 'https://www.psi.uba.ar/tesis_licenciatura/archivos/pautas_lenguaje_inclusivo.pdf',
    kind: 'pdf'
  },
  {
    title: 'Curso completo: Cómo hacer una Tesis',
    source: 'Centro de Estudiantes (CEP)',
    format: 'Playlist YouTube',
    description:
      'Videos orientativos publicados por el Centro de Estudiantes para despejar dudas sobre tema, metodología y escritura.',
    url: 'https://www.youtube.com/playlist?list=PLCy0hcTWg09Pa0TdE5vXdVyr_cXdviK1x',
    kind: 'video'
  },
  {
    title: 'Calendario de Tesis de Grado',
    source: 'Centro de Estudiantes (CEP)',
    format: 'Guía online',
    description:
      'Fechas límite de entrega de notas administrativas y turnos de defensa actualizados.',
    url: 'https://edipsicouba.net.ar/info-util/tesis-de-grado/',
    kind: 'calendar'
  }
];

interface KeyPoint {
  number: string;
  title: string;
  body: string;
}

const KEY_POINTS: KeyPoint[] = [
  {
    number: '01',
    title: '¿En qué consiste la Tesis?',
    body: 'Es un trabajo de integración final obligatorio para ingresantes desde 2011 (Res. CS 6768/13). Consiste en un trabajo escrito realizado con el acompañamiento de un/a Tutor/a y culmina con una defensa oral ante un Jurado compuesto por dos Profesores y/o JTP de la Facultad.'
  },
  {
    number: '02',
    title: 'Cuándo podés empezar (Nota 1)',
    body: 'Para iniciar la tesis y formalizar el vínculo académico con tu tutor/a mediante la Nota 1 alcanza con tener aprobada una Práctica Profesional (o de Investigación), o bien estar cursándola. Todas las notas administrativas se gestionan desde el Sistema Académico.'
  },
  {
    number: '03',
    title: '¿Quién puede ser Tutor/a?',
    body: 'Cualquier Profesor/a o JTP de la Facultad, o un ATP 1° con formación específica en la temática. Si tutorea por primera vez, debe adjuntar un CV abreviado con su actividad académica en la Facultad. Reglamentariamente podés cambiar de tutor/a hasta una (1) vez sin perjuicio.'
  },
  {
    number: '04',
    title: 'Evaluación escrita y defensa oral',
    body: 'El Jurado (2 profesores/JTP) califica el escrito como Aprobado o Desaprobado; si solicita correcciones, contás con 90 días para reenviarlo con aval de tutoría. Para defender oralmente necesitás el escrito aprobado y las 28 materias del plan aprobadas.'
  }
];

export function TesisSection() {
  const [completedIds, setCompletedIds] = useState<string[]>(loadTesisCompletedIds);

  useEffect(() => {
    try {
      window.localStorage.setItem(TESIS_PROGRESS_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [completedIds]);

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const totalMilestones = TESIS_MILESTONES.length;
  const completedCount = completedIds.length;
  const progressPct = Math.round((completedCount / totalMilestones) * 100);
  const nextMilestone = useMemo(
    () => TESIS_MILESTONES.find((m) => !completedSet.has(m.id)) ?? null,
    [completedSet]
  );

  const toggleMilestone = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="tesis"
      className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 sm:pb-28 scroll-mt-20"
    >
      <div className="bg-white border border-ink/8 rounded-3xl p-5 sm:p-8 lg:p-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-ink/8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-bordo">
                Instancia Final · Res. CS 6768/13
              </span>
              <div className="h-[1px] w-8 bg-bordo/30" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-ink text-balance">
              Tesis de Licenciatura
            </h2>
            <p className="text-sm sm:text-base text-muted mt-2 max-w-2xl leading-relaxed">
              Información oficial de la Facultad de Psicología UBA, guía del CEP y recursos prácticos
              de escritura y defensa compartidos con autorización estudiantil.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={UBA_TESIS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bordo text-white text-xs font-bold hover:bg-bordo-light transition-colors whitespace-nowrap"
            >
              Portal Oficial UBA
              <ExternalLink size={12} />
            </a>
            <a
              href={EDI_TESIS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-paper border border-ink/12 text-ink text-xs font-bold hover:border-bordo hover:text-bordo transition-colors whitespace-nowrap"
            >
              ¿Qué es la Tesis? (CEP)
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {/* Interactive Tesis Progress Tracker */}
        <div className="pb-8 mb-8 border-b border-ink/8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg sm:text-xl font-serif font-bold text-ink">
                  Seguimiento de tu Tesis
                </h3>
                <span className="text-xs font-bold text-bordo tabular-nums">
                  {completedCount} de {totalMilestones} hitos · {progressPct}%
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted">
                {nextMilestone ? (
                  <>
                    Próximo paso sugerido:{' '}
                    <span className="font-semibold text-ink">{nextMilestone.label}</span>. Tocá cada
                    hito para registrar tu avance.
                  </>
                ) : (
                  <span className="font-semibold text-emerald-700">
                    ¡Completaste todos los hitos de la Tesis de Licenciatura!
                  </span>
                )}
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted shrink-0">
              <span>Guardado en este dispositivo</span>
              {completedCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setCompletedIds([])}
                    className="inline-flex items-center gap-1.5 font-semibold text-muted hover:text-bordo transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    Reiniciar
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Visual Progress Bar */}
          <div
            role="progressbar"
            aria-label="Progreso de la Tesis de Licenciatura"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2.5 w-full bg-paper rounded-full overflow-hidden border border-ink/6"
          >
            <div
              className={cn(
                'h-full rounded-full transition-all duration-300 ease-out',
                progressPct === 100 ? 'bg-emerald-700' : 'bg-bordo'
              )}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Interactive Milestones Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {TESIS_MILESTONES.map((milestone) => {
              const isDone = completedSet.has(milestone.id);
              const isNext = nextMilestone?.id === milestone.id;

              return (
                <button
                  key={milestone.id}
                  type="button"
                  role="checkbox"
                  aria-checked={isDone}
                  onClick={() => toggleMilestone(milestone.id)}
                  className={cn(
                    'text-left p-4 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-bordo/40',
                    isDone
                      ? 'bg-emerald-50/60 border-emerald-700/25 hover:border-emerald-700/45'
                      : isNext
                        ? 'bg-paper border-bordo/35 hover:border-bordo'
                        : 'bg-paper/70 border-ink/8 hover:border-ink/25'
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors',
                      isDone
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : isNext
                          ? 'bg-white border-bordo text-bordo'
                          : 'bg-white border-ink/20 text-transparent'
                    )}
                  >
                    <Check size={13} strokeWidth={2.75} />
                  </span>

                  <div className="min-w-0 space-y-1">
                    <p className="text-[11px] font-semibold tabular-nums text-muted">
                      Hito {milestone.step} ·{' '}
                      <span
                        className={cn(
                          isDone
                            ? 'text-emerald-700 font-bold'
                            : isNext
                              ? 'text-bordo font-bold'
                              : 'text-muted'
                        )}
                      >
                        {isDone ? 'Completado' : isNext ? 'En foco' : 'Pendiente'}
                      </span>
                    </p>
                    <p
                      className={cn(
                        'text-sm font-bold leading-snug',
                        isDone ? 'text-ink line-through decoration-emerald-700/40' : 'text-ink'
                      )}
                    >
                      {milestone.label}
                    </p>
                    <p className="text-xs text-muted leading-relaxed">{milestone.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Official Documentation & EDI Resources */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-bordo flex items-center gap-2">
                <BookMarked size={15} />
                Documentación Oficial y Guías
              </h3>
              <span className="text-xs text-muted tabular-nums">{RESOURCES.length} recursos</span>
            </div>

            <div className="space-y-3">
              {RESOURCES.map((res) => {
                const Icon =
                  res.kind === 'video'
                    ? PlayCircle
                    : res.kind === 'calendar'
                      ? Calendar
                      : FileText;

                return (
                  <a
                    key={res.title}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 rounded-2xl bg-paper border border-ink/8 hover:border-bordo/45 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-3 mb-1.5">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <Icon
                          size={16}
                          className={
                            res.kind === 'pdf'
                              ? 'text-bordo shrink-0 mt-0.5'
                              : 'text-violeta shrink-0 mt-0.5'
                          }
                        />
                        <h4 className="text-sm font-bold text-ink group-hover:text-bordo transition-colors leading-snug">
                          {res.title}
                        </h4>
                      </div>
                      <ExternalLink
                        size={14}
                        className="text-muted group-hover:text-bordo shrink-0 mt-0.5 transition-colors"
                      />
                    </div>
                    <p className="text-xs text-muted leading-relaxed pl-6">{res.description}</p>
                    <p className="text-[11px] font-semibold text-bordo/80 pl-6 mt-2">
                      {res.source} · {res.format}
                    </p>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Structured Overview + Official Contact & Repository */}
          <div className="lg:col-span-7 flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-violeta flex items-center gap-2 mb-5">
              <GraduationCap size={15} />
              Guía rápida: requisitos y pasos clave
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              {KEY_POINTS.map((item) => (
                <div
                  key={item.number}
                  className="p-5 rounded-2xl bg-paper border border-ink/8 flex flex-col"
                >
                  <span className="text-xs font-bold text-bordo tabular-nums">{item.number}.</span>
                  <h4 className="text-sm sm:text-base font-serif font-bold text-ink mt-1 mb-2 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-muted leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>

            {/* Pautas formales rápidas */}
            <div className="p-4 sm:p-5 rounded-2xl bg-paper border border-ink/8 mb-5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-bordo mb-2.5">
                Pautas formales rápidas (Instructivo UBA)
              </p>
              <div className="flex flex-wrap gap-2">
                {FORMAL_SPECS.map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-ink/10 text-xs font-medium text-ink"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Alerta clave de Nota 3 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-bordo/[0.045] border border-bordo/25 text-xs leading-relaxed flex items-start gap-3 mb-5">
              <AlertTriangle size={16} className="text-bordo shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-bordo uppercase tracking-wide text-[11px]">
                  Importante · No te olvides de generar la Nota 3
                </p>
                <p className="text-ink">
                  Subir el PDF al Sistema Académico y recibir el mail con el aval de tu tutor/a{' '}
                  <strong className="font-semibold">no alcanza</strong> para entregar la tesis: una
                  vez confirmado el aval, tenés que volver a entrar al Sistema Académico y presionar{' '}
                  <strong className="font-semibold">«Generar Nota 3»</strong> para que la Oficina de
                  Tesis registre la presentación.
                </p>
              </div>
            </div>

            {/* 5 Turnos de defensa y plazos */}
            <div className="p-5 rounded-2xl bg-paper border border-ink/8 text-xs leading-relaxed space-y-3 mb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-ink uppercase tracking-wide text-[11px] flex items-center gap-1.5">
                  <Clock size={14} className="text-bordo shrink-0" />
                  5 turnos de defensa anuales y plazos clave
                </p>
                <span className="text-[11px] font-semibold text-bordo">
                  Nota 1: ~3 meses antes · Nota 3: ~1,5 a 2 meses antes
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {DEFENSE_TURNS.map((turn) => (
                  <span
                    key={turn}
                    className="inline-flex items-center px-2.5 py-1 rounded-full bg-white border border-ink/10 text-[11px] font-semibold text-ink"
                  >
                    {turn}
                  </span>
                ))}
              </div>

              <ul className="space-y-1.5 text-muted list-disc pl-4">
                <li>
                  <strong className="text-ink">Mayo y Septiembre</strong> (llamados de fecha única):
                  solo defienden quienes ya completaron las 28 materias y todos los requisitos.
                </li>
                <li>
                  <strong className="text-ink">Diciembre</strong>: tienen prioridad quienes al
                  comenzar el turno de finales ya cuentan con las 28 materias aprobadas.
                </li>
                <li>
                  <strong className="text-ink">Finales pendientes</strong>: si adeudás finales
                  obligatorios para defender en un turno, tenés que rendir sin excepción en el 1er
                  llamado (si no, pasás al turno siguiente).
                </li>
              </ul>
            </div>

            {/* Reservorio de Tesis + Important Notes */}
            <div className="p-5 rounded-2xl bg-violeta/[0.04] border border-violeta/15 text-xs leading-relaxed space-y-2 mb-5">
              <p className="font-bold text-violeta uppercase tracking-wide text-[11px]">
                Reservorio de Tesis Publicadas
              </p>
              <p className="text-ink">
                Podés consultar tesis ya aprobadas como referencia ingresando al{' '}
                <a
                  href={SISTEMA_ACADEMICO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-bordo hover:underline"
                >
                  Sistema Académico
                </a>{' '}
                en la sección <em>Consultas académicas / Tesis publicadas</em>. Recordá que si
                ingresaste a la Facultad antes de 2011, el requisito de Tesis no aplica a tu plan.
              </p>
            </div>

            {/* Authorized Student Drive Card — Magalí */}
            <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-600/20 space-y-4 mb-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-amber-800 flex items-center gap-1.5">
                    <FolderOpen size={14} className="shrink-0" />
                    Aporte estudiantil autorizado · Carpeta Drive
                  </p>
                  <h4 className="text-sm sm:text-base font-serif font-bold text-ink leading-snug">
                    Recursos para el armado de la Tesis
                  </h4>
                  <p className="text-xs text-muted leading-relaxed">
                    Incluye guía de escritura de tesis, guía para el armado de la defensa oral,
                    Normas APA 7ª edición e instructivo para alumnos.
                  </p>
                </div>

                <a
                  href={MAGA_DRIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-bordo text-white text-xs font-bold hover:bg-bordo-light transition-colors whitespace-nowrap shrink-0 self-start"
                >
                  Abrir Drive
                  <ExternalLink size={12} />
                </a>
              </div>

              <div className="pt-3 border-t border-amber-600/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                <p className="text-ink">
                  Material recopilado y compartido por{' '}
                  <span className="font-bold">Magalí</span>{' '}
                  <span className="text-muted">(estudiante avanzada de Psicología UBA)</span>.
                </p>
                <a
                  href={MAGA_IG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-bordo hover:underline whitespace-nowrap"
                >
                  <Instagram size={13} />
                  @maga.creaycomunica
                </a>
              </div>
            </div>

            {/* Official Contact & Source Attribution Bar */}
            <div className="mt-auto p-4 sm:p-5 rounded-2xl bg-paper border border-ink/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 text-xs">
                <p className="font-bold text-ink flex items-center gap-2">
                  <Building2 size={15} className="text-bordo shrink-0" />
                  Oficina de Tesis · Facultad de Psicología UBA
                </p>
                <p className="text-muted">
                  Hipólito Yrigoyen 3242, CABA · Fuentes: Portal Oficial UBA y{' '}
                  <a
                    href={EDI_TESIS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ink hover:text-bordo hover:underline"
                  >
                    Centro de Estudiantes (CEP)
                  </a>
                </p>
              </div>
              <a
                href="mailto:tesis@psi.uba.ar"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-bordo/8 text-xs font-bold text-bordo hover:bg-bordo hover:text-white transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <Mail size={13} />
                tesis@psi.uba.ar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
