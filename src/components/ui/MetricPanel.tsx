import Reveal from './Reveal';
import type { Metric } from '../../types';

type MetricPanelProps = Metric & {
  delay?: number;
};

export default function MetricPanel({ value, suffix, label, description, delay = 0 }: MetricPanelProps) {
  return (
    <Reveal delay={delay}>
      <article className="surface-card h-full p-6">
        <div className="flex items-end gap-1">
          <p className="font-serif text-5xl leading-none text-sand-500 md:text-6xl">
            {value}
          </p>
          {suffix && <span className="pb-1 text-sm font-semibold text-ink-600">{suffix}</span>}
        </div>
        <p className="mt-4 text-sm font-extrabold uppercase tracking-[0.22em] text-ink-950">
          {label}
        </p>
        {description && <p className="mt-3 text-sm leading-7 text-ink-600">{description}</p>}
      </article>
    </Reveal>
  );
}
