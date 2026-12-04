import { ColorOption, AddonOption, FootwearModel } from '../types';

export const BASE_PRICES: Record<FootwearModel, number> = {
  fities: 38500, // ARS
  buties: 44000, // ARS
};

export const COLOR_PALETTE: ColorOption[] = [
  { id: 'carbon', name: 'Carbón Matte', hex: '#1C1917', description: 'Negro mineral sobrio, resistente a todo el polvo del estudio' },
  { id: 'seda', name: 'Blanco Seda', hex: '#F5F5F0', description: 'Tono marfil inmaculado para amantes del minimalismo puro' },
  { id: 'nude', name: 'Almendra Nude', hex: '#D6C0B3', description: 'Beige arena cálido, se funde con la piel en la colchoneta' },
  { id: 'terracota', name: 'Terracota Suave', hex: '#C27D68', description: 'Tierra tostada artesanal con energía terrenal' },
  { id: 'salvia', name: 'Salvia Zen', hex: '#94A396', description: 'Verde herbal sereno inspirado en eucaliptos de estudio' },
  { id: 'lavanda', name: 'Lavanda Bruma', hex: '#B8B3C8', description: 'Púrpura ceniza etéreo y relajante' },
  { id: 'medianoche', name: 'Azul Medianoche', hex: '#1E293B', description: 'Azul profundo técnico de alta fijación visual' },
  { id: 'grafito', name: 'Gris Grafito', hex: '#64748B', description: 'Gris neutro urbano, balance perfecto entre claridad y resistencia' },
];

export const VIVOS_PALETTE: ColorOption[] = [
  { id: 'carbon', name: 'Negro Matte', hex: '#1C1917', description: 'Sujeción de alto impacto visual' },
  { id: 'seda', name: 'Blanco Crudo', hex: '#F5F5F0', description: 'Contraste limpio' },
  { id: 'nude', name: 'Almendra', hex: '#D6C0B3', description: 'Tono neutro suave' },
  { id: 'terracota', name: 'Terracota', hex: '#C27D68', description: 'Acento terroso' },
  { id: 'salvia', name: 'Salvia', hex: '#94A396', description: 'Detalle natural' },
  { id: 'lavanda', name: 'Lavanda', hex: '#B8B3C8', description: 'Toque pastel etéreo' },
  { id: 'dorado', name: 'Arena Dorada', hex: '#C8A97E', description: 'Reflejo cálido sutil' },
];

export const SUELAS_PALETTE: ColorOption[] = [
  { id: 'rosa_claro', name: 'Rosa Claro', hex: '#F4B8C5', description: 'Rosa claro suave, luminoso y delicado' },
  { id: 'salmon', name: 'Salmón', hex: '#FA8471', description: 'Tono salmón enérgico con agarre antideslizante' },
  { id: 'fucsia', name: 'Fucsia', hex: '#D92576', description: 'Fucsia vibrante de alta visibilidad' },
  { id: 'plateado', name: 'Plateado', hex: '#C0C0C0', description: 'Plateado técnico con reflejos minerales' },
  { id: 'negro', name: 'Negro', hex: '#1C1917', description: 'Negro clásico de máxima fricción y durabilidad' },
];

export const TRAVEL_ADDONS: AddonOption[] = [
  {
    id: 'toalla',
    name: 'Toalla Compacta Microfibra',
    description: 'Secado ultra-rápido (absorbe 4x su peso). Cabe en un puño para no apoyar la cara en cualquier lado.',
    price: 9500,
    iconName: 'Sparkles',
    category: 'higiene',
  },
  {
    id: 'munequera',
    name: 'Muñequera Antitranspirante',
    description: 'Algodón bouclé absorbente para mantener las manos secas y el agarre 100% firme en la barra.',
    price: 6200,
    iconName: 'Flame',
    category: 'confort',
  },
  {
    id: 'panuelo',
    name: 'Pañuelo Suave de Algodón Orgánico',
    description: 'Reutilizable y lavable, porque los rollos descartables del gimnasio raspan y contaminan.',
    price: 4800,
    iconName: 'Feather',
    category: 'higiene',
  },
  {
    id: 'antifaz',
    name: 'Antifaz de Dormir Blackout',
    description: 'Seda satinada acolchada con banda elástica anatómica sin presión. Bloqueo 100% de luz en cabina o siesta.',
    price: 8900,
    iconName: 'Moon',
    category: 'viaje',
  },
  {
    id: 'tapones',
    name: 'Tapones de Oído de Silicona + Estuche',
    description: 'Silicona médica moldeable en cápsula higiénica hermética para silenciar turbinas o música ajena.',
    price: 5400,
    iconName: 'VolumeX',
    category: 'viaje',
  },
  {
    id: 'traba_mochila',
    name: 'Traba Elástica + Broche Carry-on',
    description: 'Correa elástica con broche para asegurar tu mochila al equipaje.',
    price: 5900,
    iconName: 'Paperclip',
    category: 'viaje',
  },
  {
    id: 'cepillo',
    name: 'Cepillo de Dientes de Bambú Viajero',
    description: 'Cerdas de carbón activado con funda cilíndrica ventilada para salir del estudio directo a tu día.',
    price: 4900,
    iconName: 'Smile',
    category: 'higiene',
  },
  {
    id: 'senalador',
    name: 'Señalador de Libros Magnético',
    description: 'Cierre imantado suave con frase exclusiva de Viva Corazón para tus lecturas entre sesiones.',
    price: 3200,
    iconName: 'Bookmark',
    category: 'confort',
  },
];

export const MODEL_SPECS = {
  fities: {
    id: 'fities',
    name: 'Fities',
    tagline: 'Corte bajo, ergonómico con doble banda cruzada de sujeción',
    description: 'Diseñadas para libertad plantar y táctil sobre el reformer o mat, con agarre antideslizante de silicona inyectada de alta adherencia.',
    bestFor: 'Pilates Reformer, Mat Yoga, Barre, Estiramiento activo',
    weight: '78 gramos (el par)',
    features: [
      'Grip técnico hexagonal que no patina ni con sudor',
      'Vivos elásticos anatómicos que no cortan la circulación',
      'Tejido respirable de secado rápido',
      'Costuras planas anti-roce interior',
    ],
  },
  buties: {
    id: 'buties',
    name: 'Buties',
    tagline: 'Media botita tobillera envolvente para soporte y confort térmico',
    description: 'Protección integral del tobillo con ajuste suave y base de máxima tracción. Ideales para estudios fríos, yoga aéreo, viajes en avión y relax sin pisar suelos dudosos.',
    bestFor: 'Reformer en invierno, Yoga aéreo, Vuelos de larga distancia, Hoteles y relax',
    weight: '98 gramos (el par)',
    features: [
      'Caña elástica suave que abraza el tobillo sin apretar',
      'Base de tracción extendida desde talón hasta metatarso',
      'Barrera higiénica total contra bacterias de piso',
      'Plegable al tamaño de una manzana en tu carry-on',
    ],
  },
};

export interface StorytellingQuote {
  valueLabel: string;
  highlight: string;
  punchline: string;
}

export const CHEEKY_QUOTES: StorytellingQuote[] = [
  {
    valueLabel: 'Estabilidad',
    highlight: 'Equilibrio en cada postura',
    punchline: 'La fuerza, precisión y flexibilidad sí eran posibles juntas.',
  },
  {
    valueLabel: 'Higiene',
    highlight: 'Pies impecables a cada paso',
    punchline: 'La suciedad ya no es parte de los movimientos que te importan.',
  },
  {
    valueLabel: 'Tracción',
    highlight: '¿Resbalarte en una flexión de caderas en el box?',
    punchline: 'No, gracias. Tu coxis y tu dignidad te lo van a agradecer.',
  },
  {
    valueLabel: 'Ligereza',
    highlight: 'Enrollable y ultraliviano',
    punchline: 'Un kit completo sin pagar equipaje extra.',
  },
];

export const PAYMENT_AND_SHIPPING = {
  shippingHeadline: 'Envíos a todo el país',
  shippingSubtext: 'Llegamos a cada rincón de Argentina vía Correo Argentino y Andreani.',
  paymentHeadline: 'Transferencia y todos los medios de pago de Mercado Pago',
  paymentSubtext: 'Pagá con transferencia bancaria directa o elegí tu medio preferido a través de Mercado Pago (tarjetas de crédito en cuotas, tarjetas de débito o dinero en cuenta).',
};

export const WHATSAPP_CONTACT = {
  phone: '5491138492040',
  displayPhone: '+54 9 11 3849-2040',
  instagram: '@vivacorazon.ok',
};
