import type { Project } from '../types';

const projects: Project[] = [
  {
    slug: 'residencial-altavista',
    title: 'Residencial Altavista',
    category: 'residencial',
    categoryLabel: 'Residencial',
    badge: 'Vivienda boutique',
    location: 'Puerto Colombia · Atlántico',
    area: '4.500 m²',
    duration: '18 meses',
    service: 'Diseño y construcción llave en mano',
    summary:
      'Conjunto de viviendas con coordinación técnica integral, eficiencia energética y acabados de alta especificación.',
    intro:
      'Residencial Altavista exigía una dirección capaz de sostener personalización, control de costos y una entrega consistente en todas las unidades.',
    description: [
      'La coordinación temprana entre arquitectura, estructura e instalaciones permitió reducir interferencias, ordenar decisiones de acabados y sostener una experiencia de obra más predecible para el cliente.',
      'El resultado combina amenidades, soluciones de confort y criterios de eficiencia que elevan el valor percibido del proyecto sin perder control sobre el alcance.',
    ],
    challenge:
      'Cada unidad requería personalizaciones sin comprometer plazo de entrega ni consistencia de calidad.',
    solution:
      'Se centralizaron decisiones mediante coordinación BIM, matrices de cambios y validación previa de impacto en presupuesto y cronograma.',
    result:
      'El proyecto salió a mercado con un diferencial claro y mejor lectura de valor por metro cuadrado frente a referencias comparables.',
    scope: [
      'Diseño arquitectónico, estructura e instalaciones coordinadas.',
      'Amenidades premium y paisajismo de apoyo a la propuesta residencial.',
      'Sistemas de eficiencia energética y automatización centralizada.',
    ],
    outcomes: [
      { label: 'Valor agregado', value: '+21%' },
      { label: 'Consumo cubierto', value: '38%' },
      { label: 'Unidades', value: '12' },
    ],
    heroImage: '/images/casa.jpg',
    cardImage: '/images/casa.jpg',
    gallery: ['/images/casa.jpg', '/images/imagen8.jpg', '/images/imagen7.jpg'],
    featured: true,
  },
  {
    slug: 'centro-empresarial-nova',
    title: 'Centro Empresarial Nova',
    category: 'comercial',
    categoryLabel: 'Empresarial',
    badge: 'Corporativo eficiente',
    location: 'Barranquilla · Atlántico',
    area: '22.000 m²',
    duration: '22 meses',
    service: 'Gerencia de proyecto y construcción',
    summary:
      'Complejo corporativo con plantas flexibles, áreas comerciales integradas y control técnico de sostenibilidad.',
    intro:
      'Nova debía convertirse en una pieza corporativa referente, con imagen sólida, plantas versátiles y operación parcial antes del cierre total de obra.',
    description: [
      'La estrategia se estructuró por fases para liberar niveles comerciales de forma anticipada y acelerar retorno operativo para el desarrollador.',
      'Se incorporaron sensores, control HVAC, simulaciones de consumo y criterios de confort para mejorar ocupación y desempeño energético sin dilatar el cronograma.',
    ],
    challenge:
      'Conservar flexibilidad de ocupación, confort ambiental y estándares de sostenibilidad en una obra de gran escala.',
    solution:
      'Se trabajó con simulaciones de consumo, sensorización IoT y coordinación precisa de fachadas, climatización e iluminación.',
    result:
      'El edificio redujo consumo frente a referencias comparables y alcanzó alta ocupación en los primeros meses de operación.',
    scope: [
      'Plantas abiertas y privadas con integración de retail.',
      'Control técnico y coordinación de sostenibilidad.',
      'Entrega por etapas para acelerar ocupación y caja.',
    ],
    outcomes: [
      { label: 'Ahorro energético', value: '24%' },
      { label: 'Ocupación inicial', value: '97%' },
      { label: 'Entrega anticipada', value: '6 sem' },
    ],
    heroImage: '/images/imagen5.jpg',
    cardImage: '/images/imagen5.jpg',
    gallery: ['/images/imagen5.jpg', '/images/construccion.jpg', '/images/imagen4.jpg'],
    featured: true,
  },
  {
    slug: 'planta-industrial-nexus',
    title: 'Planta Industrial Nexus',
    category: 'industrial',
    categoryLabel: 'Industrial',
    badge: 'Producción y logística',
    location: 'Malambo · Atlántico',
    area: '25.000 m²',
    duration: '16 meses',
    service: 'Ingeniería, construcción y puesta en marcha',
    summary:
      'Infraestructura productiva con líneas automatizadas, patios logísticos y oficinas de control.',
    intro:
      'El cliente necesitaba ampliar capacidad productiva con una plataforma robusta, escalable y lista para maquinaria pesada.',
    description: [
      'La solución integró cimentaciones profundas, estructuras mixtas y un sistema que facilita ajustes de layout sin rehacer la operación completa.',
      'La puesta en marcha se redujo gracias a pruebas paralelas y una coordinación ajustada entre obra civil, equipos importados y entrenamiento de personal.',
    ],
    challenge:
      'Recibir maquinaria de alta carga y sincronizar obra con importaciones y preparación operativa.',
    solution:
      'Se diseñó una estructura de concreto y acero con conexiones que facilitan ampliaciones y cambios posteriores.',
    result:
      'La nueva distribución mejoró productividad, redujo desplazamientos internos y adelantó el inicio operativo.',
    scope: [
      'Patios logísticos, naves productivas y oficinas técnicas.',
      'Cimentaciones para cargas dinámicas y equipos pesados.',
      'Coordinación de pruebas FAT y SAT en paralelo.',
    ],
    outcomes: [
      { label: 'Productividad', value: '+22%' },
      { label: 'Arranque adelantado', value: '5 sem' },
      { label: 'Carga máxima', value: '36 t' },
    ],
    heroImage: '/images/imagen4.jpg',
    cardImage: '/images/imagen4.jpg',
    gallery: ['/images/imagen4.jpg', '/images/construccion2.jpg', '/images/imagen5.jpg'],
    featured: true,
  },
  {
    slug: 'villa-horizonte',
    title: 'Villa Horizonte',
    category: 'residencial',
    categoryLabel: 'Residencial',
    badge: 'Casa modular',
    location: 'Villa Campestre · Puerto Colombia',
    area: '1.850 m²',
    duration: '14 meses',
    service: 'Diseño arquitectónico y construcción',
    summary:
      'Residencia modular de cuatro niveles con terrazas panorámicas, energía solar y espacios sociales integrados.',
    intro:
      'Villa Horizonte fue concebida como una casa preparada para crecer con la familia sin perder su lenguaje arquitectónico.',
    description: [
      'La estructura prevé ampliaciones futuras, mientras la envolvente y los sistemas de control climático mejoran confort y consumo.',
      'La propuesta mezcla interiores claros, terrazas sociales y soporte tecnológico discreto para una experiencia residencial sobria y sofisticada.',
    ],
    challenge:
      'Permitir futuras expansiones sin comprometer estructura, estilo ni desempeño térmico.',
    solution:
      'Se desarrolló un esqueleto estructural con núcleos independientes y soporte para nuevas cargas.',
    result:
      'La vivienda mantiene un balance energético más eficiente que referencias similares y un alto valor percibido.',
    scope: [
      'Diseño modular y estructura para crecimiento posterior.',
      'Terrazas, kioscos y espacios de reunión integrados.',
      'Automatización, riego inteligente y energía solar.',
    ],
    outcomes: [
      { label: 'Niveles', value: '4' },
      { label: 'Reducción estimada', value: '28%' },
      { label: 'Plazo', value: '14 m' },
    ],
    heroImage: '/images/imagen 6.jpg',
    cardImage: '/images/imagen 6.jpg',
    gallery: ['/images/imagen 6.jpg', '/images/imagen8.jpg', '/images/casa.jpg'],
    featured: false,
  },
  {
    slug: 'clinica-vitalis',
    title: 'Clínica Vitalis',
    category: 'especial',
    categoryLabel: 'Institucional',
    badge: 'Intervención hospitalaria',
    location: 'Barranquilla · Atlántico',
    area: '8.500 m²',
    duration: '11 meses',
    service: 'Intervención hospitalaria en operación',
    summary:
      'Remodelación integral de UCI, urgencias y cirugía ambulatoria con continuidad operativa estricta.',
    intro:
      'Vitalis exigía ampliar capacidad clínica sin interrumpir servicios críticos y con control sanitario absoluto.',
    description: [
      'La obra se dividió en microfases con rutas separadas, esclusas, presión negativa y coordinación constante con equipos asistenciales.',
      'Además de infraestructura, se modernizaron redes de gases medicinales, HVAC y soporte tecnológico para mejorar desempeño del edificio.',
    ],
    challenge:
      'Intervenir áreas críticas sin afectar urgencias, UCI ni los estándares de bioseguridad.',
    solution:
      'Se implementaron cortinas de presión, secuencias por zonas y ventanas de intervención ajustadas a la operación clínica.',
    result:
      'La institución aumentó capacidad instalada y mantuvo continuidad asistencial sin incidentes sanitarios.',
    scope: [
      'Fases de remodelación con operación continua.',
      'Actualización HVAC, HEPA, gases medicinales y datos.',
      'Control de bioseguridad y trazabilidad documental.',
    ],
    outcomes: [
      { label: 'Incidentes', value: '0' },
      { label: 'Plazo', value: '11 m' },
      { label: 'Capacidad UCI', value: '+18%' },
    ],
    heroImage: '/images/construccion.jpg',
    cardImage: '/images/construccion.jpg',
    gallery: ['/images/construccion.jpg', '/images/construccion2.jpg', '/images/imagen7.jpg'],
    featured: false,
  },
  {
    slug: 'boulevard-andes',
    title: 'Boulevard Andes',
    category: 'comercial',
    categoryLabel: 'Comercial',
    badge: 'Retail a cielo abierto',
    location: 'Soledad · Atlántico',
    area: '18.400 m²',
    duration: '20 meses',
    service: 'Diseño, urbanismo y construcción',
    summary:
      'Centro comercial a cielo abierto con experiencia peatonal, plazas verdes y parqueaderos subterráneos.',
    intro:
      'Boulevard Andes se pensó como un proyecto comercial de experiencia, donde arquitectura, paisaje y operación convivieran de forma natural.',
    description: [
      'El desarrollo integró plazas temáticas, recorridos claros y fachadas activas que aumentan tiempo de permanencia y activación comercial.',
      'Se incorporaron criterios bioclimáticos para mejorar confort exterior y reforzar la percepción premium del conjunto.',
    ],
    challenge:
      'Lograr integración urbana y mantener atractivo comercial durante todo el año.',
    solution:
      'Se diseñaron plazas, rutas sensoriales y sombreaderos que enriquecen la experiencia peatonal y operativa.',
    result:
      'Los locales se colocaron antes de la inauguración y el flujo peatonal del entorno creció notablemente.',
    scope: [
      'Urbanismo comercial, paisajismo y circulaciones peatonales.',
      'Locales, gastronomía y áreas de estancia de alta visibilidad.',
      'Parqueaderos subterráneos y confort climático exterior.',
    ],
    outcomes: [
      { label: 'Locales colocados', value: '100%' },
      { label: 'Flujo peatonal', value: '+40%' },
      { label: 'Plazo', value: '20 m' },
    ],
    heroImage: '/images/imagen8.jpg',
    cardImage: '/images/imagen8.jpg',
    gallery: ['/images/imagen8.jpg', '/images/imagen7.jpg', '/images/imagen 6.jpg'],
    featured: false,
  },
];

export default projects;
