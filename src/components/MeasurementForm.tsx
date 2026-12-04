import React, { useState, useEffect, useCallback } from 'react';
import { FootMeasurements } from '../types';
import { getSizingRecommendation } from '../utils/orderCalculator';
import { Ruler, Sparkles, Check, HelpCircle, ArrowRight, Info, X, AlertTriangle, PlayCircle } from 'lucide-react';
import { InteractiveFittingGuide } from './InteractiveFittingGuide';
import { VideoTutorialModal } from './VideoTutorialModal';
import { validateAllMeasurements } from '../utils/measurementValidation';

interface MeasurementFormProps {
  measurements: FootMeasurements;
  setMeasurements: React.Dispatch<React.SetStateAction<FootMeasurements>>;
  onProceedToSummary: () => void;
}

export const MeasurementForm: React.FC<MeasurementFormProps> = ({
  measurements,
  setMeasurements,
  onProceedToSummary,
}) => {
  const [activeGuideStep, setActiveGuideStep] = useState<number>(1);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState<boolean>(false);
  const [isVideoTutorialOpen, setIsVideoTutorialOpen] = useState<boolean>(false);

  const handleCloseVideoTutorial = useCallback(() => {
    setIsVideoTutorialOpen(false);
  }, []);

  const handleFocusStepFromVideo = useCallback((stepId: number) => {
    setActiveGuideStep(stepId);
  }, []);

  // Accessible Escape listener and background scroll lock for Guía Cenicient@ modal
  useEffect(() => {
    if (!isGuideModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsGuideModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isGuideModalOpen]);

  const recommendation = getSizingRecommendation(
    measurements.lengthCm,
    measurements.widthCm,
    measurements.instepCm
  );
  const validation = validateAllMeasurements(measurements);

  const handleLengthChange = (val: string) => {
    const num = parseFloat(val);
    setMeasurements((prev) => ({
      ...prev,
      lengthCm: isNaN(num) ? null : num,
    }));
  };

  const handleWidthChange = (val: string) => {
    const num = parseFloat(val);
    setMeasurements((prev) => ({
      ...prev,
      widthCm: isNaN(num) ? null : num,
    }));
  };

  const handleInstepChange = (val: string) => {
    const num = parseFloat(val);
    setMeasurements((prev) => ({
      ...prev,
      instepCm: isNaN(num) ? null : num,
    }));
  };

  const toggleCustomFit = () => {
    setMeasurements((prev) => ({
      ...prev,
      isCustomFitSelected: !prev.isCustomFitSelected,
    }));
  };

  return (
    <section className="py-20 bg-[#EFEFE8] border-b border-[#DFDDD3] scroll-mt-24" id="calce-3d">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="text-xs uppercase tracking-widest text-[#4A6B5D] font-semibold">
            Cero Devoluciones · Ajuste Anatómico Real
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-[#1A2822] font-display">
            Cómo enviar tus medidas
          </h2>
          <p className="text-sm text-[#51615A] leading-relaxed">
            Cada pie es un universo. Diseñamos tu par pensando en vos. Y en todas las personas que no les cabe el zapatito de Cenicient@
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: 3D Inputs & Live Diagnosis */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="bg-[#FAF9F5] rounded-[32px] p-6 sm:p-8 border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] space-y-6">
              
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6E3D8]">
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-[#4A6B5D]" />
                  <span className="text-sm font-semibold text-[#1A2822]">Tus Medidas</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsVideoTutorialOpen(true)}
                    className="text-xs text-[#1A2822] bg-[#f58da6] hover:bg-[#ed5e83] flex items-center gap-1.5 font-bold px-4 py-2 rounded-full transition-colors shadow-xs"
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-[#1A2822]" />
                    <span>Video Tutorial</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsGuideModalOpen(true)}
                    className="text-xs text-[#1A2822] hover:bg-[#BCD6CB] flex items-center gap-1.5 font-semibold bg-[#DCE8E2] px-4 py-2 rounded-full transition-colors border border-[#BCD6CB]"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#4A6B5D]" />
                    <span>Guía Cenicient@</span>
                  </button>
                </div>
              </div>

              {/* 3 Dimension Inputs with OnFocus Step Syncing & Real-Time Ergonomic Validation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* 1. Largo del pie */}
                <div 
                  className={`space-y-2 p-4 rounded-[24px] border transition-all ${
                    validation.lengthCm.isUnusual
                      ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-400/35 shadow-xs'
                      : activeGuideStep === 1
                      ? 'bg-white border-[#4A6B5D] ring-2 ring-[#8FA89C]/30 shadow-xs'
                      : 'bg-[#EFEFE8]/70 border-[#DFDDD3] hover:bg-[#EFEFE8]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <label htmlFor="foot-length" className="block text-xs font-semibold text-[#1A2822]">
                      1. Largo del Pie
                    </label>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                        validation.lengthCm.isUnusual
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-[#DCE8E2] text-[#1A2822]'
                      }`}
                    >
                      Paso 1
                    </span>
                  </div>
                  <p className="text-[11px] text-[#51615A] leading-tight">
                    Desde talón hasta dedo más largo
                  </p>
                  <div className="relative mt-2">
                    <input
                      id="foot-length"
                      type="number"
                      step="0.1"
                      min="18"
                      max="33"
                      placeholder="Ej: 24.5"
                      value={measurements.lengthCm !== null ? measurements.lengthCm : ''}
                      onFocus={() => setActiveGuideStep(1)}
                      onChange={(e) => handleLengthChange(e.target.value)}
                      aria-describedby={validation.lengthCm.isUnusual ? 'foot-length-warning' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-2xl border text-sm font-semibold text-[#1A2822] focus:outline-none focus:ring-2 tabular-nums transition-colors ${
                        validation.lengthCm.isUnusual
                          ? 'bg-amber-50/50 border-amber-500 focus:ring-amber-500'
                          : 'bg-white border-[#D4D1C5] focus:ring-[#8FA89C]'
                      }`}
                    />
                    <span className="absolute right-3.5 top-2.5 text-xs text-[#6B7A73] font-mono">cm</span>
                  </div>
                  {validation.lengthCm.isUnusual && validation.lengthCm.message && (
                    <div
                      id="foot-length-warning"
                      role="status"
                      className="flex items-start gap-1.5 rounded-xl bg-amber-100/80 border border-amber-300 px-2.5 py-2 text-[11px] font-medium text-amber-900 leading-snug"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{validation.lengthCm.message}</span>
                    </div>
                  )}
                </div>

                {/* 2. Ancho máximo */}
                <div 
                  className={`space-y-2 p-4 rounded-[24px] border transition-all ${
                    validation.widthCm.isUnusual
                      ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-400/35 shadow-xs'
                      : activeGuideStep === 2
                      ? 'bg-white border-[#4A6B5D] ring-2 ring-[#8FA89C]/30 shadow-xs'
                      : 'bg-[#EFEFE8]/70 border-[#DFDDD3] hover:bg-[#EFEFE8]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <label htmlFor="foot-width" className="block text-xs font-semibold text-[#1A2822]">
                      2. Ancho Máximo
                    </label>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                        validation.widthCm.isUnusual
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-[#DCE8E2] text-[#1A2822]'
                      }`}
                    >
                      Paso 2
                    </span>
                  </div>
                  <p className="text-[11px] text-[#51615A] leading-tight">
                    A la altura de los metatarsos
                  </p>
                  <div className="relative mt-2">
                    <input
                      id="foot-width"
                      type="number"
                      step="0.1"
                      min="6"
                      max="16"
                      placeholder="Ej: 9.2"
                      value={measurements.widthCm !== null ? measurements.widthCm : ''}
                      onFocus={() => setActiveGuideStep(2)}
                      onChange={(e) => handleWidthChange(e.target.value)}
                      aria-describedby={validation.widthCm.isUnusual ? 'foot-width-warning' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-2xl border text-sm font-semibold text-[#1A2822] focus:outline-none focus:ring-2 tabular-nums transition-colors ${
                        validation.widthCm.isUnusual
                          ? 'bg-amber-50/50 border-amber-500 focus:ring-amber-500'
                          : 'bg-white border-[#D4D1C5] focus:ring-[#8FA89C]'
                      }`}
                    />
                    <span className="absolute right-3.5 top-2.5 text-xs text-[#6B7A73] font-mono">cm</span>
                  </div>
                  {validation.widthCm.isUnusual && validation.widthCm.message && (
                    <div
                      id="foot-width-warning"
                      role="status"
                      className="flex items-start gap-1.5 rounded-xl bg-amber-100/80 border border-amber-300 px-2.5 py-2 text-[11px] font-medium text-amber-900 leading-snug"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{validation.widthCm.message}</span>
                    </div>
                  )}
                </div>

                {/* 3. Ancho del empeine */}
                <div 
                  className={`space-y-2 p-4 rounded-[24px] border transition-all ${
                    validation.instepCm.isUnusual
                      ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-400/35 shadow-xs'
                      : activeGuideStep === 3
                      ? 'bg-white border-[#4A6B5D] ring-2 ring-[#8FA89C]/30 shadow-xs'
                      : 'bg-[#EFEFE8]/70 border-[#DFDDD3] hover:bg-[#EFEFE8]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <label htmlFor="foot-instep" className="block text-xs font-semibold text-[#1A2822]">
                      3. Empeine
                    </label>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                        validation.instepCm.isUnusual
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-[#DCE8E2] text-[#1A2822]'
                      }`}
                    >
                      Paso 3
                    </span>
                  </div>
                  <p className="text-[11px] text-[#51615A] leading-tight">
                    Contorno o ancho sobre el puente
                  </p>
                  <div className="relative mt-2">
                    <input
                      id="foot-instep"
                      type="number"
                      step="0.1"
                      min="14"
                      max="32"
                      placeholder="Ej: 22.0"
                      value={measurements.instepCm !== null ? measurements.instepCm : ''}
                      onFocus={() => setActiveGuideStep(3)}
                      onChange={(e) => handleInstepChange(e.target.value)}
                      aria-describedby={validation.instepCm.isUnusual ? 'foot-instep-warning' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-2xl border text-sm font-semibold text-[#1A2822] focus:outline-none focus:ring-2 tabular-nums transition-colors ${
                        validation.instepCm.isUnusual
                          ? 'bg-amber-50/50 border-amber-500 focus:ring-amber-500'
                          : 'bg-white border-[#D4D1C5] focus:ring-[#8FA89C]'
                      }`}
                    />
                    <span className="absolute right-3.5 top-2.5 text-xs text-[#6B7A73] font-mono">cm</span>
                  </div>
                  {validation.instepCm.isUnusual && validation.instepCm.message && (
                    <div
                      id="foot-instep-warning"
                      role="status"
                      className="flex items-start gap-1.5 rounded-xl bg-amber-100/80 border border-amber-300 px-2.5 py-2 text-[11px] font-medium text-amber-900 leading-snug"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{validation.instepCm.message}</span>
                    </div>
                  )}
                </div>

              </div>

              {/* Quick Fill Preset Buttons for fast user evaluation */}
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-[#51615A]">
                <span>¿Medidas frecuentes de prueba?</span>
                <button
                  type="button"
                  onClick={() => setMeasurements({ lengthCm: 23.0, widthCm: 8.8, instepCm: 21.0, isCustomFitSelected: false })}
                  className="px-3 py-1.5 rounded-full bg-[#EFEFE8] border border-[#DFDDD3] text-[#1A2822] hover:bg-[#DCE8E2] transition-colors"
                >
                  Talle 36 (23.0cm)
                </button>
                <button
                  type="button"
                  onClick={() => setMeasurements({ lengthCm: 24.5, widthCm: 9.3, instepCm: 22.5, isCustomFitSelected: false })}
                  className="px-3 py-1.5 rounded-full bg-[#EFEFE8] border border-[#DFDDD3] text-[#1A2822] hover:bg-[#DCE8E2] transition-colors"
                >
                  Talle 38 (24.5cm)
                </button>
                <button
                  type="button"
                  onClick={() => setMeasurements({ lengthCm: 26.0, widthCm: 10.2, instepCm: 24.0, isCustomFitSelected: false })}
                  className="px-3 py-1.5 rounded-full bg-[#EFEFE8] border border-[#DFDDD3] text-[#1A2822] hover:bg-[#DCE8E2] transition-colors"
                >
                  Talle 40 (26.0cm)
                </button>
              </div>

              {/* Bespoke / Custom Fit Toggle */}
              <div className="pt-4 border-t border-[#E6E3D8]">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={!!measurements.isCustomFitSelected}
                    onChange={toggleCustomFit}
                    className="w-4 h-4 rounded-md border-[#B8C7BF] text-[#1A2822] focus:ring-[#4A6B5D]"
                  />
                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold text-[#1A2822] block">
                      Solicitar Calce a Medida Especial (Sin Costo Extra)
                    </span>
                    <span className="text-[11px] text-[#51615A] block">
                      Si tenés juanetes, pie plano, o calce difícil, nuestro taller adaptará el patrón a tus medidas exactas.
                    </span>
                  </div>
                </label>
              </div>

            </div>

            {/* Live Diagnosis & Size Recommendation Card */}
            <div className="bg-[#FAF9F5] rounded-[32px] p-6 sm:p-8 border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-[#4A6B5D] font-semibold">
                  Diagnóstico en Tiempo Real
                </span>
                <span className="text-xs font-mono text-[#6B7A73]">Algoritmo Anatómico</span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-light font-display text-[#1A2822]">
                  {recommendation.suggestedSize}
                </span>
                <span className="text-xs text-[#51615A]">
                  ({recommendation.footLengthRange})
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#4E5E57] leading-relaxed bg-[#EFEFE8] p-4 rounded-2xl border border-[#DFDDD3]">
                {recommendation.note}
              </p>

              <div className="pt-2">
                <button
                  onClick={onProceedToSummary}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-7 rounded-full bg-[#1A2822] text-[#EFEFE8] text-xs font-semibold uppercase tracking-wider hover:bg-[#2A3E35] transition-colors shadow-sm"
                >
                  <span>Continuar al Resumen & WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Visual Guide (InteractiveFittingGuide: Carrusel / Acordeón + Cenicient@) */}
          <div className="lg:col-span-5 space-y-6">
            <InteractiveFittingGuide
              selectedStep={activeGuideStep}
              onSelectStep={(step) => setActiveGuideStep(step)}
              defaultMode="carousel"
            />
          </div>

        </div>

      </div>

      {/* Modal Accesible: Guía Cenicient@ con salida garantizada en cualquier definición */}
      {isGuideModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2822]/70 backdrop-blur-xs p-2 sm:p-4 md:p-6 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsGuideModalOpen(false);
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Guía Cenicient@ de Calce Anatómico"
        >
          <div 
            className="relative w-full max-w-2xl bg-[#FAF9F5] rounded-[28px] sm:rounded-[36px] shadow-2xl border border-[#DFDDD3] overflow-hidden my-auto flex flex-col max-h-[92dvh] animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Sticky con botón de salida accesible de alto contraste siempre visible */}
            <div className="sticky top-0 z-30 bg-[#1A2822] text-[#EFEFE8] px-4 sm:px-6 py-3 sm:py-3.5 border-b border-[#2C3F36] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="p-1.5 rounded-full bg-[#EA856E]/20 text-[#EA856E] shrink-0">
                  <Sparkles className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#EFEFE8] truncate font-display">
                  Guía Cenicient@ · Calce Anatómico
                </span>
              </div>

              {/* Botón de salida superior visible en todo momento */}
              <button
                type="button"
                onClick={() => setIsGuideModalOpen(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 text-[#EFEFE8] text-xs font-semibold transition-all border border-white/20 shrink-0 shadow-xs"
                aria-label="Cerrar Guía Cenicienta y volver al formulario"
              >
                <X className="w-4 h-4" />
                <span>Cerrar</span>
              </button>
            </div>

            {/* Contenedor scrolleable interno para cualquier resolución de pantalla */}
            <div className="overflow-y-auto flex-1 overscroll-contain">
              <InteractiveFittingGuide
                selectedStep={activeGuideStep}
                onSelectStep={(step) => setActiveGuideStep(step)}
                defaultMode="carousel"
                onClose={() => setIsGuideModalOpen(false)}
              />
            </div>

            {/* Footer Sticky de salida accesible desde cualquier device */}
            <div className="sticky bottom-0 z-30 bg-[#FAF9F5]/95 backdrop-blur-md px-4 sm:px-6 py-3 border-t border-[#DFDDD3] flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0 shadow-lg">
              <span className="text-[11px] text-[#51615A] hidden sm:inline-block">
                Presioná <kbd className="px-1.5 py-0.5 rounded bg-[#EFEFE8] border border-[#D4D1C5] text-[10px] font-mono">ESC</kbd> o hacé clic afuera para cerrar
              </span>
              <button
                type="button"
                onClick={() => setIsGuideModalOpen(false)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 py-2.5 px-6 rounded-full bg-[#f58da6] hover:bg-[#ed5e83] text-[#1A2822] text-xs font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95"
              >
                <Check className="w-4 h-4 text-[#1A2822]" />
                <span>Listo, volver a cargar medidas</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal Accesible: Video Tutorial con Cinta Métrica */}
      <VideoTutorialModal
        isOpen={isVideoTutorialOpen}
        onClose={handleCloseVideoTutorial}
        onFocusStep={handleFocusStepFromVideo}
      />
    </section>
  );
};
