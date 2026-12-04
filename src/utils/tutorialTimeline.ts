export interface TutorialChapter {
  id: number;
  fieldKey: 'lengthCm' | 'widthCm' | 'instepCm';
  title: string;
  shortLabel: string;
  startSec: number;
  endSec: number;
  caption: string;
  tapeTip: string;
}

export const TOTAL_TUTORIAL_DURATION_SEC = 24;

export const TUTORIAL_CHAPTERS: TutorialChapter[] = [
  {
    id: 1,
    fieldKey: 'lengthCm',
    title: '1. Largo del Pie con Cinta Métrica',
    shortLabel: '1. Largo',
    startSec: 0,
    endSec: 8,
    caption:
      'Apoyá el talón firme contra una pared o zócalo. Extendé la cinta métrica plana en el suelo desde el cero en la pared hasta la punta del dedo más largo (puede ser el 2° dedo).',
    tapeTip: 'Tip de taller: medí de pie con tu peso apoyado y la cinta bien tensa y recta.',
  },
  {
    id: 2,
    fieldKey: 'widthCm',
    title: '2. Ancho Máximo (Metatarsos)',
    shortLabel: '2. Ancho',
    startSec: 8,
    endSec: 16,
    caption:
      'Con la planta apoyada cargando tu peso normal, pasá la cinta métrica transversalmente uniendo los dos puntos óseos más salientes del antepié (juanete y base del 5° dedo).',
    tapeTip: 'Tip de taller: no levantes el talón ni curves la cinta sobre los dedos.',
  },
  {
    id: 3,
    fieldKey: 'instepCm',
    title: '3. Contorno del Empeine',
    shortLabel: '3. Empeine',
    startSec: 16,
    endSec: 24,
    caption:
      'Rodeá el pie con la cinta métrica flexible pasando por el punto más alto del arco dorsal hasta tocar la planta por debajo, al ras de la piel sin ajustar de más.',
    tapeTip: 'Tip de taller: la cinta debe acompañar la curva suavemente sin estrangular.',
  },
];

export function getChapterAtTime(currentTimeSec: number): TutorialChapter {
  const clamped = Math.max(0, Math.min(currentTimeSec, TOTAL_TUTORIAL_DURATION_SEC));
  return (
    TUTORIAL_CHAPTERS.find((c) => clamped >= c.startSec && clamped < c.endSec) ||
    TUTORIAL_CHAPTERS[TUTORIAL_CHAPTERS.length - 1]
  );
}

export function getChapterProgress(currentTimeSec: number, chapter: TutorialChapter): number {
  const span = chapter.endSec - chapter.startSec;
  if (span <= 0) return 1;
  return Math.max(0, Math.min(1, (currentTimeSec - chapter.startSec) / span));
}

export function formatVideoTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
