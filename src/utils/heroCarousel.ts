import { FootwearModel } from '../types';

export interface HeroSlide {
  id: 'pilates' | 'viajes';
  indexLabel: string;
  categoryLabel: string;
  headline: string;
  headlineAccent: string;
  subtitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  targetModel: FootwearModel;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'pilates',
    indexLabel: '01',
    categoryLabel: 'Pilates & Yoga',
    headline: 'Entrená con tracción real.',
    headlineAccent: 'Las medias son del siglo pasado',
    subtitle:
      'Fities antideslizantes de corte bajo. Enrollables, lavables y cómodas como una segunda piel sobre el reformer o el mat.',
    primaryCtaLabel: 'Lookeá tus Fities',
    secondaryCtaLabel: 'Medí tu pie',
    targetModel: 'fities',
    imageSrc: '/src/assets/images/hero_pilates_fities_burgundy_1794589655823.jpg',
    imageAlt:
      'Viva Corazón calzado FIT para entrenar Pilates y Yoga, ultraflexibles, antideslizantes totales en bolsa apta lavarropas',
    objectPosition: 'object-[center_22%]',
  },
  {
    id: 'viajes',
    indexLabel: '02',
    categoryLabel: 'Viajes & Relax',
    headline: 'Pies protegidos, sin peso extra.',
    headlineAccent: 'Chau medias en el avión',
    subtitle:
      'Buties aislantes, enrollables y livianas que caben en tu mochila. Higiene real y comodidad en vuelos y escapadas.',
    primaryCtaLabel: 'Lookeá tus Buties',
    secondaryCtaLabel: 'Medí tu pie',
    targetModel: 'buties',
    imageSrc: '/src/assets/images/hero_travel_buties_cabin_1795196812104.jpg',
    imageAlt:
      'Viva Corazón calzado FIT para cabina de avión, liviano en bolsa apta lavarropas',
    objectPosition: 'object-center',
  },
];

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function getNextSlideIndex(currentIndex: number, total: number): number {
  return clampSlideIndex(currentIndex + 1, total);
}

export function getPrevSlideIndex(currentIndex: number, total: number): number {
  return clampSlideIndex(currentIndex - 1, total);
}
