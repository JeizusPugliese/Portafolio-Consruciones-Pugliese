import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import OptimizedImage from './OptimizedImage';

describe('OptimizedImage', () => {
  it('renders responsive image attributes for non-critical images', () => {
    render(
      <OptimizedImage
        src="/images/casa-campestre-1-01.jpeg"
        alt="Casa terminada por Construcciones Pugliese"
        width={1599}
        height={899}
        sizes="(min-width: 1024px) 33vw, 100vw"
      />,
    );

    const image = screen.getByRole('img', {
      name: /casa terminada/i,
    });

    expect(image).toHaveAttribute('loading', 'lazy');
    expect(image).toHaveAttribute('decoding', 'async');
    expect(image).toHaveAttribute('sizes', '(min-width: 1024px) 33vw, 100vw');
    expect(image).toHaveAttribute('width', '1599');
    expect(image).toHaveAttribute('height', '899');
  });

  it('prioritizes the main hero image without lazy loading', () => {
    render(
      <OptimizedImage
        src="/images/casa-campestre-3-01.jpg"
        alt="Edificio corporativo terminado"
        width={1599}
        height={899}
        priority
      />,
    );

    const image = screen.getByRole('img', {
      name: /edificio corporativo/i,
    });

    expect(image).not.toHaveAttribute('loading');
    expect(image).toHaveAttribute('fetchpriority', 'high');
  });
});
