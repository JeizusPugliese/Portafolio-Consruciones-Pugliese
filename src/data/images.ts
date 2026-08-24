export type ImageMetadata = {
  width: number;
  height: number;
};

export const imageMetadata: Record<string, ImageMetadata> = {
  '/images/casa-campestre-1-01.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-02.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-03.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-04.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-05.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-06.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-07.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-08.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-09.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-10.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-11.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-12.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-13.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-14.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-15.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-1-16.jpeg': { width: 1600, height: 1200 },
  '/images/casa-campestre-2-01.jpg': { width: 899, height: 1599 },
  '/images/casa-campestre-2-02.jpg': { width: 1600, height: 1200 },
  '/images/casa-campestre-2-03.jpg': { width: 1599, height: 899 },
  '/images/casa-campestre-2-04.jpg': { width: 899, height: 1599 },
  '/images/casa-campestre-2-05.jpg': { width: 899, height: 1599 },
  '/images/casa-campestre-3-01.jpg': { width: 1599, height: 899 },
  '/images/casa-campestre-3-02.jpg': { width: 899, height: 1599 },
  '/images/sitio-recreativo-01.jpeg': { width: 1280, height: 960 },
  '/images/sitio-recreativo-02.jpeg': { width: 960, height: 1280 },
  '/images/sitio-recreativo-03.jpeg': { width: 960, height: 1280 },
};

export function getImageMetadata(src: string): ImageMetadata {
  return imageMetadata[src] ?? { width: 1200, height: 800 };
}
