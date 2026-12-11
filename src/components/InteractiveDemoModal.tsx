import React, { useState, useEffect } from 'react';
import {
  X,
  Check,
  GripVertical,
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  Lock,
  Trash2,
} from 'lucide-react';
import { QrMatrix } from './QrMatrix';
import { TalaveraBorder } from './TalaveraDecor';

interface InteractiveDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CatalogItem {
  id: string;
  name: string;
  price: number;
  stock: number;
}

const CATALOG_PRESETS: Record<string, CatalogItem[]> = {
  cafeteria: [
    { id: 'c1', name: 'Café de olla', price: 45, stock: 24 },
    { id: 'c2', name: 'Concha de vainilla', price: 28, stock: 18 },
    { id: 'c3', name: 'Chilaquiles verdes', price: 115, stock: 12 },
    { id: 'c4', name: 'Chocolate caliente', price: 55, stock: 15 },
  ],
  abarrotes: [
    { id: 'a1', name: 'Garrafón de agua 20L', price: 42, stock: 14 },
    { id: 'a2', name: 'Leche entera 1L', price: 29, stock: 30 },
    { id: 'a3', name: 'Huevo blanco (kg)', price: 48, stock: 20 },
    { id: 'a4', name: 'Tortillas (kg)', price: 24, stock: 25 },
  ],
  taqueria: [
    { id: 't1', name: 'Orden tacos al pastor', price: 95, stock: 30 },
    { id: 't2', name: 'Gringa de queso', price: 78, stock: 18 },
    { id: 't3', name: 'Agua de horchata 1L', price: 40, stock: 16 },
    { id: 't4', name: 'Quesadilla sencilla', price: 35, stock: 22 },
  ],
};

type WidgetKey = 'pos' | 'codi' | 'resumen' | 'inventario';

export const InteractiveDemoModal: React.FC<InteractiveDemoModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [stage, setStage] = useState<'onboarding' | 'workspace'>('onboarding');
  const [bizType, setBizType] = useState<'cafeteria' | 'abarrotes' | 'taqueria'>('cafeteria');
  const [bizName, setBizName] = useState('Café La Poblana');
  const [clabeLast4, setClabeLast4] = useState('8492');
  const [pin, setPin] = useState('4821');

  const [products, setProducts] = useState<CatalogItem[]>(CATALOG_PRESETS.cafeteria);
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([
    { id: 'c1', name: 'Café de olla', price: 45, qty: 2 },
  ]);
  const [customCharge, setCustomCharge] = useState('');
  const [qrGenerated, setQrGenerated] = useState(true);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  const [dailyRevenue, setDailyRevenue] = useState(3420);
  const [dailyOps, setDailyOps] = useState(28);
  const [widgetOrder, setWidgetOrder] = useState<WidgetKey[]>([
    'pos',
    'codi',
    'resumen',
    'inventario',
  ]);
  const [draggedWidget, setDraggedWidget] = useState<WidgetKey | null>(null);
  const [pinLocked, setPinLocked] = useState(false);
  const [pinAttempt, setPinAttempt] = useState('');
  const [pinError, setPinError] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBizTypeChange = (type: 'cafeteria' | 'abarrotes' | 'taqueria') => {
    setBizType(type);
    setProducts(CATALOG_PRESETS[type]);
    const defaults: Record<string, string> = {
      cafeteria: 'Café La Poblana',
      abarrotes: 'Abarrotes Don Pepe',
      taqueria: 'Antojitos Puebla',
    };
    setBizName(defaults[type]);
    setCart([]);
    setPaymentConfirmed(false);
  };

  const cartTotal =
    cart.reduce((sum, item) => sum + item.price * item.qty, 0) +
    (Number(customCharge) > 0 ? Number(customCharge) : 0);

  const addToCart = (item: CatalogItem) => {
    if (item.stock <= 0) return;
    setPaymentConfirmed(false);
    setQrGenerated(true);
    setCart((prev) => {
      const found = prev.find((c) => c.id === item.id);
      if (found) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }];
    });
  };

  const updateCartQty = (id: string, delta: number) => {
    setPaymentConfirmed(false);
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const handleConfirmPayment = () => {
    if (cartTotal <= 0 || paymentConfirmed) return;
    setPaymentConfirmed(true);
    setDailyRevenue((r) => r + cartTotal);
    setDailyOps((o) => o + 1);
    setProducts((prev) =>
      prev.map((p) => {
        const bought = cart.find((c) => c.id === p.id);
        return bought ? { ...p, stock: Math.max(0, p.stock - bought.qty) } : p;
      })
    );
  };

  const handleClearTicket = () => {
    setCart([]);
    setCustomCharge('');
    setPaymentConfirmed(false);
  };

  const moveWidget = (idx: number, dir: -1 | 1) => {
    const next = idx + dir;
    if (next < 0 || next >= widgetOrder.length) return;
    const copy = [...widgetOrder];
    const [item] = copy.splice(idx, 1);
    copy.splice(next, 0, item);
    setWidgetOrder(copy);
  };

  const handleDropWidget = (target: WidgetKey) => {
    if (!draggedWidget || draggedWidget === target) return;
    const fromIdx = widgetOrder.indexOf(draggedWidget);
    const toIdx = widgetOrder.indexOf(target);
    const copy = [...widgetOrder];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    setWidgetOrder(copy);
    setDraggedWidget(null);
  };

  const handleUnlockPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinAttempt === pin) {
      setPinLocked(false);
      setPinAttempt('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const renderWidget = (key: WidgetKey, index: number) => {
    const headerControls = (title: string, subtitle?: string) => (
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E5D0B4]">
        <div className="flex items-center gap-1.5">
          <GripVertical className="w-4 h-4 text-[#163a96]" aria-hidden="true" />
          <div>
            <h4 className="font-display font-bold text-sm sm:text-base text-[#2C221E]">
              {title}
            </h4>
            {subtitle && <span className="text-xs text-[#6A5B53]">{subtitle}</span>}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => moveWidget(index, -1)}
            disabled={index === 0}
            aria-label={`Mover ${title} antes`}
            className="p-1.5 rounded bg-[#fffdf9] border border-[#E5D0B4] disabled:opacity-35 hover:border-[#163a96] cursor-pointer disabled:cursor-default"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => moveWidget(index, 1)}
            disabled={index === widgetOrder.length - 1}
            aria-label={`Mover ${title} después`}
            className="p-1.5 rounded bg-[#fffdf9] border border-[#E5D0B4] disabled:opacity-35 hover:border-[#163a96] cursor-pointer disabled:cursor-default"
          >
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    );

    if (key === 'pos') {
      return (
        <div className="bg-[#fff8ee] border border-[#E5D0B4] rounded-lg p-4 flex flex-col justify-between h-full">
          <div>
            {headerControls('Punto de Venta', 'Toca productos para sumar')}
            <div className="grid grid-cols-2 gap-2">
              {products.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => addToCart(p)}
                  disabled={p.stock <= 0}
                  className="text-left p-2.5 bg-[#fffdf9] hover:bg-[#FAF2E6] border border-[#E5D0B4] rounded-md transition-colors cursor-pointer disabled:opacity-45"
                >
                  <p className="text-xs font-bold text-[#2C221E] leading-snug">{p.name}</p>
                  <div className="mt-1 flex items-center justify-between text-xs tabular-nums">
                    <span className="font-bold text-[#163a96]">${p.price}</span>
                    <span className="text-[#6A5B53]">Stock: {p.stock}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Free amount input */}
            <div className="mt-3 flex items-center gap-2">
              <label htmlFor="demo-custom-amt" className="text-xs text-[#6A5B53] whitespace-nowrap">
                Cobro libre ($):
              </label>
              <input
                id="demo-custom-amt"
                type="number"
                min="0"
                value={customCharge}
                onChange={(e) => {
                  setCustomCharge(e.target.value);
                  setPaymentConfirmed(false);
                  setQrGenerated(true);
                }}
                placeholder="0.00"
                className="w-full px-2.5 py-1.5 bg-[#fffdf9] border border-[#E5D0B4] rounded text-xs tabular-nums focus:outline-none focus:border-[#163a96]"
              />
            </div>
          </div>

          {cart.length > 0 && (
            <div className="mt-3 pt-3 border-t border-[#E5D0B4] space-y-1.5">
              {cart.map((c) => (
                <div key={c.id} className="flex items-center justify-between text-xs">
                  <span className="text-[#2C221E] truncate pr-2">{c.name}</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateCartQty(c.id, -1)}
                      aria-label={`Quitar ${c.name}`}
                      className="w-5 h-5 rounded bg-[#fffdf9] border border-[#E5D0B4] flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-4 text-center font-bold tabular-nums">{c.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(c.id, 1)}
                      aria-label={`Agregar ${c.name}`}
                      className="w-5 h-5 rounded bg-[#fffdf9] border border-[#E5D0B4] flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (key === 'codi') {
      return (
        <div className="bg-[#fff8ee] border border-[#E5D0B4] rounded-lg p-4 flex flex-col justify-between h-full">
          {headerControls('Cobro CoDi · 0% comisión', `CLABE •••• ${clabeLast4}`)}

          <div className="flex flex-col items-center text-center my-auto py-2">
            {cartTotal <= 0 ? (
              <p className="text-sm text-[#6A5B53] py-8">
                Agrega un producto o monto libre para generar el QR de CoDi.
              </p>
            ) : !paymentConfirmed ? (
              <>
                {qrGenerated && <QrMatrix seed={`demo-${bizName}-${cartTotal}`} size={120} />}
                <p className="mt-2.5 text-sm font-display font-bold text-[#2C221E] tabular-nums">
                  Total: ${cartTotal.toFixed(2)} MXN
                </p>
                <div className="mt-3 flex items-center gap-2 w-full">
                  <button
                    type="button"
                    onClick={handleConfirmPayment}
                    className="flex-1 py-2.5 px-3 bg-[#163a96] hover:bg-[#112d76] text-[#fffdf9] text-xs font-bold rounded-md cursor-pointer transition-colors"
                  >
                    Simular pago CoDi recibido
                  </button>
                  <button
                    type="button"
                    onClick={handleClearTicket}
                    aria-label="Limpiar cuenta"
                    className="p-2.5 bg-[#fffdf9] border border-[#E5D0B4] text-[#a6160b] rounded-md hover:bg-[#FAF2E6] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </>
            ) : (
              <div className="w-full py-5 px-4 bg-[#fffdf9] border border-[#094909]/40 rounded-lg flex flex-col items-center">
                <div className="w-10 h-10 rounded-md bg-[#094909] text-[#fffdf9] flex items-center justify-center mb-2">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-display font-bold text-base text-[#094909]">
                  Pago confirmado al instante
                </p>
                <p className="text-xs text-[#6A5B53] mt-1 tabular-nums">
                  +${cartTotal.toFixed(2)} MXN acreditados · $0.00 comisión
                </p>
                <button
                  type="button"
                  onClick={handleClearTicket}
                  className="mt-4 px-4 py-2 bg-[#163a96] text-[#fffdf9] text-xs font-bold rounded-md cursor-pointer"
                >
                  Iniciar nuevo cobro
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (key === 'resumen') {
      return (
        <div className="bg-[#fff8ee] border border-[#E5D0B4] rounded-lg p-4 flex flex-col justify-between h-full">
          {headerControls('Resumen del día', 'Actualización automática')}
          <div className="grid grid-cols-2 gap-3 my-auto">
            <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-md p-3">
              <span className="text-xs text-[#6A5B53]">Ventas acumuladas</span>
              <p className="mt-1 text-lg font-display font-bold text-[#2C221E] tabular-nums">
                ${dailyRevenue.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-md p-3">
              <span className="text-xs text-[#6A5B53]">Comisión pagada</span>
              <p className="mt-1 text-lg font-display font-bold text-[#094909] tabular-nums">
                $0.00
              </p>
            </div>
            <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-md p-3 col-span-2 flex items-center justify-between">
              <span className="text-xs text-[#6A5B53]">Operaciones CoDi confirmadas hoy</span>
              <span className="text-base font-display font-bold text-[#163a96] tabular-nums">
                {dailyOps} cobros
              </span>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-[#fff8ee] border border-[#E5D0B4] rounded-lg p-4 flex flex-col justify-between h-full">
        {headerControls('Inventario Express', 'Descuento al confirmar pago')}
        <div className="space-y-2 my-auto">
          {products.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between text-xs bg-[#fffdf9] border border-[#E5D0B4] rounded px-3 py-2"
            >
              <span className="font-bold text-[#2C221E]">{p.name}</span>
              <span
                className={`font-bold tabular-nums ${
                  p.stock <= 10 ? 'text-[#a6160b]' : 'text-[#094909]'
                }`}
              >
                {p.stock} disponibles
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2C221E]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div className="bg-[#FAF2E6] border border-[#E5D0B4] rounded-xl w-full max-w-5xl max-h-[92vh] overflow-y-auto shadow-xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#FAF2E6]">
          <div className="px-5 sm:px-7 py-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#094909]">
                DEMO INTERACTIVA · MEXICANADA
              </p>
              <h2
                id="demo-modal-title"
                className="font-display text-lg sm:text-xl font-bold text-[#2C221E]"
              >
                {stage === 'onboarding'
                  ? 'Paso 1: Crea tu espacio en 4 preguntas'
                  : `Mostrador de ${bizName}`}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:flex bg-[#fff8ee] border border-[#E5D0B4] rounded-md p-0.5">
                <button
                  type="button"
                  onClick={() => setStage('onboarding')}
                  className={`px-3 py-1.5 text-xs font-bold rounded cursor-pointer ${
                    stage === 'onboarding'
                      ? 'bg-[#163a96] text-[#fffdf9]'
                      : 'text-[#2C221E]'
                  }`}
                >
                  1. 4 preguntas
                </button>
                <button
                  type="button"
                  onClick={() => setStage('workspace')}
                  className={`px-3 py-1.5 text-xs font-bold rounded cursor-pointer ${
                    stage === 'workspace'
                      ? 'bg-[#163a96] text-[#fffdf9]'
                      : 'text-[#2C221E]'
                  }`}
                >
                  2. Mostrador vivo
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar demo"
                className="p-2 rounded-md bg-[#fffdf9] border border-[#E5D0B4] text-[#2C221E] hover:border-[#163a96] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <TalaveraBorder variant="thin" />
        </div>

        <div className="p-5 sm:p-7">
          {stage === 'onboarding' ? (
            <div className="bg-[#fffdf9] border border-[#E5D0B4] rounded-xl p-5 sm:p-8 max-w-2xl mx-auto space-y-6">
              <div>
                <label className="block text-sm font-bold text-[#2C221E] mb-2">
                  1. ¿Qué vendes en tu negocio?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'cafeteria', label: 'Cafetería / Pan' },
                    { id: 'abarrotes', label: 'Abarrotes' },
                    { id: 'taqueria', label: 'Fonda / Tacos' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        handleBizTypeChange(opt.id as 'cafeteria' | 'abarrotes' | 'taqueria')
                      }
                      className={`py-2.5 px-3 rounded-md border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                        bizType === opt.id
                          ? 'bg-[#163a96] text-[#fffdf9] border-[#163a96]'
                          : 'bg-[#fff8ee] text-[#2C221E] border-[#E5D0B4]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-biz-name"
                    className="block text-sm font-bold text-[#2C221E] mb-1.5"
                  >
                    2. Nombre de tu comercio
                  </label>
                  <input
                    id="modal-biz-name"
                    type="text"
                    value={bizName}
                    onChange={(e) => setBizName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#fff8ee] border border-[#E5D0B4] rounded-md text-sm focus:outline-none focus:border-[#163a96]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-clabe"
                    className="block text-sm font-bold text-[#2C221E] mb-1.5"
                  >
                    3. Últimos 4 dígitos CLABE CoDi
                  </label>
                  <input
                    id="modal-clabe"
                    type="text"
                    maxLength={4}
                    value={clabeLast4}
                    onChange={(e) => setClabeLast4(e.target.value.replace(/\D/g, ''))}
                    className="w-full px-3.5 py-2.5 bg-[#fff8ee] border border-[#E5D0B4] rounded-md text-sm tabular-nums focus:outline-none focus:border-[#163a96]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-pin"
                  className="block text-sm font-bold text-[#2C221E] mb-1.5"
                >
                  4. Elige tu PIN de 4 dígitos para proteger tu caja
                </label>
                <input
                  id="modal-pin"
                  type="text"
                  maxLength={4}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                  className="w-40 px-3.5 py-2.5 bg-[#fff8ee] border border-[#E5D0B4] rounded-md text-base font-display font-bold tracking-widest tabular-nums focus:outline-none focus:border-[#163a96]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5D0B4]">
                <p className="text-xs text-[#6A5B53]">
                  Tu catálogo inicial y terminal CoDi se generan automáticamente.
                </p>
                <button
                  type="button"
                  onClick={() => setStage('workspace')}
                  className="px-6 py-3 bg-[#163a96] hover:bg-[#112d76] text-[#fffdf9] text-sm font-bold rounded-md cursor-pointer transition-colors"
                >
                  Abrir mi mostrador listo
                </button>
              </div>
            </div>
          ) : pinLocked ? (
            <form
              onSubmit={handleUnlockPin}
              className="bg-[#fffdf9] border border-[#E5D0B4] rounded-xl p-6 sm:p-8 max-w-sm mx-auto text-center space-y-4"
            >
              <div className="w-11 h-11 rounded-lg bg-[#fff8ee] border border-[#E5D0B4] text-[#163a96] flex items-center justify-center mx-auto">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#2C221E]">
                Caja bloqueada con PIN
              </h3>
              <p className="text-xs text-[#6A5B53]">
                Ingresa el PIN ({pin}) para volver al mostrador de {bizName}.
              </p>
              <input
                type="password"
                maxLength={4}
                value={pinAttempt}
                onChange={(e) => {
                  setPinAttempt(e.target.value);
                  setPinError(false);
                }}
                placeholder="••••"
                className="w-36 mx-auto block text-center px-3 py-2.5 bg-[#fff8ee] border border-[#E5D0B4] rounded-md text-lg font-bold tracking-widest tabular-nums"
              />
              {pinError && (
                <p className="text-xs font-bold text-[#a6160b]">
                  PIN incorrecto. Tu PIN configurado es {pin}.
                </p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 bg-[#163a96] text-[#fffdf9] text-sm font-bold rounded-md cursor-pointer"
              >
                Desbloquear caja
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#fffdf9] border border-[#E5D0B4] rounded-lg px-4 py-3">
                <p className="text-xs sm:text-sm text-[#6A5B53]">
                  Arrastra cualquier tarjeta o usa las flechas para acomodar tu tablero.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPinLocked(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#2C221E] bg-[#fff8ee] border border-[#E5D0B4] rounded-md hover:border-[#163a96] cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5 text-[#163a96]" aria-hidden="true" />
                    <span>Probar bloqueo PIN</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStage('onboarding')}
                    className="px-3 py-1.5 text-xs font-bold text-[#163a96] hover:underline cursor-pointer"
                  >
                    Editar 4 preguntas
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {widgetOrder.map((key, idx) => (
                  <div
                    key={key}
                    draggable
                    onDragStart={() => setDraggedWidget(key)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDropWidget(key)}
                    onDragEnd={() => setDraggedWidget(null)}
                    className={`rounded-lg transition-opacity ${
                      draggedWidget === key ? 'opacity-60' : 'opacity-100'
                    }`}
                  >
                    {renderWidget(key, idx)}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
