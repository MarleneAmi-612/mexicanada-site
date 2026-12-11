import React from 'react';
import { ArrowUp, MapPin } from 'lucide-react';
import { TalaveraBorder } from './TalaveraDecor';

const ORGANIZERS = [
  { name: 'SpaceXAI', href: 'https://spacexsi.com/' },
  { name: 'Pey', href: 'https://pey.mx/' },
  { name: 'AI Builders México', href: 'https://aibuilders.mx/' },
];

export const Footer: React.FC = () => {
  const footerRef = React.useRef<HTMLElement>(null);
  const [showBackToTop, setShowBackToTop] = React.useState(false);

  React.useEffect(() => {
    const footerElement = footerRef.current;
    if (!footerElement) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setShowBackToTop(entry.isIntersecting),
      { rootMargin: '0px 0px 120px 0px' },
    );

    observer.observe(footerElement);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="bg-[#163a96] text-[#fffdf9]">
      {/* Cenefa decorativa delgada estilo Talavera sobre base crema */}
      <div className="bg-[#FAF2E6]">
        <TalaveraBorder variant="thin" />
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-12 pb-10">
        {/* 1. Nivel Superior: Identidad y Navegación del Sitio */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Columna Izquierda: Marca y Origen */}
          <div className="md:col-span-6 space-y-3.5">
            <a
              href="#inicio"
              aria-label="Inicio — Logo de MEXICANADA"
              className="inline-flex items-center group"
            >
              <img
                src="/assets/logoblanco-horizontal.png"
                alt=""
                className="h-[76px] w-[220px] object-cover"
              />
            </a>

            <p className="font-serif text-base text-[#fffdf9]/85 leading-relaxed max-w-md">
              El mostrador modular con cobros CoDi a tu medida.
            </p>

            <p className="inline-flex items-center gap-1.5 text-sm font-serif text-[#fffdf9]/90">
              <MapPin className="w-4 h-4 text-[#fffdf9] shrink-0" aria-hidden="true" />
              <span>Durango, Dgo., México</span>
            </p>
          </div>

          {/* Columna Derecha: Índice del Sitio */}
          <div className="md:col-span-6 md:flex md:flex-col md:items-end">
            <div className="w-full md:max-w-md">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#fffdf9] mb-4">
                NAVEGACIÓN
              </p>

              <nav
                aria-label="Navegación del pie de página"
                className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-sm font-serif"
              >
                <a
                  href="#inicio"
                  className="text-[#fffdf9]/80 hover:text-[#fffdf9] underline-offset-4 hover:underline transition-colors"
                >
                  Inicio
                </a>
                <a
                  href="#como-se-usa"
                  className="text-[#fffdf9]/80 hover:text-[#fffdf9] underline-offset-4 hover:underline transition-colors"
                >
                  Cómo funciona
                </a>
                <a
                  href="#beneficios"
                  className="text-[#fffdf9]/80 hover:text-[#fffdf9] underline-offset-4 hover:underline transition-colors"
                >
                  Beneficios
                </a>
                <a
                  href="#futuros-modulos"
                  className="text-[#fffdf9]/80 hover:text-[#fffdf9] underline-offset-4 hover:underline transition-colors"
                >
                  Futuros módulos
                </a>
                <a
                  href="#contacto"
                  className="text-[#fffdf9]/80 hover:text-[#fffdf9] underline-offset-4 hover:underline transition-colors"
                >
                  Contacto
                </a>
                <a
                  href="https://mexicanadacinnami.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-left font-bold text-[#fffdf9] underline underline-offset-4 hover:text-[#FAF2E6] cursor-pointer whitespace-nowrap"
                >
                  Probar demo en vivo
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* 2. Nivel Intermedio: Franja de Organizadores (solo texto) */}
        <div className="my-9 py-7 border-y border-[#fffdf9]/20">
          <p className="text-center text-[11px] font-bold tracking-[0.16em] uppercase text-[#fffdf9]/75 mb-4">
            ORGANIZADO E IMPULSADO POR
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
            {ORGANIZERS.map((org, idx) => (
              <React.Fragment key={org.name}>
                <a
                  href={org.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif font-bold text-base sm:text-lg text-[#fffdf9] whitespace-nowrap underline-offset-4 transition-colors hover:text-[#FAF2E6] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fffdf9]"
                >
                  {org.name}
                </a>
                {idx < ORGANIZERS.length - 1 && (
                  <span
                    className="hidden sm:inline text-[#fffdf9]/40 select-none"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="mt-3 text-center font-serif text-sm text-[#fffdf9]/85">
            con el acompañamiento de <strong className="font-bold text-[#fffdf9]">SEDECO</strong> y{' '}
            <strong className="font-bold text-[#fffdf9]">Utopía</strong>.
          </p>
        </div>

        {/* 3. Nivel Inferior: Créditos del Hackatón */}
        <div className="text-center font-serif text-xs sm:text-sm text-[#fffdf9]/85 leading-relaxed space-y-1.5">
          <p>
            Proyecto desarrollado para el Hackatón México 2026 · Prototipo funcional con integración
            CoDi a través de Pey.
          </p>
          <p className="text-[#fffdf9] font-bold">Durango, Dgo., México</p>
        </div>
      </div>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Volver al inicio"
          className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#163a96] text-[#fffdf9] shadow-md transition-all hover:scale-105 hover:bg-[#112d76] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163a96]"
        >
          <ArrowUp className="h-5 w-5 stroke-2" aria-hidden="true" />
        </button>
      )}
    </footer>
  );
};
