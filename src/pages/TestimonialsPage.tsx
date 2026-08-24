import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import TestimonialCard from '../components/ui/TestimonialCard';
import testimonials from '../data/testimonials';

const trustStats = [
  {
    value: '98%',
    label: 'clientes que recomiendan',
    description: 'Confianza respaldada por experiencia real de servicio.',
  },
  {
    value: '30+',
    label: 'años construyendo relaciones',
    description: 'La reputación se consolida obra tras obra.',
  },
  {
    value: '24h',
    label: 'respuesta inicial',
    description: 'Atención comercial con seguimiento concreto.',
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonios"
        title="La reputación correcta se construye tanto en la obra como en la relación con el cliente."
        description="La confianza se valida en la experiencia completa: claridad comercial, decisiones técnicas, cumplimiento y respuesta durante la ejecución."
        image="/images/casa-campestre-3-01.jpg"
        metrics={trustStats}
        actions={[
          { label: 'Ver portafolio', to: '/portafolio' },
          { label: 'Contactar al equipo', to: '/contacto', variant: 'dark' },
        ]}
      />

      <section className="section-spacing">
        <div className="container">
          <SectionHeading
            eyebrow="Voces del cliente"
            title="Comentarios que hablan de proceso, criterio y tranquilidad, no solo de acabados."
            description="Los testimonios priorizan proceso, comunicación y tranquilidad operativa, no solo la apariencia final de la obra."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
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

      <section className="pb-10">
        <div className="container">
          <Reveal className="surface-card p-8 md:p-10">
            <div className="grid gap-8 lg:grid-cols-3">
              {trustStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-5xl text-sand-500">{stat.value}</p>
                  <p className="mt-3 text-sm font-extrabold uppercase tracking-[0.22em] text-ink-950">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-ink-600">{stat.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
