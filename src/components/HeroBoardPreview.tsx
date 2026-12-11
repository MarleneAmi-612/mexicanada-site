import React, { useState } from 'react';
import { Check, GripVertical, Plus, ArrowLeftRight } from 'lucide-react';
import { QrMatrix } from './QrMatrix';
import { TalaveraCornerMark } from './TalaveraDecor';

interface ProductItem {
  id: string;
  name: string;
  price: number;
  stock: number;
}

const INITIAL_PRODUCTS: ProductItem[] = [
  { id: 'cafe', name: 'Café de olla', price: 45, stock: 24 },
  { id: 'concha', name: 'Concha de vainilla', price: 28, stock: 18 },
  { id: 'chilaquiles', name: 'Chilaquiles verdes', price: 115, stock: 12 },
  { id: 'horchata', name: 'Agua de horchata', price: 35, stock: 16 },
];

export const HeroBoardPreview: React.FC<{ onOpenFullDemo: () => void }> = ({
  onOpenFullDemo,
}) => {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [ticket, setTicket] = useState<{ id: string; name: string; price: number; qty: number }[]>([
    { id: 'cafe', name: 'Café de olla', price: 45, qty: 2 },
    { id: 'concha', name: 'Concha de vainilla', price: 28, qty: 1 },
  ]);
  const [paidConfirmed, setPaidConfirmed] = useState(false);
  const [dailyTotal, setDailyTotal] = useState(3420);
  const [swappedLayout, setSwappedLayout] = useState(false);

  const ticketTotal = ticket.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleAddProduct = (prod: ProductItem) => {
    setPaidConfirmed(false);
    setTicket((prev) => {
      const existing = prev.find((i) => i.id === prod.id);
      if (existing) {
        return prev.map((i) => (i.id === prod.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id: prod.id, name: prod.name, price: prod.price, qty: 1 }];
    });
  };

  const handleSimulatePayment = () => {
    if (ticketTotal <= 0 || paidConfirmed) return;
    setPaidConfirmed(true);
    setDailyTotal((prev) => prev + ticketTotal);
    setProducts((prev) =>
      prev.map((p) => {
        const sold = ticket.find((t) => t.id === p.id);
        return sold ? { ...p, stock: Math.max(0, p.stock - sold.qty) } : p;
      })
    );
  };

  const handleNewTicket = () => {
    setTicket([{ id: 'chilaquiles', name: 'Chilaquiles verdes', price: 115, qty: 1 }]);
    setPaidConfirmed(false);
  };

  const posWidget = (
    <div className="bg-[#fff8ee] border border-[#E5D0B4] rounded-lg p-4 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E5D0B4]">
          <div className="flex items-center gap-1.5 text-sm font-display font-semibold text-[#2C221E]">
            <GripVertical className="w-4 h-4 text-[#6A5B53]" aria-hidden="true" />
            <span>Punto de Venta</span>
          </div>
          <span className="text-xs text-[#6A5B53]">Toca para agregar</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {products.map((prod) => (
            <button
              key={prod.id}
              type="button"
              onClick={() => handleAddProduct(prod)}
              className="text-left p-2.5 bg-[#fffdf9] hover:bg-[#FAF2E6] border border-[#E5D0B4] rounded-md transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#163a96]"
            >
              <div className="flex items-start justify-between gap-1">
                <span className="text-xs font-bold text-[#2C221E] leading-snug">
                  {prod.name}
                </span>
                <Plus
                  className="w-3.5 h-3.5 text-[#163a96] shrink-0 opacity-75 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-1 flex items-center justify-between text-xs tabular-nums">
                <span className="font-bold text-[#163a96]">${prod.price}</span>
                <span className="text-[#6A5B53]">Disp: {prod.stock}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5D0B4] flex items-center justify-between text-xs">
        <span className="text-[#6A5B53]">
          Cuenta actual ({ticket.reduce((a, b) => a + b.qty, 0)} art.)
        </span>
        <span className="font-display font-bold text-base text-[#2C221E] tabular-nums">
          ${ticketTotal.toFixed(2)} MXN
        </span>
      </div>
    </div>
  );

  const codiWidget = (
    <div className="bg-[#fff8ee] border border-[#E5D0B4] rounded-lg p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E5D0B4]">
        <div className="flex items-center gap-1.5 text-sm font-display font-semibold text-[#2C221E]">
          <GripVertical className="w-4 h-4 text-[#6A5B53]" aria-hidden="true" />
          <span>Cobro CoDi</span>
        </div>
        <span className="text-xs font-bold text-[#094909]">0% comisión</span>
      </div>

      <div className="flex flex-col items-center text-center my-auto py-1">
        {!paidConfirmed ? (
          <>
            <QrMatrix seed={`hero-${ticketTotal}`} size={112} />
            <p className="mt-2.5 text-xs text-[#6A5B53]">
              Total a cobrar:{' '}
              <strong className="text-[#2C221E] tabular-nums">${ticketTotal.toFixed(2)}</strong>
            </p>
            <button
              type="button"
              onClick={handleSimulatePayment}
              className="mt-2.5 w-full py-2 px-3 bg-[#163a96] hover:bg-[#112d76] text-[#fffdf9] text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Simular pago recibido
            </button>
          </>
        ) : (
          <div className="w-full py-4 px-3 bg-[#fffdf9] border border-[#094909]/30 rounded-md flex flex-col items-center">
            <div className="w-9 h-9 rounded-md bg-[#094909] text-[#fffdf9] flex items-center justify-center mb-2">
              <Check className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-sm font-display font-bold text-[#094909]">
              Pago CoDi confirmado
            </p>
            <p className="text-xs text-[#6A5B53] mt-1 tabular-nums">
              +${ticketTotal.toFixed(2)} directo a tu banco · $0.00 comisión
            </p>
            <button
              type="button"
              onClick={handleNewTicket}
              className="mt-3 text-xs font-bold text-[#163a96] hover:underline cursor-pointer"
            >
              Nueva cuenta
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative bg-[#fffdf9] border border-[#E5D0B4] rounded-xl p-4 sm:p-6 shadow-sm">
      {/* Decorative Talavera corners */}
      <TalaveraCornerMark className="absolute top-2 left-2 opacity-75 pointer-events-none" />
      <TalaveraCornerMark className="absolute top-2 right-2 rotate-90 opacity-75 pointer-events-none" />

      {/* Preview Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E5D0B4] px-2">
        <div>
          <p className="text-xs text-[#6A5B53]">
            Mostrador interactivo · Café La Poblana · PIN activo
          </p>
          <h2 className="text-base sm:text-lg font-display font-bold text-[#2C221E]">
            Tu tablero modular en acción
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setSwappedLayout((s) => !s)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#163a96] bg-[#FAF2E6] hover:bg-[#f2e4cf] border border-[#E5D0B4] rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Intercambiar widgets</span>
        </button>
      </div>

      {/* Modular 2-column widget preview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {swappedLayout ? (
          <>
            {codiWidget}
            {posWidget}
          </>
        ) : (
          <>
            {posWidget}
            {codiWidget}
          </>
        )}
      </div>

      {/* Bottom Summary Strip (Resumen del día) */}
      <div className="mt-4 bg-[#fff8ee] border border-[#E5D0B4] rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <span className="block text-xs text-[#6A5B53]">Corte del día</span>
            <span className="text-base font-display font-bold text-[#2C221E] tabular-nums">
              ${dailyTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
            </span>
          </div>
          <div className="h-7 w-px bg-[#E5D0B4] hidden sm:block" aria-hidden="true" />
          <div>
            <span className="block text-xs text-[#6A5B53]">Comisiones pagadas</span>
            <span className="text-base font-display font-bold text-[#094909] tabular-nums">
              $0.00 MXN
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenFullDemo}
          className="text-xs font-bold text-[#a6160b] hover:underline cursor-pointer whitespace-nowrap"
        >
          Abrir tablero completo
        </button>
      </div>
    </div>
  );
};
