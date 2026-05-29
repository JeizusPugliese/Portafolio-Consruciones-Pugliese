import Reveal from './Reveal';
import type { Testimonial } from '../../types';

type TestimonialCardProps = {
  testimonial: Testimonial;
  delay?: number;
};

export default function TestimonialCard({ testimonial, delay = 0 }: TestimonialCardProps) {
  return (
    <Reveal delay={delay}>
      <article className="surface-card h-full p-7">
        <div className="mb-5 flex items-center justify-between">
          <span className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sand-500">
            {testimonial.rating}/5
          </span>
          <span className="font-serif text-5xl leading-none text-sand-300">“</span>
        </div>
        <p className="body-balance text-base leading-8 text-ink-700">
          {testimonial.quote}
        </p>
        <div className="mt-6 border-t border-black/6 pt-5">
          <p className="text-base font-extrabold text-ink-950">{testimonial.name}</p>
          <p className="mt-1 text-sm text-ink-600">
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
      </article>
    </Reveal>
  );
}
