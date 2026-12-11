import { motion, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import {
  Step01Visual,
  Step02Visual,
  Step03Visual,
  Step04Visual,
} from './components/StepVisuals';
import { BentoBenefits } from './components/BentoBenefits';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  TalaveraTileRosette,
} from './components/TalaveraDecor';

const STEPS = [
  {
    number: '01',
    title: 'Cuéntanos sobre tu negocio',
    description:
      'En esta demo rápida solo te pedimos 4 datos esenciales (tu negocio, tu nombre, tu PIN y tu asistente) para que entres a probar el mostrador al instante. En una implementación completa en producción se solicitarán datos adicionales como correo electrónico, número de teléfono y verificación de cuenta para mayor seguridad y respaldo.',
    Visual: Step01Visual,
  },
  {
    number: '02',
    title: 'Acomoda tu tablero arrastrando tus widgets',
    description:
      'Recibe un mostrador hecho a tu medida. ¿Prefieres tener el Punto de Venta a la izquierda o el Cobros CoDi sin comisión arriba? Solo arrastra y suelta cada tarjeta donde te quede más cómodo trabajar. ¡Pruébalo!',
    Visual: Step02Visual,
  },
  {
    number: '03',
    title: 'Cobra con CoDi en un toque (0% comisiones)',
    description:
      'Agrega productos a la cuenta o ingresa un cobro libre, genera el código QR oficial de CoDi en pantalla y deja que tu cliente escanee desde la app de su banco.',
    Visual: Step03Visual,
  },
  {
    number: '04',
    title: 'Confirmación automática al instante',
    description:
      'En cuanto el cliente paga, tu tablero detecta la operación automáticamente, suma el ingreso a tu corte del día y actualiza tu inventario sin esperar días ni pagar comisiones.',
    Visual: Step04Visual,
  },
];

export default function App() {
  const revealEase = [0.22, 1, 0.36, 1] as const;

  return (
    <MotionConfig reducedMotion="user">
      <div id="inicio" className="min-h-screen flex flex-col bg-[#FAF2E6] text-[#2C221E]">
        <Navbar />

        <main className="flex-1">
          {/* HERO SECTION */}
          <section
            className="relative isolate overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 px-5 sm:px-8 bg-[position:60%_center] sm:bg-center"
            style={{
              backgroundImage: "url('/assets/Mexicanada.jpeg')",
              backgroundSize: 'cover',
            }}
          >
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#FAF2E6]/90 via-[#FAF2E6]/70 to-[#FAF2E6]/10"
              aria-hidden="true"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center max-w-[1360px] mx-auto">
              {/* Hero Copy */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.55, ease: revealEase }}
                className="lg:col-span-6"
              >
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] text-[#094909] mb-4">
                POS MODULAR · COBROS CODI SIN COMISIÓN
              </p>

              <h1
                className="font-display font-bold text-[#2C221E] leading-[1.1] tracking-tight text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Un{' '}
                <span className="italic text-[#a6160b]">mostrador</span>{' '}
                que se adapta a tu forma de vender.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#6A5B53] leading-relaxed max-w-xl">
                Olvídate de sistemas complicados y comisiones bancarias. Arma tu tablero con widgets
                que puedes arrastrar a tu gusto y cobra al instante con códigos QR de CoDi.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://mexicanadacinnami.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3.5 min-h-[44px] bg-[#163a96] hover:bg-[#112d76] text-[#fffdf9] text-sm sm:text-base font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a96]"
                >
                  Abrir mi mostrador demo
                </a>
                <a
                  href="#como-se-usa"
                  className="px-5 py-3.5 min-h-[44px] inline-flex items-center bg-[#fffdf9] hover:bg-[#fff8ee] border border-[#E5D0B4] text-[#2C221E] text-sm sm:text-base font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  Ver cómo funciona ↓
                </a>
              </div>

              {/* Clean typographic proof strip (zero pills) */}
              <div className="mt-8 pt-6 border-t border-[#E5D0B4] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#6A5B53]">
                <span>
                  <strong className="text-[#2C221E]">Mostrador modular</strong> a tu medida
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-[#094909] tabular-nums">0%</strong> comisión por venta
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Confirmación <strong className="text-[#2C221E]">al instante</strong>
                </span>
              </div>
              </motion.div>

              {/* Mitad derecha vacía */}
              <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
            </div>
          </section>

          {/* SECCIÓN PRINCIPAL: ASÍ DE FÁCIL SE USA MEXICANADA */}
          <section
            id="como-se-usa"
            className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1360px] mx-auto scroll-mt-20 border-t border-[#E5D0B4]"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2, margin: '0px 0px -60px 0px' }}
              transition={{ duration: 0.6, ease: revealEase }}
              className="max-w-2xl mb-14 sm:mb-20"
            >
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#094909] mb-3">
              Guía paso a paso
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C221E] text-balance leading-tight">
              Así de fácil se usa{' '}
              <span className="italic text-[#a6160b]">Mexicanada</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#6A5B53] leading-relaxed">
              Cuatro pasos claros desde que abres tu cuenta hasta que recibes tu primer pago
              directo en tu banco. Haz clic en cualquiera de las vistas previas para probarlas.
            </p>
          </motion.div>

          <div className="space-y-16 sm:space-y-24">
            {STEPS.map((step, index) => {
              const isReversed = index % 2 === 1;
              const StepVisual = step.Visual;

              return (
                <motion.div
                  key={step.number}
                  id={`paso-${step.number}`}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.12, margin: '0px 0px -50px 0px' }}
                  transition={{ duration: 0.6, ease: revealEase }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24"
                >
                  {/* Text column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 mb-3">
                      <span className="font-display font-bold text-5xl sm:text-6xl text-[#163a96] leading-none tabular-nums">
                        {step.number}
                      </span>
                      <span className="text-xs font-bold tracking-widest uppercase text-[#a6160b]">
                        Paso {step.number}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#2C221E] text-balance leading-snug">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-base sm:text-lg text-[#6A5B53] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Interactive visual showcase column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <StepVisual />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* SECCIÓN BENTO: EMPIEZA HOY, CRECE MAÑANA */}
        <div className="border-t border-[#E5D0B4]">
          <BentoBenefits />
        </div>

        {/* LLAMADO A LA ACCIÓN FINAL */}
        <section className="py-12 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15, margin: '0px 0px -50px 0px' }}
            transition={{ duration: 0.6, ease: revealEase }}
            className="relative bg-[#fffdf9] border border-[#E5D0B4] rounded-xl overflow-hidden"
          >
            <div className="relative px-6 py-12 sm:px-12 sm:py-16 text-center">
              <div className="flex justify-center mb-4">
                <TalaveraTileRosette className="w-8 h-8" />
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C221E] text-balance max-w-xl mx-auto leading-tight">
                ¿Listo para probarlo con tus{' '}
                <span className="italic text-[#a6160b]">propias manos</span>?
              </h2>

              <p className="mt-4 text-base sm:text-lg text-[#6A5B53] max-w-lg mx-auto leading-relaxed">
                Responde las 4 preguntas iniciales o entra directo al mostrador interactivo para
                arrastrar módulos y simular tu primer cobro con CoDi.
              </p>

              <div className="mt-8">
                <a
                  href="https://mexicanadacinnami.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-7 py-4 min-h-[48px] bg-[#163a96] hover:bg-[#112d76] text-[#fffdf9] text-base font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a96]"
                >
                  Probar la demo interactiva
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECCIÓN DE CONTACTO */}
        <ContactSection />
      </main>

      {/* FOOTER */}
      <Footer />
      </div>
    </MotionConfig>
  );
}
