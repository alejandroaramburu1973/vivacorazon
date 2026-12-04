import React, { useState, useEffect } from 'react';
import { Ruler, Sparkles, Check, AlertCircle, Play, Pause, RotateCcw, HelpCircle, Eye, Footprints, ShieldCheck } from 'lucide-react';

interface FootMeasurementGuideProps {
  onSelectStep?: (step: number) => void;
  selectedStep?: number;
}

export const FootMeasurementGuide: React.FC<FootMeasurementGuideProps> = ({
  onSelectStep,
  selectedStep = 1,
}) => {
  const [activeStep, setActiveStep] = useState<number>(selectedStep);
  const [viewMode, setViewMode] = useState<'diagram' | 'animacion'>('diagram');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [animProgress, setAnimProgress] = useState<number>(30);

  // Sync external step if provided
  useEffect(() => {
    if (selectedStep) {
      setActiveStep(selectedStep);
    }
  }, [selectedStep]);

  // Simulated animation playback progress loop when in animacion mode
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (viewMode === 'animacion' && isPlaying) {
      interval = setInterval(() => {
        setAnimProgress((prev) => {
          if (prev >= 100) {
            // Auto advance to next step or loop
            setActiveStep((curr) => (curr % 3) + 1);
            return 0;
          }
          return prev + 2.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [viewMode, isPlaying]);

  const handleStepClick = (step: number) => {
    setActiveStep(step);
    setAnimProgress(0);
    if (onSelectStep) {
      onSelectStep(step);
    }
  };

  const stepsData = [
    {
      id: 1,
      title: '1. Largo del Pie: Talón firme a la pared',
      shortTitle: 'Largo Total',
      target: 'Talón ➔ Dedo más largo (cm)',
      cenicientaJoke: 'Cenicient@ Fitness no se cortó los dedos para entrar en el zapato y vos tampoco vas a doblarlos. Si tu segundo dedo es más largo que el gordo (pie griego), medí hasta ese. ¡Cada milímetro cuenta!',
      instructions: [
        'Pegá una hoja A4 blanca al suelo haciendo tope con un zócalo o pared recta.',
        'Apoyá el pie descalzo con el talón bien en contacto con la pared (sin despegarlo).',
        'Con una lapicera o lápiz bien vertical a 90° (¡cero trampa inclinándolo hacia adentro!), hacé una marca en la punta del dedo que sobresalga más.',
        'Retirá el pie y medí la distancia en línea recta desde el borde de la hoja hasta la marca con una regla rígida.',
      ],
      goldenRule: 'Regla de oro: No midas en el aire. El pie soporta peso corporal y se alarga entre 2 y 4 mm al pisar firme.',
      mistakeToAvoid: 'Error común: Inclinar el lápiz debajo del dedo. Te quita medio centímetro y te deja los dedos apretados en la bailarina.',
    },
    {
      id: 2,
      title: '2. Ancho Máximo: Zona de metatarsos en carga',
      shortTitle: 'Ancho Metatarsos',
      target: 'Distancia entre vértices óseos (cm)',
      cenicientaJoke: 'Las hermanastras intentaban embutir un pie ancho en una horma diminuta. En Viva Corazón amamos los pies reales: con o sin juanete, diseñamos el corte para que la capellada abrace sin estrangular.',
      instructions: [
        'Mantené el pie apoyado sobre la hoja con todo tu peso corporal distribuido uniformemente.',
        'Localizá con los dedos los dos puntos óseos más anchos de tu pie: la base del dedo gordo (juanete) y la base del dedo pequeño.',
        'Hacé dos marcas paralelas en los bordes externos de esos dos puntos prominentes.',
        'Medí con regla la distancia horizontal entre ambas marcas en centímetros.',
      ],
      goldenRule: 'Regla de oro: Si tenés juanetes pronunciados o pie plano, no te preocupes; marcá el ancho real para que adaptemos el patrón.',
      mistakeToAvoid: 'Error común: Medir con el pie en el aire o sentado sin apoyar el peso. El pie sin carga parece 1 cm más angosto de lo que realmente es.',
    },
    {
      id: 3,
      title: '3. Empeine: Circunferencia o puente anatómico',
      shortTitle: 'Empeine / Arco',
      target: 'Contorno sobre el arco superior (cm)',
      cenicientaJoke: '¿Empeine alto? Felicitaciones, tenés pie de bailarina clásica. Pero las medias comunes suelen cortar la circulación como torniquete. Con esta medida calibramos la tensión del elástico para que parezca una caricia.',
      instructions: [
        'Tomá un centímetro de costura flexible (o una tira de papel/hilo que luego estires sobre una regla).',
        'Rodeá el pie pasando por la parte más alta del arco superior (justo en el medio del empeine) hasta la base de la planta.',
        'Anotá la circunferencia completa sin apretar demasiado ni dejarlo suelto.',
        'Si no tenés cinta flexible, medí el ancho del puente visto desde arriba como referencia.',
      ],
      goldenRule: 'Regla de oro: El vivo elástico de Viva Corazón es suave y de memoria elástica, no aprieta ni corta el flujo linfático.',
      mistakeToAvoid: 'Error común: Apretar la cinta métrica como si fuera una faja reductora. Queremos tu contorno natural en reposo.',
    },
  ];

  const current = stepsData[activeStep - 1];

  return (
    <div className="bg-white rounded-3xl border border-neutral-200/90 shadow-sm overflow-hidden transition-all">
      
      {/* Top Banner with Cenicienta humor & Provocative Wellness Voice */}
      <div className="bg-neutral-900 text-white p-6 sm:p-7 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-neutral-800 to-transparent pointer-events-none opacity-40" />
        
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
            <Sparkles className="w-3.5 h-3.5 text-neutral-300" />
            <span>El Mito de Cenicient@ terminó acá</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-light tracking-tight text-white font-display">
            “Queremos que todos los pies encuentren su mejor pisada.”
          </h3>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl leading-relaxed font-normal">
            El calzado fit de Viva Corazón se adapta a tu anatomía real. 
            Seguí estos 3 pasos simples para que tu par calce como una segunda piel.
          </p>
        </div>

        {/* View Mode Toggle: Diagram vs Video Simulado */}
        <div className="mt-5 pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 p-1 bg-neutral-800/80 rounded-xl border border-neutral-700/60">
            <button
              type="button"
              onClick={() => setViewMode('diagram')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                viewMode === 'diagram'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Diagrama Técnico</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('animacion');
                setIsPlaying(true);
              }}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
                viewMode === 'animacion'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>Video / Animación 3 Minutos</span>
            </button>
          </div>

          <span className="text-[11px] text-neutral-400 font-mono">
            Precisión milimétrica · Cero devoluciones
          </span>
        </div>
      </div>

      {/* Interactive Tabs for the 3 Dimensions */}
      <div className="grid grid-cols-3 border-b border-neutral-100 bg-neutral-50/70">
        {stepsData.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => handleStepClick(s.id)}
            className={`py-3.5 px-3 text-center transition-all border-b-2 relative ${
              activeStep === s.id
                ? 'border-neutral-900 bg-white text-neutral-900 font-bold'
                : 'border-transparent text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100/50 font-medium'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
              <span className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center shrink-0 font-bold ${
                activeStep === s.id ? 'bg-neutral-900 text-white' : 'bg-neutral-200 text-neutral-600'
              }`}>
                {s.id}
              </span>
              <span className="text-xs tracking-tight truncate max-w-[140px]">
                {s.shortTitle}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Main Content Area: Diagram & Rigorous Explanations */}
      <div className="p-6 sm:p-8 space-y-8">
        
        {/* Visual Canvas: Technical SVG vs Animated Player */}
        <div className="relative rounded-2xl bg-neutral-50/80 border border-neutral-200/70 p-6 overflow-hidden flex flex-col items-center justify-center min-h-[260px]">
          
          {viewMode === 'diagram' ? (
            <div className="w-full max-w-md mx-auto flex flex-col items-center">
              
              {/* Technical SVG Blueprint */}
              <div className="relative w-full max-w-[280px] h-[220px]">
                <svg
                  viewBox="0 0 300 240"
                  className="w-full h-full drop-shadow-xs transition-all"
                  aria-label="Ilustración anatómica de toma de medidas del pie"
                >
                  {/* Grid background */}
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e5e5" strokeWidth="0.75" />
                    </pattern>
                  </defs>
                  <rect width="300" height="240" fill="url(#grid)" opacity="0.6" rx="16" />

                  {/* Wall Reference on the Left */}
                  <rect x="25" y="20" width="8" height="200" fill="#171717" rx="2" />
                  <text x="29" y="16" fontSize="8" fill="#737373" textAnchor="middle" fontFamily="monospace">
                    PARED / ZÓCALO
                  </text>

                  {/* Foot Silhouette (Top-down ergonomic shape) */}
                  <path
                    d="M 33 120 
                       C 33 90, 48 85, 75 80 
                       C 115 72, 160 62, 205 60 
                       C 235 58, 255 75, 258 100 
                       C 260 115, 252 135, 240 148 
                       C 220 168, 185 175, 140 170 
                       C 100 166, 55 160, 40 145 
                       C 33 138, 33 130, 33 120 Z"
                    fill="#f5f5f5"
                    stroke="#262626"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* Inner Contour Lines (Arco & Empeine) */}
                  <path
                    d="M 105 105 C 130 98, 170 95, 195 105"
                    fill="none"
                    stroke="#a3a3a3"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />

                  {/* Step 1 Visual Highlight: Largo Total (Pared -> Dedo más largo) */}
                  {activeStep === 1 && (
                    <g className="transition-all animate-in fade-in duration-300">
                      {/* Dotted vertical line at longest toe */}
                      <line x1="258" y1="35" x2="258" y2="195" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 4" />
                      {/* Measurement arrow line */}
                      <line x1="33" y1="205" x2="258" y2="205" stroke="#dc2626" strokeWidth="2.5" />
                      <circle cx="33" cy="205" r="4" fill="#dc2626" />
                      <circle cx="258" cy="205" r="4" fill="#dc2626" />
                      {/* Dimension label */}
                      <rect x="110" y="193" width="75" height="22" rx="6" fill="#171717" />
                      <text x="147" y="208" fontSize="11" fill="#ffffff" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                        LARGO TOTAL
                      </text>
                      {/* Lápiz vertical icon mark */}
                      <circle cx="258" cy="60" r="5" fill="#dc2626" />
                      <text x="258" y="50" fontSize="9" fill="#dc2626" fontWeight="bold" textAnchor="middle">
                        Lápiz 90°
                      </text>
                    </g>
                  )}

                  {/* Step 2 Visual Highlight: Ancho Máximo en Metatarsos */}
                  {activeStep === 2 && (
                    <g className="transition-all animate-in fade-in duration-300">
                      {/* Metatarsal caliper line */}
                      <line x1="205" y1="50" x2="195" y2="180" stroke="#0284c7" strokeWidth="2.5" />
                      <circle cx="205" cy="60" r="6" fill="#0284c7" />
                      <circle cx="195" cy="170" r="6" fill="#0284c7" />
                      {/* Width label */}
                      <rect x="155" y="105" width="85" height="22" rx="6" fill="#0284c7" />
                      <text x="197" y="120" fontSize="10" fill="#ffffff" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                        ANCHO MÁXIMO
                      </text>
                      {/* Bone markers */}
                      <text x="210" y="45" fontSize="8" fill="#0284c7" fontWeight="semibold">
                        Juanete
                      </text>
                      <text x="195" y="195" fontSize="8" fill="#0284c7" fontWeight="semibold">
                        5to Dedo
                      </text>
                    </g>
                  )}

                  {/* Step 3 Visual Highlight: Empeine / Circunferencia Puente */}
                  {activeStep === 3 && (
                    <g className="transition-all animate-in fade-in duration-300">
                      {/* Curved instep band wrapping */}
                      <ellipse cx="140" cy="120" rx="30" ry="45" fill="none" stroke="#7c3aed" strokeWidth="3" strokeDasharray="5 3" />
                      <circle cx="140" cy="75" r="5" fill="#7c3aed" />
                      <circle cx="140" cy="165" r="5" fill="#7c3aed" />
                      {/* Instep label */}
                      <rect x="100" y="105" width="80" height="22" rx="6" fill="#7c3aed" />
                      <text x="140" y="120" fontSize="10" fill="#ffffff" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                        EMPEINE (ARCO)
                      </text>
                      <text x="140" y="65" fontSize="8" fill="#7c3aed" fontWeight="semibold" textAnchor="middle">
                        Cinta flexible
                      </text>
                    </g>
                  )}
                </svg>
              </div>

              {/* Sub-label describing target zone */}
              <div className="mt-2 text-center">
                <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider block">
                  Objetivo de medición: <strong className="text-neutral-900">{current.target}</strong>
                </span>
              </div>
            </div>
          ) : (
            /* Animated Step-by-Step Simulator (Simulación de Video) */
            <div className="w-full max-w-md mx-auto space-y-4">
              <div className="bg-neutral-900 text-white rounded-2xl p-5 relative overflow-hidden shadow-md">
                
                {/* Simulated Video Top Header */}
                <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono pb-3 border-b border-neutral-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span>REC · GUÍA VIVA CORAZÓN</span>
                  </div>
                  <span>PASO {activeStep} DE 3</span>
                </div>

                {/* Animated Simulated Action View */}
                <div className="py-6 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center mx-auto text-white shadow-inner">
                    {activeStep === 1 && <Ruler className="w-7 h-7 text-red-400" />}
                    {activeStep === 2 && <Footprints className="w-7 h-7 text-sky-400" />}
                    {activeStep === 3 && <Sparkles className="w-7 h-7 text-purple-400" />}
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-white tracking-tight">
                      {current.shortTitle} en acción
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 max-w-xs mx-auto leading-relaxed">
                      {activeStep === 1 && 'Talón a la pared ➔ Lápiz a 90° ➔ Marcá el dedo más largo.'}
                      {activeStep === 2 && 'Pisar con todo el peso corporal ➔ Marcar los 2 puntos más anchos.'}
                      {activeStep === 3 && 'Pasar cinta de sastre por el arco superior sin apretar.'}
                    </p>
                  </div>
                </div>

                {/* Video Player Controls & Timeline */}
                <div className="space-y-2 pt-2 border-t border-neutral-800">
                  {/* Progress bar */}
                  <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-150 ease-out"
                      style={{ width: `${animProgress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-neutral-400 pt-1">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="text-white hover:text-neutral-300 flex items-center gap-1 font-semibold"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setAnimProgress(0)}
                        className="text-neutral-400 hover:text-white"
                        title="Reiniciar paso"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-mono text-[11px]">
                      0:{Math.floor(animProgress / 10).toString().padStart(2, '0')} / 3:00 min
                    </span>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Cenicienta Witty Commentary Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-amber-950 flex items-start gap-3.5 shadow-xs">
          <div className="w-8 h-8 rounded-xl bg-amber-200/80 text-amber-900 flex items-center justify-center shrink-0 font-serif italic font-bold text-sm">
            👠
          </div>
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-amber-800 font-mono block">
              La perspectiva Cenicient@:
            </span>
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-normal">
              {current.cenicientaJoke}
            </p>
          </div>
        </div>

        {/* Rigorous Step Instructions List */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
            <Check className="w-4 h-4 text-neutral-900" />
            <span>Instrucciones precisas para este paso:</span>
          </h4>

          <ol className="space-y-2.5 text-xs text-neutral-700 leading-relaxed">
            {current.instructions.map((inst, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-md bg-neutral-100 text-neutral-700 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{inst}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Golden Rule & Mistake to Avoid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 text-emerald-900 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Tip de Oro del Taller:</span>
            </div>
            <p className="text-xs text-emerald-800/90 leading-relaxed">
              {current.goldenRule}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-100 text-rose-900 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              <span>Error a Evitar:</span>
            </div>
            <p className="text-xs text-rose-800/90 leading-relaxed">
              {current.mistakeToAvoid}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
