import { ArrowLeft, ArrowRight, MapPin, Ruler, Wrench } from 'lucide-react';
import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import OptimizedImage from '../components/ui/OptimizedImage';
import ProjectCard from '../components/ui/ProjectCard';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import projects from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();

  const project = useMemo(
    () => projects.find((item) => item.slug === slug),
    [slug],
  );

  const relatedProjects = useMemo(() => {
    if (!project) {
      return [];
    }

    return projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  }, [project]);

  if (!project) {
    return (
      <section className="container py-28">
        <div className="surface-card p-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-ink-950">
            Proyecto no encontrado
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-ink-600">
            El detalle solicitado no existe o cambió de ruta.
          </p>
          <div className="mt-8 flex justify-center">
            <Button to="/portafolio">
              Volver al portafolio
              <ArrowLeft size={16} />
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <OptimizedImage
          src={project.heroImage}
          alt={project.title}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/45 via-ink-950/84 to-ink-950" />
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="container relative py-24 md:py-32">
          <Reveal className="max-w-4xl">
            <p className="eyebrow border-white/15 bg-white/10 text-sand-300">
              {project.categoryLabel}
            </p>
            <h1 className="headline-balance mt-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              {project.title}
            </h1>
            <p className="body-balance mt-6 text-base leading-8 text-white/72 md:text-lg">
              {project.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                <MapPin size={15} className="mr-2 inline-block text-sand-300" />
                {project.location}
              </span>
              <span className="rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                <Ruler size={15} className="mr-2 inline-block text-sand-300" />
                {project.area}
              </span>
              <span className="rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                <Wrench size={15} className="mr-2 inline-block text-sand-300" />
                {project.service}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="-mt-10 relative z-10 pb-8">
        <div className="container">
          <div className="grid gap-5 md:grid-cols-3">
            {project.outcomes.map((outcome, index) => (
              <Reveal key={outcome.label} delay={index * 0.05}>
                <article className="surface-card p-6">
                  <p className="font-serif text-5xl text-sand-500">{outcome.value}</p>
                  <p className="mt-3 text-sm font-extrabold uppercase tracking-[0.22em] text-ink-950">
                    {outcome.label}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionHeading
                eyebrow="Descripción"
                title={project.intro}
                description={project.description[0]}
              />
              <Reveal delay={0.1}>
                <p className="max-w-2xl text-sm leading-8 text-ink-600">
                  {project.description[1]}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <aside className="surface-card h-fit p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sand-500">
                  Alcance de obra
                </p>
                <ul className="mt-6 space-y-4">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-7 text-ink-600">
                      <span className="mt-3 h-1.5 w-1.5 rounded-full bg-sand-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white/65">
        <div className="container">
          <SectionHeading
            eyebrow="Desafío y solución"
            title="Lectura técnica del reto, la respuesta constructiva y el impacto conseguido."
            description="El objetivo es que cada caso explique por qué se tomaron decisiones específicas y cómo esas decisiones protegieron alcance, plazo y resultado."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              { label: 'Desafío', body: project.challenge },
              { label: 'Solución', body: project.solution },
              { label: 'Resultado', body: project.result },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 0.05}>
                <article className="surface-card h-full p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sand-500">
                    {item.label}
                  </p>
                  <p className="mt-5 text-lg leading-8 text-ink-700">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container">
          <SectionHeading
            eyebrow="Galería"
            title="Imágenes integradas a una presentación más editorial del caso."
            description="Se reutilizan assets existentes donde aportan valor, con una composición más consistente y cuidada."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <Reveal key={image} delay={index * 0.05}>
                <div className="overflow-hidden rounded-[1.85rem] shadow-soft">
                  <OptimizedImage
                    src={image}
                    alt={`${project.title} imagen ${index + 1}`}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    loading="eager"
                    className="h-[320px] w-full object-cover md:h-[360px]"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container">
          <Reveal className="overflow-hidden rounded-[2rem] bg-ink-950 p-8 text-white shadow-panel md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2 className="headline-balance text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                  Si este tipo de proyecto se acerca a lo que buscas, conversemos sobre alcance, plazos y presupuesto.
                </h2>
              </div>
              <Button to="/contacto">
                Solicitar presupuesto
                <ArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-spacing bg-white/65">
        <div className="container">
          <SectionHeading
            eyebrow="Más proyectos"
            title="Explora otros casos del portafolio."
            description="Continúa explorando casos con tipologías, alcances y criterios técnicos similares."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedProjects.map((item, index) => (
              <ProjectCard key={item.slug} project={item} delay={index * 0.05} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
