export interface Review {
  id: string;
  author: string;
  location: string;
  roleOrTag: string;
  category: 'pilates' | 'yoga' | 'viaje' | 'medida';
  modelUsed: string;
  rating: number;
  date: string;
  quoteTitle: string;
  feedbackText: string;
  verifiedBuyer: boolean;
}

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Camila Rossi',
    location: 'Palermo, CABA',
    roleOrTag: 'Instructora de Pilates Reformer',
    category: 'pilates',
    modelUsed: 'Fities Técnicas (Carbón & Terracota)',
    rating: 5,
    date: 'Hace 3 días',
    quoteTitle: '“Mis alumnas me preguntaron dónde las conseguí porque no me patiné ni un milímetro”',
    feedbackText:
      'En mi estudio siempre veía a las alumnas patinarse en la tabla de salto o usar medias con puntitos plásticos que se desprenden al segundo lavado. Con las Fities el agarre en la barra y en el carro es milimétrico. Te cambia la seguridad en posturas de torsión y equilibrio.',
    verifiedBuyer: true,
  },
  {
    id: 'rev-2',
    author: 'Valentina Morales',
    location: 'Córdoba Capital',
    roleOrTag: 'Practicante de Ashtanga Yoga',
    category: 'yoga',
    modelUsed: 'Fities Técnicas (Salvia & Almendra)',
    rating: 5,
    date: 'Hace 1 semana',
    quoteTitle: '“Hacer perro boca abajo sin sentir que me abro de piernas sobre el mat resbaloso”',
    feedbackText:
      'Tener las manos secas y los pies con tracción real en plena práctica intensa no tiene precio. Además, la tranquilidad de no apoyar la piel descalza en el suelo del estudio cuando termino la clase. Se sienten como una segunda piel.',
    verifiedBuyer: true,
  },
  {
    id: 'rev-3',
    author: 'Sofía Benítez',
    location: 'Rosario, Santa Fe',
    roleOrTag: 'Vuelo BsAs - Madrid (Viaje de 12hs)',
    category: 'viaje',
    modelUsed: 'Buties Técnicas (Blanco Seda)',
    rating: 5,
    date: 'Hace 2 semanas',
    quoteTitle: '“La salvación absoluta para no sufrir el frío del avión ni andar en medias dudosas”',
    feedbackText:
      'En los vuelos largos me sacaba las zapatillas y me congelaba, o me daba asco pararme al baño en medias. Las Buties abrazan el tobillo sin cortar la circulación, aíslan del frío de la cabina y la bolsita mesh es perfecta para guardarlas en la mochila sin ensuciar nada.',
    verifiedBuyer: true,
  },
  {
    id: 'rev-4',
    author: 'Lucía Giménez',
    location: 'San Isidro, Prov. BsAs',
    roleOrTag: 'Empeine alto & Pie ancho',
    category: 'medida',
    modelUsed: 'Kit Fities Personalizado a Medida',
    rating: 5,
    date: 'Hace 2 semanas',
    quoteTitle: '“Tenía miedo de que me estrangularan el empeine y el calce 3D fue quirúrgico”',
    feedbackText:
      'Tengo el empeine bastante pronunciado y las medias de compresión comunes me terminaban doliendo a los 20 minutos. Cargué las medidas en la web, me asesoraron por WhatsApp con la mayor calidez y el ajuste elástico no deja ni una marca en la piel. Confección artesanal de verdad.',
    verifiedBuyer: true,
  },
  {
    id: 'rev-5',
    author: 'Martín D’Agostino',
    location: 'Godoy Cruz, Mendoza',
    roleOrTag: 'Regalo Gift Card Digital',
    category: 'pilates',
    modelUsed: 'Gift Card Digital Canjeada',
    rating: 5,
    date: 'Hace 3 semanas',
    quoteTitle: '“El mejor regalo que le hice: ella eligió colores y talle sin margen de error”',
    feedbackText:
      'Quería regalarle algo útil para sus clases de reformer pero ni idea de cuánto calzaba en cm ni sus colores favoritos. Le envié la tarjeta digital por WhatsApp, ella coordinó sus medidas y le llegaron por Andreani a Mendoza en 48hs. Quedó fascinada.',
    verifiedBuyer: true,
  },
  {
    id: 'rev-6',
    author: 'Paula Fernández',
    location: 'Mar del Plata, BsAs',
    roleOrTag: 'Pilates Mat & Barre',
    category: 'pilates',
    modelUsed: 'Pack Viajero con Toalla Compacta',
    rating: 5,
    date: 'Hace 1 mes',
    quoteTitle: '“La bolsita mesh para el lavarropas es la gloria: no toco nada al volver”',
    feedbackText:
      'Lo que más valoro es la higiene. Termino de entrenar en el piso, las pongo directo en la bolsita con la toallita compacta, y al llegar a casa va derecho al lavarropas en ciclo suave. Salen impecables y el grip sigue intacto tras 15 lavados.',
    verifiedBuyer: true,
  },
];
