import type { ImageMetadata } from 'astro';

import nati from '@assets/team/Nati.webp';
import francisco from '@assets/team/Francisco.webp';
import diego from '@assets/team/Diego.webp';
import victor from '@assets/team/Victor.webp';
import angela from '@assets/team/Angela.webp';
import katherine from '@assets/team/Katherin.webp';
import gabriela from '@assets/team/Gabriela.webp';
import felipe from '@assets/team/Felipe.webp';
import luciano from '@assets/team/Luciano.webp';
import felipeElgueta from '@assets/team/Felipe_Elgueta.webp';
import salvador from '@assets/team/Salvador.webp';
import gustavo from '@assets/team/Gustavo.png';
import lucianoNunez from '@assets/team/Luciano_Nunez.png';

export type TeamMember = {
  name: string;
  role: string;
  image: ImageMetadata;
};

export const team: TeamMember[] = [
  { name: 'Natalia Arriagada Sade', role: 'Directora General', image: nati },
  {
    name: 'Francisco Negrete Kenchington',
    role: 'Director Estratégico & CEO Bgroop',
    image: francisco,
  },
  { name: 'Diego Corral Orellana', role: 'Director Creativo', image: diego },
  { name: 'Victor Sanhueza Hernández', role: 'Director de Growth Marketing', image: victor },
  { name: 'Ángela Perucci Giovanetti', role: 'Directora de Marca', image: angela },
  { name: 'Katherine Sanhueza Hernández', role: 'Directora de Marca', image: katherine },
  { name: 'Gustavo Rojas Pavez', role: 'Director de Transformación Digital', image: gustavo },
  {
    name: 'Luciano Núñez Carrera',
    role: 'Líder de Experiencia Digital de Marca',
    image: lucianoNunez,
  },
  { name: 'Gabriela Arce Campos', role: 'Analista Growth Marketing', image: gabriela },
  { name: 'Felipe Bannura Bucarey', role: 'Director de Arte y Audiovisual IA', image: felipe },
  { name: 'Luciano Pauli Rosas', role: 'Director de Arte y Audiovisual IA', image: luciano },
  { name: 'Felipe Elgueta Suau', role: 'Content Manager', image: felipeElgueta },
  { name: 'Salvador Grez Morel', role: 'Coordinador de contenido', image: salvador },
];
