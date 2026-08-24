import { ArrowRight, BadgeCheck, MapPin } from 'lucide-react';
import ContactForm from '../components/ui/ContactForm';
import FaqAccordion from '../components/ui/FaqAccordion';
import MetricPanel from '../components/ui/MetricPanel';
import OptimizedImage from '../components/ui/OptimizedImage';
import ProjectCard from '../components/ui/ProjectCard';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import ServiceCard from '../components/ui/ServiceCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import { Button } from '../components/ui/Button';
import faq from '../data/faq';
import projects from '../data/projects';
import services from '../data/services';
import testimonials from '../data/testimonials';
import {
  company,
  companyValues,
  contactChannels,
  heroMetrics,
  processSteps,
  trustIndicators,
} from '../data/site';

const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <OptimizedImage
          src="/images/casa-campestre-1-01.jpeg"
          alt=""
          priority
          aria-hidden="true"
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/88 to-ink-950/92" />
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="container relative py-20 md:py-28">
          <div className="grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <Reveal>
              <span className="eyebrow border-white/15 bg-white/10 text-sand-300">
                {company.tagline}
              </span>
              <h1 className="headline-balance mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
                Dirección de obra con presencia real, criterio técnico y una imagen corporativa a la altura del proyecto.
              </h1>
              <p className="body-balance mt-6 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
                {company.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to="/contacto">
                  Solicitar presupuesto
                  <ArrowRight size={16} />
                </Button>
                <Button to="/portafolio" variant="dark">
                  Ver portafolio
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                {trustIndicators.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/82 backdrop-blur"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="hero-panel">
                <div className="grid gap-4 sm:grid-cols-2">
                  <article className="rounded-[1.5rem] border border-white/10 bg-white/8 p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sand-300">
                      Perfil de firma
                    </p>
                    <p className="mt-4 text-3xl font-extrabold tracking-tight text-white">
                      Premium, sobria y confiable
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      Arquitectura corporativa y construcción con una presentación más clara, sólida y actual.
                    </p>
                  </article>

                  <article className="rounded-[1.5rem] border border-white/10 bg-white/8 p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sand-300">
                      Cobertura
                    </p>
                    <ul className="mt-4 space-y-3 text-sm text-white/74">
                      <li className="flex items-center gap-2">
                        <MapPin size={16} className="text-sand-300" />
                        Barranquilla
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin size={16} className="text-sand-300" />
                        Puerto Colombia
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin size={16} className="text-sand-300" />
                        Sabanagrande y municipios cercanos
                      </li>
                    </ul>
                  </article>
                </div>

                <div className="mt-4 rounded-[1.5rem] border border-white/10 bg-white/8 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sand-300">
                    Lo que protegemos
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    <div>
                      <p className="font-serif text-4xl text-white">01</p>
                      <p className="mt-2 text-sm font-semibold text-white">La inversión</p>
                    </div>
                    <div>
                      <p className="font-serif text-4xl text-white">02</p>
                      <p className="mt-2 text-sm font-semibold text-white">La reputación</p>
                    </div>
                    <div>
                      <p className="font-serif text-4xl text-white">03</p>
                      <p className="mt-2 text-sm font-semibold text-white">El resultado final</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="-mt-10 relative z-10 pb-6">
        <div className="container">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {heroMetrics.map((metric, index) => (
              <MetricPanel key={metric.label} delay={index * 0.05} {...metric} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container">
          <SectionHeading
            eyebrow="Servicios"
            title="Capacidades pensadas para construir bien, comunicar mejor y controlar cada decisión crítica."
            description="No vendemos un listado genérico de servicios. Diseñamos una estructura de trabajo que haga sentido para el tipo de proyecto, su riesgo y su nivel de exigencia."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                delay={index * 0.04}
                {...service}
              />
            ))}
          </div>
          <Reveal delay={0.16} className="mt-10">
            <Button to="/servicios" variant="secondary">
              Explorar todos los servicios
              <ArrowRight size={16} />
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section-spacing bg-ink-950 text-white">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Portafolio"
                title="Casas y espacios campestres construidos en La Bonga, Sabanagrande."
                description="Fotografías reales de viviendas, piscinas, kioscos, estructuras y zonas recreativas desarrolladas por nuestro equipo."
                invert
              />
              <div className="surface-card-dark space-y-4 p-6">
                <div className="flex items-start gap-3">
                  <BadgeCheck size={18} className="mt-1 text-sand-300" />
                  <p className="text-sm leading-7 text-white/72">
                    Tres casas campestres y un sitio recreativo, organizados por proyecto para mostrar con claridad el proceso y el resultado de cada obra.
                  </p>
                </div>
                <Button to="/portafolio" variant="dark">
                  Ir al portafolio
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  delay={index * 0.08}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container">
          <SectionHeading
            eyebrow="Proceso"
            title="Metodología clara, hitos comprensibles y un flujo de trabajo que reduce improvisación."
            description="El proceso de Pugliese debe sentirse tan sólido como la obra: pocas promesas vacías y mucha claridad sobre alcance, tiempos y decisiones."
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

      <section className="pb-24">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <Reveal className="grid gap-5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-[2rem] shadow-soft">
                <OptimizedImage
                  src="/images/casa-campestre-2-02.jpg"
                  alt="Proceso constructivo en obra de Construcciones Pugliese"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  loading="eager"
                  className="h-full min-h-[340px] w-full object-cover"
                />
              </div>
              <div className="space-y-5">
                <div className="overflow-hidden rounded-[2rem] shadow-soft">
                  <OptimizedImage
                    src="/images/casa-campestre-1-04.jpeg"
                    alt="Detalle arquitectónico de proyecto premium"
                    sizes="(min-width: 1024px) 22vw, 100vw"
                    loading="eager"
                    className="h-[165px] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-[2rem] shadow-soft">
                  <OptimizedImage
                    src="/images/sitio-recreativo-01.jpeg"
                    alt="Interior en construcción con acabados y estructura"
                    sizes="(min-width: 1024px) 22vw, 100vw"
                    loading="eager"
                    className="h-[165px] w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="Nosotros"
                title="Construimos con una lógica simple: primero proteger la confianza, después ejecutar."
                description="Nuestra forma de trabajar prioriza decisiones claras, presencia técnica en obra y comunicación directa para cuidar inversión, plazo y calidad."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {companyValues.map((value, index) => {
                  const Icon = value.icon;

                  return (
                    <Reveal key={value.title} delay={index * 0.05}>
                      <article className="surface-card h-full p-5">
                        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sand-100 text-sand-500">
                          <Icon size={20} />
                        </div>
                        <h3 className="text-lg font-extrabold tracking-tight text-ink-950">
                          {value.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-ink-600">
                          {value.description}
                        </p>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
              <Reveal delay={0.18} className="mt-8">
                <Button to="/nosotros" variant="secondary">
                  Conocer la empresa
                  <ArrowRight size={16} />
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white/65">
        <div className="container">
          <SectionHeading
            eyebrow="Testimonios"
            title="La confianza se consolida cuando la experiencia de trabajo también se siente premium."
            description="Los clientes no recuerdan solo la obra terminada. Recuerdan cómo se gestionó, cómo se respondió y qué tan confiable fue el proceso completo."
          />
          <div className="grid gap-6 xl:grid-cols-4">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                delay={index * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHeading
                eyebrow="FAQ"
                title="Respuestas claras para tomar decisiones con mejor información."
                description="Una empresa seria no fuerza al cliente a adivinar cómo trabaja. Explica alcance, riesgos, tiempos y garantías de manera entendible."
              />
              <FaqAccordion items={faq.slice(0, 5)} />
            </div>

            <Reveal delay={0.1}>
              <aside className="surface-card h-full p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sand-500">
                  Contacto directo
                </p>
                <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-950">
                  ¿Necesitas una conversación más concreta?
                </h3>
                <p className="mt-4 text-sm leading-7 text-ink-600">
                  Agenda una asesoría inicial y revisemos alcance, prioridades, presupuesto estimado y próximos pasos.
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
                <Button to="/faq" variant="secondary" className="mt-8">
                  Ver todas las preguntas
                  <ArrowRight size={16} />
                </Button>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contacto" className="pb-10">
        <div className="container">
          <div className="overflow-hidden rounded-[2.2rem] bg-ink-950 text-white shadow-panel">
            <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent)] p-8 md:p-10 lg:p-12">
                <span className="eyebrow border-white/15 bg-white/10 text-sand-300">
                  Contacto
                </span>
                <h2 className="headline-balance mt-6 text-4xl font-extrabold tracking-tight text-white">
                  Hablemos de un proyecto que de verdad necesite estructura, imagen y criterio.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/72">
                  Comparte el contexto del proyecto y abriremos una conversación más útil desde el inicio.
                </p>
                <div className="mt-10 space-y-4">
                  {contactChannels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <a
                        key={channel.label}
                        href={channel.href}
                        className="flex items-center gap-4 rounded-[1.35rem] border border-white/10 bg-white/6 px-4 py-4 transition-colors hover:border-white/20"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-sand-300">
                          <Icon size={18} />
                        </span>
                        <span>
                          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                            {channel.label}
                          </span>
                          <span className="mt-1 block text-sm font-semibold text-white">
                            {channel.value}
                          </span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-8 md:p-10 lg:p-12">
                <p className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-sand-500">
                  Solicitud inicial
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
