import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types';
import OptimizedImage from './OptimizedImage';
import Reveal from './Reveal';

type ProjectCardProps = {
  project: Project;
  delay?: number;
};

export default function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  return (
    <Reveal delay={delay}>
      <Link
        to={`/portafolio/${project.slug}`}
        className="group block overflow-hidden rounded-[1.75rem] border border-black/5 bg-white shadow-soft transition-transform duration-300 ease-premium hover:-translate-y-1"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <OptimizedImage
            src={project.cardImage}
            alt={`${project.title} - ${project.categoryLabel}`}
            sizes="(min-width: 1280px) 24vw, (min-width: 768px) 45vw, 100vw"
            loading="eager"
            className="h-full w-full object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-ink-950/5 to-transparent" />
          <div className="absolute left-5 top-5">
            <span className="rounded-full border border-white/15 bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
              {project.badge}
            </span>
          </div>
          <div className="absolute inset-x-5 bottom-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">
              {project.categoryLabel}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
              {project.title}
            </h3>
          </div>
        </div>
        <div className="p-6">
          <p className="body-balance text-sm leading-7 text-ink-600">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink-600">
            <span className="inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-2 text-sand-500">
              <MapPin size={14} />
              {project.location}
            </span>
            <span className="rounded-full border border-black/8 px-3 py-2">{project.area}</span>
            <span className="rounded-full border border-black/8 px-3 py-2">{project.duration}</span>
          </div>
          <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-950">
            Ver detalle
            <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
