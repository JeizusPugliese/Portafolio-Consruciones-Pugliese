import { describe, expect, it } from 'vitest';
import { fadeInUp } from './animation';

describe('fadeInUp', () => {
  it('keeps content visible before the intersection observer runs', () => {
    const animation = fadeInUp(0.15);

    expect(animation.initial.opacity).toBe(1);
    expect(animation.whileInView.opacity).toBe(1);
    expect(animation.transition.delay).toBe(0.15);
  });
});
