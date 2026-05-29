import clsx from 'clsx';
import { Link } from 'react-router-dom';

type SiteLogoProps = {
  light?: boolean;
  onClick?: () => void;
};

export default function SiteLogo({ light = false, onClick }: SiteLogoProps) {
  return (
    <Link
      to="/"
      className="flex items-center gap-3"
      aria-label="Ir al inicio de Construcciones Pugliese"
      onClick={onClick}
    >
      <div
        className={clsx(
          'flex h-12 w-12 items-center justify-center rounded-2xl border',
          light
            ? 'border-white/20 bg-white/10'
            : 'border-sand-200 bg-white shadow-soft',
        )}
      >
        <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
          <path d="M8 46h48v6H8z" fill={light ? '#f6f0e7' : '#101419'} />
          <path d="M14 46V24l10-7 10 7v22H14z" fill="#b97d34" />
          <path
            d="M36 46V18l9-4 9 4v28H36z"
            fill={light ? '#f6f0e7' : '#101419'}
            opacity="0.92"
          />
          <rect
            x="22"
            y="32"
            width="4"
            height="14"
            fill={light ? '#101419' : '#fdfaf5'}
            opacity="0.86"
          />
          <rect x="42" y="29" width="4" height="17" fill="#b97d34" />
        </svg>
      </div>
      <div className="min-w-0">
        <p
          className={clsx(
            'text-sm font-extrabold uppercase tracking-[0.22em]',
            light ? 'text-white' : 'text-ink-950',
          )}
        >
          Pugliese
        </p>
        <p
          className={clsx(
            'text-xs font-medium tracking-[0.16em]',
            light ? 'text-white/70' : 'text-ink-600',
          )}
        >
          Construcciones
        </p>
      </div>
    </Link>
  );
}
