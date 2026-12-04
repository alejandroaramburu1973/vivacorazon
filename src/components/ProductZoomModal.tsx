import React, { useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface ProductZoomModalProps {
  imageSrc: string | null;
  title: string;
  subtitle: string;
  onClose: () => void;
}

export const ProductZoomModal: React.FC<ProductZoomModalProps> = ({
  imageSrc,
  title,
  subtitle,
  onClose,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  if (!imageSrc) return null;

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.3, 2.5));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.3, 1));
  const handleReset = () => setZoomLevel(1);

  return (
    <div className="fixed inset-0 z-50 bg-[#1A2822]/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-200">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between text-[#EFEFE8] max-w-5xl w-full mx-auto pb-4">
        <div>
          <h3 className="text-lg font-light font-display text-[#EFEFE8]">{title}</h3>
          <p className="text-xs text-[#BCD6CB]">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/10 rounded-full p-1 backdrop-blur-sm border border-white/20">
            <button
              onClick={handleZoomOut}
              disabled={zoomLevel <= 1}
              className="p-1.5 rounded-full hover:bg-white/20 disabled:opacity-30 text-white"
              title="Alejar"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono text-white/90">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              disabled={zoomLevel >= 2.5}
              className="p-1.5 rounded-full hover:bg-white/20 disabled:opacity-30 text-white"
              title="Acercar"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-full hover:bg-white/20 text-white ml-1"
              title="Restablecer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Cerrar vista de imagen"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center Image Container with Zoom */}
      <div className="flex-1 flex items-center justify-center overflow-auto p-4 max-w-5xl w-full mx-auto">
        <div 
          className="relative max-h-[75vh] max-w-full rounded-[32px] overflow-hidden transition-transform duration-200 ease-out flex items-center justify-center cursor-grab active:cursor-grabbing"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <img
            src={imageSrc}
            alt={title}
            className="max-h-[75vh] w-auto object-contain rounded-[32px] shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="text-center text-xs text-[#BCD6CB] pb-2">
        Inspección macro de costuras planas, bandas elásticas y grip hexagonal inyectado.
      </div>

    </div>
  );
};
