export const site = {
  name: 'BFLOOW',
  legalName: 'BFLOOW · By bgroop',
  url: 'https://bfloow.com',
  locale: 'es_CL',
  language: 'es',
  email: 'narriagada@bfloow.com',
  description:
    'Agencia de marketing experta en salud que integra el análisis, la estrategia y la creatividad con foco en la productividad y los resultados.',
  longDescription:
    'BFLOOW es una agencia de marketing experta en salud. Diseñamos estrategias, contenido y campañas con foco en resultados para clínicas, laboratorios y aseguradoras.',
  keywords: [
    'agencia de marketing salud',
    'marketing para clínicas',
    'estrategia de contenido salud',
    'growth marketing salud',
    'SEO AEO clínicas',
    'agencia digital salud Chile',
    'social media salud',
  ],
  social: {
    linkedin: 'https://www.linkedin.com/company/bfloow',
    instagram: 'https://www.instagram.com/bfloow',
    facebook: 'https://www.facebook.com/bfloow',
  },
} as const;

export const orgRef = { '@id': `${site.url}/#organization` };

export const navigation = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Trabajo', href: '#trabajo' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contacto', href: '#contacto' },
] as const;
