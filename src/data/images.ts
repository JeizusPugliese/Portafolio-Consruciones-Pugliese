export type ImageMetadata = {
  width: number;
  height: number;
};

export const imageMetadata: Record<string, ImageMetadata> = {
  '/images/casa.jpg': { width: 1599, height: 899 },
  '/images/construccion.jpg': { width: 899, height: 1599 },
  '/images/construccion2.jpg': { width: 899, height: 1599 },
  '/images/imagen 6.jpg': { width: 899, height: 1599 },
  '/images/imagen4.jpg': { width: 1600, height: 1200 },
  '/images/imagen5.jpg': { width: 1599, height: 899 },
  '/images/imagen7.jpg': { width: 899, height: 1599 },
  '/images/imagen8.jpg': { width: 899, height: 1599 },
};

export function getImageMetadata(src: string): ImageMetadata {
  return imageMetadata[src] ?? { width: 1200, height: 800 };
}
