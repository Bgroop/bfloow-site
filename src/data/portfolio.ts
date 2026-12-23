import type { ImageMetadata } from 'astro';

import bayoHero from '@assets/portfolio/alemana/Hero.webp';
import bayoOoh1 from '@assets/portfolio/alemana/imagen_2.webp';
import bayoOoh2 from '@assets/portfolio/alemana/imagen_3.webp';
import bayoBillboard from '@assets/portfolio/alemana/imagen_4.webp';
import bayoMockup1 from '@assets/portfolio/alemana/imagen_5.webp';
import bayoMockup2 from '@assets/portfolio/alemana/imagen_6.webp';
import bayoVideo1 from '@assets/portfolio/alemana/video.webp';
import bayoVideo2 from '@assets/portfolio/alemana/video_2.webp';
import bayoVideo3 from '@assets/portfolio/alemana/video_3.webp';

import uandesHero from '@assets/portfolio/uniAndes/hero.webp';
import uandesAthlete1 from '@assets/portfolio/uniAndes/imagen_1.webp';
import uandesAthlete2 from '@assets/portfolio/uniAndes/imagen_2.webp';
import uandesAthlete3 from '@assets/portfolio/uniAndes/imagen_3.webp';
import uandesPrint from '@assets/portfolio/uniAndes/imagen_4.png';
import uandesGraphic from '@assets/portfolio/uniAndes/imagen_5.webp';
import uandesBillboard from '@assets/portfolio/uniAndes/imagen_6.webp';
import uandesVideo from '@assets/portfolio/uniAndes/video.webp';

import colonialHero from '@assets/portfolio/colonial/hero.webp';
import colonialKv1 from '@assets/portfolio/colonial/imagen_1.webp';
import colonialKv2 from '@assets/portfolio/colonial/imagen_2.webp';
import colonialKv3 from '@assets/portfolio/colonial/imagen_3.webp';
import colonialKv4 from '@assets/portfolio/colonial/imagen_4.webp';
import colonialPhone from '@assets/portfolio/colonial/imagen_5.webp';
import colonialBillboard from '@assets/portfolio/colonial/imagen_6.webp';
import colonialVideo1 from '@assets/portfolio/colonial/video_1.webp';
import colonialVideo2 from '@assets/portfolio/colonial/video_2.webp';
import colonialVideo3 from '@assets/portfolio/colonial/video_3.webp';

import andesHero from '@assets/portfolio/andes_salud/hero.webp';
import andesPrint from '@assets/portfolio/andes_salud/imagen_1.webp';
import andesPhone from '@assets/portfolio/andes_salud/imagen_2.webp';
import andesMupi from '@assets/portfolio/andes_salud/imagen_3.webp';
import andesStory1 from '@assets/portfolio/andes_salud/testimonio_1.webp';
import andesStory2 from '@assets/portfolio/andes_salud/testimonio_2.webp';
import andesAct1 from '@assets/portfolio/andes_salud/gallery_1.webp';
import andesAct2 from '@assets/portfolio/andes_salud/gallery_2.webp';
import andesAct3 from '@assets/portfolio/andes_salud/gallery_3.webp';
import andesAct4 from '@assets/portfolio/andes_salud/gallery_4.webp';
import andesAct5 from '@assets/portfolio/andes_salud/gallery_5.webp';
import andesAct6 from '@assets/portfolio/andes_salud/gallery_6.webp';

import saesaHero from '@assets/portfolio/saesa/portada.jpg';
import saesaBillboard from '@assets/portfolio/saesa/imagen_1.webp';
import saesaVideo1 from '@assets/portfolio/saesa/video_1.webp';
import saesaVideo2 from '@assets/portfolio/saesa/video_2.webp';
import saesaVideo3 from '@assets/portfolio/saesa/video_3.webp';
import saesaVideo4 from '@assets/portfolio/saesa/video_4.webp';
import saesaVideo5 from '@assets/portfolio/saesa/video_5.webp';
import saesaVideo6 from '@assets/portfolio/saesa/video_6.webp';
import saesaPhone from '@assets/portfolio/saesa/image_footer_1.webp';
import saesaDesktop from '@assets/portfolio/saesa/image_footer_2.webp';

import tqsHero from '@assets/portfolio/tqs/hero.webp';
import tqsLife1 from '@assets/portfolio/tqs/imagen_1.webp';
import tqsLife2 from '@assets/portfolio/tqs/imagen_2.webp';
import tqsLife3 from '@assets/portfolio/tqs/imagen_3.webp';
import tqsLife4 from '@assets/portfolio/tqs/imagen_4.webp';
import tqsKv from '@assets/portfolio/tqs/imagen_5.png';
import tqsFlyer from '@assets/portfolio/tqs/imagen_6.webp';
import tqsTalk from '@assets/portfolio/tqs/imagen_7.webp';

export type ImageRef = {
  src?: ImageMetadata | string;
  placeholderLabel?: string;
  alt: string;
  videoSrc?: string;
  still?: boolean;
};

export type AspectRatio = 'square' | 'video' | 'portrait' | 'wide' | 'tall' | 'landscape';

export type PortfolioBlock =
  | {
      kind: 'text';
      eyebrow?: string;
      title?: string;
      body: string;
      align?: 'left' | 'center';
    }
  | {
      kind: 'image';
      image: ImageRef;
      caption?: string;
      aspect?: AspectRatio;
      width?: 'narrow' | 'normal' | 'large' | 'full';
      fit?: 'cover' | 'contain';
      background?: 'plain' | 'gradient';
    }
  | {
      kind: 'gallery';
      columns: 2 | 3 | 4;
      aspect?: AspectRatio;
      items: ImageRef[];
      fit?: 'cover' | 'contain';
      width?: 'narrow' | 'normal' | 'large' | 'full';
    }
  | {
      kind: 'videos';
      columns?: 2 | 3;
      aspect?: AspectRatio;
      items: (ImageRef & {
        size?: 'sm' | 'lg' | 'wide';
        aspect?: AspectRatio;
        still?: boolean;
      })[];
      fit?: 'cover' | 'contain';
      width?: 'narrow' | 'normal' | 'large' | 'full';
    }
  | {
      kind: 'mockups';
      columns: 2 | 3 | 4;
      aspect?: AspectRatio;
      items: ImageRef[];
      background?: 'plain' | 'gradient';
      fit?: 'cover' | 'contain';
    }
  | {
      kind: 'quote';
      text: string;
      author?: string;
      role?: string;
    }
  | {
      kind: 'section';
      label: string;
    }
  | {
      kind: 'mosaic';
      items: (ImageRef & { size?: 'sm' | 'lg' | 'wide' })[];
      width?: 'narrow' | 'normal' | 'large' | 'full';
    };

export type PortfolioItem = {
  slug: string;
  title: string;
  subtitle?: string;
  client: {
    name: string;
    logoLabel?: string;
    logo?: string;
  };
  category: string;
  services: string[];
  publishedDate: string;
  summary: string;
  description: string;
  hero: {
    image: ImageRef;
    overlayLogo?: { src?: string; label?: string; alt: string };
  };
  blocks: PortfolioBlock[];
  ogImage?: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    slug: 'centro-medico-espacio-bayo',
    subtitle: 'Posicionamiento Centro Médico Espacio Bayo',
    title: 'Espacio Bayo',
    client: {
      name: 'Clínica Alemana de Valdivia',
      logoLabel: 'Alemana',
      logo: '/clients/clc_alemana.svg',
    },
    category: 'Campaña 360°',
    services: [
      'Estrategia de marca',
      'Dirección de arte',
      'Producción audiovisual',
      'OOH y vía pública',
      'Performance digital',
      'Social Media',
      'Growth Marketing',
    ],
    publishedDate: '2026-02-01',
    summary:
      'Lanzamiento del nuevo Centro Médico Espacio Bayo de Clínica Alemana de Valdivia: campaña 360° con dirección de arte, OOH, audiovisual y performance digital.',
    description:
      'Desarrollamos una campaña de branding y venta para potenciar la apertura del nuevo centro médico de Clínica Alemana Valdivia, con el objetivo de comunicar la expansión de su capacidad de atención y la descentralización de sus servicios. A través de una estrategia enfocada en cercanía y accesibilidad, buscamos reforzar el beneficio de contar con atención médica más próxima, reduciendo los desplazamientos de los pacientes y fortaleciendo la presencia de la marca en la ciudad.',
    hero: {
      image: {
        src: bayoHero,
        alt: 'Mujer sosteniendo a su bebé frente al acceso del Centro Médico Espacio Bayo de Clínica Alemana.',
      },
      overlayLogo: {
        src: '/clients/clc_alemana.svg',
        label: 'Alemana',
        alt: 'Logo de Clínica Alemana',
      },
    },
    blocks: [
      {
        kind: 'gallery',
        columns: 2,
        aspect: 'tall',
        items: [
          {
            src: bayoOoh2,
            alt: 'Pieza de vía pública del Centro Médico Espacio Bayo instalada en paradero con copy "Que esté cerca ya es un alivio".',
          },
          {
            src: bayoOoh1,
            alt: 'Mupi del Centro Médico Espacio Bayo en zona urbana con la familia protagonista de la campaña.',
          },
        ],
      },
      {
        kind: 'videos',
        columns: 3,
        aspect: 'tall',
        items: [
          {
            src: bayoVideo1,
            videoSrc: '/portfolio/alemana/video_1.mp4',
            still: true,
            alt: 'Frame de cápsula audiovisual con helicóptero sobre el edificio del Centro Médico Espacio Bayo.',
          },
          {
            src: bayoVideo2,
            videoSrc: '/portfolio/alemana/video_2.mp4',
            still: true,
            alt: 'Frame con pin de ubicación animado con el logo de Clínica Alemana sobre el cielo de Valdivia.',
          },
          {
            src: bayoVideo3,
            videoSrc: '/portfolio/alemana/video_3.mp4',
            still: true,
            alt: 'Frame de cápsula con vista en ruta hacia el Centro Médico Espacio Bayo.',
          },
        ],
      },
      {
        kind: 'image',
        width: 'large',
        aspect: 'video',
        image: {
          src: bayoBillboard,
          alt: 'Valla publicitaria del Centro Médico Espacio Bayo emplazada en autopista de acceso a Valdivia, indicando 1 km.',
        },
      },
      {
        kind: 'mockups',
        columns: 2,
        aspect: 'square',
        background: 'gradient',
        items: [
          {
            src: bayoMockup1,
            alt: 'Imán de refrigerador con QR e información del Centro Médico Espacio Bayo en Valdivia.',
          },
          {
            src: bayoMockup2,
            alt: 'Folleto impreso del Centro Médico Espacio Bayo siendo leído al aire libre.',
          },
        ],
      },
    ],
  },

  {
    slug: 'activacion-deportiva',
    title: 'Team Chile',
    subtitle: 'Campaña Convenio Escolar de Accidentes',
    client: {
      name: 'Clínica Universidad de los Andes',
      logoLabel: 'UANDES',
      logo: '/clients/clc_universidad.svg',
    },
    category: 'Campaña 360°',
    services: ['Estrategia de marca', 'Dirección de arte', 'Material impreso', 'Growth Marketing'],
    publishedDate: '2025-11-01',
    summary:
      'Como agencia estratégica del área comercial, tuvimos el desafío de impulsar la renovación y contratación del Convenio Escolar de Accidentes de Clínica Universidad de los Andes, desarrollando una estrategia orientada a aumentar la intención de compra y a posicionar sus beneficios como una solución integral para estudiantes y familias. Bajo el llamado “Yo me atiendo con los mismos doctores de Team Chile” conectamos con el deporte, la confianza, el cuidado y el valor de acceder a medicina de excelencia.',
    description:
      'Como agencia estratégica del área comercial, tuvimos el desafío de impulsar la renovación y contratación del Convenio Escolar de Accidentes de Clínica Universidad de los Andes, desarrollando una estrategia orientada a aumentar la intención de compra y a posicionar sus beneficios como una solución integral para estudiantes y familias. Bajo el llamado “Yo me atiendo con los mismos doctores de Team Chile” conectamos con el deporte, la confianza, el cuidado y el valor de acceder a medicina de excelencia.',
    hero: {
      image: {
        src: uandesHero,
        alt: 'Atleta Team Chile corriendo en pista, hero de la campaña Convenio Accidentes de Clínica UANDES.',
      },
      overlayLogo: {
        src: '/clients/clc_universidad.svg',
        label: 'UANDES',
        alt: 'Logo de Clínica Universidad de los Andes',
      },
    },
    blocks: [
      {
        kind: 'gallery',
        columns: 3,
        aspect: 'tall',
        items: [
          {
            src: uandesAthlete1,
            alt: 'Tenista Team Chile en plena devolución, retrato vertical para campaña Convenio Accidentes UANDES.',
          },
          {
            src: uandesAthlete2,
            alt: 'Ciclista Team Chile junto a un niño en bicicleta, transmitiendo cercanía generacional para Clínica UANDES.',
          },
          {
            src: uandesAthlete3,
            alt: 'Atleta Team Chile corriendo junto a una niña en pista, key visual de la campaña Clínica UANDES.',
          },
        ],
      },
      {
        kind: 'image',
        width: 'large',
        aspect: 'video',
        image: {
          src: uandesVideo,
          videoSrc: '/portfolio/uniandes/video_1.mp4',
          still: true,
          alt: 'Frame de la cápsula audiovisual con la atleta protagonista de la campaña Convenio Accidentes UANDES.',
        },
      },
      {
        kind: 'gallery',
        columns: 2,
        aspect: 'square',
        fit: 'cover',
        items: [
          {
            src: uandesPrint,
            alt: 'Folleto impreso del Convenio de Accidentes Clínica UANDES sostenido en mano, con tarifas escolares y universitarias.',
          },
          {
            src: uandesGraphic,
            alt: 'Gráfica del tenista Team Chile aplicada en sala de espera de Clínica UANDES con el copy del convenio.',
          },
        ],
      },
      {
        kind: 'image',
        width: 'large',
        aspect: 'wide',
        image: {
          src: uandesBillboard,
          alt: 'Valla publicitaria del Convenio de Accidentes Clínica UANDES con la atleta Team Chile en zona urbana.',
        },
      },
    ],
  },

  {
    slug: 'clinica-colonial',
    title: 'Buenos en lo que importa',
    subtitle: 'Campaña de Posicionamiento 360°',
    client: {
      name: 'Clínica Colonial',
      logoLabel: 'Colonial',
      logo: '/clients/colonial.svg',
    },
    category: 'Campaña 360°',
    services: [
      'Plataforma de marca',
      'Dirección de arte',
      'Producción audiovisual',
      'OOH y vía pública',
      'Social media',
      'Growth Marketing',
    ],
    publishedDate: '2025-05-01',
    summary:
      'Como desafío, abordamos integralmente la estrategia de marketing de Clínica Colonial con el fin de potenciar su negocio B2C y, así, construir notoriedad en una marca con baja presencia mediática. Iniciamos el trabajo con una potente campaña de posicionamiento 360° llamada “Buenos en lo que importa”, enfocada en diferenciar a la clínica con una comunicación honesta, cercana y alejada de los códigos tradicionales de la industria.',
    description:
      'Como desafío, abordamos integralmente la estrategia de marketing de Clínica Colonial con el fin de potenciar su negocio B2C y, así, construir notoriedad en una marca con baja presencia mediática. Iniciamos el trabajo con una potente campaña de posicionamiento 360° llamada “Buenos en lo que importa”, enfocada en diferenciar a la clínica con una comunicación honesta, cercana y alejada de los códigos tradicionales de la industria.',
    hero: {
      image: {
        src: colonialHero,
        alt: 'Equipo médico de Clínica Colonial junto al hero de la campaña Buenos en lo que importa.',
      },
      overlayLogo: {
        src: '/clients/colonial.svg',
        label: 'Colonial',
        alt: 'Logo de Clínica Colonial',
      },
    },
    blocks: [
      {
        kind: 'gallery',
        columns: 2,
        aspect: 'landscape',
        items: [
          {
            src: colonialKv1,
            alt: 'Key visual: equipo médico de Clínica Colonial frente al edificio con copy "No te prometemos una cascada de agua. Pero sí un gran equipo médico".',
          },
          {
            src: colonialKv2,
            alt: 'Key visual: especialistas de Clínica Colonial en sala con vista panorámica, copy "No te prometemos la mejor vista. Pero sí los mejores especialistas".',
          },
          {
            src: colonialKv3,
            alt: 'Key visual: profesionales de pabellón de Clínica Colonial en sala blanca con copy "No te prometemos jardines con esculturas. Pero sí excelencia en alta complejidad".',
          },
          {
            src: colonialKv4,
            alt: 'Key visual: médico explicando a paciente en habitación de Clínica Colonial con copy "No te prometemos una cafetería famosa. Pero sí una enorme vocación".',
          },
        ],
      },
      {
        kind: 'image',
        width: 'large',
        aspect: 'landscape',
        fit: 'contain',
        background: 'plain',
        image: {
          src: colonialPhone,
          alt: 'Mockup de Instagram Stories de Clínica Colonial con piezas "¿Qué te importa más?" mostradas en un teléfono móvil.',
        },
      },
      {
        kind: 'image',
        width: 'large',
        background: 'plain',
        image: {
          src: colonialVideo1,
          videoSrc: '/portfolio/colonial/video_1.mp4',
          still: true,
          alt: 'Frame de cápsula audiovisual "Casos que importan" con paciente entrevistado en Clínica Colonial.',
        },
      },
      {
        kind: 'videos',
        columns: 2,
        aspect: 'video',
        items: [
          {
            src: colonialVideo2,
            videoSrc: '/portfolio/colonial/video_2.mp4',
            still: true,
            alt: 'Frame de cápsula audiovisual "Casos que importan" con paciente en cama de hospital — testimonio post operatorio.',
          },
          {
            src: colonialVideo3,
            videoSrc: '/portfolio/colonial/video_3.mp4',
            still: true,
            alt: 'Frame de cápsula audiovisual "Casos que importan" con paciente al aire libre tras recuperación en Clínica Colonial.',
          },
        ],
      },
      {
        kind: 'image',
        width: 'large',
        aspect: 'wide',
        image: {
          src: colonialBillboard,
          alt: 'Valla publicitaria de Clínica Colonial en Palacio Riesco 4515, Huechuraba, con la campaña "Buenos en lo que importa".',
        },
      },
    ],
  },

  {
    slug: 'poderosas-andes-salud',
    subtitle: 'Campaña mes del cáncer de mama',
    title: 'PodeRosas',
    client: {
      name: 'Andes Salud',
      logoLabel: 'Andes Salud',
      logo: '/clients/Andes_salud.svg',
    },
    category: 'Campaña 360°',
    services: [
      'Plataforma de marca',
      'Dirección de arte',
      'Producción audiovisual',
      'OOH y vía pública',
      'Material impreso',
      'Activaciones',
      'Social Media',
    ],
    publishedDate: '2025-11-01',
    summary:
      'Campaña 360° "PodeRosas" de Andes Salud para la detección temprana del cáncer de mama: plataforma de marca, dirección de arte, audiovisual, OOH, impresos y activaciones en terreno. Gracias a su resultado, al siguiente año la campaña evolucionó hacia una nueva etapa llamada “Más Poderosas que nunca”.',
    description:
      'Creamos "PodeRosas", la campaña de octubre de Andes Salud para concientizar sobre la detección temprana del cáncer de mama. La plataforma celebra la fuerza, la valentía y la conciencia de todas las mujeres, y traduce ese mensaje en piezas de vía pública, social media, material impreso, cápsulas de testimonio y activaciones en terreno que invitan a hacerse la mamografía. Gracias a su resultado, al siguiente año la campaña evolucionó hacia una nueva etapa llamada “Más Poderosas que nunca”.',
    hero: {
      image: {
        src: andesHero,
        alt: 'Mujer con polera rosada "PodeRosas" alzando los brazos frente a una multitud, hero de la campaña de Andes Salud.',
      },
      overlayLogo: {
        src: '/clients/Andes_salud.svg',
        label: 'Andes Salud',
        alt: 'Logo de Andes Salud',
      },
    },
    blocks: [
      {
        kind: 'gallery',
        aspect: 'square',
        columns: 2,
        items: [
          {
            src: andesPhone,
            alt: 'Mano sosteniendo un teléfono que muestra una historia de Instagram de @andessalud con la campaña "Más PodeRosas que nunca".',
          },
          {
            src: andesPrint,
            alt: 'Aviso de prensa de la campaña "Más PodeRosas que nunca" de Andes Salud sostenido entre las manos.',
          },
        ],
      },
      {
        kind: 'image',
        width: 'large',
        aspect: 'wide',
        image: {
          src: andesMupi,
          alt: 'Mupi en paradero urbano con la pieza "Más PodeRosas que nunca" de Andes Salud invitando a hacerse la mamografía.',
        },
      },
      { kind: 'section', label: 'Testimonio' },
      {
        kind: 'text',
        align: 'center',
        eyebrow: 'Historias Interrumpidas',
        body: 'Relatos reales de mujeres cuya historia fue interrumpida por un diagnóstico. Cápsulas audiovisuales que ponen rostro a la importancia de detectar a tiempo.',
      },
      {
        kind: 'videos',
        items: [
          {
            src: andesStory1,
            size: 'lg',
            aspect: 'square',
            alt: 'Frame de la cápsula "Historias Interrumpidas" con una mujer sentada en una oficina.',
          },
          {
            src: andesStory2,
            videoSrc: '/portfolio/andes-salud/historias_interrumpidas.mp4',
            still: true,
            size: 'lg',
            aspect: 'tall',
            alt: 'Frame de la cápsula "Historias Interrumpidas" con una mujer al aire libre frente al mar.',
          },
        ],
      },
      { kind: 'section', label: 'Activaciones' },
      {
        kind: 'mosaic',
        items: [
          {
            src: andesAct1,
            size: 'lg',
            alt: 'Grupo de mujeres sosteniendo un cartel "Más PodeRosas que nunca" en una activación de Andes Salud.',
          },
          {
            src: andesAct5,
            size: 'lg',
            alt: 'Gran grupo de participantes y la mascota de Andes Salud reunidos al aire libre durante una activación PodeRosas.',
          },
          {
            src: andesAct2,
            size: 'sm',
            alt: 'Stand de Andes Salud con la mascota y material informativo sobre detección temprana.',
          },
          {
            src: andesAct3,
            size: 'sm',
            alt: 'Grupo de mujeres con bolsas rosadas de Andes Salud tras una clase de pilates.',
          },
          {
            src: andesAct6,
            size: 'sm',
            alt: 'Premiación sobre un podio con el gráfico "Más PodeRosas que nunca" de Andes Salud.',
          },
          {
            src: andesAct4,
            size: 'wide',
            alt: 'Equipo deportivo celebrando con un trofeo junto a la mascota de Andes Salud en una cancha iluminada.',
          },
        ],
      },
    ],
  },

  {
    slug: 'seguridad-laboral-saesa',
    title: 'El que sae sae',
    subtitle: 'Campaña de posicionamiento de marca',
    client: {
      name: 'Grupo Saesa',
      logoLabel: 'Grupo Saesa',
      logo: '/clients/grupo_saesa.svg',
    },
    category: 'Campaña de posicionamiento de marca',
    services: [
      'Plataforma de marca',
      'Dirección de arte',
      'Producción audiovisual',
      'OOH y vía pública',
      'Social media',
    ],
    publishedDate: '2024-02-01',
    summary:
      'Desarrollamos para el Grupo Saesa la primera y segunda etapa de “Tu consumo sí importa”, una campaña orientada a fortalecer el posicionamiento de la marca y educar a los usuarios sobre el consumo responsable de energía. En esta oportunidad, y bajo el concepto “El que sae, sae”, creamos una estrategia cercana y entretenida protagonizada por Fernando Godoy y el profesor Arsenio, quienes visitaron hogares del sur de Chile buscando a las familias que se habían convertido en referentes de eficiencia energética.',
    description:
      'Desarrollamos para el Grupo Saesa la primera y segunda etapa de “Tu consumo sí importa”, una campaña orientada a fortalecer el posicionamiento de la marca y educar a los usuarios sobre el consumo responsable de energía. En esta oportunidad, y bajo el concepto “El que sae, sae”, creamos una estrategia cercana y entretenida protagonizada por Fernando Godoy y el profesor Arsenio, quienes visitaron hogares del sur de Chile buscando a las familias que se habían convertido en referentes de eficiencia energética.',
    hero: {
      image: {
        src: saesaHero,
        alt: 'Dos protagonistas de la campaña "El que sae sae" de Grupo Saesa, uno con casco corporativo sosteniendo una ampolleta.',
      },
      overlayLogo: {
        src: '/clients/grupo_saesa.svg',
        label: 'Grupo Saesa',
        alt: 'Logo de Grupo Saesa',
      },
    },
    blocks: [
      {
        kind: 'text',
        align: 'center',
        body: 'Grupo Saesa necesitaba hablar de consumo eléctrico responsable sin caer en el tono técnico de siempre. "El que sae sae" nace para educar desde la cercanía y el humor, con personajes cotidianos que saben cómo cuidar su energía.',
      },
      {
        kind: 'text',
        align: 'center',
        body: 'Construimos una plataforma de marca flexible —vía pública, audiovisual, social media y performance— que convierte un mensaje de servicio en una conversación familiar: tu consumo sí importa.',
      },
      {
        kind: 'image',
        width: 'large',
        aspect: 'wide',
        image: {
          src: saesaBillboard,
          alt: 'Valla LED en vía pública nocturna con el elenco de la campaña "El que sae sae" de Grupo Saesa.',
        },
      },
      {
        kind: 'videos',
        columns: 3,
        aspect: 'tall',
        items: [
          {
            src: saesaVideo1,
            videoSrc: '/portfolio/saesa/video_1.mp4',
            still: true,
            alt: 'Cápsula "El papá que más sae" de la campaña El que sae sae de Grupo Saesa.',
          },
          {
            src: saesaVideo2,
            videoSrc: '/portfolio/saesa/cocinera.mp4',
            still: true,
            alt: 'Cápsula audiovisual de la campaña El que sae sae de Grupo Saesa.',
          },
          {
            src: saesaVideo3,
            videoSrc: '/portfolio/saesa/principal.mp4',
            still: true,
            alt: 'Cápsula audiovisual de la campaña El que sae sae de Grupo Saesa.',
          },
          {
            src: saesaVideo4,
            alt: 'Cápsula audiovisual de la campaña El que sae sae de Grupo Saesa.',
          },
          {
            src: saesaVideo5,
            alt: 'Cápsula audiovisual de la campaña El que sae sae de Grupo Saesa.',
          },
          {
            src: saesaVideo6,
            alt: 'Cápsula audiovisual de la campaña El que sae sae de Grupo Saesa.',
          },
        ],
      },
      {
        kind: 'mockups',
        columns: 2,
        aspect: 'square',
        background: 'gradient',
        fit: 'cover',
        items: [
          {
            src: saesaPhone,
            alt: 'Mano sosteniendo un teléfono con la historia "La niña que más sae" de la campaña de Grupo Saesa.',
          },
          {
            src: saesaDesktop,
            alt: 'Persona viendo en un computador la pieza "La cocinera que más sae" de la campaña de Grupo Saesa.',
          },
        ],
      },
    ],
  },

  {
    slug: 'te-quiero-siempre-alemana',
    subtitle: 'Campaña mes del cáncer de mama',
    title: 'Te quiero Siempre',
    client: {
      name: 'Clínica Alemana de Valdivia',
      logoLabel: 'Alemana',
      logo: '/clients/clc_alemana.svg',
    },
    category: 'Campaña 360°',
    services: [
      'Plataforma de marca',
      'Dirección de arte',
      'Producción audiovisual',
      'Material impreso',
      'Social media',
      'Evento y comunidad',
    ],
    publishedDate: '2025-10-15',
    summary:
      'Campaña "Te quiero Siempre" de Clínica Alemana de Valdivia para la detección precoz del cáncer de mama: plataforma de marca, dirección de arte, audiovisual, impresos y activación con charla presencial.',
    description:
      '“Te Quiero Siempre” fue la campaña desarrollada para Clínica Alemana de Temuco y Valdivia orientada a promover el chequeo mamario a tiempo, reforzando así la importancia de la detección precoz. Aquí, a partir del vínculo entre mujeres de distintas generaciones -madres, hijas y abuelas- construimos una historia emocional y cercana, conectando el cuidado de la salud con el deseo de seguir compartiendo momentos juntas. La campaña se desplegó en piezas audiovisuales, una charla presencial junto a la comunidad y una exitosa generación de leads interesados en el chequeo.',
    hero: {
      image: {
        src: tqsHero,
        alt: 'Madre e hija riendo juntas en un sofá, hero de la campaña "Te quiero Siempre" de Clínica Alemana.',
      },
      overlayLogo: {
        src: '/clients/clc_alemana.svg',
        label: 'Alemana',
        alt: 'Logo de Clínica Alemana',
      },
    },
    blocks: [
      {
        kind: 'text',
        align: 'center',
        body: 'Construimos una plataforma cálida y femenina que conecta el chequeo mamario a tiempo con lo que de verdad importa: el deseo de seguir acompañándonos. Un mensaje de salud convertido en un acto de amor.',
      },
      {
        kind: 'gallery',
        columns: 2,
        aspect: 'square',
        items: [
          {
            src: tqsLife1,
            alt: 'Madre abrazando a su hija frente al colegio, campaña Te quiero Siempre de Clínica Alemana.',
          },
          {
            src: tqsLife4,
            alt: 'Abuela y madre contemplando a un recién nacido, campaña Te quiero Siempre de Clínica Alemana.',
          },
          {
            src: tqsLife2,
            alt: 'Madre e hija mirando una tablet y sonriendo, campaña Te quiero Siempre de Clínica Alemana.',
          },
          {
            src: tqsLife3,
            alt: 'Madre ayudando a su hija novia antes de la boda, campaña Te quiero Siempre de Clínica Alemana.',
          },
        ],
      },
      {
        kind: 'image',
        width: 'large',
        aspect: 'landscape',
        fit: 'cover',
        background: 'gradient',
        image: {
          src: tqsKv,
          alt: 'Key visual "Te quiero Siempre" con dos mujeres en un sofá y el llamado a hacer el chequeo mamario a tiempo.',
        },
      },
      { kind: 'section', label: 'Charla presencial' },
      {
        kind: 'text',
        align: 'center',
        eyebrow: 'Detección precoz del cáncer de mama',
        body: 'La campaña se activó con una charla presencial gratuita para la comunidad.',
      },
      {
        kind: 'videos',
        aspect: 'square',
        items: [
          {
            src: tqsFlyer,
            alt: 'Flyer impreso de la charla "Detección precoz del cáncer de mama" de Clínica Alemana sostenido en mano.',
          },
          {
            src: tqsTalk,
            alt: 'Auditorio lleno durante la charla "Te quiero Siempre" de Clínica Alemana con el key visual proyectado.',
          },
        ],
      },
    ],
  },
];
