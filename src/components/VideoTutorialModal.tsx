import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  X,
  Check,
  Ruler,
  Film,
  Sparkles,
} from 'lucide-react';
import {
  TUTORIAL_CHAPTERS,
  TOTAL_TUTORIAL_DURATION_SEC,
  getChapterAtTime,
  getChapterProgress,
  formatVideoTime,
} from '../utils/tutorialTimeline';

interface VideoTutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFocusStep?: (stepId: number) => void;
}

export const VideoTutorialModal: React.FC<VideoTutorialModalProps> = ({
  isOpen,
  onClose,
  onFocusStep,
}) => {
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.5>(1);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Reset and auto-play only when modal transitions open
  useEffect(() => {
    if (!isOpen) return;
    setCurrentTime(0);
    setIsPlaying(true);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Smooth playback clock
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const intervalMs = 50;
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + (intervalMs / 1000) * playbackRate;
        if (next >= TOTAL_TUTORIAL_DURATION_SEC) {
          setIsPlaying(false);
          return TOTAL_TUTORIAL_DURATION_SEC;
        }
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying, playbackRate]);

  if (!isOpen) return null;

  const activeChapter = getChapterAtTime(currentTime);
  const chapterProgress = getChapterProgress(currentTime, activeChapter);
  // Ease out cubic for smooth tape unrolling animation within first 75% of each chapter
  const animProgress = Math.min(1, chapterProgress / 0.75);
  const easedTape = 1 - Math.pow(1 - animProgress, 3);
  const totalPercent = (currentTime / TOTAL_TUTORIAL_DURATION_SEC) * 100;

  const handleTogglePlay = () => {
    if (currentTime >= TOTAL_TUTORIAL_DURATION_SEC) {
      setCurrentTime(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleReplay = () => {
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleSelectChapter = (startSec: number, stepId: number) => {
    setCurrentTime(startSec);
    setIsPlaying(true);
    if (onFocusStep) {
      onFocusStep(stepId);
    }
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setCurrentTime(ratio * TOTAL_TUTORIAL_DURATION_SEC);
  };

  const renderAnimatedTapeScene = () => {
    if (activeChapter.id === 1) {
      // Largo del Pie: cinta métrica extendida desde talón en pared hasta punta del dedo más largo
      const tapeWidth = 30 + easedTape * 265;
      const liveCm = (easedTape * 24.5).toFixed(1);

      return (
        <svg viewBox="0 0 440 210" className="w-full h-full max-h-[260px]" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="tapeYellow1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          {/* Wall / Zócalo (0 cm reference) */}
          <rect x="44" y="24" width="12" height="156" rx="3" fill="#DCE8E2" />
          <line x1="56" y1="18" x2="56" y2="188" stroke="#f58da6" strokeWidth="2" strokeDasharray="4 3" />
          <text x="34" y="106" fill="#BCD6CB" fontSize="9" fontFamily="monospace" transform="rotate(-90 34,106)" textAnchor="middle">
            PARED · 0 CM
          </text>

          {/* Floor line */}
          <line x1="56" y1="142" x2="405" y2="142" stroke="#3B5348" strokeWidth="1.5" />

          {/* Lateral Foot Silhouette resting flat on floor with heel flush to wall */}
          <path
            d="M 78 36
               C 90 66, 94 94, 72 114
               C 58 126, 56 136, 62 141
               L 335 141
               C 348 141, 353 132, 344 123
               C 326 108, 276 96, 214 68
               C 168 48, 134 38, 114 32
               Z"
            fill="#FAF9F5"
            fillOpacity="0.14"
            stroke="#EFEFE8"
            strokeWidth="2"
          />

          {/* Heel contact highlight */}
          <circle cx="58" cy="133" r="5" fill="#f58da6" />
          <text x="68" y="29" fill="#f58da6" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            TALÓN APOYADO
          </text>

          {/* Longest toe vertical projection line */}
          <line x1="348" y1="88" x2="348" y2="178" stroke="#f58da6" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="348" cy="134" r="4.5" fill="#f58da6" />
          <text x="348" y="80" fill="#f58da6" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            DEDO MÁS LARGO
          </text>

          {/* Animated flexible measuring tape unrolling along the floor */}
          <g transform="translate(56, 152)">
            <rect x="0" y="0" width={tapeWidth} height="20" rx="3" fill="url(#tapeYellow1)" />
            {/* Centimeter ticks */}
            {Array.from({ length: 24 }).map((_, idx) => {
              const tickX = idx * 12 + 6;
              if (tickX > tapeWidth - 4) return null;
              const isMajor = idx % 2 === 0;
              return (
                <line
                  key={idx}
                  x1={tickX}
                  y1={0}
                  x2={tickX}
                  y2={isMajor ? 9 : 5}
                  stroke="#1A2822"
                  strokeWidth={isMajor ? '1.3' : '0.9'}
                />
              );
            })}
            {/* Curled tape roll end */}
            <circle cx={tapeWidth} cy="10" r="10" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
            <circle cx={tapeWidth} cy="10" r="4" fill="#1A2822" />
          </g>

          {/* Live cm readout chip */}
          <rect x="172" y="182" width="118" height="22" rx="11" fill="#0F1915" stroke="#FBBF24" strokeWidth="1.2" />
          <text x="231" y="196" fill="#FDE68A" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            LARGO: {liveCm} cm
          </text>
        </svg>
      );
    }

    if (activeChapter.id === 2) {
      // Ancho Máximo: cinta métrica cruzando el antepié entre 1° y 5° metatarso
      const tapeHeight = 14 + easedTape * 86;
      const liveCm = (easedTape * 9.3).toFixed(1);

      return (
        <svg viewBox="0 0 440 210" className="w-full h-full max-h-[260px]" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="tapeYellow2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          {/* Top-down Foot Outline */}
          <path
            d="M 86 105
               C 86 76, 118 70, 166 72
               C 214 72, 248 54, 294 52
               C 326 50, 350 68, 352 92
               C 354 116, 330 150, 286 154
               C 242 156, 196 138, 152 138
               C 114 138, 86 128, 86 105 Z"
            fill="#FAF9F5"
            fillOpacity="0.14"
            stroke="#EFEFE8"
            strokeWidth="2"
          />

          {/* Body weight load arrows */}
          <g opacity="0.75">
            <text x="172" y="102" fill="#BCD6CB" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
              DE PIE · PESO APOYADO
            </text>
            <line x1="145" y1="112" x2="195" y2="112" stroke="#8FA89C" strokeWidth="1.5" strokeDasharray="3 3" />
          </g>

          {/* 1st & 5th Metatarsal bony points */}
          <circle cx="290" cy="53" r="6" fill="#f58da6" stroke="#FAF9F5" strokeWidth="1.5" />
          <text x="290" y="34" fill="#f58da6" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            1° METATARSO (JUANETE)
          </text>

          <circle cx="286" cy="153" r="6" fill="#f58da6" stroke="#FAF9F5" strokeWidth="1.5" />
          <text x="286" y="176" fill="#f58da6" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            5° METATARSO (DEDO CHICO)
          </text>

          {/* Animated transverse measuring tape across forefoot */}
          <g transform="translate(279, 53)">
            <rect x="0" y="0" width="18" height={tapeHeight} rx="3" fill="url(#tapeYellow2)" />
            {Array.from({ length: 10 }).map((_, idx) => {
              const tickY = idx * 10 + 5;
              if (tickY > tapeHeight - 4) return null;
              return (
                <line
                  key={idx}
                  x1={0}
                  y1={tickY}
                  x2={idx % 2 === 0 ? 8 : 5}
                  y2={tickY}
                  stroke="#1A2822"
                  strokeWidth="1.2"
                />
              );
            })}
            <circle cx="9" cy={tapeHeight} r="8.5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
            <circle cx="9" cy={tapeHeight} r="3.5" fill="#1A2822" />
          </g>

          {/* Live readout */}
          <rect x="315" y="92" width="108" height="24" rx="12" fill="#0F1915" stroke="#FBBF24" strokeWidth="1.2" />
          <text x="369" y="108" fill="#FDE68A" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            ANCHO: {liveCm} cm
          </text>
        </svg>
      );
    }

    // Chapter 3: Empeine — cinta métrica flexible rodeando el punto más alto del arco
    const dashTotal = 185;
    const dashOffset = dashTotal * (1 - easedTape);
    const liveCm = (easedTape * 22.5).toFixed(1);

    return (
      <svg viewBox="0 0 440 210" className="w-full h-full max-h-[260px]" fill="none" aria-hidden="true">
        {/* Floor reference */}
        <line x1="65" y1="158" x2="380" y2="158" stroke="#3B5348" strokeWidth="1.5" />

        {/* Lateral Profile of Foot */}
        <path
          d="M 88 44
             C 100 78, 102 108, 86 130
             C 76 144, 78 156, 94 157
             L 338 157
             C 350 157, 353 148, 344 139
             C 326 124, 276 110, 218 82
             C 172 60, 140 48, 118 40
             Z"
          fill="#FAF9F5"
          fillOpacity="0.14"
          stroke="#EFEFE8"
          strokeWidth="2"
        />

        {/* Back loop of flexible tape behind foot */}
        <ellipse
          cx="212"
          cy="118"
          rx="22"
          ry="44"
          transform="rotate(-22 212 118)"
          stroke="#D97706"
          strokeWidth="6"
          strokeOpacity="0.35"
        />

        {/* Animated front wrap of the measuring tape around instep arch */}
        <path
          d="M 196 74 C 220 84, 240 120, 224 157"
          stroke="#FBBF24"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={dashTotal}
          strokeDashoffset={dashOffset}
        />
        <path
          d="M 196 74 C 220 84, 240 120, 224 157"
          stroke="#1A2822"
          strokeWidth="2"
          strokeDasharray="2 7"
          strokeDashoffset={dashOffset}
        />

        {/* Instep apex marker */}
        <circle cx="204" cy="76" r="5" fill="#f58da6" stroke="#FAF9F5" strokeWidth="1.5" />
        <text x="242" y="64" fill="#f58da6" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          PUNTO MÁS ALTO DEL EMPEINE
        </text>
        <line x1="208" y1="74" x2="238" y2="62" stroke="#f58da6" strokeWidth="1.2" />

        {/* Zero tension indicator */}
        <text x="108" y="178" fill="#BCD6CB" fontSize="8.5" fontFamily="monospace">
          CONTORNO SUAVE AL RAS · SIN APRETAR
        </text>

        {/* Live readout */}
        <rect x="278" y="96" width="124" height="24" rx="12" fill="#0F1915" stroke="#FBBF24" strokeWidth="1.2" />
        <text x="340" y="112" fill="#FDE68A" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
          EMPEINE: {liveCm} cm
        </text>
      </svg>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2822]/80 p-2 sm:p-4 md:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Video Tutorial: Cómo medir tu pie con cinta métrica"
    >
      <div
        className="relative w-full max-w-3xl bg-[#FAF9F5] rounded-[28px] sm:rounded-[36px] shadow-2xl border border-[#DFDDD3] overflow-hidden my-auto flex flex-col max-h-[92dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="bg-[#1A2822] text-[#EFEFE8] px-4 sm:px-6 py-3.5 border-b border-[#2C3F36] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="p-1.5 rounded-full bg-[#f58da6]/20 text-[#f58da6] shrink-0">
              <Film className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <span className="text-xs sm:text-sm font-semibold text-[#EFEFE8] truncate block font-display">
                Video Tutorial · Medición con Cinta Métrica
              </span>
              <span className="text-[11px] text-[#BCD6CB] truncate block">
                Largo, Ancho y Empeine paso a paso en 24 segundos
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 text-[#EFEFE8] text-xs font-semibold transition-all border border-white/20 shrink-0"
            aria-label="Cerrar Video Tutorial"
          >
            <X className="w-4 h-4" />
            <span>Cerrar</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-5">
          {/* Interactive Video Viewport */}
          <div className="rounded-[24px] overflow-hidden bg-[#15221D] border border-[#2C3F36] shadow-lg">
            {/* Video Canvas Header Overlay */}
            <div className="px-4 pt-3.5 pb-1 flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#DCE8E2]">
                <Ruler className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>
                  CAPÍTULO {activeChapter.id} DE {TUTORIAL_CHAPTERS.length} · {activeChapter.shortLabel.toUpperCase()}
                </span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#f58da6]/20 text-[#f58da6] border border-[#f58da6]/35">
                {isPlaying ? 'Reproduciendo' : currentTime >= TOTAL_TUTORIAL_DURATION_SEC ? 'Finalizado' : 'Pausado'}
              </span>
            </div>

            {/* Animated Stage */}
            <div
              className="relative px-3 sm:px-6 py-3 flex items-center justify-center min-h-[210px] sm:min-h-[250px] cursor-pointer select-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)',
                backgroundSize: '18px 18px',
              }}
              onClick={handleTogglePlay}
            >
              {renderAnimatedTapeScene()}

              {/* Center Play Overlay when paused or ended */}
              {!isPlaying && (
                <div className="absolute inset-0 bg-[#1A2822]/35 flex items-center justify-center transition-opacity">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f58da6] text-[#1A2822] text-xs font-bold uppercase tracking-wider shadow-lg">
                    {currentTime >= TOTAL_TUTORIAL_DURATION_SEC ? (
                      <>
                        <RotateCcw className="w-4 h-4" />
                        <span>Repetir Tutorial</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        <span>Continuar</span>
                      </>
                    )}
                  </span>
                </div>
              )}
            </div>

            {/* Live Subtitle Caption Bar */}
            <div className="px-4 sm:px-5 py-3 bg-[#0F1915]/90 border-t border-[#2C3F36] space-y-1">
              <p className="text-xs sm:text-sm text-[#FAF9F5] leading-relaxed font-medium">
                {activeChapter.caption}
              </p>
              <p className="text-[11px] text-[#BCD6CB] flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#f58da6] shrink-0" />
                <span>{activeChapter.tapeTip}</span>
              </p>
            </div>

            {/* Video Player Controls Bar */}
            <div className="px-4 py-3 bg-[#1A2822] border-t border-[#2C3F36] space-y-2.5">
              {/* Scrub Timeline */}
              <div
                ref={progressBarRef}
                onClick={handleScrub}
                role="slider"
                aria-label="Progreso del video tutorial"
                aria-valuemin={0}
                aria-valuemax={TOTAL_TUTORIAL_DURATION_SEC}
                aria-valuenow={Math.round(currentTime)}
                tabIndex={0}
                className="relative h-2.5 w-full rounded-full bg-[#2C3F36] cursor-pointer overflow-hidden"
              >
                {/* Chapter dividers */}
                <div className="absolute left-1/3 top-0 bottom-0 w-0.5 bg-[#15221D] z-10" />
                <div className="absolute left-2/3 top-0 bottom-0 w-0.5 bg-[#15221D] z-10" />
                <div
                  className="h-full bg-[#f58da6] rounded-full transition-[width] duration-75"
                  style={{ width: `${totalPercent}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f58da6] hover:bg-[#ed5e83] text-[#1A2822] text-xs font-bold transition-colors"
                    aria-label={isPlaying ? 'Pausar tutorial' : 'Reproducir tutorial'}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#EFEFE8] transition-colors"
                    aria-label="Reiniciar video tutorial"
                    title="Reiniciar"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <span className="text-xs font-mono text-[#BCD6CB] tabular-nums ml-1">
                    {formatVideoTime(currentTime)} / {formatVideoTime(TOTAL_TUTORIAL_DURATION_SEC)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setPlaybackRate((r) => (r === 1 ? 1.5 : 1))}
                  className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[#EFEFE8] text-[11px] font-mono transition-colors"
                  aria-label="Cambiar velocidad de reproducción"
                >
                  {playbackRate}x
                </button>
              </div>
            </div>
          </div>

          {/* Chapter Quick Jump Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {TUTORIAL_CHAPTERS.map((chapter) => {
              const isActive = activeChapter.id === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleSelectChapter(chapter.startSec, chapter.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    isActive
                      ? 'bg-[#EFEFE8] border-[#4A6B5D] ring-2 ring-[#8FA89C]/40 shadow-xs'
                      : 'bg-white border-[#DFDDD3] hover:border-[#8FA89C]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#4A6B5D] mb-1">
                    <span>Capítulo 0{chapter.id}</span>
                    <span>
                      {formatVideoTime(chapter.startSec)}–{formatVideoTime(chapter.endSec)}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#1A2822] block">
                    {chapter.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="bg-[#FAF9F5] px-4 sm:px-6 py-3 border-t border-[#DFDDD3] flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
          <span className="text-[11px] text-[#51615A] hidden sm:inline-block">
            Usá una cinta métrica flexible de costura o apoyá la hoja contra la pared.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-2.5 px-6 rounded-full bg-[#f58da6] hover:bg-[#ed5e83] text-[#1A2822] text-xs font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95"
          >
            <Check className="w-4 h-4 text-[#1A2822]" />
            <span>Entendido, cargar mis medidas</span>
          </button>
        </div>
      </div>
    </div>
  );
};
