import clsx from 'clsx';
import Reveal from './Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  invert?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  invert = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={clsx(
        'mb-12 max-w-3xl',
        align === 'center' && 'mx-auto text-center',
      )}
    >
      <div
        className={clsx(
          'eyebrow',
          invert && 'border-white/15 bg-white/10 text-sand-300',
        )}
      >
        {eyebrow}
      </div>
      <h2
        className={clsx(
          'headline-balance mt-5 text-3xl font-extrabold tracking-tight md:text-5xl',
          invert ? 'text-white' : 'text-ink-950',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            'body-balance mt-4 text-base leading-8 md:text-lg',
            invert ? 'text-white/72' : 'text-ink-600',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
