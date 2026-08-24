import { useMemo, useState } from 'react';
import PageHero from '../components/ui/PageHero';
import FilterTabs from '../components/ui/FilterTabs';
import ProjectCard from '../components/ui/ProjectCard';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import projects from '../data/projects';

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'residencial', label: 'Casas campestres' },
  { value: 'especial', label: 'Sitios recreativos' },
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
        title="Obras campestres construidas en La Bonga, Sabanagrande."
        description="Conoce casas campestres y espacios recreativos ejecutados por Construcciones Pugliese, con fotografías reales de cada obra y de su proceso constructivo."
        image="/images/casa-campestre-3-01.jpg"
        metrics={[
          { value: '4', label: 'proyectos documentados' },
          { value: '3', label: 'casas campestres' },
          { value: '1', label: 'sitio recreativo' },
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
            title="Explora cada obra y su registro fotográfico."
            description="Los proyectos están organizados por tipo de construcción para que puedas revisar viviendas, zonas sociales y etapas de ejecución con mayor claridad."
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
