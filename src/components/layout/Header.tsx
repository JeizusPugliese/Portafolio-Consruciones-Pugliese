import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { company, primaryNav } from '../../data/site';
import { Button } from '../ui/Button';
import SiteLogo from './SiteLogo';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto w-full max-w-[1400px] px-3 pt-3 sm:px-4">
        <div
          className={clsx(
            'relative rounded-full border px-4 py-3 transition-all duration-300 ease-premium lg:px-6',
            scrolled
              ? 'border-white/70 bg-white/88 shadow-soft backdrop-blur-xl'
              : 'border-white/60 bg-white/74 shadow-soft backdrop-blur-lg',
          )}
        >
          <div className="flex items-center justify-between gap-4">
            <SiteLogo onClick={closeMenu} />

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
              {primaryNav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    clsx(
                      'rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200',
                      isActive ? 'bg-ink-950 text-white' : 'text-ink-700 hover:text-ink-950',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Button
                to="/contacto"
                size="sm"
                className="hidden lg:inline-flex"
              >
                Solicitar presupuesto
              </Button>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/5 bg-white text-ink-950 lg:hidden"
                aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((current) => !current)}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="absolute inset-x-2 top-[calc(100%+0.75rem)] rounded-[1.75rem] border border-white/80 bg-white/95 p-4 shadow-soft backdrop-blur-xl lg:hidden">
              <nav className="flex flex-col gap-1" aria-label="Menú móvil">
                {primaryNav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMenu}
                    className="rounded-2xl px-4 py-3 text-sm font-semibold text-ink-800 transition-colors hover:bg-sand-100"
                  >
                    {item.label}
                  </Link>
                ))}
                <Button to="/contacto" onClick={closeMenu} className="mt-3 w-full justify-center">
                  Solicitar presupuesto
                </Button>
                <p className="mt-3 px-1 text-xs uppercase tracking-[0.2em] text-ink-600">
                  {company.tagline}
                </p>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
