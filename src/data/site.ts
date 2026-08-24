import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  Building2,
  Factory,
  HardHat,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  TimerReset,
} from 'lucide-react';
import type {
  ContactChannel,
  IconContent,
  LeadershipMember,
  Metric,
  NavItem,
  Office,
  ProcessStep,
  Sector,
  TimelineItem,
} from '../types';

export const siteUrl = 'https://construccionespugliese.com';

export const company = {
  name: 'Construcciones Pugliese',
  tagline: 'Cimientos de confianza',
  description:
    'Más de 30 años acompañando proyectos residenciales, empresariales e industriales con dirección integral, control técnico y una ejecución que protege la inversión del cliente.',
  phoneDisplay: '(+57) 314 577 8098',
  phoneRaw: '573145778098',
  email: 'contacto@construccionespugliese.com',
  whatsapp: 'https://wa.me/573145778098',
} as const;

export const primaryNav: NavItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Portafolio', to: '/portafolio' },
  { label: 'Proceso', to: '/proceso' },
  { label: 'Testimonios', to: '/testimonios' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contacto', to: '/contacto' },
];

export const footerNav: NavItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Portafolio', to: '/portafolio' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
];

export const heroMetrics: Metric[] = [
  {
    value: '30+',
    label: 'años de experiencia',
    description: 'Trayectoria continua en proyectos de distinta escala y complejidad.',
  },
  {
    value: '280+',
    label: 'proyectos entregados',
    description: 'Obras finalizadas con trazabilidad técnica y enfoque de postventa.',
  },
  {
    value: '45.000',
    suffix: 'm²',
    label: 'construidos',
    description: 'Superficie ejecutada entre vivienda, industria y espacios corporativos.',
  },
  {
    value: '98%',
    label: 'recomendación',
    description: 'Clientes que vuelven o recomiendan por cumplimiento y calidad percibida.',
  },
];

export const trustIndicators = [
  'Dirección técnica senior',
  'Control de costos y cronograma',
  'Coordinación BIM',
  'Entrega llave en mano',
];

export const contactChannels: ContactChannel[] = [
  {
    label: 'WhatsApp',
    value: company.phoneDisplay,
    href: company.whatsapp,
    icon: MessageCircle,
  },
  {
    label: 'Correo',
    value: company.email,
    href: `mailto:${company.email}`,
    icon: Mail,
  },
  {
    label: 'Llamadas',
    value: company.phoneDisplay,
    href: `tel:+${company.phoneRaw}`,
    icon: Phone,
  },
];

export const offices: Office[] = [
  {
    city: 'Barranquilla',
    detail: 'Base principal para la atención, dirección y coordinación de proyectos.',
  },
  {
    city: 'Puerto Colombia',
    detail: 'Cobertura de proyectos residenciales, casas campestres y desarrollos costeros.',
  },
  {
    city: 'Área metropolitana',
    detail: 'Atención en Sabanagrande, Soledad, Malambo, Galapa y sectores cercanos según el alcance de la obra.',
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Diagnóstico y viabilidad',
    description:
      'Levantamiento técnico, revisión normativa, objetivos de inversión y riesgos clave desde el inicio.',
  },
  {
    step: '02',
    title: 'Preconstrucción y presupuesto',
    description:
      'Definición de alcance, ingeniería, materiales, cronograma y presupuesto con hitos verificables.',
  },
  {
    step: '03',
    title: 'Ejecución controlada',
    description:
      'Supervisión permanente en obra, reportes de avance y control de calidad por disciplina.',
  },
  {
    step: '04',
    title: 'Entrega y respaldo',
    description:
      'Cierre documentado, manuales, garantías, lista de pendientes y soporte postventa.',
  },
];

export const governancePillars: IconContent[] = [
  {
    icon: ShieldCheck,
    title: 'Gobernanza y seguridad',
    description:
      'Protocolos de seguridad industrial, control documental y trazabilidad de cada frente de obra.',
  },
  {
    icon: TimerReset,
    title: 'Plazos realistas',
    description:
      'Cronogramas defendibles, seguimiento de hitos y anticipación de desviaciones para corregir a tiempo.',
  },
  {
    icon: BadgeCheck,
    title: 'Calidad verificable',
    description:
      'Inspecciones por etapa, fichas técnicas y validación de materiales antes de instalación.',
  },
  {
    icon: Blocks,
    title: 'Coordinación integral',
    description:
      'Arquitectura, estructura, instalaciones y acabados alineados desde una sola dirección de proyecto.',
  },
];

export const companyValues: IconContent[] = [
  {
    icon: Building2,
    title: 'Calidad que se sostiene',
    description:
      'La obra debe envejecer bien: estructura, ejecución y acabados tienen que responder con el tiempo.',
  },
  {
    icon: HardHat,
    title: 'Presencia real en obra',
    description:
      'La dirección técnica acompaña terreno, decisiones críticas y soluciones que impactan plazo y costo.',
  },
  {
    icon: Factory,
    title: 'Visión multisector',
    description:
      'Trabajamos con vivienda, industria, comercio e institucional, adaptando metodología a cada tipología.',
  },
  {
    icon: ArrowRight,
    title: 'Comunicación sin fricción',
    description:
      'Avances, costos, decisiones y próximos pasos se comunican de forma directa y entendible.',
  },
];

export const storyTimeline: TimelineItem[] = [
  {
    year: '1994',
    title: 'Inicio de operaciones',
    description:
      'La empresa inicia con foco en vivienda y obras civiles de escala media, priorizando confianza y oficio.',
  },
  {
    year: '2008',
    title: 'Expansión corporativa',
    description:
      'Se consolida la ejecución de proyectos empresariales y remodelaciones complejas en operación.',
  },
  {
    year: '2016',
    title: 'Metodología integrada',
    description:
      'Se incorporan flujos de coordinación digital, control de cambios y mejores estándares de postventa.',
  },
  {
    year: 'Hoy',
    title: 'Portafolio multisector',
    description:
      'La compañía acompaña proyectos residenciales, industriales e institucionales con visión integral.',
  },
];

export const leadership: LeadershipMember[] = [
  {
    name: 'Laura Pugliese',
    role: 'Dirección de proyectos',
    initials: 'LP',
    bio: 'Arquitecta con foco en residencias premium, estrategia de producto inmobiliario y control de calidad.',
  },
  {
    name: 'Santiago Mejía',
    role: 'Dirección de construcción',
    initials: 'SM',
    bio: 'Ingeniero civil especializado en estructuras complejas, productividad de obra y secuenciación técnica.',
  },
  {
    name: 'Camila Torres',
    role: 'Coordinación BIM y preconstrucción',
    initials: 'CT',
    bio: 'Articula arquitectura, ingeniería y presupuesto para reducir interferencias antes de construir.',
  },
];

export const sectors: Sector[] = [
  {
    icon: Building2,
    name: 'Residencial',
    description: 'Casas, villas y desarrollos habitacionales con alto valor percibido y acabados cuidados.',
  },
  {
    icon: BadgeCheck,
    name: 'Empresarial',
    description: 'Oficinas, hubs corporativos y espacios comerciales orientados a imagen y desempeño.',
  },
  {
    icon: Factory,
    name: 'Industrial',
    description: 'Plantas, patios logísticos y ampliaciones productivas con criterios de operación y seguridad.',
  },
  {
    icon: MapPin,
    name: 'Institucional',
    description: 'Intervenciones críticas donde el control de fases y la continuidad operativa son esenciales.',
  },
];
