import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { TalaveraBorder } from './TalaveraDecor';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF2E6]/95 backdrop-blur-sm">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Brand logo */}
        <a
          href="#inicio"
          aria-label="Inicio — Logo de MEXICANADA"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163a96]"
        >
          <img
            src="/assets/logo-horizontal.png"
            alt=""
            className="h-9 sm:h-11 w-28 sm:w-44 object-contain"
          />
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm text-[#2C221E]"
        >
          <a
            href="#como-se-usa"
            className="hover:text-[#163a96] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Cómo se usa
          </a>
          <a
            href="#beneficios"
            className="hover:text-[#163a96] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Beneficios
          </a>
          <a
            href="#futuros-modulos"
            className="hover:text-[#163a96] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Futuros módulos
          </a>
          <a
            href="#contacto"
            className="hover:text-[#163a96] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Contacto
          </a>
        </nav>

        {/* Zone 3: Repository link and demo CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="https://github.com/MarleneAmi-612/mexicanada_cinnami"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver código en GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-[#163a96] transition-colors hover:bg-[#163a96]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a96] md:h-auto md:w-auto md:gap-2 md:border-[#163a96] md:px-4 md:py-2.5"
          >
            <Github className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap md:inline">Ver código en Github</span>
            <ArrowUpRight className="hidden h-4 w-4 shrink-0 md:block" aria-hidden="true" />
          </a>
          <a
            href="https://mexicanadacinnami.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center rounded-md bg-[#163a96] px-2.5 py-2.5 text-[11px] font-serif font-bold text-[#fffdf9] transition-colors hover:bg-[#112d76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a96] sm:px-4 sm:text-sm"
          >
            Probar demo en vivo
          </a>
        </div>
      </div>
      <TalaveraBorder variant="thin" />
    </header>
  );
};
