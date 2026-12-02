import React, { useEffect, useState, useCallback } from 'react';
import { Download, Smartphone, Share, PlusSquare, X, WifiOff, CheckCircle2 } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

interface NavigatorWithStandalone extends Navigator {
  standalone?: boolean;
}

type Listener = () => void;

let capturedPrompt: BeforeInstallPromptEvent | null = null;
let installedInSession = false;
const listeners = new Set<Listener>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    capturedPrompt = event as BeforeInstallPromptEvent;
    notifyListeners();
  });

  window.addEventListener('appinstalled', () => {
    capturedPrompt = null;
    installedInSession = true;
    notifyListeners();
  });
}

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as NavigatorWithStandalone;
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    nav.standalone === true
  );
}

function detectPlatform() {
  if (typeof window === 'undefined') {
    return { isIos: false, isIosSafari: false };
  }
  const ua = window.navigator.userAgent || '';
  const isIos =
    /iPad|iPhone|iPod/i.test(ua) ||
    (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
  const isIosSafari =
    isIos &&
    /Safari/i.test(ua) &&
    !/CriOS|FxiOS|OPiOS|EdgiOS|Instagram|FBAN|FBAV/i.test(ua);
  return { isIos, isIosSafari };
}

function usePwaInstall() {
  const [, forceUpdate] = useState(0);
  const [isStandalone, setIsStandalone] = useState<boolean>(detectStandalone);
  const { isIos, isIosSafari } = detectPlatform();

  useEffect(() => {
    const onChange = () => forceUpdate((n) => n + 1);
    listeners.add(onChange);

    const mediaQuery = window.matchMedia?.('(display-mode: standalone)');
    const onDisplayModeChange = (e: MediaQueryListEvent) => {
      setIsStandalone(e.matches);
    };
    mediaQuery?.addEventListener?.('change', onDisplayModeChange);

    return () => {
      listeners.delete(onChange);
      mediaQuery?.removeEventListener?.('change', onDisplayModeChange);
    };
  }, []);

  const triggerNativeInstall = useCallback(async (): Promise<boolean> => {
    if (!capturedPrompt) return false;
    try {
      await capturedPrompt.prompt();
      const choice = await capturedPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        capturedPrompt = null;
        installedInSession = true;
        notifyListeners();
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    canNativeInstall: Boolean(capturedPrompt),
    isInstalled: isStandalone || installedInSession,
    isIos,
    isIosSafari,
    triggerNativeInstall,
  };
}

interface InstallAppButtonProps {
  variant: 'nav' | 'footer';
}

export const InstallAppButton: React.FC<InstallAppButtonProps> = ({ variant }) => {
  const { canNativeInstall, isInstalled, isIos, isIosSafari, triggerNativeInstall } =
    usePwaInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  if (isInstalled) return null;

  // In the top nav, only appear when native install is ready (Android/Desktop Chrome/Edge) or on iOS
  if (variant === 'nav' && !canNativeInstall && !isIos) {
    return null;
  }

  const handleClick = async () => {
    if (canNativeInstall) {
      const triggered = await triggerNativeInstall();
      if (triggered) return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {variant === 'nav' ? (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-bordo/10 hover:bg-bordo text-bordo hover:text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          aria-label="Instalar Psicología UBA como aplicación"
        >
          <Download size={13} className="shrink-0" />
          <span className="hidden sm:inline">Instalar app</span>
          <span className="sm:hidden">App</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center gap-2 hover:text-bordo transition-colors cursor-pointer text-left"
        >
          <Smartphone size={14} className="shrink-0 text-bordo/70" />
          <span>Instalar como app (Android / iPhone)</span>
        </button>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-paper border border-ink/10 shadow-2xl p-6 text-ink relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-muted hover:text-ink hover:bg-ink/5 transition-colors cursor-pointer"
              aria-label="Cerrar instrucciones de instalación"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-bordo text-white flex items-center justify-center shadow-md shadow-bordo/20 shrink-0">
                <span className="text-2xl font-serif font-bold leading-none select-none">Ψ</span>
              </div>
              <div>
                <h2 id="pwa-install-title" className="text-base font-bold text-ink leading-tight">
                  Instalar Psicología UBA
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  Acceso directo desde tu pantalla de inicio
                </p>
              </div>
            </div>

            {isIos ? (
              <div className="space-y-3 text-sm text-ink/90">
                {!isIosSafari && (
                  <div className="rounded-xl bg-bordo/8 border border-bordo/15 px-3.5 py-2.5 text-xs text-bordo font-medium">
                    Si abriste este enlace desde WhatsApp, Instagram o Chrome en iPhone, primero abrilo en{' '}
                    <strong>Safari</strong> para poder agregarlo al inicio.
                  </div>
                )}

                <ol className="space-y-2.5">
                  <li className="flex items-start gap-3 rounded-xl bg-white/80 border border-ink/8 p-3">
                    <span className="w-6 h-6 rounded-full bg-bordo text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <div className="text-xs sm:text-sm leading-relaxed">
                      Tocá el botón <strong>Compartir</strong>{' '}
                      <Share size={14} className="inline-block text-bordo -mt-0.5 mx-0.5" /> en la
                      barra inferior de Safari.
                    </div>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl bg-white/80 border border-ink/8 p-3">
                    <span className="w-6 h-6 rounded-full bg-bordo text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <div className="text-xs sm:text-sm leading-relaxed">
                      Deslizá hacia abajo, elegí{' '}
                      <strong>
                        <PlusSquare size={14} className="inline-block text-bordo -mt-0.5 mr-1" />
                        Agregar a inicio
                      </strong>{' '}
                      y tocá <strong>Agregar</strong>.
                    </div>
                  </li>
                </ol>
              </div>
            ) : (
              <div className="space-y-3 text-xs sm:text-sm text-ink/90">
                <p className="leading-relaxed">
                  Podés instalar esta guía como aplicación directamente desde tu navegador, sin pasar
                  por tiendas:
                </p>
                <ul className="space-y-2">
                  <li className="rounded-xl bg-white/80 border border-ink/8 p-3 leading-relaxed">
                    <strong>Android (Chrome / Edge / Brave):</strong> tocá el menú{' '}
                    <span className="font-mono font-semibold">⋮</span> arriba a la derecha y elegí{' '}
                    <strong>«Instalar aplicación»</strong> o{' '}
                    <strong>«Agregar a la pantalla principal»</strong>.
                  </li>
                  <li className="rounded-xl bg-white/80 border border-ink/8 p-3 leading-relaxed">
                    <strong>iPhone / iPad (Safari):</strong> tocá{' '}
                    <Share size={13} className="inline-block text-bordo -mt-0.5 mx-0.5" />{' '}
                    <strong>Compartir</strong> y luego <strong>«Agregar a inicio»</strong>.
                  </li>
                  <li className="rounded-xl bg-white/80 border border-ink/8 p-3 leading-relaxed">
                    <strong>PC (Chrome / Edge):</strong> hacé clic en el ícono de instalación al
                    final de la barra de direcciones.
                  </li>
                </ul>
              </div>
            )}

            <div className="mt-4 pt-3.5 border-t border-ink/8 flex items-center justify-between gap-3 text-xs text-muted">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <WifiOff size={13} className="text-bordo/70" />
                  Funciona offline
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 size={13} className="text-bordo/70" />
                  Se actualiza sola
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-3 py-1.5 rounded-lg bg-bordo text-white font-semibold hover:bg-bordo-light transition-colors cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
