import projects from '../data/projects';
import { company, primaryNav, siteUrl } from '../data/site';

export type RouteSeo = {
  title: string;
  description: string;
  canonical: string;
  image: string;
  type: 'website' | 'article';
};

type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

export type JsonLdObject = {
  [key: string]: JsonLdValue;
};

const defaultImage = `${siteUrl}/images/casa-campestre-1-01.jpeg`;

const staticSeo: Record<string, Omit<RouteSeo, 'canonical'>> = {
  '/': {
    title: 'Construcciones Pugliese | Dirección integral de obra',
    description:
      'Construcciones Pugliese acompaña proyectos residenciales, empresariales e industriales con preconstrucción, control técnico, ejecución llave en mano y respaldo postventa.',
    image: defaultImage,
    type: 'website',
  },
  '/servicios': {
    title: 'Servicios de construcción, preconstrucción y gerencia de obra | Construcciones Pugliese',
    description:
      'Servicios integrados de preconstrucción, construcción residencial, infraestructura industrial, remodelaciones críticas y gerencia de obra para proyectos de alto valor.',
    image: `${siteUrl}/images/casa-campestre-2-03.jpg`,
    type: 'website',
  },
  '/portafolio': {
    title: 'Portafolio de proyectos residenciales, comerciales e industriales | Construcciones Pugliese',
    description:
      'Casos de estudio de Construcciones Pugliese con alcance, desafíos, soluciones y resultados en vivienda, espacios corporativos, industria e institucional.',
    image: `${siteUrl}/images/casa-campestre-3-01.jpg`,
    type: 'website',
  },
  '/proceso': {
    title: 'Proceso de trabajo y control de obra | Construcciones Pugliese',
    description:
      'Metodología de Construcciones Pugliese para diagnosticar, presupuestar, ejecutar, controlar y entregar proyectos con trazabilidad técnica.',
    image: `${siteUrl}/images/casa-campestre-2-02.jpg`,
    type: 'website',
  },
  '/testimonios': {
    title: 'Testimonios de clientes | Construcciones Pugliese',
    description:
      'Experiencias de clientes que destacan control técnico, comunicación clara, cumplimiento y calidad en proyectos de construcción y remodelación.',
    image: `${siteUrl}/images/casa-campestre-3-01.jpg`,
    type: 'website',
  },
  '/nosotros': {
    title: 'Sobre Construcciones Pugliese | Trayectoria y equipo',
    description:
      'Conoce la trayectoria, valores y equipo de Construcciones Pugliese, una firma enfocada en dirección técnica, confianza y ejecución responsable.',
    image: `${siteUrl}/images/casa-campestre-1-07.jpeg`,
    type: 'website',
  },
  '/faq': {
    title: 'Preguntas frecuentes sobre construcción y presupuestos | Construcciones Pugliese',
    description:
      'Respuestas sobre proyectos llave en mano, presupuestos, plazos, seguimiento remoto, garantías y postventa con Construcciones Pugliese.',
    image: `${siteUrl}/images/sitio-recreativo-01.jpeg`,
    type: 'website',
  },
  '/contacto': {
    title: 'Contacto y solicitud de presupuesto | Construcciones Pugliese',
    description:
      'Contacta a Construcciones Pugliese para evaluar alcance, presupuesto, cronograma y próximos pasos de tu proyecto residencial, corporativo o industrial.',
    image: `${siteUrl}/images/casa-campestre-1-01.jpeg`,
    type: 'website',
  },
};

function normalizePath(pathname: string): string {
  if (pathname === '') {
    return '/';
  }

  const cleanPath = pathname.split('?')[0].split('#')[0];
  return cleanPath.length > 1 ? cleanPath.replace(/\/$/, '') : '/';
}

function buildCanonical(pathname: string): string {
  const path = normalizePath(pathname);
  return `${siteUrl}${path === '/' ? '/' : path}`;
}

export function getRouteSeo(pathname: string): RouteSeo {
  const path = normalizePath(pathname);
  const projectPrefix = '/portafolio/';

  if (path.startsWith(projectPrefix)) {
    const slug = path.slice(projectPrefix.length);
    const project = projects.find((item) => item.slug === slug);

    if (project) {
      return {
        title: `${project.title} | Caso de estudio | Construcciones Pugliese`,
        description: project.summary,
        canonical: buildCanonical(path),
        image: `${siteUrl}${project.heroImage}`,
        type: 'article',
      };
    }
  }

  const seo = staticSeo[path] ?? staticSeo['/'];

  return {
    ...seo,
    canonical: buildCanonical(path),
  };
}

export function createOrganizationSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: company.name,
    url: `${siteUrl}/`,
    telephone: `+${company.phoneRaw}`,
    email: company.email,
    slogan: company.tagline,
    description: company.description,
    areaServed: ['Barranquilla', 'Sabanagrande', 'Puerto Colombia', 'Soledad', 'Malambo', 'Galapa'],
    sameAs: [company.whatsapp],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+${company.phoneRaw}`,
        contactType: 'customer service',
        availableLanguage: ['es'],
      },
    ],
  };
}

export function createWebsiteSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: company.name,
    url: `${siteUrl}/`,
    inLanguage: 'es',
    potentialAction: {
      '@type': 'ContactAction',
      target: `${siteUrl}/contacto`,
      name: 'Solicitar presupuesto',
    },
  };
}

export function createBreadcrumbSchema(pathname: string): JsonLdObject {
  const path = normalizePath(pathname);
  const matchingNav = primaryNav.find((item) => item.to === path);
  const projectPrefix = '/portafolio/';
  const project = path.startsWith(projectPrefix)
    ? projects.find((item) => item.slug === path.slice(projectPrefix.length))
    : undefined;

  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Inicio',
      item: `${siteUrl}/`,
    },
  ];

  if (project) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Portafolio',
      item: `${siteUrl}/portafolio`,
    });
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: project.title,
      item: buildCanonical(path),
    });
  } else if (matchingNav && matchingNav.to !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: matchingNav.label,
      item: buildCanonical(path),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
}

export function createSeoSchemas(pathname: string): JsonLdObject[] {
  return [
    createOrganizationSchema(),
    createWebsiteSchema(),
    createBreadcrumbSchema(pathname),
  ];
}
