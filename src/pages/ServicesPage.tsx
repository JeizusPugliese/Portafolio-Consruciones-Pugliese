import { ArrowRight, BadgeCheck } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import ServiceCard from '../components/ui/ServiceCard';
import { Button } from '../components/ui/Button';
import services from '../data/services';
import { governancePillars, sectors } from '../data/site';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Capacidades integradas para proyectos que necesitan más que mano de obra."
        description="La propuesta de valor de Pugliese está en la combinación de dirección, criterio y ejecución. Cada servicio responde a un tipo de necesidad concreta y a una exigencia real de cliente."
        image="/images/casa-campestre-2-03.jpg"
        metrics={[
          { value: '6', label: 'frentes de servicio' },
          { value: '30+', label: 'años de experiencia' },
          { value: '3', label: 'ciudades de atención' },
        ]}
        actions={[
          { label: 'Solicitar asesoría', to: '/contacto' },
          { label: 'Ver portafolio', to: '/portafolio', variant: 'dark' },
        ]}
      />

      <section className="section-spacing">
        <div className="container">
          <SectionHeading
            eyebrow="Qué hacemos"
            title="Servicios definidos para diseñar mejor, construir mejor y decidir con más claridad."
            description="Cada línea de servicio responde a una necesidad concreta: definir mejor, construir con control y entregar con respaldo."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} delay={index * 0.04} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white/65">
        <div className="container">
          <SectionHeading
            eyebrow="Sectores"
            title="Experiencia multisector sin perder foco ni lenguaje profesional."
            description="El mismo estándar de diseño no sirve para todos los segmentos. Por eso la narrativa y la solución técnica cambian según el tipo de proyecto."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {sectors.map((sector, index) => {
              const Icon = sector.icon;

              return (
                <Reveal key={sector.name} delay={index * 0.05}>
                  <article className="surface-card h-full p-6">
                    <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sand-100 text-sand-500">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-extrabold tracking-tight text-ink-950">
                      {sector.name}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-ink-600">
                      {sector.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container">
          <SectionHeading
            eyebrow="Cómo operamos"
            title="No basta con tener servicios: también importa cómo se gobiernan."
            description="El valor percibido aumenta cuando la empresa demuestra método, trazabilidad y capacidad de responder sin improvisación."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {governancePillars.map((pillar, index) => {
              const Icon = pillar.icon;

              return (
                <Reveal key={pillar.title} delay={index * 0.05}>
                  <article className="surface-card h-full p-6">
                    <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sand-100 text-sand-500">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-extrabold tracking-tight text-ink-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-ink-600">
                      {pillar.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-10">
        <div className="container">
          <Reveal className="overflow-hidden rounded-[2rem] bg-ink-950 p-8 text-white shadow-panel md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-sand-300">
                  <BadgeCheck size={14} />
                  Servicios con lógica de negocio
                </div>
                <h2 className="headline-balance text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                  Si el proyecto necesita claridad técnica y una presentación corporativa más fuerte, ya tienes la base correcta.
                </h2>
              </div>
              <Button to="/contacto">
                Solicitar reunión
                <ArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
