import React from 'react';
import { ShoppingBag, Sparkles, MessageCircle, User } from 'lucide-react';
import { WHATSAPP_CONTACT } from '../data/products';

interface NavbarProps {
  cartItemCount: number;
  onOpenOrderSummary: () => void;
  onNavigateToConfigurator: () => void;
  onOpenUserProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItemCount,
  onOpenOrderSummary,
  onNavigateToConfigurator,
  onOpenUserProfile,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#EFEFE8]/92 backdrop-blur-md border-b border-[#DFDDD3] transition-all">
      {/* Slim Nationwide Shipping & Payment Bar */}
      <div className="bg-[#1A2822] text-[#EFEFE8] text-[11px] tracking-wider py-1.5 px-4 text-center">
        <span className="font-light">Envíos a todo el país</span>
        <span className="mx-2 text-[#8FA89C]">·</span>
        <span className="font-light">Medios de pago de <strong className="text-[#BCD6CB]">Mercado Pago</strong></span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a 
          href="#" 
          className="flex items-center shrink-0 hover:opacity-90 transition-opacity py-1"
          aria-label="Viva Corazón - Inicio"
        >
          <img
            src="/assets/aistudio/g85_7269323f.png"
            alt="Viva Corazón"
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </a>

        {/* Zone 2: 4-5 Concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium tracking-wide text-[#51615A]">
          <a href="#catalogo" className="hover:text-[#1A2822] transition-colors whitespace-nowrap shrink-0">
            Catálogo
          </a>
          <a href="#configurador" className="hover:text-[#1A2822] transition-colors whitespace-nowrap shrink-0">
            Lookeá tu Kit
          </a>
          <a href="#calce-3d" className="hover:text-[#1A2822] transition-colors whitespace-nowrap shrink-0">
            Calce 3D
          </a>
          <a href="#reviews" className="hover:text-[#1A2822] transition-colors whitespace-nowrap shrink-0">
            Reseñas
          </a>
          <a href="#gift-card" className="hover:text-[#1A2822] transition-colors whitespace-nowrap shrink-0">
            Gift Card
          </a>
        </nav>

        {/* Zone 3: Navigation Actions: User Profile & Order Summary */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* User profile & order history button */}
          <button
            onClick={onOpenUserProfile}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-[#D4D1C5] bg-[#FAF9F5] text-[#1A2822] text-xs font-medium tracking-wider uppercase hover:bg-[#DCE8E2]/60 hover:border-[#8FA89C] transition-all shadow-xs active:scale-95 whitespace-nowrap shrink-0"
            aria-label="Acceder a mi perfil e historial de pedidos"
            title="Mi Perfil e Historial"
          >
            <User className="w-3.5 h-3.5 text-[#4A6B5D]" />
            <span className="hidden sm:inline">Perfil</span>
          </button>

          {/* Cart / Order button with ShoppingBag */}
          <button
            onClick={onOpenOrderSummary}
            className="group relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#f58da6] text-[#1A2822] text-xs font-bold tracking-wider uppercase hover:bg-[#ed5e83] transition-all shadow-sm active:scale-95 whitespace-nowrap shrink-0"
            aria-label="Ver resumen de pedido"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#1A2822]" />
            <span className="hidden sm:inline">Tu Pedido</span>
            {cartItemCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-[#1A2822] text-[#EFEFE8] font-bold text-[10px] tabular-nums">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
