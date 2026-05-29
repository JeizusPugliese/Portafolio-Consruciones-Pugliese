import type { FaqItem } from '../types';

const faq: FaqItem[] = [
  {
    id: 'alcance',
    category: 'Preconstrucción',
    question: '¿Qué incluye un proyecto llave en mano?',
    answer:
      'Incluye diagnóstico, diseño, ingeniería, presupuesto, coordinación de contratistas, ejecución, control de calidad, entrega documentada y acompañamiento postventa.',
  },
  {
    id: 'presupuesto',
    category: 'Preconstrucción',
    question: '¿Cómo estructuran el presupuesto?',
    answer:
      'Trabajamos sobre alcance definido, hitos y criterios técnicos claros. El objetivo es evitar cifras ambiguas y hacer explícito qué está incluido y qué no.',
  },
  {
    id: 'plazos',
    category: 'Ejecución',
    question: '¿Cómo controlan los tiempos de obra?',
    answer:
      'Definimos hitos, frentes críticos y reportes periódicos. Cuando aparece una desviación, se corrige con acciones concretas en cronograma, suministros o secuencia.',
  },
  {
    id: 'seguimiento',
    category: 'Ejecución',
    question: '¿Puedo hacer seguimiento remoto del proyecto?',
    answer:
      'Sí. Compartimos avances, decisiones, evidencias y estado general del proyecto mediante reportes ejecutivos y comunicación continua.',
  },
  {
    id: 'proveedores',
    category: 'Ejecución',
    question: '¿Trabajan con proveedores certificados?',
    answer:
      'Priorizamos proveedores con fichas técnicas verificables, historial de desempeño y capacidad real de cumplir los estándares definidos para la obra.',
  },
  {
    id: 'operacion',
    category: 'Ejecución',
    question: '¿Pueden intervenir un espacio que sigue operando?',
    answer:
      'Sí. Planificamos fases, aislamientos, rutas seguras y ventanas de trabajo específicas para reducir impacto operativo, especialmente en comercio e institucional.',
  },
  {
    id: 'garantias',
    category: 'Entrega y postventa',
    question: '¿Qué ocurre después de la entrega?',
    answer:
      'Se entrega documentación de cierre, lista de pendientes si aplica, manuales, fichas técnicas y condiciones de garantía. La postventa queda definida desde contrato.',
  },
  {
    id: 'ciudades',
    category: 'General',
    question: '¿En qué ciudades pueden atender proyectos?',
    answer:
      'Actualmente la empresa atiende oportunidades en Medellín, Bogotá y Buenos Aires, además de proyectos puntuales en otras ciudades según alcance y factibilidad.',
  },
];

export default faq;
