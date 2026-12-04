import React, { useState, useEffect } from 'react';
import { 
  Ruler, 
  Sparkles, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  ChevronDown, 
  ChevronUp,
  Sliders, 
  Layers, 
  Footprints, 
  ShieldCheck, 
  HelpCircle,
  ArrowRight,
  Info,
  X
} from 'lucide-react';

export interface InteractiveFittingGuideProps {
  selectedStep?: number;
  onSelectStep?: (step: number) => void;
  defaultMode?: 'carousel' | 'accordion';
  compact?: boolean;
  onClose?: () => void;
}

interface StepItem {
  id: number;
  title: string;
  tagline: string;
  badge: string;
  targetMetric: string;
  cinderellaStory: string;
  practicalSteps: string[];
  goldenRule: string;
  rookieMistake: string;
  accentColor: string;
}

export const FITTING_STEPS: StepItem[] = [
  {
    id: 1,
    title: '1. Largo del Pie: Talón pegado al zócalo o pared',
    tagline: 'Cenicient@ no se dobló los dedos (y vos tampoco vas a doblarlos)',
    badge: 'Paso 1 · Largo',
    targetMetric: 'Talón ➔ Dedo más prominente (cm)',
    cinderellaStory:
      'El príncipe del cuento recorría el reino con un zapato de cristal inflexible esperando que los pies se amoldaran a la fuerza. En Viva Corazón respetamos tus medidas. Si tu segundo dedo es más largo que el pulgar (¡Felicitaciones! Tenés el célebre "pie griego"), entonces medí hasta la punta de ese. ¡Cada milímetro cuenta para que sientas comodidad al usarlas!',
    practicalSteps: [
      '1. Colocá una hoja de papel en el piso haciendo tope exacto con una pared o zócalo recto.',
      '2. Parate descalz@ con el talón bien apoyado contra la pared (firme, sin despegar).',
      '3. Con un lápiz sostenido a 90° (¡cero trampa inclinándolo hacia adentro!), marcá el dedo que llegue más lejos.',
      '4. Medí con regla rígida desde el borde del papel hasta la marca.',
    ],
    goldenRule: 'Regla de oro: Medí siempre con tu peso corporal apoyado. En el aire el pie se acorta entre 2 y 4 mm. Podés usar el largo de tu plantilla de zapatilla como referencia.',
    rookieMistake: 'Pifia de principiante: Inclinar el lápiz debajo de la uña. Te "roba" medio centímetro y después te aprieta en la clase.',
    accentColor: '#E11D48',
  },
  {
    id: 2,
    title: '2. Ancho Máximo: Zona de metatarsos',
    tagline: 'Sin complejos de hermanastra con hormas imposibles',
    badge: 'Paso 2 · Ancho',
    targetMetric: 'Vértice del juanete ➔ Dedo pequeño (cm)',
    cinderellaStory:
      'Las hermanastras se desesperaban por encajar un pie ancho en una horma diminuta. En Viva Corazón amamos los pies reales: con o sin juanete, diseñamos el calzado fit para que la capellada abrace con suavidad. Pisá con ganas, encontrá los dos puntos óseos más salientes y dejanos a nosotros diseñar tu calce perfecto.',
    practicalSteps: [
      '1. Apoyá el pie plano sobre la hoja distribuyendo tu peso normal de pie.',
      '2. Palpá con la mano los dos puntos óseos más anchos de tu antepié: la base del dedo gordo y la base del dedo chiquito.',
      '3. Hacé dos marcas verticales en los laterales externos de esos dos puntos.',
      '4. Medí la distancia horizontal recta entre ambas marcas.',
    ],
    goldenRule: 'Regla de oro: No metas los bordes hacia adentro. La capellada cede de forma controlada pero necesita su ancho base.',
    rookieMistake: 'Pifia de principiante: Medir sentad@. Al no cargar peso, el pie parece 1 cm más angosto de lo real.',
    accentColor: '#0284C7',
  },
  {
    id: 3,
    title: '3. Empeine: El puente anatómico',
    tagline: 'Pie de danza clásica sin asfixia elástica',
    badge: 'Paso 3 · Arco de capellada',
    targetMetric: 'Contorno sobre el punto más alto del arco (cm)',
    cinderellaStory:
      '¿Empeine alto? ¡Felicitaciones! Tenés un arco digno de danza clásica. La mala noticia: las medias comunes ajustan de más. Con este contorno, calibramos la tensión del vivo elástico para que brinde ajuste firme sin apretar.',
    practicalSteps: [
      '1. Tomá una cinta métrica flexible de costura (o una tira de papel/hilo que luego apoyes sobre una regla).',
      '2. Rodeá el pie en el punto más alto del empeine hasta la base de la planta.',
      '3. Anotá la medida exacta con la cinta en contacto suave con la piel.',
    ],
    goldenRule: 'Regla de oro: La cinta métrica debe acompañar la curva sin apretar.',
    rookieMistake: 'Pifia de principiante: Ceñir la cinta como si fuera un corset victoriano. Queremos tu contorno en relax.',
    accentColor: '#7C3AED',
  },
];

export const InteractiveFittingGuide: React.FC<InteractiveFittingGuideProps> = ({
  selectedStep = 1,
  onSelectStep,
  defaultMode = 'carousel',
  compact = false,
  onClose,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(selectedStep);
  const [guideMode, setGuideMode] = useState<'carousel' | 'accordion'>(defaultMode);
  const [openAccordions, setOpenAccordions] = useState<Record<number, boolean>>({
    [selectedStep]: true,
  });

  // Sync external step change (e.g. from input focus in MeasurementForm)
  useEffect(() => {
    if (selectedStep && selectedStep >= 1 && selectedStep <= 3) {
      setCurrentStep(selectedStep);
      setOpenAccordions((prev) => ({ ...prev, [selectedStep]: true }));
    }
  }, [selectedStep]);

  const handleSelectStep = (stepId: number) => {
    setCurrentStep(stepId);
    setOpenAccordions((prev) => ({
      ...prev,
      [stepId]: true,
    }));
    if (onSelectStep) {
      onSelectStep(stepId);
    }
  };

  const handleNextStep = () => {
    const next = currentStep === 3 ? 1 : currentStep + 1;
    handleSelectStep(next);
  };

  const handlePrevStep = () => {
    const prev = currentStep === 1 ? 3 : currentStep - 1;
    handleSelectStep(prev);
  };

  const toggleAccordionItem = (stepId: number) => {
    setOpenAccordions((prev) => {
      const willOpen = !prev[stepId];
      if (willOpen) {
        handleSelectStep(stepId);
      }
      return {
        ...prev,
        [stepId]: willOpen,
      };
    });
  };

  const activeStepData = FITTING_STEPS[currentStep - 1];

  // SVG Minimalist Illustrations customized per step
  const renderMinimalistIllustration = (stepId: number) => {
    switch (stepId) {
      case 1:
        // Largo del Pie: Talón contra pared, regla en piso y lápiz 90°
        return (
          <div className="relative w-full h-48 sm:h-56 bg-[#1A2822] rounded-[24px] border border-[#2C3F36] p-4 flex flex-col justify-between overflow-hidden shadow-inner select-none">
            {/* Blueprint Grid Background */}
            <div 
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
                backgroundSize: '16px 16px'
              }}
            />

            {/* Top Badges */}
            <div className="relative z-10 flex items-center justify-between text-[11px]">
              <span className="font-mono text-neutral-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                VISTA SUPERIOR · EJE LONGITUDINAL
              </span>
              <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-mono text-[10px] border border-rose-500/30">
                Paso 1: Largo
              </span>
            </div>

            {/* SVG Blueprint Canvas */}
            <div className="relative z-10 flex-1 flex items-center justify-center py-1">
              <svg viewBox="0 0 340 130" className="w-full max-w-xs h-full" fill="none">
                {/* Wall Base / Zócalo */}
                <rect x="25" y="15" width="8" height="100" rx="2" fill="#E2E8F0" opacity="0.9" />
                <line x1="29" y1="10" x2="29" y2="120" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="14" y="68" fill="#94A3B8" fontSize="8" fontFamily="monospace" transform="rotate(-90 14,68)">
                  PARED (0 CM)
                </text>

                {/* Paper sheet */}
                <rect x="33" y="25" width="250" height="80" rx="3" fill="#1E293B" stroke="#334155" strokeWidth="1" />

                {/* Foot Silhouette touching wall firmly */}
                <path
                  d="M 33 65 
                     C 33 50, 48 44, 75 44 
                     C 105 44, 125 50, 155 49 
                     C 185 48, 205 40, 230 40 
                     C 245 40, 256 46, 258 55 
                     C 259 60, 255 68, 245 74 
                     C 230 82, 195 82, 160 78 
                     C 130 74, 100 84, 75 84 
                     C 48 84, 33 78, 33 65 Z"
                  fill="#F8FAFC"
                  fillOpacity="0.12"
                  stroke="#F1F5F9"
                  strokeWidth="1.8"
                />

                {/* Greek toe highlight (second toe or big toe) */}
                <circle cx="258" cy="55" r="4" fill="#F43F5E" />
                <line x1="258" y1="20" x2="258" y2="108" stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="2 2" />
                <text x="264" y="32" fill="#FDA4AF" fontSize="7.5" fontFamily="monospace">
                  TOPE DEDO MÁS LARGO
                </text>

                {/* Pencil at 90 degrees */}
                <g transform="translate(258, 22)">
                  <line x1="0" y1="-12" x2="0" y2="0" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
                  <polygon points="-2.5,-12 2.5,-12 0,-18" fill="#FBBF24" />
                  <text x="6" y="-8" fill="#FCD34D" fontSize="6.5" fontFamily="monospace">90°</text>
                </g>

                {/* Measurement ruler arrow */}
                <line x1="33" y1="104" x2="258" y2="104" stroke="#38BDF8" strokeWidth="2" markerEnd="url(#arrow)" />
                <circle cx="33" cy="104" r="2.5" fill="#38BDF8" />
                <circle cx="258" cy="104" r="2.5" fill="#38BDF8" />
                <text x="130" y="118" fill="#7DD3FC" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  LARGO TOTAL (CM)
                </text>
              </svg>
            </div>

            {/* Bottom Insight Footer */}
            <div className="relative z-10 flex items-center justify-between text-[10px] text-[#B8C7BF] font-mono border-t border-[#2C3F36] pt-1.5">
              <span>TALÓN APOYADO FIRME</span>
              <span className="text-rose-400 font-semibold">CERO TRUCHADA CON EL LÁPIZ</span>
            </div>
          </div>
        );

      case 2:
        // Ancho Máximo: Metatarsos con peso apoyado
        return (
          <div className="relative w-full h-48 sm:h-56 bg-[#1A2822] rounded-[24px] border border-[#2C3F36] p-4 flex flex-col justify-between overflow-hidden shadow-inner select-none">
            <div 
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
                backgroundSize: '16px 16px'
              }}
            />

            <div className="relative z-10 flex items-center justify-between text-[11px]">
              <span className="font-mono text-neutral-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                PLANO TRANSVERSAL · ANTEPIÉ EN CARGA
              </span>
              <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-mono text-[10px] border border-sky-500/30">
                Paso 2: Ancho
              </span>
            </div>

            <div className="relative z-10 flex-1 flex items-center justify-center py-1">
              <svg viewBox="0 0 340 130" className="w-full max-w-xs h-full" fill="none">
                {/* Foot Outline */}
                <path
                  d="M 50 65 
                     C 50 48, 70 45, 110 46 
                     C 150 46, 180 34, 215 32 
                     C 240 30, 255 42, 256 55 
                     C 257 68, 240 88, 210 92 
                     C 175 94, 135 84, 100 84 
                     C 70 84, 50 78, 50 65 Z"
                  fill="#F8FAFC"
                  fillOpacity="0.12"
                  stroke="#F1F5F9"
                  strokeWidth="1.8"
                />

                {/* Metatarsal bone nodes */}
                {/* 1st Metatarsal (bunion zone) */}
                <circle cx="215" cy="32" r="5" fill="#0284C7" stroke="#38BDF8" strokeWidth="2" />
                <line x1="215" y1="12" x2="215" y2="30" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 2" />
                <text x="215" y="10" fill="#7DD3FC" fontSize="7" fontFamily="monospace" textAnchor="middle">
                  1° METATARSO (JUANETE)
                </text>

                {/* 5th Metatarsal (little toe base) */}
                <circle cx="210" cy="92" r="5" fill="#0284C7" stroke="#38BDF8" strokeWidth="2" />
                <line x1="210" y1="94" x2="210" y2="114" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 2" />
                <text x="210" y="122" fill="#7DD3FC" fontSize="7" fontFamily="monospace" textAnchor="middle">
                  5° METATARSO (DEDO CHICO)
                </text>

                {/* Width caliper measurement line */}
                <line x1="215" y1="35" x2="210" y2="89" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="4 2" />
                <rect x="222" y="55" width="75" height="18" rx="4" fill="#0F172A" stroke="#FBBF24" strokeWidth="1" />
                <text x="226" y="67" fill="#FDE047" fontSize="8" fontFamily="monospace" fontWeight="bold">
                  ANCHO MÁXIMO
                </text>

                {/* Downward weight arrows showing body load */}
                <g opacity="0.6">
                  <path d="M 130 55 L 130 70 M 126 66 L 130 70 L 134 66" stroke="#94A3B8" strokeWidth="1.5" />
                  <path d="M 150 55 L 150 70 M 146 66 L 150 70 L 154 66" stroke="#94A3B8" strokeWidth="1.5" />
                  <text x="140" y="48" fill="#94A3B8" fontSize="6.5" fontFamily="monospace" textAnchor="middle">
                    PESO REAL (CARGA)
                  </text>
                </g>
              </svg>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[10px] text-[#B8C7BF] font-mono border-t border-[#2C3F36] pt-1.5">
              <span>PISADA CON TODO EL PESO</span>
              <span className="text-sky-400 font-semibold">+2 A 4 MM DE EXPANSIÓN REAL</span>
            </div>
          </div>
        );

      case 3:
        // Empeine: Cinta flexible alrededor del arco
        return (
          <div className="relative w-full h-48 sm:h-56 bg-[#1A2822] rounded-[24px] border border-[#2C3F36] p-4 flex flex-col justify-between overflow-hidden shadow-inner select-none">
            <div 
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
                backgroundSize: '16px 16px'
              }}
            />

            <div className="relative z-10 flex items-center justify-between text-[11px]">
              <span className="font-mono text-neutral-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                VISTA LATERAL / ARCO · CONTORNO DORSAL
              </span>
              <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono text-[10px] border border-purple-500/30">
                Paso 3: Empeine
              </span>
            </div>

            <div className="relative z-10 flex-1 flex items-center justify-center py-1">
              <svg viewBox="0 0 340 130" className="w-full max-w-xs h-full" fill="none">
                {/* Lateral Profile of Foot */}
                <path
                  d="M 45 35 
                     C 55 55, 60 75, 55 95 
                     C 55 105, 80 105, 110 105 
                     C 135 105, 160 95, 185 95 
                     C 210 95, 230 105, 260 105 
                     C 275 105, 280 98, 275 92 
                     C 265 82, 230 75, 180 50 
                     C 140 32, 105 25, 80 20 
                     L 68 20 Z"
                  fill="#F8FAFC"
                  fillOpacity="0.12"
                  stroke="#F1F5F9"
                  strokeWidth="1.8"
                />

                {/* Tailor tape wrapped around instep arch */}
                <ellipse cx="165" cy="65" rx="20" ry="38" transform="rotate(-25 165 65)" stroke="#A855F7" strokeWidth="3" fill="#A855F7" fillOpacity="0.15" />
                <path
                  d="M 152 35 C 165 45, 178 70, 172 98"
                  stroke="#F472B6"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />

                {/* Tape Measure notches */}
                <g stroke="#C084FC" strokeWidth="1.2">
                  <line x1="150" y1="38" x2="155" y2="39" />
                  <line x1="156" y1="46" x2="161" y2="48" />
                  <line x1="162" y1="56" x2="167" y2="59" />
                  <line x1="168" y1="68" x2="173" y2="72" />
                  <line x1="171" y1="80" x2="176" y2="84" />
                </g>

                {/* Callout Tag */}
                <rect x="195" y="45" width="115" height="24" rx="5" fill="#0F172A" stroke="#A855F7" strokeWidth="1.2" />
                <text x="202" y="57" fill="#E9D5FF" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                  CINTA DE COSTURA
                </text>
                <text x="202" y="65" fill="#D8B4FE" fontSize="6.5" fontFamily="monospace">
                  CONTORNO SUAVE AL RAS
                </text>
              </svg>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[10px] text-[#B8C7BF] font-mono border-t border-[#2C3F36] pt-1.5">
              <span>ELÁSTICO CON MEMORIA</span>
              <span className="text-purple-400 font-semibold">CERO TORNIQUETE EN EL EMPEINE</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-[#FAF9F5] rounded-[32px] border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] overflow-hidden flex flex-col">
      {/* Component Header with Cinderella Tone & Mode Switcher */}
      <div className="p-5 sm:p-6 bg-[#1A2822] text-[#EFEFE8] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-full bg-[#EA856E]/20 text-[#EA856E]">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#BCD6CB] font-display">
              Guía de Calce Anatómico Viva Corazón
            </span>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {/* Carrusel vs Acordeón Pill Switcher */}
            <div className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/10">
              <button
                type="button"
                onClick={() => setGuideMode('carousel')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                  guideMode === 'carousel'
                    ? 'bg-[#FAF9F5] text-[#1A2822] shadow-xs'
                    : 'text-[#DCE8E2] hover:text-white'
                }`}
              >
                <Sliders className="w-3 h-3" />
                <span>Carrusel</span>
              </button>
              <button
                type="button"
                onClick={() => setGuideMode('accordion')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                  guideMode === 'accordion'
                    ? 'bg-[#FAF9F5] text-[#1A2822] shadow-xs'
                    : 'text-[#DCE8E2] hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>Acordeón</span>
              </button>
            </div>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 active:bg-white/35 text-white text-xs font-medium transition-all border border-white/20 shadow-xs"
                aria-label="Cerrar guía"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cerrar</span>
              </button>
            )}
          </div>
        </div>

        {/* Witty Storytelling Intro Banner */}
        <div className="bg-white/6 border border-white/10 rounded-2xl p-3.5 space-y-1">
          <p className="text-xs text-[#DCE8E2] leading-relaxed font-serif italic">
            "El mito del zapato de cristal terminó acá: ningún pie merece ser torturado por una horma genérica. 
            Acá no forzamos con calzador ni cortamos talones. Pasás tus 3 medidas y confeccionamos tu calzado al milímetro."
          </p>
        </div>

        {/* Quick Step Buttons */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {FITTING_STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectStep(s.id)}
              className={`py-2 px-2.5 rounded-2xl text-left border transition-all ${
                currentStep === s.id
                  ? 'bg-[#FAF9F5] text-[#1A2822] border-[#FAF9F5] font-semibold shadow-xs'
                  : 'bg-white/6 text-[#DCE8E2] border-white/10 hover:bg-white/12'
              }`}
            >
              <span className="block text-[10px] uppercase tracking-wider opacity-70">
                Paso 0{s.id}
              </span>
              <span className="block text-xs truncate">
                {s.id === 1 ? '1. Largo' : s.id === 2 ? '2. Ancho' : '3. Empeine'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* BODY CONTENT: CAROUSEL MODE */}
      {guideMode === 'carousel' && (
        <div className="p-5 sm:p-6 space-y-5 flex-1 flex flex-col justify-between">
          {/* Step Active Banner */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4A6B5D] font-mono">
                {activeStepData.badge}
              </span>
              <span className="text-xs font-bold text-[#1A2822] bg-[#DCE8E2] px-2.5 py-0.5 rounded-full font-mono">
                Paso {currentStep} de 3
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-light text-[#1A2822] font-display leading-snug">
              {activeStepData.title}
            </h3>
            <p className="text-xs font-medium text-[#51615A] italic">
              «{activeStepData.tagline}»
            </p>
          </div>

          {/* Minimalist SVG Blueprint */}
          {renderMinimalistIllustration(currentStep)}

          {/* Witty Cinderella Story Card */}
          <div className="p-4 rounded-[24px] bg-[#F9EAE5] border border-[#F2CFC5] space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#5E281C] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#C85A42]" />
              <span>Cenicient@ te cuenta:</span>
            </div>
            <p className="text-xs text-[#5E281C] leading-relaxed font-serif">
              {activeStepData.cinderellaStory}
            </p>
          </div>

          {/* Step-by-step practical bullet points */}
          <div className="space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4A6B5D] block">
              Instrucciones prácticas de taller:
            </span>
            <ul className="space-y-2 text-xs text-[#4E5E57]">
              {activeStepData.practicalSteps.map((stepText, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#1A2822] text-[#EFEFE8] font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{stepText}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Workshop Rules (Golden rule + mistake) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-[#EFEFE8] border border-[#DFDDD3] text-[11px] space-y-1">
              <span className="font-semibold text-[#1A2822] flex items-center gap-1">
                <Check className="w-3 h-3 text-[#4A6B5D]" />
                {activeStepData.goldenRule.split(':')[0]}:
              </span>
              <p className="text-[#51615A] leading-snug">
                {activeStepData.goldenRule.split(':')[1]}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#EFEFE8] border border-[#DFDDD3] text-[11px] space-y-1">
              <span className="font-semibold text-[#1A2822] flex items-center gap-1">
                <HelpCircle className="w-3 h-3 text-[#C85A42]" />
                {activeStepData.rookieMistake.split(':')[0]}:
              </span>
              <p className="text-[#51615A] leading-snug">
                {activeStepData.rookieMistake.split(':')[1]}
              </p>
            </div>
          </div>

          {/* Carousel Navigation Footer */}
          <div className="pt-4 border-t border-[#E6E3D8] flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevStep}
              className="px-4 py-2 rounded-full border border-[#D4D1C5] bg-white text-[#1A2822] hover:bg-[#EFEFE8] text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {FITTING_STEPS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectStep(s.id)}
                  aria-label={`Ir al paso ${s.id}`}
                  className={`h-2 rounded-full transition-all ${
                    currentStep === s.id ? 'w-6 bg-[#f58da6]' : 'w-2 bg-[#D4D1C5] hover:bg-[#8FA89C]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNextStep}
              className="px-4 py-2 rounded-full bg-[#1A2822] text-[#EFEFE8] hover:bg-[#2A3E35] text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <span>{currentStep === 3 ? 'Volver al Paso 1' : 'Siguiente'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* BODY CONTENT: ACCORDION MODE */}
      {guideMode === 'accordion' && (
        <div className="p-5 sm:p-6 space-y-4">
          {FITTING_STEPS.map((step) => {
            const isOpen = !!openAccordions[step.id];
            return (
              <div
                key={step.id}
                className={`rounded-[24px] border transition-all overflow-hidden ${
                  isOpen
                    ? 'border-[#4A6B5D]/40 bg-[#EFEFE8]/60 shadow-xs'
                    : 'border-[#DFDDD3] bg-white hover:border-[#8FA89C]'
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  onClick={() => toggleAccordionItem(step.id)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 focus:outline-none"
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#4A6B5D] block">
                      {step.badge}
                    </span>
                    <h4 className="text-sm sm:text-base font-semibold text-[#1A2822]">
                      {step.title}
                    </h4>
                    <span className="text-xs text-[#51615A] block italic">
                      «{step.tagline}»
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block text-[11px] font-mono text-[#51615A] bg-white px-2.5 py-0.5 rounded-full border border-[#DFDDD3]">
                      {step.targetMetric}
                    </span>
                    <div className="p-1.5 rounded-full bg-[#EFEFE8] text-[#1A2822]">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </button>

                {/* Accordion Expandable Content */}
                {isOpen && (
                  <div className="p-4 pt-0 space-y-4 border-t border-[#E6E3D8] bg-[#FAF9F5]">
                    {/* Minimalist illustration */}
                    <div className="pt-3">
                      {renderMinimalistIllustration(step.id)}
                    </div>

                    {/* Cinderella Story */}
                    <div className="p-3.5 rounded-2xl bg-[#F9EAE5] border border-[#F2CFC5] text-xs text-[#5E281C] font-serif leading-relaxed">
                      <strong>Cenicient@:</strong> {step.cinderellaStory}
                    </div>

                    {/* Practical Steps */}
                    <div className="space-y-1.5 text-xs text-[#4E5E57]">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#4A6B5D] block font-mono">
                        Cómo medir:
                      </span>
                      {step.practicalSteps.map((p, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2">
                          <span className="w-3.5 h-3.5 rounded-full bg-[#1A2822] text-[#EFEFE8] font-mono text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                            {pIdx + 1}
                          </span>
                          <span>{p}</span>
                        </div>
                      ))}
                    </div>

                    {/* Golden Rule */}
                    <div className="p-3 rounded-2xl bg-[#EFEFE8] border border-[#DFDDD3] text-[11px] text-[#51615A]">
                      <strong className="text-[#1A2822]">{step.goldenRule.split(':')[0]}:</strong>{' '}
                      {step.goldenRule.split(':')[1]}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Footer Guarantees */}
      <div className="p-4 bg-[#EFEFE8] border-t border-[#DFDDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-[#51615A]">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#4A6B5D]" />
          <span>Garantía de Calce Inmaculado Viva Corazón</span>
        </span>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#1A2822] hover:bg-[#2A3E35] text-[#EFEFE8] font-semibold text-xs tracking-wide uppercase transition-colors shadow-xs active:scale-95"
          >
            <span>Cerrar Guía y Cargar Medidas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <span className="text-[#6B7A73] font-mono">Hecho en Argentina</span>
        )}
      </div>
    </div>
  );
};
