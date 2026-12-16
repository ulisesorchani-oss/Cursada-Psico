import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Users,
  GraduationCap,
  Search,
  ChevronRight,
  Info,
  ExternalLink,
  X,
  Check,
  Share2,
  Mail,
  Code2,
  MessageSquare
} from 'lucide-react';
import type { Materia } from './data/materias/types';
import type { AutorProfile } from './data/autores';
import {
  CBC_MATERIAS,
  MATERIA_CATALOG_INDEX,
  MateriaIndexEntry,
  areAllMateriasLoaded,
  findMateriaCycleById,
  getAllCurrentlyLoadedMaterias,
  getLoadedCycleMaterias,
  loadAllMaterias,
  loadCycleMaterias,
  prefetchCycleMaterias
} from './data/materiasLoader';
import { MARQUEE_AUTORES } from './data/marqueeAutores';
import { cn } from './lib/utils';
import { ProgressChart, CYCLE_REQUIRED } from './components/ProgressChart';
import { LazySection } from './components/LazySection';
import { InstallAppButton } from './components/InstallAppButton';
import { ThemeToggle } from './components/ThemeToggle';
import { EDI_SHEET_URL } from './data/ediBibliografias';

const CurriculumFlowchart = React.lazy(() =>
  import('./components/CurriculumFlowchart').then((m) => ({ default: m.CurriculumFlowchart }))
);
const AutoresSection = React.lazy(() =>
  import('./components/AutoresSection').then((m) => ({ default: m.AutoresSection }))
);
const AutorModal = React.lazy(() =>
  import('./components/AutorModal').then((m) => ({ default: m.AutorModal }))
);
const DescubriteSection = React.lazy(() =>
  import('./components/DescubriteSection').then((m) => ({ default: m.DescubriteSection }))
);
const TesisSection = React.lazy(() =>
  import('./components/TesisSection').then((m) => ({ default: m.TesisSection }))
);
const FaqSection = React.lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const MateriaCatedrasPanel = React.lazy(() =>
  import('./components/MateriaCatedrasPanel').then((m) => ({ default: m.MateriaCatedrasPanel }))
);
const TipsDeEstudio = React.lazy(() =>
  import('./components/TipsDeEstudio').then((m) => ({ default: m.TipsDeEstudio }))
);

const STORAGE_KEY = 'psi_uba_aprobadas_v1';

const PROGRESS_CYCLES = [
  'CBC',
  'Formación General',
  'Electivas General',
  'Formación Profesional',
  'Electivas Profesional',
  'Prácticas'
] as const;

const CYCLES = [
  ...PROGRESS_CYCLES,
  'Requisito Idioma'
] as const;

function normalizeText(value?: string): string {
  if (!value) return '';
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function loadApprovedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCycle, setSelectedCycle] = useState<string>('CBC');
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyApprovedFilter, setOnlyApprovedFilter] = useState<'all' | 'approved' | 'pending'>('all');
  const [loadedMaterias, setLoadedMaterias] = useState<Materia[]>(() =>
    getAllCurrentlyLoadedMaterias()
  );
  const [allMateriasLoaded, setAllMateriasLoaded] = useState<boolean>(() => areAllMateriasLoaded());
  const [isLoadingMaterias, setIsLoadingMaterias] = useState<boolean>(false);
  const [activatedSections, setActivatedSections] = useState<Record<string, boolean>>({});
  const [selectedMateria, setSelectedMateria] = useState<Materia | null>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const materiaId = params.get('materia');
      if (!materiaId) return null;
      return CBC_MATERIAS.find((m) => m.id === materiaId) ?? null;
    } catch {
      return null;
    }
  });
  const [selectedAutor, setSelectedAutor] = useState<AutorProfile | null>(null);
  const [selectedMateriaAutores, setSelectedMateriaAutores] = useState<AutorProfile[]>([]);
  const [approvedIds, setApprovedIds] = useState<string[]>(loadApprovedIds);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showFullDescripcion, setShowFullDescripcion] = useState(false);
  const [showAllObjetivos, setShowAllObjetivos] = useState(false);
  const deepLinkResolvedRef = useRef<boolean>(false);

  useEffect(() => {
    setShowFullDescripcion(false);
    setShowAllObjetivos(false);
  }, [selectedMateria?.id]);

  const approvedSet = useMemo(() => new Set(approvedIds), [approvedIds]);

  const activateSection = useCallback((sectionId: string) => {
    setActivatedSections((prev) => (prev[sectionId] ? prev : { ...prev, [sectionId]: true }));
  }, []);

  const ensureAllMateriasLoaded = useCallback(async (): Promise<Materia[]> => {
    if (areAllMateriasLoaded()) {
      const current = getAllCurrentlyLoadedMaterias();
      setLoadedMaterias(current);
      setAllMateriasLoaded(true);
      return current;
    }
    setIsLoadingMaterias(true);
    try {
      const all = await loadAllMaterias();
      setLoadedMaterias(all);
      setAllMateriasLoaded(true);
      return all;
    } finally {
      setIsLoadingMaterias(false);
    }
  }, []);

  const ensureCycleLoaded = useCallback(
    async (cycle: string): Promise<Materia[]> => {
      if (cycle === 'Todos') {
        return ensureAllMateriasLoaded();
      }
      const cached = getLoadedCycleMaterias(cycle);
      if (cached) {
        return cached;
      }
      setIsLoadingMaterias(true);
      try {
        const items = await loadCycleMaterias(cycle);
        setLoadedMaterias(getAllCurrentlyLoadedMaterias());
        setAllMateriasLoaded(areAllMateriasLoaded());
        return items;
      } finally {
        setIsLoadingMaterias(false);
      }
    },
    [ensureAllMateriasLoaded]
  );

  // Resolve initial ?materia=... and ?autor=... deep links asynchronously
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const materiaId = params.get('materia');
        const autorId = params.get('autor');

        if (materiaId && !CBC_MATERIAS.some((m) => m.id === materiaId)) {
          const targetCycle = findMateriaCycleById(materiaId);
          if (targetCycle) {
            const items = await ensureCycleLoaded(targetCycle);
            const found = items.find((m) => m.id === materiaId) ?? null;
            if (!cancelled && found) {
              setSelectedMateria(found);
            }
          }
        }

        if (autorId) {
          const [autoresMod] = await Promise.all([
            import('./data/autores'),
            ensureAllMateriasLoaded()
          ]);
          const foundAutor = autoresMod.findAutorById(autorId) ?? null;
          if (!cancelled && foundAutor) {
            setSelectedAutor(foundAutor);
          }
        }
      } catch {
        // Ignore malformed URL params
      } finally {
        if (!cancelled) {
          deepLinkResolvedRef.current = true;
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [ensureCycleLoaded, ensureAllMateriasLoaded]);

  // Load selected cycle chunk on demand
  useEffect(() => {
    if (selectedCycle === 'Todos') {
      void ensureAllMateriasLoaded();
    } else if (!getLoadedCycleMaterias(selectedCycle)) {
      void ensureCycleLoaded(selectedCycle);
    }
  }, [selectedCycle, ensureCycleLoaded, ensureAllMateriasLoaded]);

  // Load full catalog when searching or filtering across approved/pending
  useEffect(() => {
    if (searchQuery.trim() || onlyApprovedFilter !== 'all') {
      void ensureAllMateriasLoaded();
    }
  }, [searchQuery, onlyApprovedFilter, ensureAllMateriasLoaded]);

  // Ensure full catalog is loaded when Author modal is open
  useEffect(() => {
    if (selectedAutor && !allMateriasLoaded) {
      void ensureAllMateriasLoaded();
    }
  }, [selectedAutor, allMateriasLoaded, ensureAllMateriasLoaded]);

  // Compute linked authors lazily when a materia modal opens
  useEffect(() => {
    if (!selectedMateria) {
      setSelectedMateriaAutores([]);
      return;
    }
    let cancelled = false;
    import('./data/autores')
      .then((mod) => {
        if (!cancelled) {
          setSelectedMateriaAutores(mod.getAutoresForMateria(selectedMateria));
        }
      })
      .catch(() => {
        if (!cancelled) setSelectedMateriaAutores([]);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedMateria]);

  const openAutorById = useCallback(
    async (autorId: string) => {
      setSelectedMateria(null);
      const [autoresMod] = await Promise.all([
        import('./data/autores'),
        ensureAllMateriasLoaded()
      ]);
      const found = autoresMod.findAutorById(autorId);
      if (found) {
        setSelectedAutor(found);
      }
    },
    [ensureAllMateriasLoaded]
  );

  const indexByNormalizedName = useMemo(() => {
    const map = new Map<string, MateriaIndexEntry>();
    for (const entry of MATERIA_CATALOG_INDEX) {
      const key = normalizeText(entry.nombre);
      if (!map.has(key)) {
        map.set(key, entry);
      }
    }
    return map;
  }, []);

  const loadedMateriaById = useMemo(() => {
    const map = new Map<string, Materia>();
    for (const m of loadedMaterias) {
      map.set(m.id, m);
    }
    return map;
  }, [loadedMaterias]);

  const findCorrelativaMeta = useCallback(
    (corrName: string): MateriaIndexEntry | undefined => {
      return indexByNormalizedName.get(normalizeText(corrName));
    },
    [indexByNormalizedName]
  );

  // Persist approved courses in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(approvedIds));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [approvedIds]);

  // Keep URL query parameter in sync with selected materia or autor for easy sharing
  useEffect(() => {
    if (!deepLinkResolvedRef.current) return;
    try {
      const url = new URL(window.location.href);
      if (selectedMateria) {
        url.searchParams.set('materia', selectedMateria.id);
      } else {
        url.searchParams.delete('materia');
      }
      if (selectedAutor) {
        url.searchParams.set('autor', selectedAutor.id);
      } else {
        url.searchParams.delete('autor');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors in restricted environments
    }
  }, [selectedMateria, selectedAutor]);

  // Close modal with Escape and lock background scroll while open
  useEffect(() => {
    if (!selectedMateria) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedMateria(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedMateria]);

  const toggleApproved = useCallback((id: string) => {
    setApprovedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const toggleManyApproved = useCallback((ids: string[], approve: boolean) => {
    setApprovedIds((prev) => {
      const next = new Set(prev);
      for (const id of ids) {
        if (approve) next.add(id);
        else next.delete(id);
      }
      return Array.from(next);
    });
  }, []);

  const handleShareMateria = useCallback(async (materia: Materia) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?materia=${encodeURIComponent(materia.id)}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const input = document.createElement('input');
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedId(materia.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === materia.id ? null : current));
      }, 2200);
    } catch {
      // Ignore clipboard failures silently
    }
  }, []);

  const cyclePlanMeta = useMemo(() => {
    const rawApprovedByCycle: Record<string, number> = {};
    const catalogByCycle: Record<string, number> = {};

    for (const cycle of CYCLES) {
      rawApprovedByCycle[cycle] = 0;
      catalogByCycle[cycle] = 0;
    }

    for (const m of MATERIA_CATALOG_INDEX) {
      catalogByCycle[m.ciclo] = (catalogByCycle[m.ciclo] ?? 0) + 1;
      if (approvedSet.has(m.id)) {
        rawApprovedByCycle[m.ciclo] = (rawApprovedByCycle[m.ciclo] ?? 0) + 1;
      }
    }

    const practicasRaw = rawApprovedByCycle['Prácticas'] ?? 0;
    const extraPracticaForCfp = practicasRaw > 1 ? 1 : 0;

    const byCycle: Record<
      string,
      {
        approvedRaw: number;
        counted: number;
        required: number;
        pendingRequired: number;
        unapprovedCatalog: number;
        catalogTotal: number;
        isElectivePool: boolean;
      }
    > = {};

    let totalPendingRequired = 0;
    let totalApprovedRaw = 0;

    for (const cycle of CYCLES) {
      const approvedRaw = rawApprovedByCycle[cycle] ?? 0;
      const catalogTotal = catalogByCycle[cycle] ?? 0;
      const required = CYCLE_REQUIRED[cycle] ?? catalogTotal;

      let effectiveApproved = approvedRaw;
      if (cycle === 'Electivas Profesional' && extraPracticaForCfp > 0 && approvedRaw < required) {
        effectiveApproved = Math.min(required, approvedRaw + extraPracticaForCfp);
      }

      const counted = Math.min(effectiveApproved, required);
      const pendingRequired = Math.max(0, required - counted);
      const unapprovedCatalog = Math.max(0, catalogTotal - approvedRaw);

      byCycle[cycle] = {
        approvedRaw,
        counted,
        required,
        pendingRequired,
        unapprovedCatalog,
        catalogTotal,
        isElectivePool: catalogTotal > required
      };

      totalPendingRequired += pendingRequired;
      totalApprovedRaw += approvedRaw;
    }

    return {
      byCycle,
      totalPendingRequired,
      totalApprovedRaw
    };
  }, [approvedSet]);

  const matchesApprovalFilter = useCallback(
    (materia: { id: string; ciclo: string }, filter: 'all' | 'approved' | 'pending') => {
      if (filter === 'approved') return approvedSet.has(materia.id);
      if (filter === 'pending') {
        const meta = cyclePlanMeta.byCycle[materia.ciclo];
        if (meta && meta.pendingRequired === 0) return false;
        return !approvedSet.has(materia.id);
      }
      return true;
    },
    [approvedSet, cyclePlanMeta]
  );

  const handleChangeApprovedFilter = useCallback(
    (nextFilter: 'all' | 'approved' | 'pending') => {
      setOnlyApprovedFilter(nextFilter);
      setSelectedArea('all');

      if (nextFilter === 'all') {
        if (selectedCycle === 'Todos') {
          setSelectedCycle('CBC');
        }
        return;
      }

      if (nextFilter === 'approved') {
        const currentHasApproved =
          selectedCycle === 'Todos'
            ? cyclePlanMeta.totalApprovedRaw > 0
            : (cyclePlanMeta.byCycle[selectedCycle]?.approvedRaw ?? 0) > 0;
        if (!currentHasApproved) {
          setSelectedCycle('Todos');
        }
        return;
      }

      // nextFilter === 'pending'
      const currentHasPending =
        selectedCycle === 'Todos'
          ? cyclePlanMeta.totalPendingRequired > 0
          : (cyclePlanMeta.byCycle[selectedCycle]?.pendingRequired ?? 0) > 0;

      if (!currentHasPending) {
        const priorityCycles = [
          'CBC',
          'Formación General',
          'Formación Profesional',
          'Electivas General',
          'Electivas Profesional',
          'Prácticas'
        ];
        const firstWithPending = priorityCycles.find(
          (cycle) => (cyclePlanMeta.byCycle[cycle]?.pendingRequired ?? 0) > 0
        );
        setSelectedCycle(firstWithPending ?? 'Todos');
      }
    },
    [selectedCycle, cyclePlanMeta]
  );

  const filteredMaterias = useMemo(() => {
    const query = normalizeText(searchQuery.trim());

    return loadedMaterias.filter((m) => {
      if (!matchesApprovalFilter(m, onlyApprovedFilter)) return false;

      if (query) {
        return (
          normalizeText(m.nombre).includes(query) ||
          normalizeText(m.descripcion).includes(query) ||
          normalizeText(m.ciclo).includes(query) ||
          normalizeText(m.area).includes(query) ||
          m.objetivos.some((obj) => normalizeText(obj).includes(query)) ||
          (m.correlativas?.some((corr) => normalizeText(corr).includes(query)) ?? false) ||
          m.catedras.some(
            (c) =>
              normalizeText(c.nombre).includes(query) ||
              normalizeText(c.titular).includes(query) ||
              normalizeText(c.enfoque).includes(query) ||
              normalizeText(c.evaluacion).includes(query) ||
              c.bibliografia.some(
                (b) =>
                  normalizeText(b.autor).includes(query) ||
                  normalizeText(b.titulo).includes(query) ||
                  normalizeText(b.editorial).includes(query) ||
                  normalizeText(b.año).includes(query) ||
                  normalizeText(b.unidad).includes(query)
              )
          )
        );
      }

      const matchesCycle = selectedCycle === 'Todos' || m.ciclo === selectedCycle;
      const matchesArea = selectedArea === 'all' || m.area === selectedArea;
      return matchesCycle && matchesArea;
    });
  }, [loadedMaterias, selectedCycle, selectedArea, searchQuery, onlyApprovedFilter, matchesApprovalFilter]);

  const areas = useMemo(() => {
    if (selectedCycle === 'Todos') return ['all'];
    const allAreas = loadedMaterias
      .filter((m) => m.ciclo === selectedCycle)
      .map((m) => m.area)
      .filter((area): area is string => Boolean(area));
    return ['all', ...Array.from(new Set(allAreas))];
  }, [loadedMaterias, selectedCycle]);

  const { cycleCounts, totalForApprovedFilter } = useMemo(() => {
    const counts: Record<string, number> = {};
    if (onlyApprovedFilter === 'pending') {
      for (const cycle of CYCLES) {
        counts[cycle] = cyclePlanMeta.byCycle[cycle]?.pendingRequired ?? 0;
      }
      return {
        cycleCounts: counts,
        totalForApprovedFilter: cyclePlanMeta.totalPendingRequired
      };
    }

    if (onlyApprovedFilter === 'approved') {
      for (const cycle of CYCLES) {
        counts[cycle] = cyclePlanMeta.byCycle[cycle]?.approvedRaw ?? 0;
      }
      return {
        cycleCounts: counts,
        totalForApprovedFilter: cyclePlanMeta.totalApprovedRaw
      };
    }

    let total = 0;
    for (const cycle of CYCLES) {
      const cat = cyclePlanMeta.byCycle[cycle]?.catalogTotal ?? 0;
      counts[cycle] = cat;
      total += cat;
    }
    return { cycleCounts: counts, totalForApprovedFilter: total };
  }, [onlyApprovedFilter, cyclePlanMeta]);

  const openCorrelativa = useCallback(
    async (corrName: string) => {
      const meta = findCorrelativaMeta(corrName);
      if (!meta) return;
      const alreadyLoaded = loadedMateriaById.get(meta.id);
      if (alreadyLoaded) {
        setSelectedMateria(alreadyLoaded);
        return;
      }
      const items = await ensureCycleLoaded(meta.ciclo);
      const found = items.find((m) => m.id === meta.id);
      if (found) {
        setSelectedMateria(found);
      }
    },
    [findCorrelativaMeta, loadedMateriaById, ensureCycleLoaded]
  );

  const isWaitingForCurrentView =
    isLoadingMaterias &&
    (Boolean(searchQuery.trim())
      ? !allMateriasLoaded
      : selectedCycle === 'Todos'
        ? !allMateriasLoaded
        : !getLoadedCycleMaterias(selectedCycle));

  return (
    <div className="min-h-screen bg-paper text-ink font-sans selection:bg-bordo/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-paper/85 backdrop-blur-xl border-b border-ink/5 px-4 sm:px-6 py-3.5 sm:py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          <a href="#" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-bordo rounded-full flex items-center justify-center text-white shadow-lg shadow-bordo/20 transition-transform group-hover:scale-105">
              <span className="text-xl sm:text-2xl font-serif font-bold leading-none select-none">Ψ</span>
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-tight text-ink whitespace-nowrap">
              Psicología UBA
            </span>
          </a>

          <div className="flex items-center gap-3.5 sm:gap-7 text-xs font-semibold text-muted min-w-0 overflow-x-auto">
            <a href="#plan" className="hover:text-bordo transition-colors whitespace-nowrap">
              Plan de Estudios
            </a>
            <a
              href="#diagrama"
              onMouseEnter={() => activateSection('diagrama')}
              onClick={() => activateSection('diagrama')}
              className="hover:text-bordo transition-colors whitespace-nowrap"
            >
              Diagrama
            </a>
            <a
              href="#autores"
              onMouseEnter={() => activateSection('autores')}
              onClick={() => activateSection('autores')}
              className="hover:text-bordo transition-colors whitespace-nowrap"
            >
              Autores
            </a>
            <a
              href="#descubrite"
              onMouseEnter={() => activateSection('descubrite')}
              onClick={() => activateSection('descubrite')}
              className="hover:text-bordo transition-colors whitespace-nowrap"
            >
              Descubrite
            </a>
            <a
              href="#tesis"
              onMouseEnter={() => activateSection('tesis')}
              onClick={() => activateSection('tesis')}
              className="hover:text-bordo transition-colors whitespace-nowrap"
            >
              Tesis
            </a>
            <a
              href="#faq"
              onMouseEnter={() => activateSection('faq')}
              onClick={() => activateSection('faq')}
              className="hover:text-bordo transition-colors whitespace-nowrap"
            >
              FAQ
            </a>
            <a href="#enlaces" className="hidden lg:inline hover:text-bordo transition-colors whitespace-nowrap">
              Enlaces
            </a>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <ThemeToggle />
            <InstallAppButton variant="nav" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 overflow-hidden bg-paper">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6 sm:mb-10">
              <div className="h-[1px] w-10 bg-bordo" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-bordo">
                Universidad de Buenos Aires
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-[8.5rem] font-serif font-bold leading-[0.9] tracking-tighter mb-8 sm:mb-12 text-ink text-balance">
              Facultad de <br />
              <span className="italic text-bordo">Psicología</span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-end">
              <p className="text-base sm:text-xl text-muted leading-relaxed font-medium text-balance">
                Explora el plan de estudios completo, incluyendo el{' '}
                <span className="text-bordo font-bold border-b-2 border-bordo/20">CBC</span>, las
                cátedras, correlativas y la bibliografía oficial de la carrera.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#plan"
                  className="px-7 sm:px-9 py-4 bg-bordo text-white rounded-full font-bold hover:bg-bordo-light transition-all flex items-center gap-3 group shadow-xl shadow-bordo/20 whitespace-nowrap"
                >
                  Ver Plan de Estudios
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <span className="text-xs font-medium text-muted tabular-nums">
                  6 CBC · 23 obligatorias · 5 electivas (34 materias)
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Marquee of Core Authors */}
        <div className="mt-16 sm:mt-24 border-y border-ink/5 py-5 sm:py-7 overflow-hidden relative">
          <div className="flex animate-marquee whitespace-nowrap w-max">
            {[...MARQUEE_AUTORES, ...MARQUEE_AUTORES].map((autor, idx) => (
              <button
                key={`${autor.id}-${idx}`}
                type="button"
                onClick={() => void openAutorById(autor.id)}
                title={`Ver ficha de ${autor.nombre}`}
                className="text-5xl sm:text-7xl lg:text-8xl font-serif font-bold italic text-ink/[0.08] hover:text-bordo transition-colors mx-8 sm:mx-12 uppercase tracking-tighter cursor-pointer focus:outline-none focus-visible:text-bordo"
              >
                {autor.apellidoCorto}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="plan" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 relative scroll-mt-16">
        <div className="mb-12 sm:mb-16 relative z-10">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 sm:gap-10 mb-8 sm:mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-bordo">Explorar</span>
                <div className="h-[1px] w-8 bg-bordo/30" />
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-ink">Plan de Estudios</h2>
            </div>

            <div className="relative w-full md:w-96">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-bordo/50 pointer-events-none"
                size={18}
              />
              <input
                type="search"
                aria-label="Buscar materia, titular, código o autor"
                placeholder="Buscar materia, titular, código o autor..."
                value={searchQuery}
                onFocus={() => void ensureAllMateriasLoaded()}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-11 py-3.5 bg-white border border-ink/10 rounded-2xl text-sm font-medium focus:outline-none focus:border-bordo focus:ring-2 focus:ring-bordo/15 transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-muted hover:text-bordo hover:bg-bordo/5 transition-colors"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Student Progress Circular Chart & Cycle Breakdown */}
          <ProgressChart
            materias={loadedMaterias}
            catalogIndex={MATERIA_CATALOG_INDEX}
            cycles={PROGRESS_CYCLES}
            approvedSet={approvedSet}
            selectedCycle={selectedCycle}
            onlyApprovedFilter={onlyApprovedFilter}
            onHoverCycle={prefetchCycleMaterias}
            onLoadAllMaterias={ensureAllMateriasLoaded}
            onSelectCycle={(cycle) => {
              setSelectedCycle(cycle);
              setSelectedArea('all');
              setSearchQuery('');
              if (
                onlyApprovedFilter !== 'all' &&
                !MATERIA_CATALOG_INDEX.some(
                  (m) => m.ciclo === cycle && matchesApprovalFilter(m, onlyApprovedFilter)
                )
              ) {
                setOnlyApprovedFilter('all');
              }
            }}
            onChangeApprovedFilter={handleChangeApprovedFilter}
            onResetProgress={() => {
              setApprovedIds([]);
              setOnlyApprovedFilter('all');
              if (selectedCycle === 'Todos') {
                setSelectedCycle('CBC');
              }
            }}
          />

          {/* Cycle Filters or Search Banner */}
          <div className="flex flex-wrap gap-2.5 mb-6">
            {searchQuery.trim() ? (
              <div className="w-full px-5 py-3.5 bg-bordo/5 border border-bordo/15 rounded-2xl flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-bordo tabular-nums">
                  {isWaitingForCurrentView ? (
                    <>Buscando en todo el plan de estudios…</>
                  ) : (
                    <>
                      {filteredMaterias.length}{' '}
                      {filteredMaterias.length === 1 ? 'resultado' : 'resultados'} en todo el plan de
                      estudios para &ldquo;{searchQuery.trim()}&rdquo;
                    </>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-bold text-bordo hover:underline transition-colors whitespace-nowrap cursor-pointer"
                >
                  Limpiar búsqueda
                </button>
              </div>
            ) : (
              <>
                {onlyApprovedFilter !== 'all' && (
                  <button
                    type="button"
                    onMouseEnter={() => prefetchCycleMaterias('Todos')}
                    onFocus={() => prefetchCycleMaterias('Todos')}
                    onClick={() => {
                      setSelectedCycle('Todos');
                      setSelectedArea('all');
                    }}
                    className={cn(
                      'px-4 sm:px-6 py-2.5 rounded-full text-xs font-bold transition-all border whitespace-nowrap tabular-nums cursor-pointer',
                      selectedCycle === 'Todos'
                        ? 'bg-bordo border-bordo text-white shadow-md shadow-bordo/20'
                        : 'bg-white border-bordo/25 text-bordo hover:bg-bordo/5'
                    )}
                  >
                    Todos los ciclos{' '}
                    <span
                      className={cn(
                        'ml-1 font-normal',
                        selectedCycle === 'Todos' ? 'text-white/80' : 'text-bordo/70'
                      )}
                    >
                      ({totalForApprovedFilter})
                    </span>
                  </button>
                )}
                {CYCLES.map((cycle) => {
                  const countInCycle = cycleCounts[cycle] ?? 0;
                  return (
                    <button
                      key={cycle}
                      type="button"
                      onMouseEnter={() => prefetchCycleMaterias(cycle)}
                      onFocus={() => prefetchCycleMaterias(cycle)}
                      onClick={() => {
                        setSelectedCycle(cycle);
                        setSelectedArea('all');
                      }}
                      className={cn(
                        'px-4 sm:px-6 py-2.5 rounded-full text-xs font-bold transition-all border whitespace-nowrap tabular-nums cursor-pointer',
                        selectedCycle === cycle
                          ? 'bg-ink border-ink text-white shadow-md shadow-ink/15'
                          : countInCycle === 0
                            ? 'bg-white/60 border-ink/8 text-muted/55 hover:border-bordo hover:text-bordo'
                            : 'bg-white border-ink/10 text-muted hover:border-bordo hover:text-bordo'
                      )}
                    >
                      {cycle}{' '}
                      <span
                        className={cn(
                          'ml-1 font-normal',
                          selectedCycle === cycle ? 'text-white/70' : 'text-muted/70'
                        )}
                      >
                        ({countInCycle})
                      </span>
                    </button>
                  );
                })}
              </>
            )}
          </div>

          {/* Active Approved/Pending Filter Banner */}
          {!searchQuery.trim() && onlyApprovedFilter !== 'all' && (() => {
            const activeMeta =
              selectedCycle !== 'Todos' ? cyclePlanMeta.byCycle[selectedCycle] : undefined;

            const isPendingView = onlyApprovedFilter === 'pending';
            const pendingCountForScope = isPendingView
              ? selectedCycle === 'Todos'
                ? cyclePlanMeta.totalPendingRequired
                : (activeMeta?.pendingRequired ?? 0)
              : filteredMaterias.length;

            const showOptionsSubtitle =
              isPendingView &&
              pendingCountForScope > 0 &&
              (selectedCycle === 'Todos'
                ? filteredMaterias.length > pendingCountForScope
                : Boolean(activeMeta?.isElectivePool));

            return (
              <div className="mb-6 px-5 py-3.5 bg-white border border-bordo/20 rounded-2xl flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-ink tabular-nums">
                  {isPendingView ? (
                    pendingCountForScope === 0 ? (
                      <>
                        <strong className="text-emerald-700">0 materias pendientes</strong>{' '}
                        {selectedCycle === 'Todos'
                          ? 'en el plan de estudios'
                          : `en ${selectedCycle} (ciclo completo)`}
                      </>
                    ) : (
                      <>
                        {pendingCountForScope === 1 ? 'Falta ' : 'Faltan '}
                        <strong className="text-bordo">
                          {pendingCountForScope}{' '}
                          {pendingCountForScope === 1
                            ? 'materia pendiente'
                            : 'materias pendientes'}
                        </strong>{' '}
                        {selectedCycle === 'Todos' ? 'en todo el plan' : `en ${selectedCycle}`}
                        {showOptionsSubtitle && (
                          <span className="text-muted font-normal">
                            {' '}
                            · Mostrando {filteredMaterias.length} opciones disponibles para elegir
                          </span>
                        )}
                      </>
                    )
                  ) : (
                    <>
                      Mostrando{' '}
                      <strong className="text-bordo">
                        {filteredMaterias.length}{' '}
                        {filteredMaterias.length === 1
                          ? 'materia aprobada'
                          : 'materias aprobadas'}
                      </strong>{' '}
                      {selectedCycle === 'Todos' ? 'en todo el plan' : `en ${selectedCycle}`}
                    </>
                  )}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {selectedCycle !== 'Todos' &&
                    totalForApprovedFilter >
                      (isPendingView ? pendingCountForScope : filteredMaterias.length) && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCycle('Todos');
                          setSelectedArea('all');
                        }}
                        className="text-xs font-bold text-violeta hover:underline whitespace-nowrap cursor-pointer"
                      >
                        {isPendingView
                          ? `Ver las ${totalForApprovedFilter} pendientes del plan`
                          : `Ver las ${totalForApprovedFilter} de todo el plan`}
                      </button>
                    )}
                  <button
                    type="button"
                    onClick={() => handleChangeApprovedFilter('all')}
                    className="text-xs font-bold text-bordo hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Mostrar todas
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Area Filter */}
          {!searchQuery.trim() && areas.length > 1 && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center gap-2 mb-6 p-4 sm:p-5 bg-white rounded-2xl border border-ink/8"
            >
              <span className="text-xs font-bold text-muted mr-2">Área:</span>
              {areas.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => setSelectedArea(area)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border whitespace-nowrap',
                    selectedArea === area
                      ? 'bg-bordo border-bordo text-white'
                      : 'bg-paper border-ink/10 text-muted hover:border-bordo hover:text-bordo'
                  )}
                >
                  {area === 'all' ? 'Todas las áreas' : area}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Grid of Materias */}
        {isWaitingForCurrentView && filteredMaterias.length === 0 ? (
          <div
            aria-busy="true"
            aria-label="Cargando materias del ciclo"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border border-ink/8 p-6 sm:p-8 rounded-3xl animate-pulse flex flex-col min-h-[250px]"
              >
                <div className="h-3.5 w-36 bg-bordo/15 rounded-full mb-4" />
                <div className="h-7 w-4/5 bg-ink/10 rounded-xl mb-3" />
                <div className="h-4 w-full bg-ink/8 rounded-lg mb-2" />
                <div className="h-4 w-2/3 bg-ink/8 rounded-lg mb-6" />
                <div className="mt-auto pt-5 border-t border-ink/6 flex items-center justify-between">
                  <div className="h-4 w-24 bg-ink/10 rounded-full" />
                  <div className="h-4 w-4 bg-bordo/20 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredMaterias.map((materia) => {
              const isApproved = approvedSet.has(materia.id);
              return (
                <article
                  key={materia.id}
                  onClick={() => setSelectedMateria(materia)}
                  className={cn(
                    'group cursor-pointer bg-white border p-6 sm:p-8 rounded-3xl hover:border-bordo transition-all hover:shadow-xl hover:shadow-bordo/5 relative flex flex-col h-full',
                    isApproved ? 'border-emerald-600/30 bg-emerald-50/20' : 'border-ink/8'
                  )}
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span
                      className={cn(
                        'text-[11px] font-bold tracking-wide leading-snug',
                        materia.ciclo === 'CBC' ? 'text-violeta' : 'text-bordo'
                      )}
                    >
                      {materia.ciclo}
                      {materia.area ? ` · ${materia.area}` : ''}
                      {materia.año > 0 ? ` · ${materia.año}° Año` : ''} ·{' '}
                      {materia.cuatrimestre === 'Anual' ? 'Anual' : `${materia.cuatrimestre}° Cuat.`}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleApproved(materia.id);
                      }}
                      aria-label={
                        isApproved
                          ? `Quitar ${materia.nombre} de aprobadas`
                          : `Marcar ${materia.nombre} como aprobada`
                      }
                      aria-pressed={isApproved}
                      className={cn(
                        'shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer',
                        isApproved
                          ? 'bg-emerald-700 border-emerald-700 text-white'
                          : 'bg-paper border-ink/15 text-muted/60 hover:border-bordo hover:text-bordo'
                      )}
                      title={isApproved ? 'Materia aprobada' : 'Marcar como aprobada'}
                    >
                      <Check size={15} />
                    </button>
                  </div>

                  <h3 className="text-2xl font-serif font-bold leading-snug mb-3 group-hover:text-bordo transition-colors">
                    {materia.nombre}
                  </h3>

                  <p className="text-sm text-muted mb-6 leading-relaxed line-clamp-3">
                    {materia.descripcion}
                  </p>

                  <div className="mt-auto pt-5 border-t border-ink/6 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-ink tabular-nums">
                      <Users size={15} className="text-bordo shrink-0" />
                      <span>
                        {materia.catedras.length}{' '}
                        {materia.catedras.length === 1 ? 'Cátedra' : 'Cátedras'}
                      </span>
                      {isApproved && (
                        <span className="text-emerald-700 font-bold">· Aprobada</span>
                      )}
                    </div>
                    <ChevronRight
                      size={18}
                      className="text-bordo opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {!isWaitingForCurrentView && filteredMaterias.length === 0 && (() => {
          const activeMeta =
            selectedCycle !== 'Todos' ? cyclePlanMeta.byCycle[selectedCycle] : undefined;
          const isCompletedCycleInPending =
            !searchQuery.trim() &&
            onlyApprovedFilter === 'pending' &&
            Boolean(activeMeta && activeMeta.pendingRequired === 0);

          return (
            <div className="text-center py-16 px-6 bg-white border border-ink/8 rounded-3xl">
              {isCompletedCycleInPending && activeMeta ? (
                <>
                  <p className="text-ink font-serif font-bold text-xl mb-2">
                    ¡Ciclo {selectedCycle} completo!
                  </p>
                  <p className="text-muted text-sm sm:text-base mb-5 max-w-lg mx-auto">
                    Ya aprobaste las {activeMeta.required}{' '}
                    {activeMeta.required === 1 ? 'materia requerida' : 'materias requeridas'} de
                    este ciclo, por lo que no tenés pendientes acá.
                  </p>
                </>
              ) : (
                <p className="text-muted text-base mb-4">
                  No se encontraron materias con los filtros actuales.
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedArea('all');
                  handleChangeApprovedFilter('all');
                }}
                className="px-5 py-2.5 rounded-full bg-bordo text-white text-xs font-bold hover:bg-bordo-light transition-colors cursor-pointer"
              >
                {isCompletedCycleInPending
                  ? `Ver todas las opciones de ${selectedCycle}`
                  : 'Ver todas las materias'}
              </button>
            </div>
          );
        })()}
      </main>

      {/* Official Interactive Flowchart Diagram */}
      <LazySection
        id="diagrama"
        label="Diagrama y mapa de correlatividades"
        minHeightClass="min-h-[680px]"
        forceActive={Boolean(activatedSections.diagrama)}
        ready={allMateriasLoaded}
        onActivate={() => void ensureAllMateriasLoaded()}
      >
        <CurriculumFlowchart
          materias={loadedMaterias}
          approvedSet={approvedSet}
          onToggleApproved={toggleApproved}
          onToggleManyApproved={toggleManyApproved}
          onOpenMateria={(materia) => setSelectedMateria(materia)}
          onJumpToCycle={(cycle) => {
            setSelectedCycle(cycle);
            setSelectedArea('all');
            setSearchQuery('');
            document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenTesis={() => {
            activateSection('tesis');
            window.requestAnimationFrame(() => {
              document.getElementById('tesis')?.scrollIntoView({ behavior: 'smooth' });
            });
          }}
        />
      </LazySection>

      {/* Core Authors Library */}
      <LazySection
        id="autores"
        label="Biblioteca de autores"
        minHeightClass="min-h-[540px]"
        forceActive={Boolean(activatedSections.autores)}
        ready={allMateriasLoaded}
        onActivate={() => void ensureAllMateriasLoaded()}
      >
        <AutoresSection
          materias={loadedMaterias}
          onSelectAutor={(autor) => {
            setSelectedMateria(null);
            setSelectedAutor(autor);
          }}
        />
      </LazySection>

      {/* Descubrite: Academic Exploration Compass */}
      <LazySection
        id="descubrite"
        label="Brújula vocacional Descubrite"
        minHeightClass="min-h-[540px]"
        forceActive={Boolean(activatedSections.descubrite)}
        ready={allMateriasLoaded}
        onActivate={() => void ensureAllMateriasLoaded()}
      >
        <DescubriteSection
          materias={loadedMaterias}
          approvedSet={approvedSet}
          onSelectMateria={(materia) => {
            setSelectedAutor(null);
            setSelectedMateria(materia);
          }}
          onSelectAutor={(autor) => {
            setSelectedMateria(null);
            setSelectedAutor(autor);
          }}
        />
      </LazySection>

      {/* Tesis de Licenciatura Guide & Resources */}
      <LazySection
        id="tesis"
        label="Guía de Tesis de Licenciatura"
        minHeightClass="min-h-[460px]"
        forceActive={Boolean(activatedSections.tesis)}
      >
        <TesisSection />
      </LazySection>

      {/* Frequently Asked Questions */}
      <LazySection
        id="faq"
        label="Preguntas frecuentes"
        minHeightClass="min-h-[420px]"
        forceActive={Boolean(activatedSections.faq)}
      >
        <FaqSection />
      </LazySection>

      {/* Modal for Materia Details */}
      <AnimatePresence>
        {selectedMateria && (
          <div
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-materia-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMateria(null)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-6xl max-h-[92vh] sm:max-h-[90vh] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-bordo/10"
            >
              {/* Sticky Modal Header */}
              <div className="px-5 sm:px-8 md:px-10 pt-5 sm:pt-7 pb-4 border-b border-ink/8 flex items-start justify-between gap-4 bg-white shrink-0">
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-wide text-violeta mb-1.5">
                    {selectedMateria.ciclo}
                    {selectedMateria.area ? ` · ${selectedMateria.area}` : ''}
                    {selectedMateria.año > 0 ? ` · ${selectedMateria.año}° Año` : ''} ·{' '}
                    {selectedMateria.cuatrimestre === 'Anual'
                      ? 'Anual'
                      : `${selectedMateria.cuatrimestre}° Cuat.`}
                  </p>
                  <h2
                    id="modal-materia-title"
                    className="text-2xl sm:text-4xl font-serif font-bold text-ink leading-tight text-balance"
                  >
                    {selectedMateria.nombre}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMateria(null)}
                  aria-label="Cerrar detalle de materia"
                  className="w-10 h-10 shrink-0 rounded-full border border-ink/15 flex items-center justify-center hover:bg-bordo hover:border-bordo hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="p-5 sm:p-8 md:p-10 overflow-y-auto flex-1">
                {/* Action Bar inside modal */}
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <button
                    type="button"
                    onClick={() => toggleApproved(selectedMateria.id)}
                    className={cn(
                      'inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition-colors whitespace-nowrap',
                      approvedSet.has(selectedMateria.id)
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : 'bg-paper border-ink/15 text-ink hover:border-bordo hover:text-bordo'
                    )}
                  >
                    <Check size={15} />
                    {approvedSet.has(selectedMateria.id)
                      ? 'Marcada como aprobada'
                      : 'Marcar como aprobada'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShareMateria(selectedMateria)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold bg-paper border border-ink/15 text-ink hover:border-bordo hover:text-bordo transition-colors whitespace-nowrap"
                  >
                    <Share2 size={14} />
                    {copiedId === selectedMateria.id ? 'Enlace copiado' : 'Copiar enlace'}
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                  {/* Left Column */}
                  <div className="lg:col-span-6 space-y-8">
                    <section>
                      <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-bordo mb-3 flex items-center gap-2">
                        <Info size={15} />
                        Descripción
                      </h3>
                      {(() => {
                        const paragraphs = selectedMateria.descripcion
                          .split(/\n{2,}/)
                          .map((p) => p.trim())
                          .filter(Boolean);
                        const isMultiParagraph = paragraphs.length > 1;
                        const isLongSingle =
                          !isMultiParagraph && selectedMateria.descripcion.length > 320;
                        const isCollapsible = isMultiParagraph || isLongSingle;

                        return (
                          <div className="space-y-2.5">
                            {isMultiParagraph ? (
                              (showFullDescripcion ? paragraphs : paragraphs.slice(0, 1)).map(
                                (para, idx) => (
                                  <p
                                    key={idx}
                                    className="text-muted leading-relaxed text-sm sm:text-base"
                                  >
                                    {para}
                                  </p>
                                )
                              )
                            ) : (
                              <p
                                className={cn(
                                  'text-muted leading-relaxed text-sm sm:text-base',
                                  isLongSingle && !showFullDescripcion && 'line-clamp-4'
                                )}
                              >
                                {selectedMateria.descripcion}
                              </p>
                            )}

                            {isCollapsible && (
                              <button
                                type="button"
                                onClick={() => setShowFullDescripcion((prev) => !prev)}
                                aria-expanded={showFullDescripcion}
                                className="inline-flex items-center gap-1 text-xs font-bold text-bordo hover:text-violeta transition-colors cursor-pointer whitespace-nowrap"
                              >
                                {showFullDescripcion ? 'Mostrar menos' : 'Leer descripción completa'}
                              </button>
                            )}
                          </div>
                        );
                      })()}
                    </section>

                    {selectedMateria.objetivos.length > 0 && (
                      <section>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-bordo flex items-center gap-2">
                            <GraduationCap size={15} />
                            Objetivos
                          </h3>
                          {selectedMateria.objetivos.length > 4 && (
                            <span className="text-[11px] font-medium text-muted tabular-nums">
                              {selectedMateria.objetivos.length} en total
                            </span>
                          )}
                        </div>
                        <ul className="space-y-2.5">
                          {(showAllObjetivos
                            ? selectedMateria.objetivos
                            : selectedMateria.objetivos.slice(0, 4)
                          ).map((obj, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-ink flex items-start gap-3 p-3.5 rounded-xl bg-paper border border-ink/6"
                            >
                              <span className="text-bordo font-bold leading-relaxed" aria-hidden="true">
                                •
                              </span>
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                        {selectedMateria.objetivos.length > 4 && (
                          <button
                            type="button"
                            onClick={() => setShowAllObjetivos((prev) => !prev)}
                            aria-expanded={showAllObjetivos}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-bordo hover:text-violeta transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {showAllObjetivos
                              ? 'Mostrar menos objetivos'
                              : `Ver todos los objetivos (${selectedMateria.objetivos.length})`}
                          </button>
                        )}
                      </section>
                    )}

                    {selectedMateria.correlativas && selectedMateria.correlativas.length > 0 && (
                      <section>
                        <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-violeta mb-3 flex items-center gap-2">
                          <BookOpen size={15} />
                          Correlativas Inmediatas
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedMateria.correlativas.map((corr, idx) => {
                            const linkedMateria = findCorrelativaMeta(corr);
                            const isCorrApproved = linkedMateria
                              ? approvedSet.has(linkedMateria.id)
                              : false;

                            if (linkedMateria) {
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => void openCorrelativa(corr)}
                                  className={cn(
                                    'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors text-left',
                                    isCorrApproved
                                      ? 'bg-emerald-50 border-emerald-600/30 text-emerald-800 hover:bg-emerald-100'
                                      : 'bg-violeta/5 border-violeta/15 text-violeta hover:bg-violeta/10'
                                  )}
                                  title="Ver detalle de esta correlativa"
                                >
                                  {isCorrApproved && <Check size={13} className="shrink-0" />}
                                  <span>{corr}</span>
                                  <ChevronRight size={13} className="shrink-0 opacity-60" />
                                </button>
                              );
                            }

                            return (
                              <span
                                key={idx}
                                className="px-3.5 py-2 bg-paper border border-ink/10 rounded-xl text-xs font-semibold text-muted"
                              >
                                {corr}
                              </span>
                            );
                          })}
                        </div>
                      </section>
                    )}

                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <div className="p-4 sm:p-5 rounded-2xl bg-bordo/5 border border-bordo/10">
                        <p className="text-[11px] uppercase font-bold text-bordo/70 mb-1">
                          Año sugerido
                        </p>
                        <p className="text-base sm:text-lg font-bold text-bordo">
                          {selectedMateria.año === 0 ? 'CBC' : `${selectedMateria.año}° Año`}
                        </p>
                      </div>
                      <div className="p-4 sm:p-5 rounded-2xl bg-violeta/5 border border-violeta/10">
                        <p className="text-[11px] uppercase font-bold text-violeta/70 mb-1">
                          Régimen
                        </p>
                        <p className="text-base sm:text-lg font-bold text-violeta">
                          {selectedMateria.cuatrimestre === 'Anual'
                            ? 'Anual'
                            : `${selectedMateria.cuatrimestre}° Cuatrimestre`}
                        </p>
                      </div>
                    </div>

                    <React.Suspense
                      fallback={
                        <div className="h-28 rounded-2xl bg-paper border border-ink/6 animate-pulse" />
                      }
                    >
                      <TipsDeEstudio materia={selectedMateria} />
                    </React.Suspense>
                  </div>

                  {/* Right Column: Cátedras (segmented tabs + collapsible syllabus) */}
                  <React.Suspense
                    fallback={
                      <div className="lg:col-span-6 h-64 rounded-2xl bg-paper border border-ink/6 animate-pulse" />
                    }
                  >
                    <MateriaCatedrasPanel
                      materia={selectedMateria}
                      autores={selectedMateriaAutores}
                      onSelectAutor={(autor) => {
                        setSelectedMateria(null);
                        setSelectedAutor(autor);
                      }}
                    />
                  </React.Suspense>
                </div>
              </div>

              {/* Footer bar inside modal */}
              <div className="px-5 sm:px-8 md:px-10 py-3.5 bg-paper border-t border-ink/8 flex items-center justify-between gap-4 shrink-0">
                <p className="text-xs text-muted font-medium">
                  Facultad de Psicología · UBA (Guía orientativa)
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedMateria(null)}
                  className="text-xs font-bold text-bordo hover:underline"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal for Autor Profile */}
      {selectedAutor && (
        <React.Suspense fallback={null}>
          <AutorModal
            autor={selectedAutor}
            materias={loadedMaterias}
            onClose={() => setSelectedAutor(null)}
            onSelectAutor={(nextAutor) => setSelectedAutor(nextAutor)}
            onSelectMateria={(materia) => {
              setSelectedAutor(null);
              setSelectedMateria(materia);
            }}
          />
        </React.Suspense>
      )}

      {/* Footer */}
      <footer id="enlaces" className="bg-white py-16 sm:py-24 px-4 sm:px-6 border-t border-ink/8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 mb-14">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-10 h-10 bg-ink rounded-full flex items-center justify-center text-white">
                  <span className="text-xl font-serif font-bold leading-none select-none">Ψ</span>
                </div>
                <span className="text-lg font-bold tracking-tight">Psicología UBA</span>
              </div>
              <p className="text-muted max-w-md text-sm sm:text-base leading-relaxed">
                Guía académica no oficial hecha para estudiantes de la Licenciatura en Psicología de
                la Universidad de Buenos Aires. Verificá siempre fechas, programas y correlatividades
                en el sistema oficial de la facultad.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-bordo mb-5">
                Enlaces Oficiales
              </h3>
              <ul className="space-y-3 text-sm font-medium text-muted">
                <li>
                  <a
                    href="http://academica.psi.uba.ar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-bordo transition-colors"
                  >
                    Sistema Académico
                    <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.campusvirtual.psi.uba.ar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-bordo transition-colors"
                  >
                    Campus Virtual
                    <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.psi.uba.ar/estudiantes.php?var=psicologia/index.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-bordo transition-colors"
                  >
                    Programas de Materias
                    <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.psi.uba.ar/estudiantes.php?var=calendario2026/2026.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-bordo transition-colors"
                  >
                    Calendario Académico
                    <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href={EDI_SHEET_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-bordo transition-colors"
                  >
                    Bibliografía Digital (CEP)
                    <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://edipsicouba.net.ar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-bordo transition-colors"
                  >
                    Centro de Estudiantes (CEP)
                    <ExternalLink size={13} />
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-bordo mb-5">
                Contacto y Proyecto
              </h3>
              <ul className="space-y-3 text-sm font-medium text-muted">
                <li>
                  <a
                    href="mailto:ulisesorchani@psi.uba.ar"
                    className="inline-flex items-center gap-2 hover:text-bordo transition-colors break-all"
                  >
                    <Mail size={14} className="shrink-0 text-bordo/70" />
                    <span>ulisesorchani@psi.uba.ar</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/ulisesorchani-oss/Cursada-Psico"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-bordo transition-colors"
                  >
                    <Code2 size={14} className="shrink-0 text-bordo/70" />
                    <span>Código en GitHub</span>
                    <ExternalLink size={13} className="shrink-0" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/ulisesorchani-oss/Cursada-Psico/issues/new"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-bordo transition-colors"
                  >
                    <MessageSquare size={14} className="shrink-0 text-bordo/70" />
                    <span>Reportar error o sugerencia</span>
                    <ExternalLink size={13} className="shrink-0" />
                  </a>
                </li>
                <li>
                  <InstallAppButton variant="footer" />
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-ink/8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted">
            <p className="text-center sm:text-left">
              © {new Date().getFullYear()} Guía Académica Psicología UBA · Código bajo{' '}
              <a
                href="https://github.com/ulisesorchani-oss/Cursada-Psico/blob/main/LICENSE"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink hover:text-bordo underline underline-offset-2 transition-colors"
              >
                Licencia MIT
              </a>
              .
            </p>
            <p className="text-center sm:text-right">
              Portal informativo independiente · Sin afiliación institucional con la UBA.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
