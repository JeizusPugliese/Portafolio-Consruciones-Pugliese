import { MessageCircleMore } from 'lucide-react';
import ContactForm from '../components/ui/ContactForm';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { offices, contactChannels } from '../data/site';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Una conversación bien enfocada ahorra tiempo, reduce ruido y mejora el inicio del proyecto."
        description="Comparte el contexto de tu proyecto y recibe una primera orientación sobre alcance, prioridades, presupuesto estimado y próximos pasos."
        image="/images/casa-campestre-1-01.jpeg"
        metrics={[
          { value: '24h', label: 'respuesta inicial' },
          { value: '3', label: 'ciudades base' },
          { value: '1', label: 'canal directo por WhatsApp' },
        ]}
        actions={[
          { label: 'Ver portafolio', to: '/portafolio' },
          { label: 'Leer FAQ', to: '/faq', variant: 'dark' },
        ]}
      />

      <section className="section-spacing">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow="Canales"
                title="Elige el canal más directo según el tipo de conversación que necesites."
                description="Evité enlaces vacíos y ruido innecesario. La experiencia se centra en canales reales y accionables."
              />
              <div className="space-y-4">
                {contactChannels.map((channel, index) => {
                  const Icon = channel.icon;

                  return (
                    <Reveal key={channel.label} delay={index * 0.05}>
                      <a
                        href={channel.href}
                        className="surface-card flex items-center gap-4 p-5 transition-colors hover:border-sand-300"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sand-100 text-sand-500">
                          <Icon size={20} />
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
                    </Reveal>
                  );
                })}
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3 lg:grid-cols-1">
                {offices.map((office, index) => (
                  <Reveal key={office.city} delay={index * 0.05}>
                    <article className="surface-card p-5">
                      <h3 className="text-xl font-extrabold tracking-tight text-ink-950">
                        {office.city}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-ink-600">
                        {office.detail}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.1}>
              <div className="surface-card overflow-hidden p-8 md:p-10">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-sand-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-sand-500">
                  <MessageCircleMore size={14} />
                  Formulario conectado a WhatsApp
                </div>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
