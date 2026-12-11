import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const isFormSubmitResponse = (
  value: unknown,
): value is { success?: unknown; message?: unknown } =>
  typeof value === 'object' && value !== null;

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch('https://formsubmit.co/ajax/marlene.ami612@gmail.com', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _replyto: email.trim(),
          _subject: 'Nuevo mensaje de contacto - Mexicanada',
          message: message.trim(),
        }),
      });
      const result: unknown = await response.json();

      if (
        !response.ok ||
        !isFormSubmitResponse(result) ||
        (result.success !== 'true' && result.success !== true)
      ) {
        const serviceMessage =
          isFormSubmitResponse(result) && typeof result.message === 'string'
            ? result.message
            : 'El servicio de correo no confirmó el envío.';
        throw new Error(serviceMessage);
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      console.error('No se pudo enviar el formulario de contacto.', error);
      setStatus('error');
    }
  };

  return (
    <section id="contacto" className="bg-[#FAF2E6] border-t border-[#E5D0B4] scroll-mt-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Columna Izquierda: Mensaje cercano */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15, margin: '0px 0px -50px 0px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#094909] mb-3">
              CONTACTO DIRECTO
            </p>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C221E] text-balance leading-tight">
              ¿Tienes <span className="italic text-[#a6160b]">preguntas</span>? Escríbenos sin
              problema.
            </h2>

            <p className="mt-4 font-serif text-base sm:text-lg text-[#6A5B53] leading-relaxed max-w-xl">
              Ya sea que quieras saber cómo funciona nuestro sistema modular, compartir
              retroalimentación sobre la demo del hackatón o platicar sobre futuros módulos para tu
              negocio, nos encantará leerte.
            </p>
          </motion.div>

          {/* Columna Derecha: Formulario en Tarjeta Bento */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15, margin: '0px 0px -50px 0px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-2xl shadow-md p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" aria-busy={status === 'sending'}>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-bold text-[#2C221E] mb-1.5"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    maxLength={100}
                    placeholder="Ej. Mariana López"
                    className="w-full px-4 py-3 rounded-xl bg-[#fffdf9] border border-[#E5D0B4] text-sm sm:text-base text-[#2C221E] placeholder:text-[#6A5B53]/60 transition-colors focus:outline-none focus:border-[#163a96] focus:ring-2 focus:ring-[#163a96]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-bold text-[#2C221E] mb-1.5"
                  >
                    Correo electrónico <span className="text-[#a6160b]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={254}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="tu@correo.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#fffdf9] border border-[#E5D0B4] text-sm sm:text-base text-[#2C221E] placeholder:text-[#6A5B53]/60 transition-colors focus:outline-none focus:border-[#163a96] focus:ring-2 focus:ring-[#163a96]/20"
                  />
                  <p className="mt-1.5 text-xs text-[#6A5B53]">
                    Debe tener formato válido y ser una dirección donde puedas recibir nuestra respuesta.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-bold text-[#2C221E] mb-1.5"
                  >
                    Mensaje <span className="text-[#a6160b]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    maxLength={5000}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="Cuéntanos tus dudas, comentarios o qué módulo te gustaría ver en Mexicanada..."
                    className="w-full px-4 py-3 rounded-xl bg-[#fffdf9] border border-[#E5D0B4] text-sm sm:text-base text-[#2C221E] placeholder:text-[#6A5B53]/60 transition-colors resize-y focus:outline-none focus:border-[#163a96] focus:ring-2 focus:ring-[#163a96]/20"
                  />
                </div>

                <div className="flex justify-center">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-fit inline-flex items-center justify-center px-6 py-3.5 min-h-[46px] bg-[#163a96] hover:bg-[#112d76] disabled:opacity-60 disabled:cursor-wait text-[#fffdf9] text-sm sm:text-base font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163a96]"
                  >
                    {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
                  </button>
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-2.5 pt-2 text-sm sm:text-base font-bold text-[#094909]"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      ¡Gracias por escribirnos! Recibimos tu mensaje y te responderemos muy pronto.
                    </p>
                  </div>
                )}
                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 pt-2 text-sm sm:text-base font-bold text-[#a6160b]"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      No se pudo enviar el mensaje. Revisa los datos e inténtalo nuevamente en unos
                      minutos.
                    </p>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
