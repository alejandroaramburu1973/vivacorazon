import React, { useState } from 'react';
import { KitConfiguration } from '../types';
import { COLOR_PALETTE, VIVOS_PALETTE, SUELAS_PALETTE, TRAVEL_ADDONS, BASE_PRICES, WHATSAPP_CONTACT } from '../data/products';
import { calculateKitTotal, formatCurrency, generateWhatsAppUrl, generateWhatsAppMessage, getSizingRecommendation } from '../utils/orderCalculator';
import { 
  Send, 
  Copy, 
  Check, 
  X, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  Package, 
  Edit3,
  ExternalLink,
  Smartphone,
  Truck,
  HelpCircle,
  MessageCircle,
  Clock
} from 'lucide-react';

interface OrderSummaryProps {
  config: KitConfiguration;
  setConfig: React.Dispatch<React.SetStateAction<KitConfiguration>>;
  isOpenModal?: boolean;
  onCloseModal?: () => void;
  onNavigateToConfigurator?: () => void;
  onNavigateToMeasurements?: () => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  config,
  setConfig,
  isOpenModal = false,
  onCloseModal,
  onNavigateToConfigurator,
  onNavigateToMeasurements,
}) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [whatsappPhone, setWhatsappPhone] = useState<string>(WHATSAPP_CONTACT.phone);
  const [isQuickHelpOpen, setIsQuickHelpOpen] = useState<boolean>(false);

  const { total, basePrice, addonsTotal } = calculateKitTotal(
    config.model,
    config.selectedAddons,
    config.measurements.isCustomFitSelected
  );

  const capellada = COLOR_PALETTE.find((c) => c.id === config.capelladaColor) || COLOR_PALETTE[0];
  const talon = COLOR_PALETTE.find((c) => c.id === config.talonColor) || COLOR_PALETTE[1];
  const vivos = VIVOS_PALETTE.find((v) => v.id === config.vivosColor) || VIVOS_PALETTE[0];
  const suela = SUELAS_PALETTE.find((s) => s.id === config.suelaColor) || SUELAS_PALETTE[4];

  const handleQuickHelpWhatsApp = (topic: 'shipping' | 'stock' | 'measurements' | 'general') => {
    let message = '';
    const cleanPhone = whatsappPhone.replace(/[^0-9]/g, '');
    const location = config.shippingCity 
      ? `${config.shippingCity}, ${config.shippingProvince || 'Argentina'}`
      : config.shippingProvince 
        ? config.shippingProvince 
        : '';

    if (topic === 'shipping') {
      message = location 
        ? `Hola Viva Corazón! 👋 Quería consultar por envíos a ${location}: ¿qué demora estimada tienen y qué costo aproximado manejan? Estoy armando mi pedido.`
        : `Hola Viva Corazón! 👋 Quería consultar sobre los envíos a todo el país: ¿cuánto demoran y qué costo tienen a mi localidad? Estoy armando mi pedido.`;
    } else if (topic === 'stock') {
      const modelName = config.model === 'fities' ? 'Fities' : 'Buties';
      message = `Hola Viva Corazón! 👋 Quería consultar disponibilidad y stock inmediato de ${modelName} en la combinación ${capellada.name} + ${talon.name} antes de confirmar mi compra.`;
    } else if (topic === 'measurements') {
      message = `Hola Viva Corazón! 👋 Tengo una duda con la toma de medidas de mis pies (largo / metatarsos / empeine) para asegurarme el calce perfecto. ¿Me asesoran un minuto?`;
    } else {
      message = `Hola Viva Corazón! 👋 Quería hacerles una consulta rápida sobre los kits de calzado fit antes de enviar mi pedido.`;
    }

    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsQuickHelpOpen(false);
  };

  const recommendation = getSizingRecommendation(
    config.measurements.lengthCm,
    config.measurements.widthCm,
    config.measurements.instepCm
  );

  const handleCopyOrderText = async () => {
    const text = generateWhatsAppMessage(config);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Error copying text:', err);
    }
  };

  const handleSendWhatsApp = () => {
    try {
      const historyItem = {
        id: 'VC-PED-' + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' }),
        model: config.model === 'fities' ? 'Fities Técnicas' : 'Buties Técnicas',
        colors: `${capellada.name} + ${talon.name}`,
        addonsCount: config.selectedAddons.length,
        total,
        measurementsSummary: `${config.measurements.lengthCm ? `${config.measurements.lengthCm} cm` : 'Estándar'} · ${recommendation.suggestedSize}`,
      };
      const existing = JSON.parse(localStorage.getItem('vivacorazon_order_history') || '[]');
      localStorage.setItem('vivacorazon_order_history', JSON.stringify([historyItem, ...existing]));
    } catch (e) {
      console.error(e);
    }

    const url = generateWhatsAppUrl(config, whatsappPhone);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const content = (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex items-center justify-between pb-6 border-b border-[#E6E3D8]">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#4A6B5D] font-semibold block">
            Resumen de tu Pedido
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1A2822] font-display">
            {config.isGiftCard ? 'Gift Card Dedicada' : 'Tu Kit Viva Corazón'}
          </h2>
        </div>
        {isOpenModal && onCloseModal && (
          <button
            onClick={onCloseModal}
            className="p-2 rounded-full hover:bg-[#EFEFE8] text-[#51615A] hover:text-[#1A2822] transition-colors"
            aria-label="Cerrar resumen"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Gift Card Notice if active */}
      {config.isGiftCard && config.giftCardData && (
        <div className="p-5 rounded-[24px] bg-[#1A2822] text-[#EFEFE8] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#BCD6CB]">
              Modalidad Regalo Activa
            </span>
            <button
              onClick={() => setConfig(prev => ({ ...prev, isGiftCard: false }))}
              className="text-[11px] underline text-[#DCE8E2] hover:text-white"
            >
              Cambiar a pedido propio
            </button>
          </div>
          <p className="text-xs text-[#EFEFE8]">
            De: <strong>{config.giftCardData.senderName}</strong> para <strong>{config.giftCardData.recipientName}</strong>
          </p>
          <p className="text-xs italic font-serif text-[#DCE8E2]">
            "{config.giftCardData.customMessage}"
          </p>
        </div>
      )}

      {/* Main Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Card 1: Modelo & Colores */}
        <div className="p-6 rounded-[28px] bg-[#EFEFE8] border border-[#DFDDD3] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1A2822]">
              1. Calzado & Colores
            </span>
            {onNavigateToConfigurator && (
              <button
                onClick={onNavigateToConfigurator}
                className="text-[11px] text-[#4A6B5D] hover:text-[#1A2822] flex items-center gap-1 font-medium"
              >
                <Edit3 className="w-3 h-3" />
                <span>Editar</span>
              </button>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-[#1A2822]">
                {config.model === 'fities' ? 'Fities Técnicas (corte bajo)' : 'Buties Técnicas (botita tobillera)'}
              </span>
              <span className="text-xs font-semibold text-[#1A2822] tabular-nums">
                {formatCurrency(basePrice)}
              </span>
            </div>

            <div className="pt-2 border-t border-[#DFDDD3] space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#51615A]">Capellada:</span>
                <span className="font-medium text-[#1A2822] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-[#1A2822]/15" style={{ backgroundColor: capellada.hex }} />
                  {capellada.name}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#51615A]">Talón:</span>
                <span className="font-medium text-[#1A2822] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-[#1A2822]/15" style={{ backgroundColor: talon.hex }} />
                  {talon.name}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#51615A]">Vivos elásticos:</span>
                <span className="font-medium text-[#1A2822] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-[#1A2822]/15" style={{ backgroundColor: vivos.hex }} />
                  {vivos.name}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#51615A]">Suela (Grip):</span>
                <span className="font-medium text-[#1A2822] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-[#1A2822]/15" style={{ backgroundColor: suela.hex }} />
                  {suela.name}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Calce 3D & Medidas */}
        <div className="p-6 rounded-[28px] bg-[#EFEFE8] border border-[#DFDDD3] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1A2822]">
              2. Medidas 3D & Calce
            </span>
            {onNavigateToMeasurements && (
              <button
                onClick={onNavigateToMeasurements}
                className="text-[11px] text-[#4A6B5D] hover:text-[#1A2822] flex items-center gap-1 font-medium"
              >
                <Edit3 className="w-3 h-3" />
                <span>Editar</span>
              </button>
            )}
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#51615A]">Largo del pie:</span>
              <span className="font-semibold text-[#1A2822] tabular-nums">
                {config.measurements.lengthCm ? `${config.measurements.lengthCm} cm` : 'Pendiente de carga'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#51615A]">Ancho máximo:</span>
              <span className="font-semibold text-[#1A2822] tabular-nums">
                {config.measurements.widthCm ? `${config.measurements.widthCm} cm` : 'Estándar'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#51615A]">Empeine:</span>
              <span className="font-semibold text-[#1A2822] tabular-nums">
                {config.measurements.instepCm ? `${config.measurements.instepCm} cm` : 'Estándar'}
              </span>
            </div>

            <div className="pt-2 border-t border-[#DFDDD3] flex items-center justify-between">
              <span className="text-[#51615A]">Talle recomendado:</span>
              <span className="font-bold text-[#1A2822] bg-[#DCE8E2] px-3 py-0.5 rounded-full border border-[#BCD6CB]">
                {recommendation.suggestedSize}
              </span>
            </div>

            {config.measurements.isCustomFitSelected && (
              <span className="text-[11px] text-[#4A6B5D] font-medium block">
                ✓ Confección especial a medida artesanal activada
              </span>
            )}
          </div>
        </div>

      </div>

      {/* Kit Inclusions & Incremental Add-ons list */}
      <div className="p-6 rounded-[28px] bg-white border border-[#DFDDD3] space-y-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#1A2822] block">
          3. Componentes del Kit & Complementos Carry-on
        </span>

        <div className="space-y-2 text-xs text-[#51615A]">
          <div className="flex items-center justify-between py-1.5 border-b border-[#EFEFE8]">
            <span className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#4A6B5D]" />
              <span>Kit Base (1 par calzado + colín anti-frizz + bolsa mesh lavarropas)</span>
            </span>
            <span className="text-[#6B7A73] font-mono">Incluido</span>
          </div>

          {config.selectedAddons.map((addonId) => {
            const addon = TRAVEL_ADDONS.find((a) => a.id === addonId);
            if (!addon) return null;
            return (
              <div key={addon.id} className="flex items-center justify-between py-1.5 border-b border-[#EFEFE8]">
                <span className="flex items-center gap-2 text-[#1A2822] font-medium">
                  <Check className="w-3.5 h-3.5 text-[#4A6B5D]" />
                  <span>{addon.name}</span>
                </span>
                <span className="font-semibold text-[#1A2822] tabular-nums">
                  +{formatCurrency(addon.price)}
                </span>
              </div>
            );
          })}
        </div>

        {/* Pricing Subtotal row */}
        <div className="pt-3 flex items-baseline justify-between text-base">
          <span className="font-semibold text-[#1A2822]">Total Final del Pedido</span>
          <span className="text-2xl font-bold font-display text-[#1A2822] tabular-nums">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      {/* Shipping & Payment Method Options */}
      <div className="p-6 rounded-[28px] bg-[#EFEFE8] border border-[#DFDDD3] space-y-6">
        
        {/* Envíos a todo el país */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1A2822] flex items-center gap-2">
              <span>🚚 Envíos a todo el país</span>
            </span>
            <span className="text-[11px] text-[#4A6B5D] font-mono">Argentina</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-[#51615A] block">
                Provincia de entrega:
              </label>
              <input
                type="text"
                placeholder="Ej: Buenos Aires, Córdoba, Santa Fe..."
                value={config.shippingProvince || ''}
                onChange={(e) => setConfig((prev) => ({ ...prev, shippingProvince: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] text-xs font-medium text-[#1A2822] bg-white focus:outline-none focus:ring-2 focus:ring-[#8FA89C]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-[#51615A] block">
                Ciudad / Localidad:
              </label>
              <input
                type="text"
                placeholder="Ej: CABA, Rosario, Mendoza, Bariloche..."
                value={config.shippingCity || ''}
                onChange={(e) => setConfig((prev) => ({ ...prev, shippingCity: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] text-xs font-medium text-[#1A2822] bg-white focus:outline-none focus:ring-2 focus:ring-[#8FA89C]"
              />
            </div>
          </div>
          <p className="text-[11px] text-[#51615A]">
            Despachamos a todo el territorio nacional por Correo Argentino, Andreani o transporte de encomiendas a coordinar por WhatsApp.
          </p>
        </div>

        {/* Medios de Pago */}
        <div className="space-y-3 pt-4 border-t border-[#DFDDD3]">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1A2822] block">
            💳 Forma de Pago Preferida
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Mercado Pago Option */}
            <button
              type="button"
              onClick={() => setConfig((prev) => ({ ...prev, paymentMethod: 'mercadopago' }))}
              className={`p-4 rounded-[22px] border text-left transition-all relative ${
                config.paymentMethod === 'mercadopago'
                  ? 'border-[#4A6B5D] bg-white ring-1 ring-[#4A6B5D] shadow-xs'
                  : 'border-[#D4D1C5] bg-white/75 hover:border-[#8FA89C]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#1A2822] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sky-500" />
                  Mercado Pago
                </span>
                <span className="text-[10px] text-[#51615A]">Tarjetas y cuotas</span>
              </div>
              <p className="text-[11px] text-[#51615A] leading-snug">
                Tarjetas de crédito, débito, dinero en cuenta de Mercado Pago o pagos en efectivo.
              </p>
            </button>

            {/* Transferencia Option */}
            <button
              type="button"
              onClick={() => setConfig((prev) => ({ ...prev, paymentMethod: 'transferencia' }))}
              className={`p-4 rounded-[22px] border text-left transition-all relative ${
                config.paymentMethod === 'transferencia'
                  ? 'border-[#4A6B5D] bg-white ring-1 ring-[#4A6B5D] shadow-xs'
                  : 'border-[#D4D1C5] bg-white/75 hover:border-[#8FA89C]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#1A2822] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#4A6B5D]" />
                  Transferencia Bancaria
                </span>
                <span className="text-[10px] text-[#4A6B5D] font-medium">Directa CBU/Alias</span>
              </div>
              <p className="text-[11px] text-[#51615A] leading-snug">
                Transferencia inmediata desde tu banco o billetera virtual sin demoras.
              </p>
            </button>
          </div>
        </div>

        {/* Contact & Customer Info Inputs */}
        <div className="space-y-3 pt-4 border-t border-[#DFDDD3]">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1A2822] block">
            👤 Datos del Cliente
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-[#51615A] block">
                Tu Nombre Completo:
              </label>
              <input
                type="text"
                placeholder="Ej: Lucía Giménez"
                value={config.customerName}
                onChange={(e) => setConfig((prev) => ({ ...prev, customerName: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] text-xs font-medium text-[#1A2822] bg-white focus:outline-none focus:ring-2 focus:ring-[#8FA89C]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-[#51615A] block">
                Teléfono WhatsApp (opcional):
              </label>
              <input
                type="tel"
                placeholder="Ej: 11 3849-2040"
                value={config.customerPhone}
                onChange={(e) => setConfig((prev) => ({ ...prev, customerPhone: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] text-xs font-medium text-[#1A2822] bg-white focus:outline-none focus:ring-2 focus:ring-[#8FA89C]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-[#51615A] block">
              Notas o consultas particulares (ej: fecha límite, dudas sobre calce):
            </label>
            <input
              type="text"
              placeholder="Ej: Practico en reformer 3 veces por semana, quiero que no apriete el empeine."
              value={config.notes}
              onChange={(e) => setConfig((prev) => ({ ...prev, notes: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] text-xs text-[#1A2822] bg-white focus:outline-none focus:ring-2 focus:ring-[#8FA89C]"
            />
          </div>
        </div>

      </div>

      {/* Quick Help Direct WhatsApp Triggers (Envíos & Stock) */}
      <div className="p-5 rounded-[28px] bg-[#EFEFE8] border border-[#DFDDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#DCE8E2] text-[#1A2822] flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4 text-[#4A6B5D]" />
          </div>
          <div>
            <span className="font-semibold text-[#1A2822] block text-xs">
              ¿Dudas sobre costos de envío o stock antes de encargar?
            </span>
            <span className="text-[#51615A] block text-[11px]">
              Escribinos por WhatsApp con el mensaje ya listo en 1 solo clic.
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleQuickHelpWhatsApp('shipping')}
            className="px-3.5 py-2 rounded-full bg-white border border-[#D4D1C5] hover:border-[#4A6B5D] text-[#1A2822] text-[11px] font-medium flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <Truck className="w-3.5 h-3.5 text-[#4A6B5D]" />
            <span>Consultar Envíos</span>
          </button>
          <button
            type="button"
            onClick={() => handleQuickHelpWhatsApp('stock')}
            className="px-3.5 py-2 rounded-full bg-white border border-[#D4D1C5] hover:border-[#4A6B5D] text-[#1A2822] text-[11px] font-medium flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <Package className="w-3.5 h-3.5 text-[#4A6B5D]" />
            <span>Consultar Stock</span>
          </button>
        </div>
      </div>

      {/* Primary WhatsApp Conversion Button & Secondary Copy Action */}
      <div className="space-y-3 pt-2">
        <button
          onClick={handleSendWhatsApp}
          className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-full bg-[#f58da6] text-[#1A2822] text-sm font-bold uppercase tracking-wider hover:bg-[#ed5e83] transition-all shadow-[0_10px_28px_rgba(245,141,166,0.28)] active:scale-98"
        >
          <Send className="w-4 h-4" />
          <span>Enviar mi pedido por WhatsApp</span>
        </button>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#51615A] pt-1">
          <button
            onClick={handleCopyOrderText}
            className="flex items-center gap-1.5 text-[#4E5E57] hover:text-[#1A2822] underline underline-offset-4 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4A6B5D]" />
                <span className="text-[#4A6B5D] font-medium">¡Texto copiado al portapapeles!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>¿No abre WhatsApp? Copiar resumen al portapapeles</span>
              </>
            )}
          </button>

          <span className="text-[11px] text-[#6B7A73]">
            Respuesta personalizada en menos de 2 horas
          </span>
        </div>
      </div>

      {/* Trust reassurance */}
      <div className="p-4 rounded-2xl bg-[#DCE8E2]/55 border border-[#BCD6CB] flex items-center gap-3 text-xs text-[#1A2822]">
        <ShieldCheck className="w-5 h-5 text-[#4A6B5D] shrink-0" />
        <span>
          <strong>Atención personalizada por WhatsApp:</strong> revisamos cada medida antes de cortar y coser tu par para garantizar calce inmaculado.
        </span>
      </div>

    </div>
  );

  const quickHelpFloatingWidget = (
    <div className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end">
      {isQuickHelpOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] sm:w-96 bg-[#FAF9F5] rounded-[32px] border border-[#DFDDD3] shadow-2xl p-5 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6E3D8]">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8FA89C] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4A6B5D]"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1A2822]">
                Ayuda Rápida WhatsApp
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsQuickHelpOpen(false)}
              className="p-1.5 rounded-full text-[#6B7A73] hover:text-[#1A2822] hover:bg-[#EFEFE8] transition-colors"
              aria-label="Cerrar ayuda rápida"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#51615A] leading-relaxed">
            ¿Tenés alguna consulta puntual sobre envíos o disponibilidad? Elegí tu duda y te abrimos WhatsApp con el mensaje ya preparado:
          </p>

          <div className="space-y-2">
            {/* Shipping inquiries */}
            <button
              type="button"
              onClick={() => handleQuickHelpWhatsApp('shipping')}
              className="w-full p-3.5 rounded-2xl border border-[#DFDDD3] hover:border-[#4A6B5D] hover:bg-[#EFEFE8] text-left transition-all group flex items-start gap-3"
            >
              <div className="p-2 rounded-full bg-[#DCE8E2] text-[#1A2822] group-hover:bg-[#1A2822] group-hover:text-[#EFEFE8] transition-colors shrink-0">
                <Truck className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-[#1A2822] block">
                  🚚 Consulta de Envíos & Plazos
                </span>
                <span className="text-[11px] text-[#51615A] block leading-tight">
                  Demoras y costo estimado a tu provincia o localidad.
                </span>
              </div>
            </button>

            {/* Stock availability */}
            <button
              type="button"
              onClick={() => handleQuickHelpWhatsApp('stock')}
              className="w-full p-3.5 rounded-2xl border border-[#DFDDD3] hover:border-[#4A6B5D] hover:bg-[#EFEFE8] text-left transition-all group flex items-start gap-3"
            >
              <div className="p-2 rounded-full bg-[#DCE8E2] text-[#1A2822] group-hover:bg-[#1A2822] group-hover:text-[#EFEFE8] transition-colors shrink-0">
                <Package className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-[#1A2822] block">
                  📦 Disponibilidad & Stock Inmediato
                </span>
                <span className="text-[11px] text-[#51615A] block leading-tight">
                  Consultar si el color y modelo elegido están listos para despacho.
                </span>
              </div>
            </button>

            {/* Sizing question */}
            <button
              type="button"
              onClick={() => handleQuickHelpWhatsApp('measurements')}
              className="w-full p-3.5 rounded-2xl border border-[#DFDDD3] hover:border-[#4A6B5D] hover:bg-[#EFEFE8] text-left transition-all group flex items-start gap-3"
            >
              <div className="p-2 rounded-full bg-[#DCE8E2] text-[#1A2822] group-hover:bg-[#1A2822] group-hover:text-[#EFEFE8] transition-colors shrink-0">
                <HelpCircle className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-[#1A2822] block">
                  📐 Dudas sobre Medidas y Calce 3D
                </span>
                <span className="text-[11px] text-[#51615A] block leading-tight">
                  Ayuda para medir el largo, metatarso o empeine con precisión.
                </span>
              </div>
            </button>
          </div>

          <div className="pt-2 border-t border-[#E6E3D8] flex items-center justify-between text-[11px] text-[#6B7A73]">
            <span>Viva Corazón · @vivacorazon.ok</span>
            <span className="text-[#4A6B5D] font-medium">Online por WhatsApp</span>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsQuickHelpOpen((prev) => !prev)}
        className={`flex items-center gap-2.5 px-4 py-3 rounded-full shadow-lg border transition-all active:scale-95 ${
          isQuickHelpOpen
            ? 'bg-[#1A2822] text-[#EFEFE8] border-[#1A2822]'
            : 'bg-[#FAF9F5] text-[#1A2822] border-[#D4D1C5] hover:border-[#4A6B5D] hover:shadow-xl'
        }`}
        aria-expanded={isQuickHelpOpen}
        aria-label="Abrir ayuda rápida de envíos y stock por WhatsApp"
      >
        <div className="relative">
          <MessageCircle className={`w-4 h-4 ${isQuickHelpOpen ? 'text-[#BCD6CB]' : 'text-[#4A6B5D]'}`} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#f58da6] animate-ping" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#f58da6]" />
        </div>
        <div className="text-left">
          <span className="text-xs font-bold block leading-none">
            Ayuda Rápida
          </span>
          <span className={`text-[10px] block leading-tight ${isQuickHelpOpen ? 'text-[#BCD6CB]' : 'text-[#51615A]'}`}>
            Envíos & Stock
          </span>
        </div>
      </button>
    </div>
  );

  if (isOpenModal) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A2822]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
        <div className="bg-[#FAF9F5] rounded-[36px] max-w-2xl w-full p-6 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto border border-[#DFDDD3]">
          {content}
        </div>
        {quickHelpFloatingWidget}
      </div>
    );
  }

  return (
    <section className="py-20 bg-[#EBE8DF] border-b border-[#DFDDD3] relative scroll-mt-24" id="resumen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF9F5] rounded-[36px] p-6 sm:p-10 border border-[#DFDDD3] shadow-[0_14px_40px_rgba(26,40,34,0.06)]">
          {content}
        </div>
      </div>
      {quickHelpFloatingWidget}
    </section>
  );
};
