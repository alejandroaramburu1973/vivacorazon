import React from 'react';
import { FootwearModel } from '../types';
import { COLOR_PALETTE, VIVOS_PALETTE, SUELAS_PALETTE, TRAVEL_ADDONS, BASE_PRICES } from '../data/products';
import { FootwearPreview } from './FootwearPreview';
import { formatCurrency, calculateKitTotal } from '../utils/orderCalculator';
import { 
  Check, 
  Sparkles, 
  Package, 
  Plus, 
  Flame, 
  Feather, 
  Moon, 
  VolumeX, 
  Paperclip, 
  Smile, 
  Bookmark,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface KitConfiguratorProps {
  model: FootwearModel;
  setModel: (m: FootwearModel) => void;
  capelladaColor: string;
  setCapelladaColor: (c: string) => void;
  talonColor: string;
  setTalonColor: (c: string) => void;
  vivosColor: string;
  setVivosColor: (c: string) => void;
  suelaColor: string;
  setSuelaColor: (c: string) => void;
  selectedAddons: string[];
  toggleAddon: (id: string) => void;
  onProceedToMeasurements: () => void;
  onOpenOrderSummary: () => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-4 h-4" />,
  Flame: <Flame className="w-4 h-4" />,
  Feather: <Feather className="w-4 h-4" />,
  Moon: <Moon className="w-4 h-4" />,
  VolumeX: <VolumeX className="w-4 h-4" />,
  Paperclip: <Paperclip className="w-4 h-4" />,
  Smile: <Smile className="w-4 h-4" />,
  Bookmark: <Bookmark className="w-4 h-4" />,
};

export const KitConfigurator: React.FC<KitConfiguratorProps> = ({
  model,
  setModel,
  capelladaColor,
  setCapelladaColor,
  talonColor,
  setTalonColor,
  vivosColor,
  setVivosColor,
  suelaColor,
  setSuelaColor,
  selectedAddons,
  toggleAddon,
  onProceedToMeasurements,
  onOpenOrderSummary,
}) => {
  const { total, basePrice, addonsTotal } = calculateKitTotal(model, selectedAddons);

  return (
    <section className="py-20 bg-[#EBE8DF] border-b border-[#DFDDD3] scroll-mt-24" id="configurador">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-light text-[#1A2822] font-display">
            Lookeá tu kit
          </h2>
          <p className="text-sm text-[#51615A] leading-relaxed">
            Personalizá con tu estilo. Agregá los accesorios que querés que te acompañen a todos lados.
          </p>
        </div>

        {/* 2-Column Split: Sticky Live Preview (Left) vs Interactive Controls (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Visual Preview & Live Price Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <FootwearPreview
              model={model}
              capelladaColorId={capelladaColor}
              talonColorId={talonColor}
              vivosColorId={vivosColor}
              suelaColorId={suelaColor}
            />

            {/* Base Kit Inclusions Card */}
            <div className="bg-[#FAF9F5] rounded-[32px] p-6 sm:p-7 border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] space-y-4">
              <div className="flex items-center gap-2 text-[#1A2822] font-semibold text-xs uppercase tracking-wider">
                <Package className="w-4 h-4 text-[#4A6B5D]" />
                <span>Tu Kit Base Incluye Siempre:</span>
              </div>

              <ul className="space-y-2 text-xs text-[#51615A]">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A2822]">1 Par de Calzado Técnico</strong> ({model === 'fities' ? 'Fities corte bajo' : 'Buties media botita'}) con grip inyectado antideslizante.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A2822]">1 Colín de Satén Anti-frizz</strong> a tono con tu combinación elegida.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A2822]">1 Bolsita Apta Lavarropas</strong>: del uso al lavarropas directo, todo junto.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0 mt-0.5" />
                  <span><strong className="text-[#1A2822]">1 sorpresita aromática</strong>.</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-[#E6E3D8] flex items-baseline justify-between">
                <div>
                  <span className="text-[11px] text-[#6B7A73] block uppercase tracking-wider">Inversión Total Kit</span>
                  <span className="text-2xl font-bold font-display text-[#1A2822] tabular-nums">
                    {formatCurrency(total)}
                  </span>
                </div>
                {selectedAddons.length > 0 && (
                  <span className="text-xs text-[#4A6B5D] font-medium">
                    +{selectedAddons.length} agregado{selectedAddons.length > 1 ? 's' : ''} carry-on
                  </span>
                )}
              </div>

              <div className="pt-2 grid grid-cols-2 gap-2.5">
                <button
                  onClick={onProceedToMeasurements}
                  className="py-3.5 px-3 rounded-full bg-[#f58da6] text-[#1A2822] text-xs font-bold uppercase tracking-wider hover:bg-[#ed5e83] transition-colors text-center shadow-xs"
                >
                  Paso 2: Medidas 3D
                </button>
                <button
                  onClick={onOpenOrderSummary}
                  className="py-3.5 px-3 rounded-full bg-[#EFEFE8] border border-[#D4D1C5] text-[#1A2822] text-xs font-semibold uppercase tracking-wider hover:bg-[#DCE8E2]/60 transition-colors text-center"
                >
                  Ver Resumen
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Customization Steps */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Single Unified Footwear Model Switcher Component */}
            <div className="bg-[#FAF9F5] rounded-[32px] p-6 sm:p-8 border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[#1A2822] tracking-tight">
                  1. Seleccioná tu Modelo
                </h3>
                <span className="text-xs text-[#6B7A73]">Paso 1 de 3</span>
              </div>

              {/* Cohesive single component for Fities / Buties selection */}
              <div className="rounded-[28px] bg-[#EFEFE8] border border-[#DFDDD3] p-4 sm:p-5 space-y-4">
                <div
                  role="radiogroup"
                  aria-label="Elegir entre Fities Técnicas y Buties Técnicas"
                  className="grid grid-cols-2 gap-2 p-1.5 bg-[#E3E0D5] rounded-full"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={model === 'fities'}
                    onClick={() => setModel('fities')}
                    className={`py-2.5 px-4 rounded-full text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                      model === 'fities'
                        ? 'bg-[#FAF9F5] text-[#1A2822] shadow-sm'
                        : 'text-[#51615A] hover:text-[#1A2822]'
                    }`}
                  >
                    <span>Fities Técnicas</span>
                    <span className="text-[11px] font-bold tabular-nums text-[#4A6B5D]">
                      {formatCurrency(BASE_PRICES.fities)}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={model === 'buties'}
                    onClick={() => setModel('buties')}
                    className={`py-2.5 px-4 rounded-full text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                      model === 'buties'
                        ? 'bg-[#FAF9F5] text-[#1A2822] shadow-sm'
                        : 'text-[#51615A] hover:text-[#1A2822]'
                    }`}
                  >
                    <span>Buties Técnicas</span>
                    <span className="text-[11px] font-bold tabular-nums text-[#4A6B5D]">
                      {formatCurrency(BASE_PRICES.buties)}
                    </span>
                  </button>
                </div>

                {/* Selected model unified detail bar */}
                <div className="bg-[#FAF9F5] rounded-[22px] p-4 border border-[#DFDDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#1A2822] text-sm">
                        {model === 'fities' ? 'Fities Técnicas' : 'Buties Técnicas'}
                      </span>
                      <span className="text-[11px] font-mono text-[#4A6B5D]">
                        {model === 'fities' ? '78 gramos · Corte bajo' : '98 gramos · Tobillera suave'}
                      </span>
                    </div>
                    <p className="text-xs text-[#51615A] leading-relaxed">
                      {model === 'fities'
                        ? 'Bailarina técnica con bandas cruzadas. Agarre total para reformer, mat y barre.'
                        : 'Media botita anatómica que abraza el tobillo. Aislamiento térmico y confort en cabina.'}
                    </p>
                  </div>
                  <span className="text-base font-bold text-[#1A2822] tabular-nums shrink-0">
                    {formatCurrency(model === 'fities' ? BASE_PRICES.fities : BASE_PRICES.buties)}
                  </span>
                </div>
              </div>
            </div>

            {/* Step 2: Independent Color Selectors */}
            <div className="bg-[#FAF9F5] rounded-[32px] p-6 sm:p-8 border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[#1A2822] tracking-tight">
                  2. Personalizá tus Colores & Telas
                </h3>
                <span className="text-xs text-[#6B7A73]">4 zonas personalizables</span>
              </div>

              {/* Selector 1: Capellada (Upper) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1A2822] uppercase tracking-wider">
                    A. Capellada (Empeine y Frente)
                  </span>
                  <span className="text-[#4A6B5D] font-medium">
                    {COLOR_PALETTE.find(c => c.id === capelladaColor)?.name}
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                  {COLOR_PALETTE.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCapelladaColor(c.id)}
                      className={`group relative flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all ${
                        capelladaColor === c.id ? 'bg-[#EFEFE8] ring-2 ring-[#f58da6] ring-offset-2 ring-offset-[#FAF9F5]' : 'hover:bg-[#EFEFE8]/70'
                      }`}
                      title={c.description}
                    >
                      <span
                        className="w-7 h-7 rounded-full border border-[#1A2822]/15 shadow-inner flex items-center justify-center transition-transform group-hover:scale-105"
                        style={{ backgroundColor: c.hex }}
                      >
                        {capelladaColor === c.id && (
                          <Check className={`w-3.5 h-3.5 ${c.id === 'seda' ? 'text-[#1A2822]' : 'text-white'}`} />
                        )}
                      </span>
                      <span className="text-[10px] text-[#51615A] truncate max-w-[50px] text-center">
                        {c.name.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector 2: Talón (Heel) */}
              <div className="space-y-3 pt-4 border-t border-[#E6E3D8]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1A2822] uppercase tracking-wider">
                    B. Talón (Refuerzo posterior)
                  </span>
                  <span className="text-[#4A6B5D] font-medium">
                    {COLOR_PALETTE.find(c => c.id === talonColor)?.name}
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                  {COLOR_PALETTE.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setTalonColor(c.id)}
                      className={`group relative flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all ${
                        talonColor === c.id ? 'bg-[#EFEFE8] ring-2 ring-[#f58da6] ring-offset-2 ring-offset-[#FAF9F5]' : 'hover:bg-[#EFEFE8]/70'
                      }`}
                      title={c.description}
                    >
                      <span
                        className="w-7 h-7 rounded-full border border-[#1A2822]/15 shadow-inner flex items-center justify-center transition-transform group-hover:scale-105"
                        style={{ backgroundColor: c.hex }}
                      >
                        {talonColor === c.id && (
                          <Check className={`w-3.5 h-3.5 ${c.id === 'seda' ? 'text-[#1A2822]' : 'text-white'}`} />
                        )}
                      </span>
                      <span className="text-[10px] text-[#51615A] truncate max-w-[50px] text-center">
                        {c.name.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector 3: Vivos Elásticos (Elastic Binding / Straps) */}
              <div className="space-y-3 pt-4 border-t border-[#E6E3D8]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1A2822] uppercase tracking-wider">
                    C. Vivos Elásticos (Bandas de Sujeción y Borde)
                  </span>
                  <span className="text-[#4A6B5D] font-medium">
                    {VIVOS_PALETTE.find(v => v.id === vivosColor)?.name}
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
                  {VIVOS_PALETTE.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVivosColor(v.id)}
                      className={`group relative flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all ${
                        vivosColor === v.id ? 'bg-[#EFEFE8] ring-2 ring-[#f58da6] ring-offset-2 ring-offset-[#FAF9F5]' : 'hover:bg-[#EFEFE8]/70'
                      }`}
                      title={v.description}
                    >
                      <span
                        className="w-7 h-7 rounded-full border border-[#1A2822]/15 shadow-inner flex items-center justify-center transition-transform group-hover:scale-105"
                        style={{ backgroundColor: v.hex }}
                      >
                        {vivosColor === v.id && (
                          <Check className={`w-3.5 h-3.5 ${v.id === 'seda' ? 'text-[#1A2822]' : 'text-white'}`} />
                        )}
                      </span>
                      <span className="text-[10px] text-[#51615A] truncate max-w-[50px] text-center">
                        {v.name.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector 4: Suelas (Outsole with grip) */}
              <div className="space-y-3 pt-4 border-t border-[#E6E3D8]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1A2822] uppercase tracking-wider">
                    D. Suelas (Base con Grip Antideslizante)
                  </span>
                  <span className="text-[#4A6B5D] font-medium">
                    {SUELAS_PALETTE.find(s => s.id === suelaColor)?.name}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2.5">
                  {SUELAS_PALETTE.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSuelaColor(s.id)}
                      className={`group relative flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all ${
                        suelaColor === s.id ? 'bg-[#EFEFE8] ring-2 ring-[#f58da6] ring-offset-2 ring-offset-[#FAF9F5]' : 'hover:bg-[#EFEFE8]/70'
                      }`}
                      title={s.description}
                    >
                      <span
                        className="w-7 h-7 rounded-full border border-[#1A2822]/15 shadow-inner flex items-center justify-center transition-transform group-hover:scale-105"
                        style={{ backgroundColor: s.hex }}
                      >
                        {suelaColor === s.id && (
                          <Check className={`w-3.5 h-3.5 ${s.id === 'plateado' || s.id === 'rosa_claro' ? 'text-[#1A2822]' : 'text-white'}`} />
                        )}
                      </span>
                      <span className="text-[10px] text-[#51615A] truncate max-w-[65px] text-center font-medium">
                        {s.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Incremental Carry-On / Travel Add-Ons */}
            <div className="bg-[#FAF9F5] rounded-[32px] p-6 sm:p-8 border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-[#1A2822] tracking-tight">
                    3. Accesorios Pilates & Viajero
                  </h3>
                  <p className="text-xs text-[#51615A]">
                    Seleccioná los complementos enrollables y de viaje para completar tu kit de bienestar.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#6B7A73]">
                  {selectedAddons.length} de {TRAVEL_ADDONS.length} seleccionados
                </span>
              </div>

              {/* Addons Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {TRAVEL_ADDONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-start gap-3.5 p-4 rounded-[24px] border cursor-pointer select-none transition-all ${
                        isChecked
                          ? 'border-[#4A6B5D] bg-[#DCE8E2]/45 shadow-xs'
                          : 'border-[#DFDDD3] hover:border-[#8FA89C] bg-[#EFEFE8]/60'
                      }`}
                    >
                      {/* Checkbox */}
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleAddon(addon.id)}
                        className="sr-only"
                      />
                      <div
                        className={`w-5 h-5 mt-0.5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked ? 'bg-[#1A2822] border-[#1A2822] text-[#EFEFE8]' : 'border-[#B8C7BF] bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                      </div>

                      {/* Content */}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#1A2822] flex items-center gap-1.5">
                            {ICON_MAP[addon.iconName]}
                            {addon.name}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#51615A] leading-relaxed">
                          {addon.description}
                        </p>
                        <span className="text-xs font-semibold text-[#1A2822] tabular-nums block pt-1">
                          +{formatCurrency(addon.price)}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
