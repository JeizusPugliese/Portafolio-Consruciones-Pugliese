import { ArrowRight } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { companyValues, leadership, storyTimeline } from '../data/site';

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Una firma construida sobre oficio, dirección técnica y confianza de largo plazo."
        description="Construcciones Pugliese combina trayectoria, control en obra y comunicación directa para acompañar proyectos donde la inversión exige método y respaldo."
        image="/images/casa-campestre-1-07.jpeg"
        metrics={[
          { value: '1994', label: 'inicio de trayectoria' },
          { value: '280+', label: 'obras entregadas' },
          { value: '3', label: 'ciudades base' },
        ]}
        actions={[
          { label: 'Hablar con nosotros', to: '/contacto' },
          { label: 'Ver proyectos', to: '/portafolio', variant: 'dark' },
        ]}
      />

      <section className="section-spacing">
        <div className="container">
          <SectionHeading
            eyebrow="Historia"
            title="Una trayectoria que evoluciona desde el oficio hacia una operación más integrada."
            description="La historia de la empresa se entiende desde tres frentes: experiencia acumulada, especialización técnica y capacidad de acompañar decisiones críticas."
          />
          <div className="grid gap-6 lg:grid-cols-4">
            {storyTimeline.map((item, index) => (
              <Reveal key={item.year} delay={index * 0.05}>
                <article className="surface-card h-full p-6">
                  <p className="font-serif text-5xl text-sand-500">{item.year}</p>
                  <h3 className="mt-4 text-xl font-extrabold tracking-tight text-ink-950">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-ink-600">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white/65">
        <div className="container">
          <SectionHeading
            eyebrow="Valores"
            title="Principios que se miden en obra, no solo en discurso."
            description="Calidad, presencia técnica y comunicación clara son criterios operativos que deben notarse desde la primera reunión hasta la entrega."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {companyValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal key={value.title} delay={index * 0.05}>
                  <article className="surface-card h-full p-6">
                    <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sand-100 text-sand-500">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-extrabold tracking-tight text-ink-950">
                      {value.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-ink-600">
                      {value.description}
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
            eyebrow="Equipo"
            title="Un liderazgo presentado con más criterio y menos recursos genéricos."
            description="En lugar de saturar la sección con stock imagery, el diseño mantiene una estética sobria y prioriza claridad de roles."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {leadership.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.05}>
                <article className="surface-card h-full p-7">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-ink-950 text-lg font-extrabold text-white">
                    {member.initials}
                  </div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-ink-950">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-sand-500">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-ink-600">{member.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.16} className="mt-10">
            <Button to="/contacto" variant="secondary">
              Iniciar conversación
              <ArrowRight size={16} />
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
