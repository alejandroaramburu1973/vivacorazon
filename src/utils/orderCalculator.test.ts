import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateKitTotal, getSizingRecommendation, generateWhatsAppMessage, generateWhatsAppUrl } from './orderCalculator';
import { KitConfiguration } from '../types';

test('calculateKitTotal calculates base price and increments addons', () => {
  // Fities base price
  const fitiesBase = calculateKitTotal('fities', []);
  assert.equal(fitiesBase.basePrice, 38500);
  assert.equal(fitiesBase.addonsTotal, 0);
  assert.equal(fitiesBase.total, 38500);

  // Buties base price
  const butiesBase = calculateKitTotal('buties', []);
  assert.equal(butiesBase.basePrice, 44000);
  assert.equal(butiesBase.total, 44000);

  // Buties with toalla (9500) and munequera (6200)
  const butiesWithAddons = calculateKitTotal('buties', ['toalla', 'munequera']);
  assert.equal(butiesWithAddons.addonsTotal, 15700);
  assert.equal(butiesWithAddons.total, 44000 + 15700);
});

test('getSizingRecommendation accurately maps foot length and alerts on wide instep', () => {
  // Missing length
  const empty = getSizingRecommendation(null, null, null);
  assert.equal(empty.suggestedSize, 'Pendiente de medidas');

  // Length 24.2 cm -> M (37-38)
  const regularM = getSizingRecommendation(24.2, 9.0, 22.0);
  assert.equal(regularM.suggestedSize, 'M (37-38)');
  assert.equal(regularM.isStandardFit, true);

  // Length 25.5 cm -> L (39-40)
  const regularL = getSizingRecommendation(25.5, 9.5, 23.5);
  assert.equal(regularL.suggestedSize, 'L (39-40)');

  // Length 24.0 cm with unusually wide metatarsus (> 24 * 0.42 = 10.08cm) -> triggers wide fit notice
  const wideFoot = getSizingRecommendation(24.0, 10.5, 22.0);
  assert.equal(wideFoot.suggestedSize, 'M (37-38)');
  assert.equal(wideFoot.isStandardFit, false);
  assert.match(wideFoot.note, /metatarso ancho/i);
});

test('generateWhatsAppMessage and URL contains order details and customer info', () => {
  const config: KitConfiguration = {
    model: 'fities',
    capelladaColor: 'carbon',
    talonColor: 'seda',
    vivosColor: 'terracota',
    suelaColor: 'salmon',
    selectedAddons: ['toalla'],
    measurements: {
      lengthCm: 24.5,
      widthCm: 9.3,
      instepCm: 22.0,
      isCustomFitSelected: false,
    },
    customerName: 'Lucía Giménez',
    customerPhone: '1155443322',
    paymentMethod: 'mercadopago',
    shippingProvince: 'Córdoba',
    shippingCity: 'Villa Carlos Paz',
    notes: 'Las necesito antes del viernes para una masterclass',
    isGiftCard: false,
  };

  const message = generateWhatsAppMessage(config);
  assert.match(message, /HOLA VIVA CORAZÓN/);
  assert.match(message, /Lucía Giménez/);
  assert.match(message, /Fities Técnicas/);
  assert.match(message, /Carbón Matte/);
  assert.match(message, /Blanco Seda/);
  assert.match(message, /Terracota/);
  assert.match(message, /Salmón/);
  assert.match(message, /Toalla Compacta Microfibra/);
  assert.match(message, /24\.5 cm/);
  assert.match(message, /Mercado Pago/);
  assert.match(message, /Córdoba/);

  const url = generateWhatsAppUrl(config, '5491138492040');
  assert.match(url, /^https:\/\/wa\.me\/5491138492040\?text=/);
});

test('generateWhatsAppMessage handles gift card mode correctly', () => {
  const giftCardConfig: KitConfiguration = {
    model: 'buties',
    capelladaColor: 'nude',
    talonColor: 'salvia',
    vivosColor: 'dorado',
    suelaColor: 'negro',
    selectedAddons: ['antifaz'],
    measurements: {
      lengthCm: null,
      widthCm: null,
      instepCm: null,
    },
    paymentMethod: 'transferencia',
    customerName: 'Martina',
    customerPhone: '',
    notes: '',
    isGiftCard: true,
    giftCardData: {
      recipientName: 'Sofía',
      senderName: 'Martina',
      customMessage: 'Para que tus pies dejen de sufrir en reformer amiga!',
    },
  };

  const message = generateWhatsAppMessage(giftCardConfig);
  assert.match(message, /HOLA VIVA CORAZÓN/);
  assert.match(message, /GIFT CARD DEDICADA/);
  assert.match(message, /De parte de:\* Martina/);
  assert.match(message, /Para:\* Sofía/);
  assert.match(message, /Para que tus pies dejen de sufrir/);
  assert.match(message, /Transferencia Bancaria/);
});
