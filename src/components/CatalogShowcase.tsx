import React, { useState } from 'react';
import { MODEL_SPECS, BASE_PRICES } from '../data/products';
import { FootwearModel } from '../types';
import { formatCurrency } from '../utils/orderCalculator';
import { ZoomIn, Check, ArrowRight, Shield, Layers, Wind } from 'lucide-react';
import fitiesMinimalImg from '../assets/images/product_fities_minimal_1794330050999.jpg';
import butiesMinimalImg from '../assets/images/product_buties_minimal_1794330051875.jpg';

interface CatalogShowcaseProps {
  onSelectModelToCustomize: (model: FootwearModel) => void;
  onOpenZoomImage: (imageSrc: string, title: string, subtitle: string) => void;
}

export const CatalogShowcase: React.FC<CatalogShowcaseProps> = ({
  onSelectModelToCustomize,
  onOpenZoomImage,
}) => {
  const [selectedModel, setSelectedModel] = useState<FootwearModel>('fities');

  const modelsData: Record<
    FootwearModel,
    {
      id: FootwearModel;
      name: string;
      category: string;
      price: number;
      image: string;
      tagline: string;
      specs: typeof MODEL_SPECS.fities;
      highlights: string[];
    }
  > = {
    fities: {
      id: 'fities',
      name: 'Fities',
      category: 'Corte bajo',
      price: BASE_PRICES.fities,
      image: fitiesMinimalImg,
      tagline: 'Ajuste anatómico + máxima sensibilidad en reformer',
      specs: MODEL_SPECS.fities,
      highlights: ['78 gramos', 'Grip hexagonal', 'Vivos elásticos anti-presión'],
    },
    buties: {
      id: 'buties',
      name: 'Buties',
      category: 'Media Botita',
      price: BASE_PRICES.buties,
      image: butiesMinimalImg,
      tagline: 'Cierre alto del tobillo, ideal para pisos muy fríos o alto tránsito, vuelos y relax',
      specs: MODEL_SPECS.buties,
      highlights: ['98 gramos', 'Cierre de tobillo suave', 'Barrera higiénica 360°'],
    },
  };

  const activeProduct = modelsData[selectedModel];

  return (
    <section className="py-20 bg-[#EFEFE8] border-b border-[#DFDDD3] scroll-mt-24" id="catalogo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header + Unified 2-Option Switcher (NO "Mostrar todos") */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#4A6B5D] font-semibold">
              Nuestros modelos
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-[#1A2822] font-display">
              Ingeniería textil a tus pies
            </h2>
            <p className="text-sm text-[#51615A] max-w-xl">
              Fities, de corte bajo y específicas para Pilates/Yoga y Buties, media botita con mayor cobertura para días frescos o protección en viajes. Elegí el modelo que más se adapte a tu actividad o preferencia.
            </p>
          </div>

          {/* Single Toggle Switcher: ONLY Fities vs Buties */}
          <div
            role="tablist"
            aria-label="Seleccionar modelo entre Fities y Buties"
            className="inline-flex items-center gap-1.5 p-1.5 bg-[#E3E0D5] border border-[#D4D1C5] rounded-full self-start md:self-auto shadow-inner"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedModel === 'fities'}
              onClick={() => setSelectedModel('fities')}
              className={`px-6 py-2.5 text-xs font-semibold rounded-full transition-all ${
                selectedModel === 'fities'
                  ? 'bg-[#FAF9F5] text-[#1A2822] shadow-sm'
                  : 'text-[#51615A] hover:text-[#1A2822]'
              }`}
            >
              Fities
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedModel === 'buties'}
              onClick={() => setSelectedModel('buties')}
              className={`px-6 py-2.5 text-xs font-semibold rounded-full transition-all ${
                selectedModel === 'buties'
                  ? 'bg-[#FAF9F5] text-[#1A2822] shadow-sm'
                  : 'text-[#51615A] hover:text-[#1A2822]'
              }`}
            >
              Buties
            </button>
          </div>
        </div>

        {/* Single Unified Showcase Component */}
        <div className="max-w-5xl mx-auto">
          <div className="group bg-[#FAF9F5] rounded-[36px] border border-[#DFDDD3] overflow-hidden shadow-[0_16px_44px_rgba(26,40,34,0.07)] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Side: Product Image with Zoom Affordance */}
            <div
              className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] bg-[#EBE8DF] overflow-hidden cursor-pointer lg:m-4 lg:rounded-[28px]"
              onClick={() => onOpenZoomImage(activeProduct.image, activeProduct.name, activeProduct.tagline)}
            >
              <img
                key={activeProduct.id}
                src={activeProduct.image}
                alt={`${activeProduct.name} - ${activeProduct.category}`}
                className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Clean hover zoom button */}
              <div className="absolute inset-0 bg-[#1A2822]/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FAF9F5]/95 text-[#1A2822] text-xs font-semibold shadow-md backdrop-blur-sm">
                  <ZoomIn className="w-3.5 h-3.5 text-[#4A6B5D]" />
                  Inspeccionar Grip y Textura
                </span>
              </div>

              {/* Subtle category badge */}
              <div className="absolute top-4 left-4">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-[#1A2822] bg-[#FAF9F5]/92 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-[#DFDDD3] shadow-xs">
                  {activeProduct.category}
                </span>
              </div>
            </div>

            {/* Right Side: Single Unified Details & Action */}
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#4A6B5D] block mb-1">
                      {activeProduct.specs.weight}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-normal text-[#1A2822] font-display">
                      {activeProduct.name}
                    </h3>
                  </div>
                  <span className="text-xl sm:text-2xl font-bold text-[#1A2822] tabular-nums">
                    {formatCurrency(activeProduct.price)}
                  </span>
                </div>

                <p className="text-sm text-[#4E5E57] leading-relaxed">
                  {activeProduct.tagline}
                </p>

                <p className="text-xs text-[#51615A] leading-relaxed">
                  {activeProduct.specs.description}
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                  {activeProduct.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="text-[11px] font-medium text-[#1A2822] bg-[#EFEFE8] border border-[#DFDDD3] px-3 py-2.5 rounded-2xl text-center"
                    >
                      {h}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action CTA */}
              <div className="pt-5 border-t border-[#E6E3D8] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <span className="text-[11px] text-[#51615A]">
                  Ideal para: <strong className="text-[#1A2822] font-medium">{activeProduct.specs.bestFor.split(',')[0]}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectModelToCustomize(activeProduct.id)}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-7 rounded-full bg-[#f58da6] text-[#1A2822] text-xs font-bold uppercase tracking-wider hover:bg-[#ed5e83] transition-all shadow-[0_8px_22px_rgba(245,141,166,0.26)] active:scale-98 shrink-0"
                >
                  <span>Personalizar {activeProduct.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Studio Note */}
        <div className="mt-10 text-center text-xs text-[#51615A]">
          Todos los kits base incluyen: 1 par de calzado fit + 1 colín de satén anti-frizz + 1 bolsa apta lavarropas. Podés sumar tu Kit Pilates &amp; Yoga en Lookeá tu kit.
        </div>

      </div>
    </section>
  );
};
