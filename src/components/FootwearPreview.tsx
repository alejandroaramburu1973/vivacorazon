import React from 'react';
import { FootwearModel, ColorOption } from '../types';
import { COLOR_PALETTE, VIVOS_PALETTE, SUELAS_PALETTE } from '../data/products';

interface FootwearPreviewProps {
  model: FootwearModel;
  capelladaColorId: string;
  talonColorId: string;
  vivosColorId: string;
  suelaColorId?: string;
}

export const FootwearPreview: React.FC<FootwearPreviewProps> = ({
  model,
  capelladaColorId,
  talonColorId,
  vivosColorId,
  suelaColorId = 'negro',
}) => {
  const capellada = COLOR_PALETTE.find((c) => c.id === capelladaColorId) || COLOR_PALETTE[0];
  const talon = COLOR_PALETTE.find((c) => c.id === talonColorId) || COLOR_PALETTE[1];
  const vivos = VIVOS_PALETTE.find((v) => v.id === vivosColorId) || VIVOS_PALETTE[0];
  const suela = SUELAS_PALETTE.find((s) => s.id === suelaColorId) || SUELAS_PALETTE[4];

  const isFities = model === 'fities';

  return (
    <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] rounded-[32px] bg-[#FAF9F5] border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] flex flex-col items-center justify-center p-6 select-none overflow-hidden group">
      
      {/* Background radial glow */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none transition-colors duration-500 blur-2xl"
        style={{ background: `radial-gradient(circle at 50% 50%, ${capellada.hex}, transparent 70%)` }}
      />

      {/* Dynamic Interactive SVG Illustration */}
      <div className="relative z-10 w-full max-w-[340px] drop-shadow-md transition-all duration-300">
        {isFities ? (
          /* FITIES: Ballerina Low-cut silhouette with criss-cross elastics */
          <svg viewBox="0 0 320 200" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="soleGrip" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={suela.hex} />
                <stop offset="100%" stopColor={suela.id === 'negro' ? '#262626' : suela.hex} stopOpacity="0.88" />
              </linearGradient>
              <filter id="softShadow" x="-10%" y="-10%" width="120%" height="130%">
                <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#1A2822" floodOpacity="0.08" />
              </filter>
            </defs>

            {/* Ground shadow */}
            <ellipse cx="160" cy="180" rx="120" ry="12" fill="#1A2822" fillOpacity="0.06" />

            {/* Outsole Base (Antideslizante con dibujo de grip) */}
            <path
              d="M50 160 C70 172 230 174 270 156 C275 152 270 144 260 146 C220 154 75 150 50 160 Z"
              fill="url(#soleGrip)"
              stroke="#1A2822"
              strokeOpacity="0.12"
              strokeWidth="1"
              className="transition-colors duration-300"
            />

            {/* Metatarso & Heel grip dots */}
            {[65, 80, 95, 110, 125, 140, 220, 235, 250].map((cx, i) => (
              <circle 
                key={i} 
                cx={cx} 
                cy={162 - (i % 2) * 2} 
                r="2.2" 
                fill={suela.id === 'negro' ? '#404040' : suela.id === 'plateado' ? '#FFFFFF' : '#1C1917'} 
                fillOpacity={suela.id === 'negro' ? 0.9 : 0.4}
              />
            ))}

            {/* Talón (Heel Piece) */}
            <path
              d="M50 160 C40 140 44 95 68 85 C80 80 92 88 95 105 C98 125 90 152 82 158 Z"
              fill={talon.hex}
              stroke="#1A2822"
              strokeOpacity="0.08"
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />

            {/* Capellada (Forefoot & Body) */}
            <path
              d="M75 100 C110 75 190 70 235 90 C265 105 272 135 268 152 C230 162 105 160 82 158 C90 140 95 118 75 100 Z"
              fill={capellada.hex}
              stroke="#1A2822"
              strokeOpacity="0.08"
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />

            {/* Interior opening / collar lining */}
            <path
              d="M85 92 C125 76 190 76 220 95 C205 112 140 116 85 92 Z"
              fill="#1A2822"
              fillOpacity="0.15"
            />

            {/* Vivos Elásticos: First Cross Band */}
            <path
              d="M100 88 L185 132 C189 135 195 135 199 130 L204 125 C207 121 206 115 201 112 L116 68 Z"
              fill={vivos.hex}
              stroke="#1A2822"
              strokeOpacity="0.12"
              strokeWidth="1"
              className="transition-colors duration-300"
            />

            {/* Vivos Elásticos: Second Intersecting Cross Band */}
            <path
              d="M185 82 L100 132 C96 135 90 135 86 130 L81 125 C78 121 79 115 84 112 L169 62 Z"
              fill={vivos.hex}
              stroke="#1A2822"
              strokeOpacity="0.12"
              strokeWidth="1"
              className="transition-colors duration-300"
            />

            {/* Brand micro-tag on heel */}
            <rect x="52" y="110" width="8" height="18" rx="2" fill="#FFFFFF" fillOpacity="0.9" />
            <text x="56" y="122" fontSize="5" fontFamily="sans-serif" fill="#1A2822" fontWeight="bold" textAnchor="middle" transform="rotate(-90 56 122)">
              VIVA
            </text>

            {/* Top stitch detailing */}
            <path
              d="M80 156 C140 159 230 156 260 148"
              stroke="#1A2822"
              strokeOpacity="0.15"
              strokeDasharray="2 3"
              strokeWidth="1"
            />
          </svg>
        ) : (
          /* BUTIES: Ankle Bootie silhouette */
          <svg viewBox="0 0 320 220" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="soleGripButies" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={suela.hex} />
                <stop offset="100%" stopColor={suela.id === 'negro' ? '#262626' : suela.hex} stopOpacity="0.88" />
              </linearGradient>
            </defs>

            {/* Ground shadow */}
            <ellipse cx="165" cy="195" rx="115" ry="12" fill="#1A2822" fillOpacity="0.06" />

            {/* Outsole Base */}
            <path
              d="M60 180 C80 190 230 192 265 174 C270 170 265 162 255 164 C215 172 85 168 60 180 Z"
              fill="url(#soleGripButies)"
              stroke="#1A2822"
              strokeOpacity="0.12"
              strokeWidth="1"
              className="transition-colors duration-300"
            />

            {/* Grip dots along base */}
            {[75, 90, 105, 120, 135, 150, 215, 230, 245].map((cx, i) => (
              <circle 
                key={i} 
                cx={cx} 
                cy={180 - (i % 2) * 2} 
                r="2.2" 
                fill={suela.id === 'negro' ? '#404040' : suela.id === 'plateado' ? '#FFFFFF' : '#1C1917'} 
                fillOpacity={suela.id === 'negro' ? 0.9 : 0.4}
              />
            ))}

            {/* Talón & Rear Cuff (Heel Piece) */}
            <path
              d="M60 180 C48 150 48 55 90 40 C108 35 116 48 116 80 C116 115 105 165 95 178 Z"
              fill={talon.hex}
              stroke="#1A2822"
              strokeOpacity="0.08"
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />

            {/* Capellada / Front Upper */}
            <path
              d="M90 40 C120 40 140 70 148 100 C175 112 245 125 264 165 C235 176 115 180 95 178 C110 145 116 100 116 75 Z"
              fill={capellada.hex}
              stroke="#1A2822"
              strokeOpacity="0.08"
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />

            {/* Vivos Elásticos / Ankle Ribbed Collar & Trim */}
            <path
              d="M85 38 C100 34 125 35 138 38 C135 46 95 46 85 38 Z"
              fill={vivos.hex}
              stroke="#1A2822"
              strokeOpacity="0.15"
              strokeWidth="1"
              className="transition-colors duration-300"
            />

            {/* Elastic Ribbing Lines */}
            <line x1="90" y1="48" x2="132" y2="48" stroke={vivos.hex} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="92" y1="56" x2="130" y2="56" stroke={vivos.hex} strokeWidth="2" strokeDasharray="3 2" />
            
            {/* Front reinforced toe bumper */}
            <path
              d="M245 145 C260 152 268 162 260 172 C248 174 235 172 230 162 Z"
              fill="#1A2822"
              fillOpacity="0.25"
            />

            {/* Brand woven tag */}
            <rect x="85" y="80" width="10" height="20" rx="2" fill="#FFFFFF" fillOpacity="0.95" />
            <text x="90" y="93" fontSize="5" fontFamily="sans-serif" fill="#1A2822" fontWeight="bold" textAnchor="middle" transform="rotate(-90 90 93)">
              VIVA
            </text>
          </svg>
        )}
      </div>

      {/* Real-time Color Legend Indicators */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
        <div className="flex items-center gap-1.5">
          <span 
            className="w-3.5 h-3.5 rounded-full border border-[#1A2822]/15 shadow-xs" 
            style={{ backgroundColor: capellada.hex }} 
          />
          <span className="text-[#51615A]">Capellada:</span>
          <span className="font-medium text-[#1A2822]">{capellada.name}</span>
        </div>

        <span className="text-[#B8C7BF]">·</span>

        <div className="flex items-center gap-1.5">
          <span 
            className="w-3.5 h-3.5 rounded-full border border-[#1A2822]/15 shadow-xs" 
            style={{ backgroundColor: talon.hex }} 
          />
          <span className="text-[#51615A]">Talón:</span>
          <span className="font-medium text-[#1A2822]">{talon.name}</span>
        </div>

        <span className="text-[#B8C7BF]">·</span>

        <div className="flex items-center gap-1.5">
          <span 
            className="w-3.5 h-3.5 rounded-full border border-[#1A2822]/15 shadow-xs" 
            style={{ backgroundColor: vivos.hex }} 
          />
          <span className="text-[#51615A]">Vivos:</span>
          <span className="font-medium text-[#1A2822]">{vivos.name}</span>
        </div>

        <span className="text-[#B8C7BF]">·</span>

        <div className="flex items-center gap-1.5">
          <span 
            className="w-3.5 h-3.5 rounded-full border border-[#1A2822]/15 shadow-xs" 
            style={{ backgroundColor: suela.hex }} 
          />
          <span className="text-[#51615A]">Suela:</span>
          <span className="font-medium text-[#1A2822]">{suela.name}</span>
        </div>
      </div>

    </div>
  );
};
