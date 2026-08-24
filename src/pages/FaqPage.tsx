import PageHero from '../components/ui/PageHero';
import FaqAccordion from '../components/ui/FaqAccordion';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import faq from '../data/faq';
import { contactChannels } from '../data/site';

const faqGroups = ['Preconstrucción', 'Ejecución', 'Entrega y postventa', 'General'];

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Preguntas que ayudan a tomar una decisión con más claridad y menos fricción."
        description="Respuestas claras sobre alcance, presupuesto, tiempos, garantías y seguimiento para iniciar una conversación con mejor información."
        image="/images/sitio-recreativo-01.jpeg"
        metrics={[
          { value: '8', label: 'preguntas clave' },
          { value: '4', label: 'categorías' },
          { value: '1', label: 'objetivo: dar claridad' },
        ]}
        actions={[
          { label: 'Hablar con el equipo', to: '/contacto' },
          { label: 'Ver servicios', to: '/servicios', variant: 'dark' },
        ]}
      />

      <section className="section-spacing">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHeading
                eyebrow="Preguntas frecuentes"
                title="Información organizada por etapa para que el usuario encuentre respuestas más rápido."
                description="Las respuestas están organizadas por etapa para facilitar decisiones antes de solicitar una reunión o presupuesto."
              />
              <div className="space-y-8">
                {faqGroups.map((group) => {
                  const items = faq.filter((item) => item.category === group);

                  if (items.length === 0) {
                    return null;
                  }

                  return (
                    <section key={group}>
                      <h2 className="mb-4 text-sm font-extrabold uppercase tracking-[0.22em] text-sand-500">
                        {group}
                      </h2>
                      <FaqAccordion items={items} />
                    </section>
                  );
                })}
              </div>
            </div>

            <Reveal delay={0.1}>
              <aside className="surface-card h-fit p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sand-500">
                  ¿No está tu caso?
                </p>
                <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-950">
                  Conversemos directamente y aterrizamos el proyecto.
                </h3>
                <p className="mt-4 text-sm leading-7 text-ink-600">
                  Algunas decisiones requieren contexto técnico y comercial. Si tu caso no encaja en una respuesta estándar, podemos revisarlo contigo.
                </p>
                <div className="mt-8 space-y-4">
                  {contactChannels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <a
                        key={channel.label}
                        href={channel.href}
                        className="flex items-center gap-4 rounded-[1.25rem] border border-black/6 px-4 py-4 transition-colors hover:border-sand-300"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sand-100 text-sand-500">
                          <Icon size={18} />
                        </span>
                        <span>
                          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
                            {channel.label}
                          </span>
                          <span className="mt-1 block text-sm font-semibold text-ink-950">
                            {channel.value}
                          </span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
