import { useMemo, useState } from 'react';
import PageHero from '../components/ui/PageHero';
import FilterTabs from '../components/ui/FilterTabs';
import ProjectCard from '../components/ui/ProjectCard';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import projects from '../data/projects';

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'residencial', label: 'Residencial' },
  { value: 'comercial', label: 'Comercial' },
  { value: 'industrial', label: 'Industrial' },
  { value: 'especial', label: 'Especiales' },
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <PageHero
        eyebrow="Portafolio"
        title="Casos de estudio organizados con criterio editorial, no una simple lista de fotos."
        description="Cada proyecto se presenta como caso de estudio: alcance, contexto, desafíos, solución técnica y resultados para entender el valor construido."
        image="/images/imagen4.jpg"
        metrics={[
          { value: '6', label: 'proyectos destacados' },
          { value: '4', label: 'tipologías' },
          { value: '100%', label: 'navegación conectada' },
        ]}
        actions={[
          { label: 'Hablar con el equipo', to: '/contacto' },
          { label: 'Conocer el proceso', to: '/proceso', variant: 'dark' },
        ]}
      />

      <section className="section-spacing">
        <div className="container">
          <SectionHeading
            eyebrow="Explorar"
            title="Selecciona una tipología y navega proyectos con una lectura más clara."
            description="La organización por categorías mejora la lectura del portafolio y ayuda a conectar cada caso con el tipo de cliente adecuado."
          />
          <Reveal className="mb-8">
            <FilterTabs items={filters} active={activeFilter} onChange={setActiveFilter} />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                delay={index * 0.05}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
