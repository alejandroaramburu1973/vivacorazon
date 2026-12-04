export type FootwearModel = 'fities' | 'buties';

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  description: string;
}

export interface AddonOption {
  id: string;
  name: string;
  description: string;
  price: number;
  iconName: string;
  category: 'higiene' | 'viaje' | 'confort';
}

export interface FootMeasurements {
  lengthCm: number | null; // Largo del pie
  widthCm: number | null;  // Ancho máximo
  instepCm: number | null; // Empeine
  standardSizePreference?: string;
  isCustomFitSelected?: boolean;
}

export interface KitConfiguration {
  model: FootwearModel;
  capelladaColor: string; // color ID
  talonColor: string;     // color ID
  vivosColor: string;     // color ID
  suelaColor: string;     // color ID para la suela antideslizante
  selectedAddons: string[]; // addon IDs
  measurements: FootMeasurements;
  customerName: string;
  customerPhone: string;
  paymentMethod?: 'mercadopago' | 'transferencia' | 'a_convenir';
  shippingProvince?: string;
  shippingCity?: string;
  notes: string;
  isGiftCard: boolean;
  giftCardData?: {
    recipientName: string;
    senderName: string;
    customMessage: string;
    amount?: number;
  };
}

export interface SizingRecommendation {
  suggestedSize: string;
  footLengthRange: string;
  isStandardFit: boolean;
  note: string;
}
