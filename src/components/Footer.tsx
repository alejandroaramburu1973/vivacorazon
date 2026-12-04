import React from 'react';
import { WHATSAPP_CONTACT } from '../data/products';
import { Heart, Instagram, MessageCircle, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#EFEFE8] border-t border-[#DFDDD3] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#FAF9F5] rounded-[32px] p-8 sm:p-12 border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.04)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E8E5DB]">
            
            {/* Brand Col */}
            <div className="md:col-span-4 space-y-4">
              <img
                src="/assets/aistudio/g85_7269323f.png"
                alt="Viva Corazón"
                className="h-7 sm:h-8 w-auto object-contain"
              />
              <p className="text-xs text-[#51615A] leading-relaxed max-w-sm">
                Calzado técnico antideslizante, enrollable e higiénico para Pilates, Yoga, viajes y relax.
                Hecho a mano en Buenos Aires con pasión por el detalle anatómico.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#1A2822] pt-2">
                <a
                  href={`https://instagram.com/vivacorazon.ok`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EFEFE8] border border-[#DFDDD3] hover:border-[#f58da6] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#4A6B5D]" />
                  <span>{WHATSAPP_CONTACT.instagram}</span>
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_CONTACT.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EFEFE8] border border-[#DFDDD3] hover:border-[#f58da6] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#4A6B5D]" />
                  <span>{WHATSAPP_CONTACT.displayPhone}</span>
                </a>
              </div>
            </div>

            {/* Envíos y Pagos Col */}
            <div className="md:col-span-3 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1A2822] block">
                Envíos & Medios de Pago
              </span>
              <ul className="space-y-1.5 text-xs text-[#51615A]">
                <li>• <strong className="text-[#1A2822]">Envíos a todo el país</strong> con seguimiento online.</li>
                <li>• Despachos seguros por Correo Argentino y transportes.</li>
                <li>• <strong className="text-[#1A2822]">Mercado Pago</strong>: tarjetas de crédito en cuotas, débito o dinero en cuenta.</li>
                <li>• <strong className="text-[#1A2822]">Transferencia Bancaria</strong> directa con confirmación instantánea.</li>
              </ul>
            </div>

            {/* Care Guide Col */}
            <div className="md:col-span-3 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1A2822] block">
                Cuidado de tus Fities & Buties
              </span>
              <ul className="space-y-1.5 text-xs text-[#51615A]">
                <li>• Lavarropas: calzado dentro de la bolsita mesh.</li>
                <li>• Agua fría y jabón suave (sin cloro).</li>
                <li>• Secado plano a la sombra.</li>
                <li>• Grip hexagonal inalterable lavado tras lavado.</li>
              </ul>
            </div>

            {/* Quick links */}
            <div className="md:col-span-2 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1A2822] block">
                Navegación
              </span>
              <div className="flex flex-col space-y-2 text-xs text-[#51615A]">
                <a href="#catalogo" className="hover:text-[#1A2822] transition-colors">Catálogo</a>
                <a href="#configurador" className="hover:text-[#1A2822] transition-colors">Personalizar</a>
                <a href="#calce-3d" className="hover:text-[#1A2822] transition-colors">Medidas 3D</a>
                <a href="#reviews" className="hover:text-[#1A2822] transition-colors">Reseñas</a>
                <a href="#gift-card" className="hover:text-[#1A2822] transition-colors">Gift Card</a>
                <a href="#resumen" className="hover:text-[#1A2822] transition-colors">Resumen</a>
              </div>
            </div>

          </div>

          {/* Bottom Credits */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6B7A73] gap-4">
            <p>© {new Date().getFullYear()} Viva Corazón. Todos los derechos reservados.</p>
            <p className="flex items-center gap-1.5">
              <span>Basta de hacer equilibrio en suelos pegajosos</span>
              <Sparkles className="w-3.5 h-3.5 text-[#EA856E] inline" />
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};
