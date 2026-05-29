import {
  Blocks,
  Building2,
  ClipboardList,
  Factory,
  PencilRuler,
  RefreshCw,
} from 'lucide-react';
import type { Service } from '../types';

const services: Service[] = [
  {
    id: 'preconstruccion',
    icon: PencilRuler,
    title: 'Preconstrucción y diseño técnico',
    description:
      'Convertimos una idea en una hoja de ruta ejecutable: alcance, viabilidad, presupuesto, ingeniería y decisiones críticas antes de iniciar.',
    bullets: ['Diagnóstico inicial', 'Presupuesto base', 'Modelación y coordinación'],
  },
  {
    id: 'residencial',
    icon: Building2,
    title: 'Construcción residencial premium',
    description:
      'Viviendas y conjuntos con una mezcla equilibrada de diseño, detalle constructivo y soluciones de alto desempeño.',
    bullets: ['Casas llave en mano', 'Amenidades y exteriores', 'Acabados de alta gama'],
  },
  {
    id: 'empresarial',
    icon: ClipboardList,
    title: 'Espacios empresariales y comerciales',
    description:
      'Oficinas, retail y centros corporativos concebidos para proyectar solidez, flexibilidad y experiencia de usuario.',
    bullets: ['Fases sin fricción', 'Coordinación MEP', 'Imagen corporativa'],
  },
  {
    id: 'industrial',
    icon: Factory,
    title: 'Infraestructura industrial',
    description:
      'Diseño y construcción de plantas, patios y áreas técnicas priorizando productividad, seguridad y escalabilidad.',
    bullets: ['Estructuras robustas', 'Flujos logísticos', 'Puesta en marcha'],
  },
  {
    id: 'remodelaciones',
    icon: RefreshCw,
    title: 'Remodelaciones críticas',
    description:
      'Intervenimos espacios en operación minimizando impacto, con secuencias de trabajo claras y alta exigencia de control.',
    bullets: ['Hospitalario e institucional', 'Operación continua', 'Bioseguridad y fases'],
  },
  {
    id: 'gerencia',
    icon: Blocks,
    title: 'Gerencia y control de obra',
    description:
      'Supervisamos cronograma, costos, contratistas y calidad para que el proyecto se mantenga alineado con el objetivo de negocio.',
    bullets: ['Reportes ejecutivos', 'Control de cambios', 'Cierre y postventa'],
  },
];

export default services;
