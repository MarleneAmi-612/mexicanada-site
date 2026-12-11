import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  GripVertical,
  Lock,
  RotateCcw,
  Plus,
  Minus,
  Mic,
  MicOff,
  Clock,
} from 'lucide-react';
import { QrMatrix } from './QrMatrix';

/* -------------------------------------------------------------------------- */
/* PASO 01: 4 PREGUNTAS (TU NEGOCIO, TU NOMBRE, TU PIN, TU ASISTENTE)         */
/* -------------------------------------------------------------------------- */

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

const STEP1_TABS = [
  { n: 1, num: '1.', label: 'TU NEGOCIO' },
  { n: 2, num: '2.', label: 'TU NOMBRE' },
  { n: 3, num: '3.', label: 'TU PIN' },
  { n: 4, num: '4.', label: 'TU ASISTENTE' },
];

function detectModulesFromText(text: string): string[] {
  const lower = text.toLowerCase();
  const detected: string[] = [];
  if (/cobro|codi|qr|pag|tarjeta|transferencia/.test(lower)) {
    detected.push('Cobros CoDi (0%)');
  }
  if (/venta|producto|ticket|mostrador|vendo|café|pan|tienda|tacos/.test(lower)) {
    detected.push('Punto de Venta');
  }
  if (/inventario|stock|pieza|almacén|insumo|producto/.test(lower)) {
    detected.push('Inventario Express');
  }
  if (/corte|resumen|día|ganancia|reporte|caja/.test(lower)) {
    detected.push('Resumen del día');
  }
  if (/fiado|crédito|confianza|deuda/.test(lower)) {
    detected.push('Fiado digital');
  }
  if (/factura|cfdi|rfc/.test(lower)) {
    detected.push('Facturación CFDI');
  }
  return detected;
}

export const Step01Visual: React.FC = () => {
  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [pinDigits, setPinDigits] = useState<string[]>(['', '', '', '']);
  const [assistantText, setAssistantText] = useState('');
  const [activeQ, setActiveQ] = useState<number>(1);

  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const pinInputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }, []);

  const handlePinBoxChange = (index: number, rawValue: string) => {
    const digit = rawValue.replace(/\D/g, '').slice(-1);
    setPinDigits((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });
    if (digit && index < 3) {
      pinInputRefs.current[index + 1]?.focus();
    }
  };

  const handlePinBoxKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !pinDigits[index] && index > 0) {
      pinInputRefs.current[index - 1]?.focus();
    }
  };

  const toggleVoiceInput = () => {
    setSpeechError(null);

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setSpeechError(
        'Tu navegador no permite dictado por voz en este momento; puedes escribir directamente.'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = 'es-MX';
      recognition.continuous = true;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            transcript += event.results[i][0].transcript + ' ';
          }
        }
        const clean = transcript.trim();
        if (clean) {
          setAssistantText((prev) => (prev ? `${prev.trim()} ${clean}` : clean));
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
        setSpeechError(
          'No pudimos acceder al micrófono. Revisa los permisos o escribe tu descripción.'
        );
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setSpeechError('No se pudo iniciar el micrófono; escribe tu descripción directamente.');
    }
  };

  const handleGoToStep2 = () => {
    const el = document.getElementById('paso-02');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const detectedModules = detectModulesFromText(assistantText);

  return (
    <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-xl overflow-hidden shadow-sm">
      {/* Browser Top Chrome */}
      <div className="bg-[#f3e7d6] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#a6160b]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#c6923a]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#094909]" />
        </div>

        <div className="flex-1 max-w-md bg-[#fffdf9] border border-[#E5D0B4] rounded-md px-3 py-1 flex items-center gap-1.5 text-xs text-[#6A5B53] truncate">
          <Lock className="w-3 h-3 text-[#094909] shrink-0" aria-hidden="true" />
          <span className="truncate">https://mexicanada.mx/crear-espacio</span>
        </div>

        <span className="hidden sm:inline text-[11px] text-[#6A5B53] whitespace-nowrap shrink-0">
          Vista web
        </span>
      </div>

      {/* Tri-color segmented line: Cobalt (#163a96), Terracotta (#a6160b), Forest Green (#094909) */}
      <div className="w-full h-1 overflow-hidden" aria-hidden="true">
        <svg className="w-full h-1 block" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="browser-tricolor-line"
              width="66"
              height="4"
              patternUnits="userSpaceOnUse"
            >
              <rect x="0" y="0" width="16" height="4" fill="#163a96" />
              <rect x="22" y="0" width="16" height="4" fill="#a6160b" />
              <rect x="44" y="0" width="16" height="4" fill="#094909" />
            </pattern>
          </defs>
          <rect width="100%" height="4" fill="url(#browser-tricolor-line)" />
        </svg>
      </div>

      {/* Browser Viewport Content */}
      <div className="p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#E5D0B4]">
          <div>
            <span className="text-xs text-[#6A5B53]">Crear mi espacio</span>
            <h4 className="font-display font-bold text-lg text-[#2C221E]">
              ¡Esto tomará unos minutos!
            </h4>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#163a96] tabular-nums">
            <span>Pregunta {activeQ} de 4</span>
          </div>
        </div>

        {/* Step selector buttons (horizontal order, circular number badge design) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
          {STEP1_TABS.map((step) => {
            const isActive = activeQ === step.n;
            return (
              <button
                key={step.n}
                type="button"
                onClick={() => setActiveQ(step.n)}
                className={`px-2.5 py-2 rounded-xl border flex items-center gap-2 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#163a96] text-[#fffdf9] border-[#163a96] shadow-xs'
                    : 'bg-[#fff8ee] text-[#2C221E] border-[#E5D0B4] hover:bg-[#FAF2E6]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full border flex items-center justify-center text-[11px] font-bold shrink-0 tabular-nums ${
                    isActive
                      ? 'border-[#fffdf9]/35 bg-[#fffdf9]/10 text-[#fffdf9]'
                      : 'border-[#E5D0B4] bg-[#fffdf9] text-[#6A5B53]'
                  }`}
                >
                  {step.num}
                </span>
                <span className="text-[11px] font-bold tracking-tight whitespace-nowrap truncate">
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>

      {/* Active question body */}
      <div className="bg-[#fff8ee] border border-[#E5D0B4] rounded-lg p-4 sm:p-5 min-h-[210px] flex flex-col justify-between">
        {activeQ === 1 && (
          <div>
            <label
              htmlFor="step1-biz-name"
              className="block font-serif text-base sm:text-lg text-[#2C221E] mb-3"
            >
              ¿Cómo se llama{' '}
              <span className="font-display italic text-[#a6160b]">tu negocio</span>?
            </label>
            <input
              id="step1-biz-name"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#fffdf9] border border-[#E5D0B4] rounded-md text-sm text-[#2C221E] placeholder:text-[#6A5B53]/70 focus:outline-none focus:border-[#163a96]"
              placeholder="Ej. Café La Poblana, Abarrotes Lupita..."
            />
          </div>
        )}

        {activeQ === 2 && (
          <div>
            <label
              htmlFor="step1-owner-name"
              className="block font-serif text-base sm:text-lg text-[#2C221E] mb-3"
            >
              ¿Cuál es{' '}
              <span className="font-display italic text-[#a6160b]">tu nombre</span>?
            </label>
            <input
              id="step1-owner-name"
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#fffdf9] border border-[#E5D0B4] rounded-md text-sm text-[#2C221E] placeholder:text-[#6A5B53]/70 focus:outline-none focus:border-[#163a96]"
              placeholder="Escribe tu nombre"
            />
            <p className="mt-2.5 text-xs text-[#6A5B53]">
              Solo tu nombre, así nos hablamos de tú.
            </p>
          </div>
        )}

        {activeQ === 3 && (
          <div>
            <p className="font-serif text-base sm:text-lg text-[#2C221E] mb-3">
              Elige{' '}
              <span className="font-display italic text-[#a6160b]">tu PIN</span>{' '}
              de 4 dígitos
            </p>

            {/* 4 square input boxes */}
            <div className="flex items-center gap-3 my-4">
              {pinDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    pinInputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handlePinBoxChange(idx, e.target.value)}
                  onKeyDown={(e) => handlePinBoxKeyDown(idx, e)}
                  aria-label={`Dígito ${idx + 1} del PIN`}
                  placeholder="•"
                  className="w-12 h-12 bg-[#fffdf9] border border-[#E5D0B4] focus:border-[#163a96] focus:outline-none rounded-md text-center font-display font-bold text-xl text-[#163a96] placeholder:text-[#6A5B53]/45 tabular-nums transition-colors"
                />
              ))}
            </div>

            <p className="mt-3 text-xs text-[#6A5B53] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#163a96] shrink-0" aria-hidden="true" />
              <span>Solo quien tenga el PIN puede hacer corte o cambiar precios.</span>
            </p>
          </div>
        )}

        {activeQ === 4 && (
          <div className="space-y-3">
            <label
              htmlFor="step1-assistant"
              className="block font-serif text-base sm:text-lg text-[#2C221E] leading-snug"
            >
              Cuéntanos{' '}
              <span className="font-display italic text-[#a6160b]">cómo trabajas</span>{' '}
              y cómo te gustaría recibir{' '}
              <span className="font-display italic text-[#a6160b]">tus cobros</span>
            </label>

            <div className="flex items-center gap-4">
              <textarea
                id="step1-assistant"
                rows={4}
                value={assistantText}
                onChange={(e) => setAssistantText(e.target.value)}
                placeholder="Ej. Vendo café, pan dulce y desayunos en mostrador. Quiero llevar mi inventario, hacer corte del día y cobrar con CoDi sin comisiones..."
                className="flex-1 px-3.5 py-2.5 bg-[#fffdf9] border border-[#E5D0B4] rounded-md text-sm text-[#2C221E] placeholder:text-[#6A5B53]/75 focus:outline-none focus:border-[#163a96]"
              />

              {/* Circular Cobalt Mic Button with subtle light-blue expanding ripples */}
              <div className="relative flex items-center justify-center shrink-0 p-2">
                <span
                  aria-hidden="true"
                  className={`absolute inset-1 rounded-full pointer-events-none animate-mic-ripple ${
                    isListening ? 'bg-[#a6160b]/25' : 'bg-[#60a5fa]/35'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute inset-1 rounded-full pointer-events-none animate-mic-ripple-delayed ${
                    isListening ? 'bg-[#a6160b]/20' : 'bg-[#93c5fd]/35'
                  }`}
                />
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  aria-label={isListening ? 'Detener grabación de voz' : 'Dictar por voz'}
                  title={isListening ? 'Detener micrófono' : 'Dictar con micrófono'}
                  className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-[#fffdf9] shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a96] ${
                    isListening
                      ? 'bg-[#a6160b] hover:bg-[#8c1209]'
                      : 'bg-[#163a96] hover:bg-[#112d76]'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Mic className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {speechError && (
              <p className="text-xs text-[#a6160b]">{speechError}</p>
            )}

            <p className="text-xs text-[#6A5B53] leading-relaxed">
              Nuestro asistente de IA capta tu forma de trabajar en lenguaje natural y decide qué
              módulos de nuestro catálogo activar para ti basándose en palabras clave.
            </p>

            {detectedModules.length > 0 && (
              <p className="text-xs text-[#094909] font-bold">
                Módulos sugeridos por palabras clave: {detectedModules.join(' · ')}
              </p>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={handleGoToStep2}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#163a96] hover:bg-[#112d76] text-[#fffdf9] text-xs sm:text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Crear espacio
              </button>
            </div>
          </div>
        )}

        {/* Bottom action bar (without Talavera Cobalto label) */}
        {activeQ < 4 && (
          <div className="mt-4 pt-3 border-t border-[#E5D0B4] flex items-center justify-end">
            <button
              type="button"
              onClick={() => setActiveQ((prev) => prev + 1)}
              className="px-4 py-2 bg-[#163a96] hover:bg-[#112d76] text-[#fffdf9] text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Siguiente pregunta
            </button>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PASO 02: ARRASTRA Y SUELTA TUS WIDGETS                                     */
/* -------------------------------------------------------------------------- */

type Step2WidgetId = 'pos' | 'codi' | 'resumen' | 'inventario';

interface WidgetTile {
  id: Step2WidgetId;
  title: string;
  spanClass: string;
}

const DEFAULT_WIDGETS: WidgetTile[] = [
  {
    id: 'pos',
    title: 'Punto de Venta',
    spanClass: 'col-span-2',
  },
  {
    id: 'codi',
    title: 'Terminal CoDi',
    spanClass: 'col-span-1 row-span-2',
  },
  {
    id: 'resumen',
    title: 'Resumen del día',
    spanClass: 'col-span-1',
  },
  {
    id: 'inventario',
    title: 'Inventario Express',
    spanClass: 'col-span-1',
  },
];

interface DragState {
  id: Step2WidgetId;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  width: number;
  height: number;
  left: number;
  top: number;
}

const MiniCobaltQrIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    className="w-14 h-14 text-[#163a96]"
    fill="none"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="44" height="44" rx="6" fill="#fffdf9" stroke="#E5D0B4" strokeWidth="1.5" />
    {/* Finder top-left */}
    <rect x="8" y="8" width="12" height="12" rx="1.5" stroke="#163a96" strokeWidth="2.5" />
    <rect x="12" y="12" width="4" height="4" fill="#163a96" />
    {/* Finder top-right */}
    <rect x="28" y="8" width="12" height="12" rx="1.5" stroke="#163a96" strokeWidth="2.5" />
    <rect x="32" y="12" width="4" height="4" fill="#163a96" />
    {/* Finder bottom-left */}
    <rect x="8" y="28" width="12" height="12" rx="1.5" stroke="#163a96" strokeWidth="2.5" />
    <rect x="12" y="32" width="4" height="4" fill="#163a96" />
    {/* Data dots */}
    <rect x="24" y="24" width="4" height="4" fill="#163a96" />
    <rect x="30" y="24" width="4" height="4" fill="#163a96" />
    <rect x="36" y="24" width="4" height="4" fill="#163a96" />
    <rect x="24" y="30" width="4" height="4" fill="#163a96" />
    <rect x="32" y="30" width="8" height="4" fill="#163a96" />
    <rect x="24" y="36" width="6" height="4" fill="#163a96" />
    <rect x="34" y="36" width="6" height="4" fill="#163a96" />
  </svg>
);

export const Step02Visual: React.FC = () => {
  const [widgets, setWidgets] = useState<WidgetTile[]>(DEFAULT_WIDGETS);
  const [dragState, setDragState] = useState<DragState | null>(null);

  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const prevRectsRef = useRef<Map<string, DOMRect>>(new Map());
  const dragRef = useRef<DragState | null>(null);
  const widgetsRef = useRef<WidgetTile[]>(widgets);
  const lastSwapTimeRef = useRef<number>(0);

  widgetsRef.current = widgets;
  dragRef.current = dragState;

  const captureRects = () => {
    const map = new Map<string, DOMRect>();
    widgetsRef.current.forEach((w) => {
      const el = cardRefs.current[w.id];
      if (el) {
        map.set(w.id, el.getBoundingClientRect());
      }
    });
    prevRectsRef.current = map;
  };

  // Smooth FLIP transition whenever widgets reorder
  useLayoutEffect(() => {
    const prevRects = prevRectsRef.current;
    if (prevRects.size === 0) return;

    const currentDragId = dragRef.current?.id;
    widgets.forEach((w) => {
      if (w.id === currentDragId) return;
      const el = cardRefs.current[w.id];
      const prevRect = prevRects.get(w.id);
      if (!el || !prevRect) return;

      const nextRect = el.getBoundingClientRect();
      const dx = prevRect.left - nextRect.left;
      const dy = prevRect.top - nextRect.top;

      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        el.style.transition = 'none';
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        // Force reflow
        el.getBoundingClientRect();
        requestAnimationFrame(() => {
          el.style.transition = 'transform 220ms cubic-bezier(0.2, 0, 0, 1)';
          el.style.transform = 'translate3d(0, 0, 0)';
        });
      }
    });

    prevRectsRef.current = new Map();
  }, [widgets]);

  const isDragging = dragState !== null;

  useEffect(() => {
    if (!isDragging) return;

    const prevCursor = document.body.style.cursor;
    document.body.style.cursor = 'grabbing';

    const handlePointerMove = (e: PointerEvent) => {
      const current = dragRef.current;
      if (!current) return;

      const dx = e.clientX - current.startX;
      const dy = e.clientY - current.startY;
      setDragState((prev) => (prev ? { ...prev, dx, dy } : null));

      const now = performance.now();
      if (now - lastSwapTimeRef.current < 240) return;

      // Hit-test non-dragged cards using pointer coordinates
      const list = widgetsRef.current;
      let targetId: Step2WidgetId | null = null;
      for (const w of list) {
        if (w.id === current.id) continue;
        const el = cardRefs.current[w.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        // Use slight inner padding (6px) to avoid edge flicker on asymmetric spans
        if (
          e.clientX >= rect.left + 6 &&
          e.clientX <= rect.right - 6 &&
          e.clientY >= rect.top + 6 &&
          e.clientY <= rect.bottom - 6
        ) {
          targetId = w.id;
          break;
        }
      }

      if (targetId) {
        const fromIdx = list.findIndex((w) => w.id === current.id);
        const toIdx = list.findIndex((w) => w.id === targetId);
        if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
          lastSwapTimeRef.current = now;
          captureRects();
          const nextOrder = [...list];
          const [moved] = nextOrder.splice(fromIdx, 1);
          nextOrder.splice(toIdx, 0, moved);
          setWidgets(nextOrder);
        }
      }
    };

    const handlePointerUp = () => {
      setDragState(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      document.body.style.cursor = prevCursor;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging]);

  const handleCardPointerDown = (
    id: Step2WidgetId,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const el = cardRefs.current[id];
    if (!el) return;

    e.preventDefault();
    const rect = el.getBoundingClientRect();

    setDragState({
      id,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
      dy: 0,
      width: rect.width,
      height: rect.height,
      left: rect.left,
      top: rect.top,
    });
  };

  const handleReset = () => {
    captureRects();
    setWidgets(DEFAULT_WIDGETS);
  };

  const renderWidgetInner = (widget: WidgetTile) => {
    if (widget.id === 'pos') {
      return (
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <GripVertical className="w-4 h-4 text-[#163a96] shrink-0" aria-hidden="true" />
              <span className="text-sm font-display font-bold text-[#2C221E]">
                {widget.title}
              </span>
            </div>
            <p className="text-xs text-[#6A5B53]">
              12 productos rápidos · Catálogo táctil de un toque
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {[
              { name: 'Café de olla', price: '$35' },
              { name: 'Tamal', price: '$25' },
              { name: 'Concha', price: '$18' },
            ].map((sample) => (
              <span
                key={sample.name}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fffdf9] border border-[#E5D0B4] text-[11px] text-[#2C221E] tabular-nums"
              >
                <span className="font-bold">{sample.name}</span>
                <span className="text-[#163a96] font-bold">{sample.price}</span>
              </span>
            ))}
          </div>
        </div>
      );
    }

    if (widget.id === 'codi') {
      return (
        <div className="flex flex-col justify-between h-full">
          <div className="flex items-center gap-1.5">
            <GripVertical className="w-4 h-4 text-[#163a96] shrink-0" aria-hidden="true" />
            <span className="text-sm font-display font-bold text-[#2C221E]">
              {widget.title}
            </span>
          </div>

          <div className="my-4 flex flex-col items-center justify-center py-2">
            <MiniCobaltQrIcon />
          </div>

          <p className="text-xs font-bold text-[#094909] text-center">
            QR instantáneo · 0% comisión
          </p>
        </div>
      );
    }

    if (widget.id === 'resumen') {
      return (
        <div className="flex flex-col justify-between h-full">
          <div className="flex items-center gap-1.5 mb-2">
            <GripVertical className="w-4 h-4 text-[#163a96] shrink-0" aria-hidden="true" />
            <span className="text-sm font-display font-bold text-[#2C221E]">
              {widget.title}
            </span>
          </div>
          <div>
            <p className="text-lg sm:text-xl font-display font-bold text-[#163a96] tabular-nums">
              $3,420.00 MXN
            </p>
            <p className="text-xs text-[#6A5B53] mt-0.5">28 cobros sin comisión</p>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col justify-between h-full">
        <div className="flex items-center gap-1.5 mb-2">
          <GripVertical className="w-4 h-4 text-[#163a96] shrink-0" aria-hidden="true" />
          <span className="text-sm font-display font-bold text-[#2C221E]">
            {widget.title}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#6A5B53] leading-snug">
          <strong className="text-[#a6160b]">4 alertas bajas</strong> · Descuento automático
        </p>
      </div>
    );
  };

  const activeWidget = dragState
    ? widgets.find((w) => w.id === dragState.id) || null
    : null;

  return (
    <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-xl overflow-hidden shadow-sm">
      {/* Browser Top Chrome */}
      <div className="bg-[#f3e7d6] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#a6160b]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#c6923a]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#094909]" />
        </div>

        <div className="flex-1 max-w-md bg-[#fffdf9] border border-[#E5D0B4] rounded-md px-3 py-1 flex items-center gap-1.5 text-xs text-[#6A5B53] truncate">
          <Lock className="w-3 h-3 text-[#094909] shrink-0" aria-hidden="true" />
          <span className="truncate">https://mexicanada.mx/mi-mostrador</span>
        </div>

        <span className="hidden sm:inline text-[11px] text-[#6A5B53] whitespace-nowrap shrink-0">
          Vista web
        </span>
      </div>

      {/* Tri-color segmented line: Cobalt (#163a96), Terracotta (#a6160b), Forest Green (#094909) */}
      <div className="w-full h-1 overflow-hidden" aria-hidden="true">
        <svg className="w-full h-1 block" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="browser-tricolor-line-step2"
              width="66"
              height="4"
              patternUnits="userSpaceOnUse"
            >
              <rect x="0" y="0" width="16" height="4" fill="#163a96" />
              <rect x="22" y="0" width="16" height="4" fill="#a6160b" />
              <rect x="44" y="0" width="16" height="4" fill="#094909" />
            </pattern>
          </defs>
          <rect width="100%" height="4" fill="url(#browser-tricolor-line-step2)" />
        </svg>
      </div>

      {/* Browser Viewport Content */}
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E5D0B4]">
          <div>
            <span className="text-xs text-[#6A5B53]">Tablero personalizable</span>
            <h4 className="font-serif text-lg sm:text-xl text-[#2C221E] leading-snug">
              Arrastra y acomoda{' '}
              <span className="font-display italic text-[#a6160b]">tus tarjetas</span>
            </h4>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#163a96] hover:underline cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Restablecer</span>
          </button>
        </div>

        {/* Asymmetric 2-column dense Bento Grid */}
        <div className="grid grid-cols-2 grid-flow-dense gap-3 auto-rows-[minmax(106px,auto)]">
          {widgets.map((widget) => {
            const isBeingDragged = dragState?.id === widget.id;
            return (
              <div
                key={widget.id}
                ref={(el) => {
                  cardRefs.current[widget.id] = el;
                }}
                onPointerDown={(e) => handleCardPointerDown(widget.id, e)}
                style={{
                  touchAction: 'none',
                  minHeight:
                    isBeingDragged && dragState ? `${dragState.height}px` : undefined,
                }}
                className={`${widget.spanClass} rounded-lg p-3.5 select-none transition-colors ${
                  isBeingDragged
                    ? 'border-2 border-dashed border-[#163a96]/40 bg-[#FAF2E6]/60 cursor-grabbing'
                    : 'bg-[#fff8ee] border border-[#E5D0B4] hover:border-[#163a96]/60 cursor-grab'
                }`}
              >
                <div className={isBeingDragged ? 'opacity-0 pointer-events-none h-full' : 'h-full'}>
                  {renderWidgetInner(widget)}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-3.5 font-serif text-xs sm:text-sm text-[#2C221E]">
          Mantén presionada y arrastra cualquier tarjeta para{' '}
          <span className="font-display italic text-[#a6160b]">acomodar tu mostrador</span>{' '}
          a tu gusto.
        </p>
      </div>

      {/* Floating lifted clone following cursor/finger without deforming */}
      {dragState &&
        activeWidget &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            style={{
              position: 'fixed',
              left: `${dragState.left}px`,
              top: `${dragState.top}px`,
              width: `${dragState.width}px`,
              height: `${dragState.height}px`,
              transform: `translate3d(${dragState.dx}px, ${dragState.dy}px, 0) scale(1.03) rotate(1deg)`,
              transformOrigin: 'center center',
              boxShadow: '0 20px 35px rgba(44, 34, 30, 0.18)',
              backgroundColor: '#FFFDF9',
              border: '2px solid #163a96',
              zIndex: 100,
              pointerEvents: 'none',
              cursor: 'grabbing',
            }}
            className="rounded-lg p-3.5 select-none"
          >
            {renderWidgetInner(activeWidget)}
          </div>,
          document.body
        )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PASO 03: COBRA CON CODI EN UN TOQUE (0% COMISIONES)                        */
/* -------------------------------------------------------------------------- */

export const Step03Visual: React.FC = () => {
  const [items, setItems] = useState([
    { id: 'taco', name: 'Orden de tacos al pastor', price: 95, qty: 1 },
    { id: 'agua', name: 'Agua fresca de jamaica', price: 30, qty: 1 },
  ]);
  const [extraAmount, setExtraAmount] = useState(0);

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0) + extraAmount;

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
    );
  };

  return (
    <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-xl p-5 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        {/* Left: POS account */}
        <div className="sm:col-span-7 space-y-3">
          <div className="pb-2 border-b border-[#E5D0B4] flex items-center justify-between gap-2">
            <h4 className="font-display font-bold text-base text-[#2C221E] tabular-nums">
              Pedido actual · {totalItems} {totalItems === 1 ? 'artículo' : 'artículos'}
            </h4>
            <span className="text-xs font-bold tracking-wide text-[#094909] whitespace-nowrap">
              SIN COMISIONES
            </span>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 bg-[#fff8ee] border border-[#E5D0B4] rounded-md px-3 py-2"
            >
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#2C221E]">{item.name}</p>
                <p className="text-xs text-[#6A5B53] tabular-nums">${item.price}.00 c/u</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateQty(item.id, -1)}
                  aria-label={`Quitar ${item.name}`}
                  className="w-7 h-7 rounded bg-[#fffdf9] border border-[#E5D0B4] flex items-center justify-center hover:border-[#163a96] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="w-5 text-center text-sm font-bold tabular-nums">
                  {item.qty}
                </span>
                <button
                  type="button"
                  onClick={() => updateQty(item.id, 1)}
                  aria-label={`Agregar ${item.name}`}
                  className="w-7 h-7 rounded bg-[#fffdf9] border border-[#E5D0B4] flex items-center justify-center hover:border-[#163a96] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="text-xs text-[#6A5B53]">¿Cobro libre extra?</span>
            <div className="flex items-center gap-1.5">
              {[0, 20, 50].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setExtraAmount(amt)}
                  className={`px-2.5 py-1 text-xs font-bold rounded border cursor-pointer tabular-nums ${
                    extraAmount === amt
                      ? 'bg-[#163a96] text-[#fffdf9] border-[#163a96]'
                      : 'bg-[#fff8ee] text-[#2C221E] border-[#E5D0B4]'
                  }`}
                >
                  {amt === 0 ? 'Sin extra' : `+$${amt}`}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#E5D0B4] flex items-center justify-between">
            <span className="text-sm text-[#6A5B53]">Total en QR CoDi</span>
            <span className="text-xl font-display font-bold text-[#163a96] tabular-nums">
              ${subtotal.toFixed(2)} MXN
            </span>
          </div>
        </div>

        {/* Right: CoDi QR Card */}
        <div className="sm:col-span-5 bg-[#fff8ee] border border-[#E5D0B4] rounded-xl p-4 sm:p-5 flex flex-col items-center text-center">
          <h5 className="font-display font-bold text-lg text-[#2C221E] leading-tight">
            Escanea para{' '}
            <span className="italic text-[#a6160b]">pagar</span>
          </h5>
          <p className="mt-1 text-[10px] tracking-[0.12em] uppercase text-[#6A5B53]">
            Folio CODI-1197 · Total a pagar
          </p>
          <p className="mt-0.5 mb-3 font-display font-bold text-xl text-[#2C221E] tabular-nums">
            ${subtotal.toFixed(2)}{' '}
            <span className="text-xs font-serif font-normal text-[#6A5B53]">MXN</span>
          </p>

          <QrMatrix seed={`step3-${subtotal}`} size={128} variant="cobalt" />

          <p className="mt-3 text-xs text-[#6A5B53] leading-relaxed">
            Este QR es ilustrativo. Si deseas probar cobros en tiempo real, entra a nuestra{' '}
            <a
              href="https://mexicanada.mx"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#163a96] underline underline-offset-2 hover:text-[#112d76] whitespace-nowrap"
            >
              plataforma en vivo ↗
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PASO 04: CONFIRMACIÓN AUTOMÁTICA AL INSTANTE                               */
/* -------------------------------------------------------------------------- */

const CONFETTI_PIECES = [
  { x: -64, y: -52, rotate: -25, color: '#163a96', shape: 'rect' },
  { x: 58, y: -56, rotate: 30, color: '#a6160b', shape: 'dot' },
  { x: -78, y: -12, rotate: 18, color: '#22c55e', shape: 'rect' },
  { x: 76, y: -18, rotate: -35, color: '#38bdf8', shape: 'tri' },
  { x: -52, y: -74, rotate: 45, color: '#22c55e', shape: 'dot' },
  { x: 42, y: -72, rotate: -15, color: '#163a96', shape: 'rect' },
  { x: -70, y: 38, rotate: -40, color: '#a6160b', shape: 'rect' },
  { x: 68, y: 42, rotate: 22, color: '#22c55e', shape: 'dot' },
  { x: -34, y: 62, rotate: 15, color: '#38bdf8', shape: 'tri' },
  { x: 38, y: 64, rotate: -28, color: '#a6160b', shape: 'dot' },
  { x: 0, y: -76, rotate: 12, color: '#38bdf8', shape: 'rect' },
  { x: 0, y: 72, rotate: -18, color: '#163a96', shape: 'dot' },
];

export const Step04Visual: React.FC = () => {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-2xl p-6 sm:p-8 relative max-w-md mx-auto shadow-sm text-center overflow-hidden">
      <AnimatePresence mode="wait">
        {!confirmed ? (
          <motion.div
            key="pending"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <h4 className="font-display font-bold text-3xl sm:text-[2rem] text-[#2C221E] leading-tight">
              Escanea para{' '}
              <span className="italic text-[#a6160b]">pagar</span>
            </h4>
            <p className="mt-1.5 text-sm font-bold text-[#6A5B53]">
              Cobro Café La Poblana (2 artículos)
            </p>
            <p className="text-xs text-[#6A5B53]/85 mt-0.5">Folio CODI-2623</p>

            <p className="mt-4 text-[10px] tracking-[0.16em] uppercase text-[#6A5B53] font-bold">
              TOTAL A PAGAR
            </p>
            <p className="mt-0.5 mb-4 font-display font-bold text-3xl sm:text-4xl text-[#2C221E] tabular-nums">
              $90.00{' '}
              <span className="text-sm font-serif font-normal text-[#6A5B53]">MXN</span>
            </p>

            <QrMatrix seed="CODI-2623-90" size={160} variant="cobalt" />

            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eae4da] text-[#163a96] text-xs font-bold">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Pendiente de pago</span>
            </div>

            <button
              type="button"
              onClick={() => setConfirmed(true)}
              className="mt-5 w-full py-3.5 px-6 rounded-full bg-[#163a96] hover:bg-[#112d76] text-[#fffdf9] text-sm font-bold transition-colors cursor-pointer shadow-xs"
            >
              Simular Pago recibido
            </button>

            <p className="mt-3.5 text-[10px] tracking-[0.14em] uppercase text-[#6A5B53]">
              CODI · PAGOS DIRECTOS <strong className="text-[#2C221E]">SIN COMISIÓN</strong>
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <h4 className="font-display font-bold text-3xl sm:text-[2rem] text-[#2C221E] leading-tight">
              Pago{' '}
              <span className="italic text-[#094909]">recibido</span>
            </h4>
            <p className="mt-1.5 text-sm font-bold text-[#6A5B53]">
              Cobro Café La Poblana (2 artículos)
            </p>
            <p className="text-xs text-[#6A5B53]/85 mt-0.5">Folio CODI-2623</p>

            <p className="mt-4 text-[10px] tracking-[0.16em] uppercase text-[#6A5B53] font-bold">
              TOTAL PAGADO
            </p>
            <p className="mt-0.5 font-display font-bold text-3xl sm:text-4xl text-[#2C221E] tabular-nums">
              $90.00{' '}
              <span className="text-sm font-serif font-normal text-[#6A5B53]">MXN</span>
            </p>

            {/* Animated Success Medallion + Confetti Burst */}
            <div className="relative w-44 h-44 my-3 flex items-center justify-center">
              {CONFETTI_PIECES.map((piece, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                  animate={{
                    x: [0, piece.x * 0.9, piece.x * 1.15],
                    y: [0, piece.y * 0.9, piece.y * 1.15 + 10],
                    scale: [0, 1.15, 0.3],
                    opacity: [0, 1, 0],
                    rotate: piece.rotate,
                  }}
                  transition={{
                    duration: 0.95,
                    times: [0, 0.35, 1],
                    delay: 0.05 + idx * 0.02,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ backgroundColor: piece.color }}
                  className={`absolute pointer-events-none ${
                    piece.shape === 'dot'
                      ? 'w-2 h-2 rounded-full'
                      : piece.shape === 'tri'
                        ? 'w-2.5 h-2.5 rounded-xs'
                        : 'w-3 h-1 rounded-full'
                  }`}
                />
              ))}

              {/* Soft outer ring */}
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.5, opacity: 0.6 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="absolute w-16 h-16 rounded-full bg-[#094909]/25 pointer-events-none"
              />

              {/* Checkmark Medallion */}
              <motion.div
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                className="relative z-10 w-16 h-16 rounded-full bg-[#0077a8] text-[#fffdf9] flex items-center justify-center shadow-md"
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.14, duration: 0.2 }}
                >
                  <Check className="w-8 h-8" strokeWidth={3} aria-hidden="true" />
                </motion.div>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.25 }}
              className="text-sm text-[#6A5B53]"
            >
              El cobro se agregó a tus ventas del día.
            </motion.p>

            <button
              type="button"
              onClick={() => setConfirmed(false)}
              className="mt-5 w-full py-3.5 px-6 rounded-full bg-[#163a96] hover:bg-[#112d76] text-[#fffdf9] text-sm font-bold transition-colors cursor-pointer shadow-xs"
            >
              Volver a probar
            </button>

            <p className="mt-3.5 text-[10px] tracking-[0.14em] uppercase text-[#6A5B53]">
              CODI · PAGOS DIRECTOS <strong className="text-[#2C221E]">SIN COMISIÓN</strong>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
