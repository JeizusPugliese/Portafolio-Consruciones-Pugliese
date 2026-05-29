import { ArrowRight } from 'lucide-react';
import type { Metric } from '../../types';
import OptimizedImage from './OptimizedImage';
import Reveal from './Reveal';
import { Button } from './Button';

type HeroAction =
  | {
      label: string;
      variant?: 'primary' | 'secondary' | 'dark';
      to: string;
      href?: never;
    }
  | {
      label: string;
      variant?: 'primary' | 'secondary' | 'dark';
      href: string;
      to?: never;
    };

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  metrics?: Metric[];
  actions?: HeroAction[];
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  metrics = [],
  actions = [],
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-white">
      <OptimizedImage
        src={image}
        alt=""
        priority
        aria-hidden="true"
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/55 via-ink-950/82 to-ink-950" />
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="container relative py-24 md:py-32">
        <Reveal className="max-w-4xl">
          <div className="eyebrow border-white/15 bg-white/10 text-sand-300">
            {eyebrow}
          </div>
          <h1 className="headline-balance mt-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
            {title}
          </h1>
          <p className="body-balance mt-6 max-w-3xl text-base leading-8 text-white/72 md:text-lg">
            {description}
          </p>
          {actions.length > 0 && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {actions.map((action) =>
                action.to !== undefined ? (
                  <Button key={action.label} to={action.to} variant={action.variant ?? 'primary'}>
                    {action.label}
                    <ArrowRight size={16} />
                  </Button>
                ) : (
                  <Button key={action.label} href={action.href} variant={action.variant ?? 'primary'}>
                    {action.label}
                    <ArrowRight size={16} />
                  </Button>
                ),
              )}
            </div>
          )}
        </Reveal>

        {metrics.length > 0 && (
          <Reveal
            delay={0.12}
            className="mt-10 grid gap-4 md:grid-cols-3"
          >
            {metrics.map((metric) => (
              <article key={metric.label} className="surface-card-dark p-5">
                <p className="text-3xl font-extrabold text-white">{metric.value}</p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-sand-300">
                  {metric.label}
                </p>
                {metric.description && (
                  <p className="mt-3 text-sm leading-6 text-white/68">
                    {metric.description}
                  </p>
                )}
              </article>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
