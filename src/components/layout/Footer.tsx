import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company, footerNav, offices } from '../../data/site';
import SiteLogo from './SiteLogo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-ink-950 text-white">
      <div className="container py-16">
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.2fr_0.8fr_0.9fr]">
          <div className="space-y-5">
            <SiteLogo light />
            <p className="max-w-xl text-sm leading-7 text-white/72">
              {company.description}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`mailto:${company.email}`}
                className="surface-card-dark flex items-center gap-3 p-4 transition-colors hover:border-white/20"
              >
                <Mail size={18} className="text-sand-300" />
                <span className="text-sm text-white/80">{company.email}</span>
              </a>
              <a
                href={`tel:+${company.phoneRaw}`}
                className="surface-card-dark flex items-center gap-3 p-4 transition-colors hover:border-white/20"
              >
                <Phone size={18} className="text-sand-300" />
                <span className="text-sm text-white/80">{company.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-white/45">
              Navegación
            </p>
            <div className="grid gap-2">
              {footerNav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="inline-flex items-center gap-2 text-sm text-white/72 transition-colors hover:text-white"
                >
                  {item.label}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-white/45">
              Cobertura
            </p>
            <div className="space-y-3">
              {offices.map((office) => (
                <div key={office.city} className="surface-card-dark p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                    <MapPin size={16} className="text-sand-300" />
                    {office.city}
                  </div>
                  <p className="text-sm leading-6 text-white/68">{office.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-sm text-white/52 md:flex-row md:items-center md:justify-between">
          <p>© {year} Construcciones Pugliese. Todos los derechos reservados.</p>
          <p>{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

