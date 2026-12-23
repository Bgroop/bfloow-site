export type ServiceIconKey =
  | 'strategy'
  | 'content'
  | 'growth'
  | 'seo'
  | 'social'
  | 'creativity'
  | 'crm'
  | 'audiovisual'
  | 'email';

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
};

export const services: Service[] = [
  {
    id: 'estrategia-marketing',
    title: 'Estrategia de marketing',
    description:
      'Diseñamos la estrategia desde el posicionamiento de marca, hasta los planes y programas de atracción y relacionamiento.',
    icon: 'strategy',
  },
  {
    id: 'estrategia-contenido',
    title: 'Estrategia de Contenido',
    description:
      'Analizamos cada marca y las necesidades de su audiencia para crear contenido de valor que conecte, eduque y motive a la acción.',
    icon: 'content',
  },
  {
    id: 'growth',
    title: 'Growth Marketing',
    description:
      'Ideamos estrategias que empujen los resultados, integrando metodologías que impacten en la actividad de las marcas.',
    icon: 'growth',
  },
  {
    id: 'seo-aeo',
    title: 'Posicionamiento SEO-AEO',
    description:
      'Aumentamos tu presencia online mediante SEO + AEO, apareciendo en resultados de búsqueda tradicionales y en nuevas respuestas impulsadas por IA.',
    icon: 'seo',
  },
  {
    id: 'social-sac',
    title: 'Social Media & SAC',
    description:
      'Ayudamos a las organizaciones a ser relevantes y valoradas, relacionándose desde una propuesta atractiva y diferenciada.',
    icon: 'social',
  },
  {
    id: 'creatividad',
    title: 'Creatividad y Dirección de arte',
    description:
      'Creamos la magia, desplegando la identidad visual de la marca mediante diseños atractivos en todo su ecosistema.',
    icon: 'creativity',
  },
  {
    id: 'CMR',
    title: 'Gestión de CRM y automatización comercial',
    description:
      'Segmentamos y automatizamos procesos comerciales, mejorando el seguimiento y la conversión de oportunidades.',
    icon: 'crm',
  },
  {
    id: 'Audiovisual',
    title: 'Creación y Producción de Contenidos Audiovisuales',
    description:
      'Desarrollo y producción de contenidos audiovisuales para redes sociales que nos permitan conectar con las audiencias y potenciar su presencia digital.',
    icon: 'audiovisual',
  },
  {
    id: 'Email-Marketing',
    title: 'Estrategia y Gestión de E-mail Marketing',
    description:
      'Planiﬁcación, creación y gestión de campañas de e-mail marketing para informar, ﬁdelizar y generar oportunidades comerciales a partir de bases de datos segmentadas.',
    icon: 'email',
  },
];
