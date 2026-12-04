import React, { useState } from 'react';
import { FootwearModel, KitConfiguration } from '../types';
import { BASE_PRICES, WHATSAPP_CONTACT } from '../data/products';
import { formatCurrency, calculateKitTotal, generateWhatsAppUrl } from '../utils/orderCalculator';
import { Gift, Sparkles, Send, Copy, Check, Heart, Shield, ArrowLeft, ArrowRight } from 'lucide-react';

interface GiftCardSectionProps {
  onActivateGiftCard: (recipient: string, sender: string, message: string, model: FootwearModel) => void;
  onExitSection?: () => void;
}

const CHEEKY_GIFT_MESSAGES = [
  '¡Para que dejes de patinarte en Pilates y disfrutes entrenar sin miedo al suelo!',
  'Tus pies merecen un calzado amoroso pensado para vos, no cualquier media.',
  'Un regalo para que me acompañes a Pilates sin quejarte del frío.',
  'Viajá libre, entrená con seguridad. Disfrutá tu nuevo calzado fit preferido.',
];

export const GiftCardSection: React.FC<GiftCardSectionProps> = ({ 
  onActivateGiftCard,
  onExitSection,
}) => {
  const [recipient, setRecipient] = useState<string>('Julieta');
  const [sender, setSender] = useState<string>('Sofi');
  const [message, setMessage] = useState<string>(CHEEKY_GIFT_MESSAGES[0]);
  const [giftModel, setGiftModel] = useState<FootwearModel>('fities');
  const [voucherCode] = useState<string>(() => 'VC-' + Math.floor(1000 + Math.random() * 9000));
  const [copied, setCopied] = useState<boolean>(false);

  const handleExitToStore = () => {
    if (onExitSection) {
      onExitSection();
    } else {
      const el = document.getElementById('configurador');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      if (window.location.hash === '#gift-card') {
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  };

  const price = BASE_PRICES[giftModel];

  const handleApplyToOrder = () => {
    onActivateGiftCard(recipient, sender, message, giftModel);
  };

  const handleDirectWhatsAppGift = () => {
    const config: KitConfiguration = {
      model: giftModel,
      capelladaColor: 'seda',
      talonColor: 'carbon',
      vivosColor: 'terracota',
      suelaColor: 'negro',
      selectedAddons: [],
      measurements: { lengthCm: null, widthCm: null, instepCm: null },
      customerName: sender,
      customerPhone: '',
      notes: `Gift Card para ${recipient}`,
      isGiftCard: true,
      giftCardData: {
        recipientName: recipient,
        senderName: sender,
        customMessage: message,
      },
    };

    const url = generateWhatsAppUrl(config);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-20 bg-[#EFEFE8] border-b border-[#DFDDD3] scroll-mt-24" id="gift-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Componente de salida accesible desde cualquier device */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#DFDDD3]">
          <button
            type="button"
            onClick={handleExitToStore}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF9F5] border border-[#D4D1C5] hover:border-[#4A6B5D] text-[#1A2822] text-xs font-semibold shadow-xs transition-all active:scale-95"
            aria-label="Salir de la sección Gift Card y volver a Lookeá tu Kit"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#4A6B5D] group-hover:-translate-x-1 transition-transform" />
            <span>Volver a Lookeá tu Kit / Armar mi par</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('calce-3d');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#51615A] hover:text-[#1A2822] font-medium transition-colors"
          >
            <span>Ir a Calce 3D & Medidas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#4A6B5D] font-semibold">
            No sabés que regalar
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-[#1A2822] font-display">
            Regalá la Experiencia sin preocuparte por el talle ni los colores.
          </h2>
          <p className="text-sm text-[#51615A] leading-relaxed">
            ¿Querés hacer un regalo inolvidable pero no tenés idea de cuánto mide su pie, qué color prefiere? ¿O querés que sea sorpresa? ¡También tenemos la solución!
            La persona que recibe tu regalo dedicado en formato de giftcard digital, escribe al Whatsapp de Viva Corazón y nos ocupamos de guiar y diseñar con quien recibió el regalo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Customizer Form */}
          <div className="lg:col-span-6 bg-[#FAF9F5] rounded-[36px] p-6 sm:p-8 border border-[#DFDDD3] shadow-[0_14px_38px_rgba(26,40,34,0.06)] space-y-6">
            
            <div className="flex items-center gap-2 pb-4 border-b border-[#E6E3D8]">
              <Gift className="w-4 h-4 text-[#4A6B5D]" />
              <h3 className="text-base font-semibold text-[#1A2822]">
                Personalizá tu Voucher Digital
              </h3>
            </div>

            {/* Unified Model Tier Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#1A2822] block">
                Modelo a Regalar:
              </label>
              <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#E3E0D5] rounded-full">
                <button
                  type="button"
                  onClick={() => setGiftModel('fities')}
                  className={`py-2.5 px-4 rounded-full text-center transition-all ${
                    giftModel === 'fities'
                      ? 'bg-[#FAF9F5] text-[#1A2822] shadow-sm'
                      : 'text-[#51615A] hover:text-[#1A2822]'
                  }`}
                >
                  <span className="text-xs font-semibold block">Kit Fities</span>
                  <span className="text-[11px] text-[#4A6B5D] font-bold tabular-nums">{formatCurrency(BASE_PRICES.fities)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setGiftModel('buties')}
                  className={`py-2.5 px-4 rounded-full text-center transition-all ${
                    giftModel === 'buties'
                      ? 'bg-[#FAF9F5] text-[#1A2822] shadow-sm'
                      : 'text-[#51615A] hover:text-[#1A2822]'
                  }`}
                >
                  <span className="text-xs font-semibold block">Kit Buties</span>
                  <span className="text-[11px] text-[#4A6B5D] font-bold tabular-nums">{formatCurrency(BASE_PRICES.buties)}</span>
                </button>
              </div>
            </div>

            {/* Names */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1A2822] block">
                  Para (Destinataria/o):
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Ej: Julieta"
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] bg-white text-xs font-medium text-[#1A2822] focus:outline-none focus:ring-2 focus:ring-[#8FA89C]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1A2822] block">
                  De parte de (Vos):
                </label>
                <input
                  type="text"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  placeholder="Ej: Sofi"
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] bg-white text-xs font-medium text-[#1A2822] focus:outline-none focus:ring-2 focus:ring-[#8FA89C]"
                />
              </div>
            </div>

            {/* Cheeky Message presets */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#1A2822] block">
                Mensaje o dedicatoria cómplice:
              </label>
              
              <div className="space-y-1.5">
                {CHEEKY_GIFT_MESSAGES.map((msg, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMessage(msg)}
                    className={`w-full text-left p-3 rounded-2xl border text-[11px] leading-snug transition-all ${
                      message === msg
                        ? 'border-[#4A6B5D] bg-[#DCE8E2]/45 font-medium text-[#1A2822]'
                        : 'border-[#DFDDD3] bg-[#EFEFE8]/60 text-[#51615A] hover:border-[#8FA89C]'
                    }`}
                  >
                    "{msg}"
                  </button>
                ))}
              </div>

              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="O escribe tu propio mensaje..."
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#D4D1C5] bg-white text-xs text-[#1A2822] focus:outline-none focus:ring-2 focus:ring-[#8FA89C] mt-2"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleDirectWhatsAppGift}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#f58da6] text-[#1A2822] text-xs font-bold uppercase tracking-wider hover:bg-[#ed5e83] transition-colors shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Pedir Gift Card por WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleApplyToOrder}
                className="px-4 py-3.5 rounded-full border border-[#D4D1C5] bg-white text-[#1A2822] text-xs font-semibold uppercase tracking-wider hover:bg-[#DCE8E2]/50 transition-colors"
              >
                Cargar al Resumen
              </button>

              <button
                type="button"
                onClick={handleExitToStore}
                className="px-4 py-3.5 rounded-full border border-[#D4D1C5] bg-[#EFEFE8] text-[#51615A] hover:text-[#1A2822] hover:bg-[#E3E0D5] text-xs font-semibold uppercase tracking-wider transition-colors text-center"
              >
                Salir
              </button>
            </div>

          </div>

          {/* Right Column: Live Digital Voucher Card Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md bg-[#FAF9F5] rounded-[36px] p-8 border border-[#DFDDD3] shadow-[0_18px_46px_rgba(26,40,34,0.08)] relative overflow-hidden group">
              
              {/* Subtle organic gradient header */}
              <div className="absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-[#8FA89C] via-[#EA856E] to-[#1A2822]" />
              
              <div className="flex items-center justify-between pb-6 border-b border-[#E6E3D8]">
                <div className="space-y-1">
                  <span className="text-[10px] tracking-widest font-mono uppercase text-[#4A6B5D] block">
                    Voucher Digital
                  </span>
                  <img
                    src="/assets/aistudio/g85_7269323f.png"
                    alt="Viva Corazón"
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold font-mono text-[#1A2822] bg-[#DCE8E2] px-3 py-1 rounded-full">
                    {voucherCode}
                  </span>
                </div>
              </div>

              {/* Voucher Content */}
              <div className="py-6 space-y-4">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="text-[#51615A]">Para:</span>
                  <span className="font-semibold text-[#1A2822] text-sm">{recipient || 'Alguien especial'}</span>
                </div>

                <div className="flex items-baseline justify-between text-xs">
                  <span className="text-[#51615A]">De parte de:</span>
                  <span className="font-semibold text-[#1A2822] text-sm">{sender || 'Tu amix'}</span>
                </div>

                <div className="flex items-baseline justify-between text-xs">
                  <span className="text-[#51615A]">Experiencia:</span>
                  <span className="font-semibold text-[#1A2822]">
                    1 Kit Base {giftModel === 'fities' ? 'Fities' : 'Buties'} a Medida
                  </span>
                </div>

                <div className="p-4 rounded-[24px] bg-[#EFEFE8] border border-[#DFDDD3]">
                  <p className="text-xs italic text-[#1A2822] leading-relaxed font-serif">
                    "{message}"
                  </p>
                </div>

                <div className="space-y-1.5 text-[11px] text-[#51615A] pt-2 border-t border-[#E6E3D8]">
                  <p className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[#4A6B5D]" />
                    <span>Incluye 1 par de calzado técnico + colín + bolsa lavarropas</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[#4A6B5D]" />
                    <span>La destinataria elige sus colores favoritos y envía sus medidas</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[#4A6B5D]" />
                    <span>Envíos a todo el país · Pago vía Transferencia o Mercado Pago</span>
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-[#E6E3D8] flex items-center justify-between text-xs">
                <span className="text-[#6B7A73] font-mono text-[10px]">
                  Canje directo vía WhatsApp @vivacorazon.ok
                </span>
                <span className="font-bold text-[#1A2822] tabular-nums">
                  {formatCurrency(price)}
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
