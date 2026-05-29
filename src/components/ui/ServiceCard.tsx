import Reveal from './Reveal';
import type { Service } from '../../types';

type ServiceCardProps = Service & {
  delay?: number;
};

export default function ServiceCard({ icon: Icon, title, description, bullets, delay = 0 }: ServiceCardProps) {
  return (
    <Reveal delay={delay}>
      <article className="surface-card h-full p-7">
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sand-100 text-sand-500">
          <Icon size={24} />
        </div>
        <h3 className="text-2xl font-extrabold tracking-tight text-ink-950">
          {title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-ink-600">{description}</p>
        <ul className="mt-6 space-y-3">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-sm text-ink-700">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sand-400" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}
