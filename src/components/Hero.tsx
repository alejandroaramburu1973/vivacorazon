import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ShieldCheck,
  Feather,
  RefreshCw,
  Compass,
} from 'lucide-react';
import { FootwearModel } from '../types';
import {
  HERO_SLIDES,
  getNextSlideIndex,
  getPrevSlideIndex,
} from '../utils/heroCarousel';
import heroPilatesImg from '../assets/images/hero_pilates_fities_burgundy_1794589655823.jpg';
import heroViajesImg from '../assets/images/hero_travel_buties_cabin_1795196812104.jpg';

const HERO_SLIDE_IMAGES: Record<'pilates' | 'viajes', string> = {
  pilates: heroPilatesImg,
  viajes: heroViajesImg,
};

interface HeroProps {
  onStartCustomizing: (model?: FootwearModel) => void;
  onOpenMeasurements: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onStartCustomizing,
  onOpenMeasurements,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => getNextSlideIndex(prev, totalSlides));
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => getPrevSlideIndex(prev, totalSlides));
  }, [totalSlides]);

  const handleSelectSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  // Gentle auto-advance paused on hover, focus, or reduced-motion preference
  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextSlideIndex(prev, totalSlides));
    }, 7500);

    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Colecciones destacadas de Viva Corazón: Pilates y Viajes"
      className="relative w-full bg-[#EFEFE8] border-b border-[#DFDDD3]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-Bleed Tesla-Style Hero Stage */}
      <div className="relative w-full h-[76dvh] min-h-[560px] sm:min-h-[640px] lg:h-[78dvh] lg:max-h-[820px] overflow-hidden bg-[#1A2822]">
        {/* Background Slides */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const isFailed = !!failedImages[slide.id];

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${
                isActive
                  ? 'opacity-100 scale-100 z-10'
                  : 'opacity-0 scale-[1.02] z-0 pointer-events-none'
              }`}
            >
              {isFailed ? (
                <div className="w-full h-full bg-gradient-to-br from-[#23342C] via-[#1A2822] to-[#3A4D43]" />
              ) : (
                <img
                  src={HERO_SLIDE_IMAGES[slide.id] ?? slide.imageSrc}
                  alt={slide.imageAlt}
                  className={`w-full h-full object-cover ${slide.objectPosition}`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                  }
                />
              )}
            </div>
          );
        })}

        {/* Measured Editorial Scrims: preserves crisp WCAG AA text legibility while leaving footwear brightly lit */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-[#1A2822]/75 via-[#1A2822]/25 to-[#1A2822]/65 lg:bg-gradient-to-bl lg:from-[#1A2822]/82 lg:via-[#1A2822]/28 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 bottom-0 h-36 z-20 pointer-events-none bg-gradient-to-t from-[#1A2822]/70 via-[#1A2822]/25 to-transparent"
        />

        {/* Editorial Copy Overlay (Upper Zone) */}
        <div className="relative z-30 max-w-7xl mx-auto px-5 sm:px-14 lg:px-16 pt-6 sm:pt-10 lg:pt-12 pointer-events-none">
          <div className="w-full max-w-xl lg:ml-auto text-left space-y-2.5 sm:space-y-3.5 pointer-events-auto">
            <p className="text-[11px] sm:text-xs tracking-widest uppercase text-[#FAF9F5]/90 font-medium">
              {activeSlide.categoryLabel}
            </p>

            <h1 className="text-[28px] sm:text-5xl lg:text-[50px] font-medium text-[#FAF9F5] leading-[1.08] tracking-tight font-display text-balance drop-shadow-[0_2px_12px_rgba(26,40,34,0.35)]">
              {activeSlide.headline}
              <span className="block mt-1 font-serif italic font-normal text-[#FDE4EA]">
                {activeSlide.headlineAccent}
              </span>
            </h1>

            <p className="text-xs sm:text-base text-[#FAF9F5]/90 font-normal leading-relaxed max-w-lg drop-shadow-[0_1px_6px_rgba(26,40,34,0.45)]">
              {activeSlide.subtitle}
            </p>
          </div>
        </div>

        {/* Bottom Center Dock: Dual CTA Buttons positioned 20px above Carousel Pagination Dots */}
        <div className="absolute inset-x-0 bottom-5 sm:bottom-6 z-30 flex flex-col items-center gap-[20px] px-5 pointer-events-none">
          {/* Tesla-Style Crisp Dual Action Buttons */}
          <div className="pointer-events-auto grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-2.5 sm:gap-3 w-full max-w-md sm:max-w-none">
            <button
              type="button"
              onClick={() => onStartCustomizing(activeSlide.targetModel)}
              className="sm:min-w-[200px] px-4 sm:px-7 py-3 sm:py-3.5 rounded-md bg-[#f58da6] hover:bg-[#ed5e83] text-[#1A2822] text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-bold transition-colors text-center shadow-[0_8px_24px_rgba(26,40,34,0.30)] whitespace-nowrap shrink-0"
            >
              {activeSlide.primaryCtaLabel}
            </button>

            <button
              type="button"
              onClick={onOpenMeasurements}
              className="sm:min-w-[180px] px-4 sm:px-7 py-3 sm:py-3.5 rounded-md bg-[#FAF9F5]/95 hover:bg-white text-[#1A2822] text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-semibold transition-colors text-center shadow-[0_8px_24px_rgba(26,40,34,0.22)] whitespace-nowrap shrink-0"
            >
              {activeSlide.secondaryCtaLabel}
            </button>
          </div>

          {/* Minimalist Tesla-Style Pagination Dots */}
          <div
            role="tablist"
            aria-label="Seleccionar escena del producto"
            className="pointer-events-auto flex items-center gap-2"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectSlide(index)}
                  aria-label={`Ver ${slide.categoryLabel}`}
                  className="p-1.5 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f58da6] rounded-full cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2.5 rounded-full transition-all duration-300 shadow-[0_1px_4px_rgba(26,40,34,0.45)] ${
                      isSelected
                        ? 'w-8 bg-[#FAF9F5]'
                        : 'w-2.5 bg-[#FAF9F5]/50 hover:bg-[#FAF9F5]/85'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Clean Full-Width Technical Spec & Trust Strip Below Hero */}
      <div className="bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-center">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 lg:gap-x-14 gap-y-3 text-[#4E5E57] w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#4A6B5D] shrink-0" />
              <span className="text-xs font-medium text-[#1A2822] whitespace-nowrap">
                Agarre real
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Feather className="w-4 h-4 text-[#4A6B5D] shrink-0" />
              <span className="text-xs font-medium text-[#1A2822] whitespace-nowrap">
                Menos de 100g el par
              </span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-[#4A6B5D] shrink-0" />
              <span className="text-xs font-medium text-[#1A2822] whitespace-nowrap">
                Apto lavarropas
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#4A6B5D] shrink-0" />
              <span className="text-xs font-medium text-[#1A2822] whitespace-nowrap">
                Carry-on friendly
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
