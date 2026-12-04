import React, { useState, useEffect } from 'react';
import { Review, INITIAL_REVIEWS } from '../data/reviews';
import { Star, CheckCircle2, MessageSquare, Plus, Quote, Sparkles, X, Send } from 'lucide-react';
import { WHATSAPP_CONTACT } from '../data/products';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewLocation, setNewReviewLocation] = useState('');
  const [newReviewModel, setNewReviewModel] = useState('Fities Técnicas');
  const [newReviewCategory, setNewReviewCategory] = useState<'pilates' | 'yoga' | 'viaje' | 'medida'>('pilates');
  const [newReviewRating, setNewReviewRating] = useState<number>(5);
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewText, setNewReviewText] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Load any previously saved user reviews from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('viva_corazon_user_reviews');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReviews([...parsed, ...INITIAL_REVIEWS]);
        }
      }
    } catch {
      // fallback quietly
    }
  }, []);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewText.trim()) return;

    const newReview: Review = {
      id: `user-rev-${Date.now()}`,
      author: newReviewAuthor.trim(),
      location: newReviewLocation.trim() || 'Argentina',
      roleOrTag: 'Clienta Verificada',
      category: newReviewCategory,
      modelUsed: newReviewModel,
      rating: newReviewRating,
      date: 'Reciente',
      quoteTitle: newReviewTitle.trim() || `“Experiencia con ${newReviewModel}”`,
      feedbackText: newReviewText.trim(),
      verifiedBuyer: true,
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);

    try {
      const userAdded = updated.filter((r) => r.id.startsWith('user-rev-'));
      localStorage.setItem('viva_corazon_user_reviews', JSON.stringify(userAdded));
    } catch {
      // ignore storage limits
    }

    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      setIsModalOpen(false);
      // Reset form
      setNewReviewAuthor('');
      setNewReviewLocation('');
      setNewReviewTitle('');
      setNewReviewText('');
    }, 1800);
  };

  const filteredReviews = reviews.filter((rev) => {
    if (selectedCategory === 'todas') return true;
    return rev.category === selectedCategory;
  });

  const categories = [
    { id: 'todas', label: 'Todas las reseñas', count: reviews.length },
    { id: 'pilates', label: 'Pilates Reformer & Barre', count: reviews.filter((r) => r.category === 'pilates').length },
    { id: 'yoga', label: 'Yoga & Mat', count: reviews.filter((r) => r.category === 'yoga').length },
    { id: 'viaje', label: 'Viajes & Carry-On', count: reviews.filter((r) => r.category === 'viaje').length },
    { id: 'medida', label: 'Calce 3D a Medida', count: reviews.filter((r) => r.category === 'medida').length },
  ];

  return (
    <section id="reviews" className="py-24 bg-[#EBE8DF] border-t border-[#DFDDD3] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#D4D1C5]">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#4A6B5D] font-mono block mb-2">
              Feedback Real · Comunidad Viva Corazón
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#1A2822] leading-tight font-display">
              “El piso del estudio ya no es una amenaza.”
            </h2>
            <p className="mt-3 text-[#51615A] text-sm sm:text-base leading-relaxed">
              Testimonios textuales de quienes le dijeron chau a las medias convencionales 
              y eligieron a Viva Corazón para entrenar Pilates, Yoga o viajar.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Rating Summary Card */}
            <div className="bg-[#FAF9F5] px-5 py-3.5 rounded-[24px] border border-[#DFDDD3] shadow-[0_8px_24px_rgba(26,40,34,0.05)] flex items-center gap-3.5">
              <div className="text-2xl font-black text-[#1A2822] tabular-nums">
                4.9
              </div>
              <div>
                <div className="flex items-center text-[#EA856E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-[11px] text-[#51615A] font-medium">
                  +380 pares a medida confeccionados
                </p>
              </div>
            </div>

            {/* CTA to leave review */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#f58da6] text-[#1A2822] text-xs font-bold uppercase tracking-wider hover:bg-[#ed5e83] transition-all shadow-sm active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Dejar mi reseña</span>
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 py-8 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-[#1A2822] text-[#EFEFE8] shadow-xs'
                  : 'bg-[#FAF9F5] text-[#51615A] border border-[#DFDDD3] hover:border-[#8FA89C] hover:text-[#1A2822]'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                selectedCategory === cat.id ? 'bg-[#4A6B5D] text-[#EFEFE8]' : 'bg-[#EFEFE8] text-[#51615A]'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FAF9F5] rounded-[32px] p-6 sm:p-7 border border-[#DFDDD3] shadow-[0_12px_32px_rgba(26,40,34,0.05)] hover:shadow-[0_16px_40px_rgba(26,40,34,0.08)] transition-all flex flex-col justify-between relative group"
            >
              <div>
                {/* Header: Rating & Verified Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center text-[#EA856E]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <div className="flex items-center gap-1 text-[11px] font-medium text-[#1A2822] bg-[#DCE8E2] px-2.5 py-0.5 rounded-full border border-[#BCD6CB]">
                    <CheckCircle2 className="w-3 h-3 text-[#4A6B5D]" />
                    <span>{rev.roleOrTag}</span>
                  </div>
                </div>

                {/* Quote Title */}
                <h3 className="text-base font-semibold text-[#1A2822] leading-snug mb-3 font-display">
                  {rev.quoteTitle}
                </h3>

                {/* Textual Feedback */}
                <p className="text-xs sm:text-sm text-[#51615A] leading-relaxed font-normal">
                  {rev.feedbackText}
                </p>
              </div>

              {/* Footer: Author Info & Model */}
              <div className="mt-6 pt-4 border-t border-[#E6E3D8] flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#DCE8E2] text-[#1A2822] font-bold flex items-center justify-center text-xs border border-[#BCD6CB] shrink-0">
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <span className="font-semibold text-[#1A2822] block leading-tight">
                      {rev.author}
                    </span>
                    <span className="text-[11px] text-[#6B7A73] block">
                      {rev.location} · {rev.date}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-[#6B7A73] uppercase tracking-wider block font-mono">
                    Modelo
                  </span>
                  <span className="text-[11px] font-medium text-[#1A2822] block truncate max-w-[120px]" title={rev.modelUsed}>
                    {rev.modelUsed}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner with Instagram / Community invite */}
        <div className="mt-14 bg-[#FAF9F5] rounded-[36px] p-8 border border-[#DFDDD3] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_12px_32px_rgba(26,40,34,0.05)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1A2822] text-[#EFEFE8] flex items-center justify-center shrink-0">
              <Quote className="w-6 h-6 text-[#BCD6CB]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#1A2822]">
                ¿Sos profe de Pilates, Yoga o tenés tu propio estudio?
              </h4>
              <p className="text-xs text-[#51615A] mt-0.5">
                Escribinos por WhatsApp para equipar a tus alumnas con packs mayoristas y calce personalizado.
              </p>
            </div>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_CONTACT.phone}?text=${encodeURIComponent(
              'Hola Viva Corazón! Soy profe/estudio y me gustaría consultar por calzado fit para mis alumn@s.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1A2822] text-[#EFEFE8] text-xs font-semibold uppercase tracking-wider hover:bg-[#2A3E35] transition-all shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#BCD6CB]" />
            <span>Consultar por WhatsApp</span>
          </a>
        </div>

      </div>

      {/* Modal: Dejar Reseña */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2822]/60 backdrop-blur-xs p-4">
          <div className="bg-[#FAF9F5] rounded-[36px] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#DFDDD3] relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#EFEFE8] text-[#6B7A73] hover:text-[#1A2822] transition-colors"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-[11px] uppercase tracking-wider text-[#4A6B5D] font-mono block mb-1">
                Comunidad Viva Corazón
              </span>
              <h3 className="text-xl font-semibold text-[#1A2822] font-display">
                Compartí tu experiencia real
              </h3>
              <p className="text-xs text-[#51615A] mt-1">
                Tu opinión ayuda a otras personas a encontrar su calce perfecto y entrenar seguras.
              </p>
            </div>

            {submittedSuccess ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-12 h-12 bg-[#DCE8E2] text-[#1A2822] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-[#4A6B5D]" />
                </div>
                <h4 className="text-base font-bold text-[#1A2822]">¡Muchas gracias por tu feedback!</h4>
                <p className="text-xs text-[#51615A]">
                  Tu reseña ha sido incorporada a la comunidad de Viva Corazón.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4">
                
                {/* Rating Stars Selection */}
                <div>
                  <label className="block text-xs font-semibold text-[#1A2822] mb-1.5">
                    Calificación general:
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReviewRating(star)}
                        className="p-1 hover:scale-110 transition-transform focus:outline-hidden"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= newReviewRating
                              ? 'text-[#EA856E] fill-[#EA856E]'
                              : 'text-[#D4D1C5]'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs text-[#51615A] ml-2 font-mono">
                      {newReviewRating} de 5 estrellas
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A2822] mb-1">
                      Tu Nombre:
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Sofía L."
                      value={newReviewAuthor}
                      onChange={(e) => setNewReviewAuthor(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#D4D1C5] rounded-2xl focus:border-[#4A6B5D] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A2822] mb-1">
                      Ciudad o Provincia:
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: CABA, Rosario, Córdoba"
                      value={newReviewLocation}
                      onChange={(e) => setNewReviewLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#D4D1C5] rounded-2xl focus:border-[#4A6B5D] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A2822] mb-1">
                      Modelo utilizado:
                    </label>
                    <select
                      value={newReviewModel}
                      onChange={(e) => setNewReviewModel(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs border border-[#D4D1C5] rounded-2xl focus:border-[#4A6B5D] focus:outline-hidden bg-white"
                    >
                      <option value="Fities Técnicas">Fities Técnicas</option>
                      <option value="Buties Técnicas">Buties Técnicas</option>
                      <option value="Pack Viajero">Pack Viajero</option>
                      <option value="Kit a Medida">Kit a Medida Especial</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A2822] mb-1">
                      Disciplina o uso:
                    </label>
                    <select
                      value={newReviewCategory}
                      onChange={(e) => setNewReviewCategory(e.target.value as any)}
                      className="w-full px-3 py-2.5 text-xs border border-[#D4D1C5] rounded-2xl focus:border-[#4A6B5D] focus:outline-hidden bg-white"
                    >
                      <option value="pilates">Pilates Reformer / Barre</option>
                      <option value="yoga">Yoga / Mat</option>
                      <option value="viaje">Viajes / Relax</option>
                      <option value="medida">Calce a Medida 3D</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1A2822] mb-1">
                    Título o frase destacada:
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Excelente agarre en la tabla de salto"
                    value={newReviewTitle}
                    onChange={(e) => setNewReviewTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#D4D1C5] rounded-2xl focus:border-[#4A6B5D] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1A2822] mb-1">
                    Tu opinión o feedback textual:
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Contanos cómo sentiste el calzado en tu práctica, el calce, los lavados o el viaje..."
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#D4D1C5] rounded-2xl focus:border-[#4A6B5D] focus:outline-hidden leading-relaxed resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded-full border border-[#D4D1C5] text-xs font-semibold text-[#51615A] hover:bg-[#EFEFE8] transition-colors"
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#f58da6] text-[#1A2822] text-xs font-bold uppercase tracking-wider hover:bg-[#ed5e83] transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publicar Reseña</span>
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
};
