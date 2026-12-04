import { FootMeasurements } from '../types';

export type MeasurementField = 'lengthCm' | 'widthCm' | 'instepCm';

export interface ErgonomicRange {
  min: number;
  max: number;
  label: string;
}

export const ERGONOMIC_RANGES: Record<MeasurementField, ErgonomicRange> = {
  lengthCm: { min: 20, max: 30, label: 'Largo del Pie' },
  widthCm: { min: 7, max: 12, label: 'Ancho Máximo' },
  instepCm: { min: 17, max: 28, label: 'Empeine' },
};

export interface FieldValidationResult {
  isUnusual: boolean;
  direction: 'low' | 'high' | null;
  message: string | null;
}

export type MeasurementsValidationResult = Record<MeasurementField, FieldValidationResult> & {
  hasAnyUnusual: boolean;
};

export function validateMeasurementField(
  field: MeasurementField,
  value: number | null | undefined
): FieldValidationResult {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return { isUnusual: false, direction: null, message: null };
  }

  const range = ERGONOMIC_RANGES[field];

  if (value < range.min) {
    return {
      isUnusual: true,
      direction: 'low',
      message: getFriendlyUnusualMessage(field, 'low', range),
    };
  }

  if (value > range.max) {
    return {
      isUnusual: true,
      direction: 'high',
      message: getFriendlyUnusualMessage(field, 'high', range),
    };
  }

  return { isUnusual: false, direction: null, message: null };
}

function getFriendlyUnusualMessage(
  field: MeasurementField,
  direction: 'low' | 'high',
  range: ErgonomicRange
): string {
  switch (field) {
    case 'lengthCm':
      return direction === 'low'
        ? `Es una medida inusual (menor a ${range.min} cm). Revisá si apoyaste bien el talón o activá el calce especial a medida.`
        : `Es una medida inusual (mayor a ${range.max} cm). Verificá la marca del dedo más largo o activá el calce especial sin cargo.`;
    case 'widthCm':
      return direction === 'low'
        ? `Es una medida inusual (menor a ${range.min} cm). Asegurate de medir de pie cargando todo tu peso.`
        : `Es una medida inusual (mayor a ${range.max} cm). Confirmá los puntos metatarsales; nuestro taller adapta la horma sin cargo.`;
    case 'instepCm':
      return direction === 'low'
        ? `Es una medida inusual (menor a ${range.min} cm). Recordá rodear el contorno completo sobre el puente del pie.`
        : `Es una medida inusual (mayor a ${range.max} cm). Calibraremos los vivos elásticos para darte comodidad sin presión.`;
  }
}

export function validateAllMeasurements(
  measurements: Pick<FootMeasurements, 'lengthCm' | 'widthCm' | 'instepCm'>
): MeasurementsValidationResult {
  const lengthCm = validateMeasurementField('lengthCm', measurements.lengthCm);
  const widthCm = validateMeasurementField('widthCm', measurements.widthCm);
  const instepCm = validateMeasurementField('instepCm', measurements.instepCm);

  return {
    lengthCm,
    widthCm,
    instepCm,
    hasAnyUnusual: lengthCm.isUnusual || widthCm.isUnusual || instepCm.isUnusual,
  };
}
