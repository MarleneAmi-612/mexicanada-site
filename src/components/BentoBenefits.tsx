import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import {
  Lock,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import { TalaveraPlumeBorder } from './TalaveraDecor';

const FUTURE_MODULES = [
  {
    id: 'fiado',
    title: 'Fiado digital',
    description:
      'Lleva el control de cuentas confiadas con recordatorio amable por WhatsApp y pago directo con CoDi.',
  },
  {
    id: 'facturacion',
    title: 'Facturación CFDI',
    description:
      'Genera facturas electrónicas 4.0 desde el mismo ticket de venta sin capturar datos dos veces.',
  },
  {
    id: 'lealtad',
    title: 'Programa de lealtad',
    description:
      'Recompensa a tus clientes frecuentes con sellos digitales vinculados a su número telefónico.',
  },
  {
    id: 'whatsapp',
    title: 'Pedidos por WhatsApp',
    description:
      'Recibe pedidos de tus clientes directo en tu mostrador con liga de pago CoDi lista para cobrar.',
  },
];

/* -------------------------------------------------------------------------- */
/* ILUSTRACIONES ANIMADAS DE TARJETAS                                         */
/* -------------------------------------------------------------------------- */

const AnimatedPinIllustration: React.FC = () => {
  const targetDigits = ['4', '8', '2', '1'];
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 7); // 0..4 typing, 5..6 hold unlocked
    }, 520);
    return () => window.clearInterval(timer);
  }, []);

  const typedCount = Math.min(step, 4);
  const isComplete = step >= 4;

  return (
    <div className="mt-6 bg-[#FFFDF9]/10 border border-[#FFFDF9]/25 rounded-2xl p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs text-[#FFFDF9]/80">Acceso rápido a tu mostrador</span>
        <span className="text-xs font-bold text-[#FFFDF9] tabular-nums">
          {isComplete ? 'Caja desbloqueada' : 'Escribiendo PIN…'}
        </span>
      </div>

      <div className="flex items-center justify-center gap-3">
        {targetDigits.map((digit, idx) => {
          const isFilled = idx < typedCount;
          const isCurrent = idx === typedCount && !isComplete;
          return (
            <div
              key={idx}
              className={`w-12 h-14 rounded-xl border flex items-center justify-center font-display font-bold text-2xl tabular-nums transition-all duration-200 ${
                isFilled
                  ? 'bg-[#FFFDF9] text-[#163a96] border-[#FFFDF9] scale-105'
                  : isCurrent
                    ? 'bg-[#FFFDF9]/20 text-[#FFFDF9] border-[#FFFDF9]'
                    : 'bg-[#FFFDF9]/8 text-[#FFFDF9]/40 border-[#FFFDF9]/25'
              }`}
            >
              {isFilled ? digit : isCurrent ? '|' : '•'}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MEXICO_PINS = [
  { id: 'norte', city: 'Tijuana', x: 34, y: 34 },
  { id: 'mty', city: 'Monterrey', x: 148, y: 60 },
  { id: 'gdl', city: 'Guadalajara', x: 120, y: 112 },
  { id: 'pue', city: 'Puebla', x: 168, y: 132 },
  { id: 'mer', city: 'Mérida', x: 264, y: 118 },
];

const StylizedMexicoMap: React.FC = () => {
  return (
    <div className="mt-5 bg-[#FFFDF9]/10 border border-[#FFFDF9]/20 rounded-2xl p-3.5 sm:p-4">
      <div className="flex items-center justify-between text-[11px] text-[#FFFDF9]/80 mb-1.5 px-1">
        <span>Comercios en todo México</span>
        <span>5 regiones activas</span>
      </div>

      <svg
        viewBox="0 0 300 192"
        className="w-full h-36 sm:h-40 block"
        role="img"
        aria-label="Mapa ilustrativo de México con ubicaciones de comercios"
      >
        {/* Stylized cartoon silhouette of Mexico */}
        <path
          d="M18,22 L56,22 L86,20 L106,24 L120,44 L134,36 L152,46 L168,62 L168,82 L174,106 L184,128 L196,144 L218,144 L236,134 L244,116 L264,108 L282,114 L272,138 L254,148 L234,154 L242,168 L236,184 L224,182 L202,170 L172,162 L142,148 L122,126 L108,100 L94,74 L80,45 L65,24 L42,30 L42,46 L50,70 L62,94 L58,100 L52,92 L38,68 L26,44 Z"
          fill="#FAF2E6"
          fillOpacity="0.2"
          stroke="#FFFDF9"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Subtle connecting trade routes */}
        <path
          d="M34,34 Q90,50 148,60 Q145,95 120,112 Q145,126 168,132 Q216,134 264,118"
          fill="none"
          stroke="#FFFDF9"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />

        {/* Cartoony Location Pins */}
        {MEXICO_PINS.map((pin) => (
          <g key={pin.id} transform={`translate(${pin.x}, ${pin.y})`}>
            <circle cx="0" cy="0" r="8" fill="#FFFDF9" fillOpacity="0.22" />
            <path
              d="M0,-14 C-4.8,-14 -8,-10.8 -8,-6.5 C-8,-1.5 0,4 0,4 C0,4 8,-1.5 8,-6.5 C8,-10.8 4.8,-14 0,-14 Z"
              fill="#a6160b"
              stroke="#FFFDF9"
              strokeWidth="1.4"
            />
            <circle cx="0" cy="-7" r="2.4" fill="#FFFDF9" />
          </g>
        ))}
      </svg>
    </div>
  );
};

const AnimatedGrowthChart: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const bars = [
    { label: 'CoDi', height: 34 },
    { label: 'POS', height: 52 },
    { label: 'Stock', height: 70 },
    { label: '+Módulos', height: 92 },
  ];

  return (
    <div className="mt-5 bg-[#FAF2E6]/10 border border-[#FAF2E6]/20 rounded-2xl p-4">
      <div className="flex items-center justify-between text-xs text-[#FAF2E6]/80 mb-3">
        <span>Crecimiento modular</span>
        <span className="inline-flex items-center gap-1 font-bold text-[#FAF2E6]">
          <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Escalable</span>
        </span>
      </div>

      <div className="relative h-28 flex items-end justify-between gap-3 px-2 pt-4">
        {/* Animated upward trend arrow overlay */}
        <svg
          viewBox="0 0 220 90"
          className="absolute inset-x-2 top-1 w-[calc(100%-1rem)] h-22 pointer-events-none"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            key={isActive ? 'active-line' : 'idle-line'}
            d="M16 74 L74 54 L132 36 L194 12"
            stroke="#FAF2E6"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            key={isActive ? 'active-head' : 'idle-head'}
            d="M184 10 L196 11 L190 22"
            stroke="#FAF2E6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.25 }}
          />
        </svg>

        {bars.map((bar, idx) => (
          <div key={bar.label} className="flex-1 flex flex-col items-center gap-1.5 z-10">
            <div className="w-full h-20 flex items-end justify-center">
              <motion.div
                key={isActive ? `bar-${idx}-on` : `bar-${idx}-off`}
                initial={{ scaleY: 0.2 }}
                animate={{ scaleY: 1 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  height: `${bar.height}%`,
                  transformOrigin: 'bottom',
                }}
                className={`w-full max-w-[38px] rounded-t-md ${
                  idx === bars.length - 1
                    ? 'bg-[#a6160b] border border-[#FAF2E6]/40'
                    : 'bg-[#FAF2E6]/35'
                }`}
              />
            </div>
            <span className="text-[10px] text-[#FAF2E6]/85 whitespace-nowrap">
              {bar.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* DATOS DE LAS 5 TARJETAS                                                    */
/* -------------------------------------------------------------------------- */

interface BenefitCardConfig {
  id: string;
  bgClass: string;
  textClass: string;
  mutedTextClass: string;
  title: string;
  description: string;
  isBrowserFrame?: boolean;
}

const BENEFIT_CARDS: BenefitCardConfig[] = [
  {
    id: 'comision',
    bgClass: 'bg-[#fffdf9] border border-[#E5D0B4]',
    textClass: 'text-[#2C221E]',
    mutedTextClass: 'text-[#6A5B53]',
    title: 'Cobros sin comisión',
    description:
      'El 100% de cada venta entra directo a tu cuenta bancaria al instante, sin pagar comisiones por terminal ni esperar días por tu dinero.',
  },
  {
    id: 'pin',
    bgClass: 'bg-[#163a96] border border-[#163a96]',
    textClass: 'text-[#FFFDF9]',
    mutedTextClass: 'text-[#FFFDF9]/85',
    title: 'Tu mostrador protegido con PIN',
    description:
      'Entra directo a tu espacio de trabajo en segundos usando tu PIN personal de 4 dígitos. Pensado con botones grandes para operar rápido desde cualquier pantalla.',
  },
  {
    id: 'web',
    bgClass: 'bg-[#a6160b] border border-[#a6160b]',
    textClass: 'text-[#FFFDF9]',
    mutedTextClass: 'text-[#FFFDF9]/90',
    title: '¡No necesitas instalar nada!',
    description:
      'Olvídate de descargar aplicaciones pesadas o comprar equipo especial. Mexicanada corre 100% en la web desde cualquier dispositivo.',
    isBrowserFrame: true,
  },
  {
    id: 'modular',
    bgClass: 'bg-[#094909] border border-[#094909]',
    textClass: 'text-[#FFFDF9]',
    mutedTextClass: 'text-[#FFFDF9]/85',
    title: '¡Personalizable y sencillo!',
    description:
      'Pensado para el uso de cualquier comerciante en México, sin complicaciones durante el registro y dashboard modular personalizable.',
  },
  {
    id: 'escalable',
    bgClass: 'bg-[#2C221E] border border-[#2C221E]',
    textClass: 'text-[#FAF2E6]',
    mutedTextClass: 'text-[#FAF2E6]/85',
    title: 'Arquitectura escalable lista para crecer',
    description:
      'Hoy nuestra demo de hackatón incluye las herramientas esenciales de mostrador (con cobros CoDi en vivo) y deja lista la base para sumar muchos más módulos en un mismo espacio.',
  },
];

export const BentoBenefits: React.FC = () => {
  const [selectedFuture, setSelectedFuture] = useState(FUTURE_MODULES[0]);
  const [activeIndex, setActiveIndex] = useState(0);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const wheelCooldownRef = useRef<number>(0);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerStartYRef = useRef<number | null>(null);

  const totalCards = BENEFIT_CARDS.length;

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }, [totalCards]);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalCards);
  }, [totalCards]);

  // Desktop trackpad / mouse horizontal scroll support
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 14) {
        e.preventDefault();
        const now = performance.now();
        if (now - wheelCooldownRef.current < 460) return;
        wheelCooldownRef.current = now;
        if (e.deltaX > 0) {
          goToNext();
        } else {
          goToPrev();
        }
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [goToNext, goToPrev]);

  // Touch & pointer horizontal swipe (mobile, tablet, and desktop)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = e.clientX;
    pointerStartYRef.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null || pointerStartYRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    const dy = e.clientY - pointerStartYRef.current;
    pointerStartXRef.current = null;
    pointerStartYRef.current = null;

    // Only trigger swipe if horizontal gesture clearly dominates vertical scroll
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    }
  };

  return (
    <>
      <section id="beneficios" className="py-16 sm:py-24 scroll-mt-20 overflow-hidden">
        <div className="px-5 sm:px-8 max-w-[1360px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2, margin: '0px 0px -50px 0px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mb-10 sm:mb-12"
          >
            <p className="text-xs font-bold tracking-widest uppercase text-[#094909] mb-3">
              Beneficios y crecimiento modular
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C221E] text-balance leading-tight">
              Empieza hoy,{' '}
              <span className="italic text-[#a6160b]">crece mañana</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#6A5B53] leading-relaxed">
              Diseñado para proteger tu margen desde la primera venta y acompañarte conforme tu
              comercio suma nuevas herramientas.
            </p>
          </motion.div>
        </div>

        {/* Circular Coverflow Carousel */}
        <motion.div
          ref={carouselRef}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12, margin: '0px 0px -50px 0px' }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Beneficios de Mexicanada"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          style={{ touchAction: 'pan-y' }}
          className="relative max-w-[1360px] mx-auto px-5 sm:px-8 focus:outline-none"
        >
          <div className="relative h-[470px] sm:h-[450px] flex items-center justify-center">
            {BENEFIT_CARDS.map((card, index) => {
              let offset = index - activeIndex;
              if (offset > Math.floor(totalCards / 2)) offset -= totalCards;
              if (offset < -Math.floor(totalCards / 2)) offset += totalCards;

              const isCenter = offset === 0;
              const isNeighbor = Math.abs(offset) === 1;
              const isVisible = isCenter || isNeighbor;

              const translateX = `${offset * 66}%`;
              const scale = isCenter ? 1 : isNeighbor ? 0.85 : 0.72;
              const opacity = isCenter ? 1 : isNeighbor ? 0.65 : 0;
              const blur = isCenter ? '0px' : isNeighbor ? '2px' : '4px';
              const zIndex = isCenter ? 30 : isNeighbor ? 20 : 10;

              return (
                <article
                  key={card.id}
                  onClick={() => {
                    if (!isCenter && isNeighbor) {
                      setActiveIndex(index);
                    }
                  }}
                  aria-hidden={!isCenter}
                  style={{
                    transform: `translateX(${translateX}) scale(${scale})`,
                    opacity,
                    filter: `blur(${blur})`,
                    zIndex,
                    transition: 'all 450ms cubic-bezier(0.22, 1, 0.36, 1)',
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className={`absolute w-[calc(100%-2.5rem)] max-w-[540px] min-h-[395px] sm:min-h-[385px] rounded-3xl overflow-hidden flex flex-col justify-between select-none ${
                    card.bgClass
                  } ${
                    isCenter
                      ? 'shadow-xl'
                      : isNeighbor
                        ? 'cursor-pointer shadow-md'
                        : ''
                  }`}
                >
                  {/* Browser top bar + tri-color line exclusively for Card 3 */}
                  {card.isBrowserFrame && (
                    <div>
                      <div className="bg-[#f3e7d6] px-4 py-2.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#a6160b]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#c6923a]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#094909]" />
                        </div>

                        <div className="flex-1 max-w-xs bg-[#fffdf9] border border-[#E5D0B4] rounded-md px-2.5 py-1 flex items-center gap-1.5 text-[11px] text-[#6A5B53] truncate">
                          <Lock className="w-3 h-3 text-[#094909] shrink-0" aria-hidden="true" />
                          <span className="truncate">https://mexicanada.mx</span>
                        </div>

                        <span className="hidden sm:inline text-[11px] text-[#6A5B53] whitespace-nowrap shrink-0">
                          Web App
                        </span>
                      </div>

                      <div className="w-full h-1 overflow-hidden" aria-hidden="true">
                        <svg className="w-full h-1 block" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <pattern
                              id="card3-tricolor-line"
                              width="66"
                              height="4"
                              patternUnits="userSpaceOnUse"
                            >
                              <rect x="0" y="0" width="16" height="4" fill="#163a96" />
                              <rect x="22" y="0" width="16" height="4" fill="#a6160b" />
                              <rect x="44" y="0" width="16" height="4" fill="#094909" />
                            </pattern>
                          </defs>
                          <rect width="100%" height="4" fill="url(#card3-tricolor-line)" />
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* Card Inner Content (No icons at the top) */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <h3
                        className={`font-display text-2xl sm:text-[1.75rem] font-bold leading-snug text-balance ${card.textClass}`}
                      >
                        {card.title}
                      </h3>

                      <p
                        className={`mt-3 text-sm sm:text-base leading-relaxed ${card.mutedTextClass}`}
                      >
                        {card.description}
                      </p>
                    </div>

                    {/* Visual detail per card */}
                    {card.id === 'comision' && (
                      <div className="mt-6 bg-[#fff8ee] border border-[#E5D0B4] rounded-2xl p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs text-[#6A5B53]">
                          <span>Por cada $10,000 MXN vendidos →</span>
                          <span>Te quedas con:</span>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-[#E5D0B4]">
                          <span className="text-xs sm:text-sm text-[#6A5B53]">
                            Terminal tradicional (3.6% + IVA)
                          </span>
                          <span className="text-sm font-bold text-[#a6160b] tabular-nums">
                            $9,582.40
                          </span>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-[#E5D0B4]">
                          <span className="text-xs sm:text-sm font-bold text-[#2C221E]">
                            MEXICANADA con CoDi
                          </span>
                          <span className="text-base font-display font-bold text-[#094909] tabular-nums">
                            $10,000.00
                          </span>
                        </div>
                      </div>
                    )}

                    {card.id === 'pin' && <AnimatedPinIllustration />}

                    {card.id === 'web' && (
                      <div className="mt-6 bg-[#FFFDF9]/12 border border-[#FFFDF9]/25 rounded-2xl px-4 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FFFDF9]">
                        <span>Celular · Tablet · Computadora</span>
                        <span className="font-bold">100% Web sin descargas</span>
                      </div>
                    )}

                    {card.id === 'modular' && <StylizedMexicoMap />}

                    {card.id === 'escalable' && (
                      <AnimatedGrowthChart isActive={isCenter} />
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Discreet Bottom Controls: Prev arrow + 5 dots + Next arrow */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Beneficio anterior"
              className="w-10 h-10 rounded-full bg-[#fffdf9] border border-[#E5D0B4] text-[#2C221E] hover:border-[#163a96] hover:text-[#163a96] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163a96]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Seleccionar beneficio">
              {BENEFIT_CARDS.map((card, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ver ${card.title}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163a96] ${
                      isActive
                        ? 'w-7 bg-[#163a96]'
                        : 'w-2.5 bg-[#E5D0B4] hover:bg-[#163a96]/45'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Siguiente beneficio"
              className="w-10 h-10 rounded-full bg-[#fffdf9] border border-[#E5D0B4] text-[#2C221E] hover:border-[#163a96] hover:text-[#163a96] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163a96]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Sección separada: Futuros módulos */}
      <section
        id="futuros-modulos"
        className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1360px] mx-auto border-t border-[#E5D0B4] scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2, margin: '0px 0px -50px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="text-xs font-bold tracking-widest uppercase text-[#094909] mb-3">
            Futuros módulos
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C221E] text-balance leading-tight">
            Mexicanada puede crecer,{' '}
            <span className="italic text-[#a6160b]">
              nuestra arquitectura es escalable!
            </span>
          </h2>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1, margin: '0px 0px -50px 0px' }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#fffdf9] border-2 border-[#E5D0B4] rounded-[2rem] overflow-hidden shadow-sm"
        >
          {/* Cenefa Talavera superior de abanicos en azul cobalto */}
          <TalaveraPlumeBorder className="pt-1.5 pb-1 border-b border-[#E5D0B4]/60" />

          <div className="relative p-6 sm:p-8 lg:p-10">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Architecture & Current Demo State */}
              <div className="lg:col-span-6">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2C221E] text-balance">
                  Un ecosistema modular escalable
                </h3>
                <p className="mt-4 text-lg sm:text-[19px] text-[#6A5B53] leading-relaxed">
                  Mexicanada está construido como un{' '}
                  <strong className="font-bold text-[#163a96]">monolito modular</strong> en{' '}
                  <strong className="font-bold text-[#163a96]">Node/Express y PostgreSQL</strong>,
                  gobernado por un{' '}
                  <strong className="font-bold text-[#163a96]">catálogo de widgets</strong>. Activar
                  una nueva herramienta para tu negocio no requiere rehacer el sistema: solo se
                  conecta un <strong className="font-bold text-[#163a96]">nuevo módulo</strong> al
                  catálogo y aparece listo para{' '}
                  <strong className="font-bold text-[#163a96]">arrastrar en tu mostrador</strong>.
                </p>

                <div className="mt-6 pt-5 border-t border-[#E5D0B4]">
                  <p className="text-xs font-bold text-[#2C221E] mb-3.5">
                    En la demo actual (7 módulos):
                  </p>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fff8ee] border border-[#E5D0B4] rounded-xl px-4 py-2.5">
                      <span className="font-bold text-[#2C221E]">Cobros CoDi (0% comisión)</span>
                      <span className="text-xs font-bold text-[#094909] whitespace-nowrap">
                        ● Funcional en vivo
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fff8ee] border border-[#E5D0B4] rounded-xl px-4 py-2">
                      <span className="text-[#2C221E]">Punto de Venta</span>
                      <span className="text-xs text-[#6A5B53] whitespace-nowrap">
                        ● Vista previa modular
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fff8ee] border border-[#E5D0B4] rounded-xl px-4 py-2">
                      <span className="text-[#2C221E]">Inventario Express</span>
                      <span className="text-xs text-[#6A5B53] whitespace-nowrap">
                        ● Vista previa modular
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fff8ee] border border-[#E5D0B4] rounded-xl px-4 py-2">
                      <span className="text-[#2C221E]">Resumen del día</span>
                      <span className="text-xs text-[#6A5B53] whitespace-nowrap">
                        ● Vista previa modular
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fff8ee] border border-[#E5D0B4] rounded-xl px-4 py-2">
                      <span className="text-[#2C221E]">Clientes y fiado</span>
                      <span className="text-xs text-[#6A5B53] whitespace-nowrap">
                        ● Vista previa modular
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fff8ee] border border-[#E5D0B4] rounded-xl px-4 py-2">
                      <span className="text-[#2C221E]">Gastos del negocio</span>
                      <span className="text-xs text-[#6A5B53] whitespace-nowrap">
                        ● Vista previa modular
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fff8ee] border border-[#E5D0B4] rounded-xl px-4 py-2">
                      <span className="text-[#2C221E]">Corte de caja</span>
                      <span className="text-xs text-[#6A5B53] whitespace-nowrap">
                        ● Vista previa modular
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Upcoming modules + footnote */}
              <div className="lg:col-span-6">
                <div className="bg-[#fff8ee] border border-[#E5D0B4] rounded-2xl p-5 sm:p-6">
                  <div className="pb-3 mb-4 border-b border-[#E5D0B4]">
                    <span className="text-xs font-bold text-[#a6160b] block">
                      Próximos módulos conectables
                    </span>
                    <p className="text-sm font-serif text-[#6A5B53] mt-1">
                      Expande tu espacio conforme tu negocio crezca
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {FUTURE_MODULES.map((mod) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setSelectedFuture(mod)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                          selectedFuture.id === mod.id
                            ? 'bg-[#163a96] text-[#fffdf9] border-[#163a96]'
                            : 'bg-[#fffdf9] text-[#2C221E] border-[#E5D0B4] hover:bg-[#FAF2E6]'
                        }`}
                      >
                        {mod.title}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-xl p-4">
                    <p className="font-display font-bold text-base text-[#2C221E]">
                      {selectedFuture.title}
                    </p>
                    <p className="mt-1.5 text-sm text-[#6A5B53] leading-relaxed">
                      {selectedFuture.description}
                    </p>
                  </div>
                </div>

                <p className="mt-4 px-1 text-sm sm:text-base text-[#6A5B53] leading-relaxed">
                  Estos son solo algunos ejemplos de módulos futuros; gracias a nuestro catálogo
                  flexible, pueden sumarse muchos más o evolucionar conforme los negocios lo
                  necesiten.
                </p>
              </div>
            </div>
          </div>

          {/* Cenefa Talavera inferior */}
          <TalaveraPlumeBorder flip className="pt-1.5 pb-1 border-b border-[#E5D0B4]/60" />
        </motion.article>
      </section>
    </>
  );
};
