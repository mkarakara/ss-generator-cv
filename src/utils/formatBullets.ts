import type { DensityMode, FontFamily, FontSizeScale, PhotoShape } from '../types/cv';

export function parseBullets(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.replace(/^[\s•\-*]+/, '').trim())
    .filter(Boolean);
}

export function getFontStack(font: FontFamily): string {
  switch (font) {
    case 'jakarta':
      return '"Plus Jakarta Sans", Inter, system-ui, sans-serif';
    case 'lora':
      return 'Lora, Georgia, Cambria, "Times New Roman", serif';
    case 'inter':
    default:
      return 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  }
}

export function getBodyFontPt(scale: FontSizeScale): string {
  switch (scale) {
    case 'sm':
      return '9pt';
    case 'lg':
      return '10.5pt';
    case 'md':
    default:
      return '9.5pt';
  }
}

export function getDensityClasses(density: DensityMode): string {
  switch (density) {
    case 'compact':
      return 'gap-3.5 py-[11mm]';
    case 'relaxed':
      return 'gap-7 py-[16mm]';
    case 'normal':
    default:
      return 'gap-5 py-[14mm]';
  }
}

export function getPhotoShapeClass(shape: PhotoShape): string {
  switch (shape) {
    case 'rounded':
      return 'rounded-xl';
    case 'square':
      return 'rounded-none';
    case 'circle':
    default:
      return 'rounded-full';
  }
}
