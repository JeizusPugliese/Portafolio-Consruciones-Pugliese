import { ArrowRight } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { governancePillars, processSteps } from '../data/site';

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Proceso"
        title="Un método de trabajo que convierte incertidumbre en un proyecto más defendible."
        description="En construcción, la confianza no se genera con discurso. Se genera cuando alcance, presupuesto, cronograma y decisiones tienen una estructura visible."
        image="/images/casa-campestre-2-02.jpg"
        metrics={[
          { value: '4', label: 'etapas principales' },
          { value: '1', label: 'dirección integral' },
          { value: '0', label: 'espacio para improvisación' },
        ]}
        actions={[
          { label: 'Solicitar presupuesto', to: '/contacto' },
          { label: 'Ver proyectos', to: '/portafolio', variant: 'dark' },
        ]}
      />

      <section className="section-spacing">
        <div className="container">
          <SectionHeading
            eyebrow="Fases"
            title="Una secuencia clara para reducir incertidumbre antes, durante y después de construir."
            description="Cada fase define qué se revisa, quién decide, cómo se controla y qué evidencia queda documentada."
          />
          <div className="grid gap-6 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.05}>
                <article className="surface-card h-full p-7">
                  <p className="font-serif text-5xl text-sand-400">{step.step}</p>
                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink-950">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-ink-600">
                    {step.description}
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
            eyebrow="Control"
            title="Gobernanza de proyecto para que la ejecución sea tan sólida como la propuesta comercial."
            description="La gobernanza de obra permite controlar seguridad, calidad, presupuesto y comunicación sin depender de improvisación."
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
                <h2 className="headline-balance text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                  Si el proyecto necesita una hoja de ruta más seria, el proceso correcto vale tanto como la ejecución.
                </h2>
              </div>
              <Button to="/contacto">
                Agendar conversación
                <ArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
