import { FootwearModel, KitConfiguration, SizingRecommendation } from '../types';
import { BASE_PRICES, TRAVEL_ADDONS, WHATSAPP_CONTACT, COLOR_PALETTE, VIVOS_PALETTE, SUELAS_PALETTE } from '../data/products';

export function calculateKitTotal(
  model: FootwearModel,
  selectedAddonIds: string[],
  isCustomFit = false
): {
  basePrice: number;
  addonsTotal: number;
  customFitFee: number;
  total: number;
} {
  const basePrice = BASE_PRICES[model] || BASE_PRICES.fities;
  
  const addonsTotal = selectedAddonIds.reduce((sum, addonId) => {
    const found = TRAVEL_ADDONS.find((a) => a.id === addonId);
    return sum + (found ? found.price : 0);
  }, 0);

  // Custom 3D fit tailoring is offered as an artisanal craft service (0 ARS / included in price, but calculated cleanly)
  const customFitFee = isCustomFit ? 0 : 0;

  return {
    basePrice,
    addonsTotal,
    customFitFee,
    total: basePrice + addonsTotal + customFitFee,
  };
}

export function getSizingRecommendation(
  lengthCm: number | null,
  widthCm: number | null,
  instepCm: number | null
): SizingRecommendation {
  if (!lengthCm || lengthCm <= 0) {
    return {
      suggestedSize: 'Pendiente de medidas',
      footLengthRange: 'Ingresa tu largo en cm',
      isStandardFit: true,
      note: 'Ingresa el largo de tu pie (desde el talón hasta el dedo más largo) para calcular tu talle exacto.',
    };
  }

  let size = 'M (37-38)';
  let range = '23.5 - 24.7 cm';

  if (lengthCm < 22.0) {
    size = 'XS (34-35)';
    range = 'Menor a 22.0 cm';
  } else if (lengthCm < 23.5) {
    size = 'S (35-36)';
    range = '22.0 - 23.4 cm';
  } else if (lengthCm <= 24.8) {
    size = 'M (37-38)';
    range = '23.5 - 24.8 cm';
  } else if (lengthCm <= 26.2) {
    size = 'L (39-40)';
    range = '24.9 - 26.2 cm';
  } else if (lengthCm <= 27.6) {
    size = 'XL (41-42)';
    range = '26.3 - 27.6 cm';
  } else {
    size = 'XXL (43-44+)';
    range = 'Mayor a 27.7 cm';
  }

  // Check for wide foot or high instep alerts for bespoke artisan tailoring
  const isWide = widthCm !== null && widthCm > (lengthCm * 0.42);
  const isHighInstep = instepCm !== null && instepCm > (lengthCm * 0.95);

  let note = 'Calce estándar ergonómico recomendado.';
  let isStandardFit = true;

  if (isWide && isHighInstep) {
    note = 'Detectamos empeine alto y pie ancho: confeccionaremos tu par con ajuste elástico especial de mayor holgura sin cargo.';
    isStandardFit = false;
  } else if (isWide) {
    note = 'Detectamos metatarso ancho: adaptamos el corte de la puntera para evitar cualquier presión lateral.';
    isStandardFit = false;
  } else if (isHighInstep) {
    note = 'Detectamos empeine prominente: regulamos la tensión de los vivos elásticos para máxima comodidad.';
    isStandardFit = false;
  }

  return {
    suggestedSize: size,
    footLengthRange: range,
    isStandardFit,
    note,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateWhatsAppMessage(config: KitConfiguration): string {
  const { total, basePrice, addonsTotal } = calculateKitTotal(
    config.model,
    config.selectedAddons,
    config.measurements.isCustomFitSelected
  );

  const capelladaName = COLOR_PALETTE.find((c) => c.id === config.capelladaColor)?.name || config.capelladaColor;
  const talonName = COLOR_PALETTE.find((c) => c.id === config.talonColor)?.name || config.talonColor;
  const vivosName = VIVOS_PALETTE.find((c) => c.id === config.vivosColor)?.name || config.vivosColor;
  const suelaName = SUELAS_PALETTE.find((s) => s.id === config.suelaColor)?.name || config.suelaColor;

  const modelTitle = config.model === 'fities' ? 'Fities Técnicas (corte bajo)' : 'Buties Técnicas (botita tobillera)';

  const paymentMethodLabel = config.paymentMethod === 'mercadopago' 
    ? 'Mercado Pago (tarjetas de crédito, débito o dinero en cuenta)'
    : config.paymentMethod === 'transferencia'
    ? 'Transferencia Bancaria directa'
    : 'A convenir (Mercado Pago o Transferencia)';

  const shippingLabel = config.shippingProvince 
    ? `${config.shippingProvince}${config.shippingCity ? `, ${config.shippingCity}` : ''} (Envío a todo el país)`
    : 'Envío a acordar (Envíos a todo el país vía correo/transporte)';

  if (config.isGiftCard && config.giftCardData) {
    const { recipientName, senderName, customMessage } = config.giftCardData;
    return [
      `🎁 *¡HOLA VIVA CORAZÓN! QUIERO ENCARGAR UNA GIFT CARD DEDICADA*`,
      ``,
      `✨ *De parte de:* ${senderName || 'Anónimo/a'}`,
      `🎯 *Para:* ${recipientName || 'Alguien especial'}`,
      `💌 *Mensaje personalizado:* "${customMessage || '¡Para que dejes de patinarte en reformer y disfrutes tu práctica!'}"`,
      ``,
      `👟 *Modelo elegido para regalar:* ${modelTitle}`,
      `🎨 *Combinación preliminar sugerida:*`,
      `  • Capellada: ${capelladaName}`,
      `  • Talón: ${talonName}`,
      `  • Vivos elásticos: ${vivosName}`,
      `  • Suela (Grip): ${suelaName}`,
      ``,
      `📦 *Incluye Kit Base:* 1 par de calzado + colín anti-frizz + bolsa lavarropas combinada.`,
      config.selectedAddons.length > 0 ? `➕ *Agregados viajeros extra incluidos:*` : '',
      ...config.selectedAddons.map((id) => {
        const addon = TRAVEL_ADDONS.find((a) => a.id === id);
        return addon ? `  ✓ ${addon.name} (${formatCurrency(addon.price)})` : '';
      }).filter(Boolean),
      ``,
      `📐 *Talle y medidas:* A coordinar directamente con el/la destinatario/a mediante su voucher.`,
      `💳 *Medio de pago preferido:* ${paymentMethodLabel}`,
      `💰 *Monto total de la Gift Card:* ${formatCurrency(total)}`,
      ``,
      `¡Aguardo confirmación de datos para el pago y la entrega del voucher digital! Muchas gracias ✨`
    ].filter(line => line !== '').join('\n');
  }

  // Regular Order
  const recommendation = getSizingRecommendation(
    config.measurements.lengthCm,
    config.measurements.widthCm,
    config.measurements.instepCm
  );

  const lines = [
    `✨ *¡HOLA VIVA CORAZÓN! QUIERO ENCARGAR MI KIT PERSONALIZADO* ✨`,
    ``,
    `👤 *Cliente:* ${config.customerName || 'No especificado'}`,
    config.customerPhone ? `📱 *Teléfono:* ${config.customerPhone}` : '',
    ``,
    `👟 *MODELO SELECCIONADO:* ${modelTitle}`,
    `  • Precio base: ${formatCurrency(basePrice)}`,
    ``,
    `🎨 *COMBINACIÓN DE COLOR PERSONALIZADA:*`,
    `  • Capellada (Empeine/Frente): ${capelladaName}`,
    `  • Talón (Refuerzo posterior): ${talonName}`,
    `  • Vivos elásticos / sujeción: ${vivosName}`,
    `  • Suela (Grip antideslizante): ${suelaName}`,
    ``,
    `🎒 *CONTENIDO DEL KIT:*`,
    `  ✓ 1 par de calzado técnico antideslizante`,
    `  ✓ 1 colín / scrunchie anti-frizz a juego`,
    `  ✓ 1 bolsita apta lavarropas`,
  ];

  if (config.selectedAddons.length > 0) {
    lines.push(``, `➕ *AGREGADOS CARRY-ON / VIAJEROS SELECCIONADOS:*`);
    config.selectedAddons.forEach((id) => {
      const addon = TRAVEL_ADDONS.find((a) => a.id === id);
      if (addon) {
        lines.push(`  ✓ ${addon.name} — ${formatCurrency(addon.price)}`);
      }
    });
    lines.push(`  • Subtotal agregados: ${formatCurrency(addonsTotal)}`);
  }

  lines.push(
    ``,
    `📐 *MEDIDAS 3D (CALCE EXACTO):*`,
    `  • 1. Largo del pie: ${config.measurements.lengthCm ? `${config.measurements.lengthCm} cm` : 'A coordinar'}`,
    `  • 2. Ancho máximo: ${config.measurements.widthCm ? `${config.measurements.widthCm} cm` : 'Estándar'}`,
    `  • 3. Ancho de empeine: ${config.measurements.instepCm ? `${config.measurements.instepCm} cm` : 'Estándar'}`,
    `  • *Talle sugerido:* ${recommendation.suggestedSize}`,
    `  • *Tipo de calce:* ${config.measurements.isCustomFitSelected ? 'A medida artesanal' : recommendation.note}`,
    ``,
    `🚚 *ENVÍO NACIONAL:* ${shippingLabel}`,
    `💳 *MEDIO DE PAGO:* ${paymentMethodLabel}`
  );

  if (config.notes && config.notes.trim()) {
    lines.push(``, `📝 *NOTAS O PREFERENCIAS:* ${config.notes.trim()}`);
  }

  lines.push(
    ``,
    `💰 *TOTAL DEL PEDIDO:* ${formatCurrency(total)}`,
    ``,
    `_A punto de tener tu calzado fit. ¡Espero su confirmación para coordinar pago y entrega!_ 🧘‍♀️🤍`
  );

  return lines.filter(line => line !== '').join('\n');
}

export function generateWhatsAppUrl(config: KitConfiguration, customPhone = WHATSAPP_CONTACT.phone): string {
  const message = generateWhatsAppMessage(config);
  const cleanPhone = customPhone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
