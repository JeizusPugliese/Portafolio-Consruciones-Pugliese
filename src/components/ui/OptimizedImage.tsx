import type { ImgHTMLAttributes } from 'react';
import { getImageMetadata } from '../../data/images';

type OptimizedImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'decoding' | 'loading' | 'src' | 'width' | 'height'
> & {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'auto' | 'sync';
};

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  loading,
  decoding = 'async',
  sizes = '100vw',
  ...props
}: OptimizedImageProps) {
  const metadata = getImageMetadata(src);

  return (
    <img
      src={src}
      alt={alt}
      width={width ?? metadata.width}
      height={height ?? metadata.height}
      sizes={sizes}
      loading={priority ? undefined : (loading ?? 'lazy')}
      decoding={decoding}
      fetchPriority={priority ? 'high' : undefined}
      {...props}
    />
  );
}
