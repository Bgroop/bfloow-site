import type { ImageMetadata } from 'astro';

import saludClinica from '@assets/work/salud_clinica.webp';
import activacionDeportiva from '@assets/portfolio/uniAndes/hero.webp';
import concienciaSocial from '@assets/work/conciencia_social.webp';
import alemana from '@assets/work/alemana.webp';
import saesa from '@assets/work/saesa.webp';
import colonial from '@assets/work/bienestar.webp';

export type WorkItem = {
  id: number;
  label: string;
  alt: string;
  image: ImageMetadata;
  slug?: string;
};

export const workGallery: WorkItem[] = [
  {
    id: 1,
    label: 'Campaña de posicionamiento de marca 360°',
    alt: 'Profesional de la salud sonriendo, parte de una campaña clínica de Bfloow.',
    image: saludClinica,
    slug: 'clinica-colonial',
  },
  {
    id: 2,
    label: 'Campaña Convenio Escolar',
    alt: 'Atleta Team Chile corriendo en pista, campaña Convenio Accidentes de Clínica Universidad de los Andes.',
    image: activacionDeportiva,
    slug: 'activacion-deportiva',
  },
  {
    id: 3,
    label: 'Campaña de detección temprana del cáncer de mama',
    alt: 'Pieza gráfica de una campaña de conciencia social desarrollada por Bfloow.',
    image: concienciaSocial,
    slug: 'poderosas-andes-salud',
  },
  {
    id: 4,
    label: 'Campaña de posicionamiento Centro Médico Espacio Bayo',
    alt: 'Familia en una campaña de Clínica Alemana sobre maternidad.',
    image: alemana,
    slug: 'centro-medico-espacio-bayo',
  },
  {
    id: 5,
    label: 'Campaña de posicionamiento de marca',
    alt: 'Equipo técnico de Grupo Saesa en faena, campaña de seguridad laboral.',
    image: saesa,
    slug: 'seguridad-laboral-saesa',
  },
  {
    id: 6,
    label: 'Campaña de detección temprana del cáncer de mama',
    alt: 'Detección precoz del cáncer de mama en Clínica Alemana.',
    image: colonial,
    slug: 'te-quiero-siempre-alemana',
  },
];
