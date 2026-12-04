import React from 'react';
import { CHEEKY_QUOTES } from '../data/products';
import { Check, Minus } from 'lucide-react';

interface ComparisonRow {
  variable: string;
  conventional: string;
  vivaCorazon: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    variable: 'Adherencia',
    conventional: 'Puntitos de silicona que se despegan y resbalan en el reformer o mat.',
    vivaCorazon: 'Base antideslizante de alta tracción para moverte con estabilidad real.',
  },
  {
    variable: 'Higiene',
    conventional: 'Absorbe humedad y suciedad del piso como una mopa.',
    vivaCorazon: 'Aísla tus pies del suelo y va directo al lavarropas en su bolsita.',
  },
  {
    variable: 'Peso',
    conventional: 'Liviana, pero sin estructura ni soporte firme en el talón.',
    vivaCorazon: 'Menos de 100 g el par, enrollable y con calce ergonómico que no se corre.',
  },
  {
    variable: 'Temporalidad',
    conventional: 'Se estira, pierde el agarre y se descarta en pocos lavados.',
    vivaCorazon: 'Confección duradera para todo el año: entrenás hoy y viajás siempre.',
  },
];

export const StorytellingBanner: React.FC = () => {
  return (
    <section className="bg-[#EBE8DF] py-16 md:py-24 border-b border-[#DFDDD3] scroll-mt-24" id="filosofia">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <p className="text-xs uppercase tracking-widest text-[#4A6B5D] font-semibold">
            Lo que siempre pensás y no decís en voz alta
          </p>
          <h2 className="text-3xl sm:text-4xl font-light text-[#1A2822] font-display tracking-tight text-balance">
            Para eso creamos tu calzado fit para el bienestar <br />
          </h2>
          <p className="text-sm sm:text-base text-[#51615A] leading-relaxed max-w-2xl mx-auto">
            <span className="block">Entrenás sin patinar y viajás con comodidad, no en modo supervivencia bacteriana.</span>
          </p>
        </div>

        {/* 4 Storytelling Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CHEEKY_QUOTES.map((quote, idx) => (
            <div
              key={idx}
              className="bg-[#FAF9F5] rounded-[32px] p-8 border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] hover:shadow-[0_16px_40px_rgba(26,40,34,0.08)] transition-all relative flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#4A6B5D]">
                  {quote.valueLabel}
                </span>
                <h3 className="text-xl sm:text-2xl font-normal text-[#1A2822] font-display">
                  {quote.highlight}
                </h3>
                <p className="text-sm sm:text-base text-[#51615A] leading-relaxed">
                  {quote.punchline}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Simple Comparative Table: Media convencional vs Calzado fit Viva Corazón */}
        <div className="mt-16 bg-[#FAF9F5] rounded-[32px] p-6 sm:p-10 border border-[#DFDDD3] shadow-[0_14px_38px_rgba(26,40,34,0.06)] space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4A6B5D] block">
                En cuatro variables
              </span>
              <h3 className="text-2xl sm:text-3xl font-light font-display text-[#1A2822]">
                ¿Por qué no es una &ldquo;simple media&rdquo;?
              </h3>
            </div>
            <p className="text-sm text-[#51615A] leading-relaxed md:text-right max-w-md">
              Lo tiene todo: antideslizante, higiénico, aislante y canchero.
            </p>
          </div>

          {/* Desktop & Tablet Comparative Table */}
          <div className="hidden sm:block overflow-hidden rounded-2xl border border-[#DFDDD3] bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DFDDD3]">
                  <th
                    scope="col"
                    className="w-[20%] py-4 px-5 text-xs font-semibold uppercase tracking-wider text-[#51615A] bg-[#F5F4EE]"
                  >
                    Variable
                  </th>
                  <th
                    scope="col"
                    className="w-[40%] py-4 px-5 text-xs font-semibold uppercase tracking-wider text-[#6B7A73] bg-[#F5F4EE] border-l border-[#DFDDD3]"
                  >
                    La media convencional
                  </th>
                  <th
                    scope="col"
                    className="w-[40%] py-4 px-5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F5] bg-[#1A2822] border-l border-[#1A2822]"
                  >
                    Calzado fit Viva Corazón
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5DC]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.variable} className="align-top">
                    <th
                      scope="row"
                      className="py-4 px-5 text-sm font-semibold text-[#1A2822] bg-[#FAF9F5]/60"
                    >
                      {row.variable}
                    </th>
                    <td className="py-4 px-5 text-sm text-[#51615A] leading-relaxed border-l border-[#E7E5DC]">
                      <div className="flex items-start gap-2.5">
                        <Minus className="w-4 h-4 text-[#9AA6A0] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{row.conventional}</span>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-sm font-medium text-[#1A2822] leading-relaxed bg-[#F4F8F6]/70 border-l border-[#DFDDD3]">
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#4A6B5D] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{row.vivaCorazon}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Clean Stacked Comparative Grid */}
          <div className="sm:hidden overflow-hidden rounded-2xl border border-[#DFDDD3] bg-white divide-y divide-[#E7E5DC]">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.variable} className="p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A6B5D]">
                  {row.variable}
                </p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-xs text-[#51615A] leading-relaxed">
                    <Minus className="w-3.5 h-3.5 text-[#9AA6A0] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-medium text-[#6B7A73]">Media convencional: </span>
                      <span>{row.conventional}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-xs font-medium text-[#1A2822] leading-relaxed bg-[#F4F8F6] rounded-xl p-2.5">
                    <Check className="w-3.5 h-3.5 text-[#4A6B5D] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-semibold text-[#1A2822]">Viva Corazón: </span>
                      <span>{row.vivaCorazon}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

