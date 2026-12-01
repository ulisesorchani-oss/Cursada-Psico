import React, { useEffect, useRef, useState } from 'react';

interface LazySectionProps {
  id: string;
  label: string;
  minHeightClass?: string;
  forceActive?: boolean;
  ready?: boolean;
  onActivate?: () => void;
  children: React.ReactNode;
}

function SectionSkeleton({
  id,
  label,
  minHeightClass = 'min-h-[420px]'
}: {
  id: string;
  label: string;
  minHeightClass?: string;
}) {
  return (
    <section
      id={id}
      aria-busy="true"
      aria-label={`Cargando ${label}`}
      className={`max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-16 ${minHeightClass}`}
    >
      <div className="bg-white/70 border border-ink/8 rounded-3xl p-8 sm:p-12 animate-pulse">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-3 w-20 bg-bordo/15 rounded-full" />
          <div className="h-[1px] w-8 bg-bordo/15" />
        </div>
        <div className="h-9 sm:h-11 w-64 sm:w-80 bg-ink/10 rounded-xl mb-4" />
        <div className="h-4 w-full max-w-xl bg-ink/8 rounded-lg mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="h-36 bg-paper rounded-2xl border border-ink/6" />
          <div className="h-36 bg-paper rounded-2xl border border-ink/6" />
          <div className="h-36 bg-paper rounded-2xl border border-ink/6" />
        </div>
      </div>
    </section>
  );
}

/**
 * Monta secciones pesadas bajo demanda al acercarse al viewport (500px antes),
 * al navegar por hash (#id) o al hacer hover/click en los links de navegación.
 */
export function LazySection({
  id,
  label,
  minHeightClass = 'min-h-[420px]',
  forceActive = false,
  ready = true,
  onActivate,
  children
}: LazySectionProps) {
  const [activated, setActivated] = useState<boolean>(() => {
    if (forceActive) return true;
    try {
      return window.location.hash === `#${id}`;
    } catch {
      return false;
    }
  });
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const onActivateRef = useRef(onActivate);
  onActivateRef.current = onActivate;

  useEffect(() => {
    if (forceActive && !activated) {
      setActivated(true);
    }
  }, [forceActive, activated]);

  useEffect(() => {
    if (activated) {
      onActivateRef.current?.();
    }
  }, [activated]);

  useEffect(() => {
    if (activated) return;

    const handleHashChange = () => {
      if (window.location.hash === `#${id}`) {
        setActivated(true);
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    if (typeof IntersectionObserver === 'undefined') {
      setActivated(true);
      return () => window.removeEventListener('hashchange', handleHashChange);
    }

    const node = sentinelRef.current;
    if (!node) {
      return () => window.removeEventListener('hashchange', handleHashChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActivated(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [activated, id]);

  if (!activated || !ready) {
    return (
      <div ref={sentinelRef}>
        <SectionSkeleton id={id} label={label} minHeightClass={minHeightClass} />
      </div>
    );
  }

  return (
    <React.Suspense
      fallback={<SectionSkeleton id={id} label={label} minHeightClass={minHeightClass} />}
    >
      {children}
    </React.Suspense>
  );
}
