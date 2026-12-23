export type Client = {
  name: string;
  abbr: string;
  logo?: string;
  scale?: number;
};

export const clients: Client[] = [
  {
    name: 'Clínica Universidad de los Andes',
    abbr: 'Universidad',
    logo: '/clients/clc_universidad.svg',
  },
  { name: 'Clínica Alemana Valdivia', abbr: 'Valdivia', logo: '/clients/clc_alemana.svg' },
  { name: 'Clínica Alemana Osorno', abbr: 'Osorno', logo: '/clients/clc_osorno.svg' },
  { name: 'Clínica Alemana Temuco', abbr: 'Temuco', logo: '/clients/alemana_temuco.svg' },

  { name: 'Clínica Cumbre', abbr: 'Cumbre', logo: '/clients/clc_cumbre.svg' },
  { name: 'Clínica Colonial', abbr: 'Colonial', logo: '/clients/colonial.svg' },
  { name: 'Seguros CLC', abbr: 'CLC', logo: '/clients/seguros_clc.svg' },
  { name: 'Andes Salud', abbr: 'Andes', logo: '/clients/Andes_salud.svg', scale: 1.05 },
  { name: 'Centro USS', abbr: 'USS', logo: '/clients/uss.svg' },
  { name: 'Grupo Saesa', abbr: 'Saesa', logo: '/clients/grupo_saesa.svg', scale: 0.92 },
  { name: 'Docmovi', abbr: 'Docmovi', logo: '/clients/Docmovi.svg' },
  { name: 'Medismart', abbr: 'Medismart', logo: '/clients/medismart.svg' },
  { name: 'Estusalud', abbr: 'Estusalud', logo: '/clients/estusalud.svg' },
  { name: 'Azozio', abbr: 'Azozio', logo: '/clients/azozio.svg' },
  { name: 'Clini', abbr: 'Clini', logo: '/clients/clini.svg', scale: 0.78 },
  { name: 'Nea', abbr: 'Nea', logo: '/clients/nea.svg', scale: 0.7 },
];

export type Partner = {
  name: string;
  logo?: string;
  scale?: number;
};

export const partners: Partner[] = [
  { name: 'ACTIVA', logo: '/partners/activa.svg', scale: 0.78 },
  { name: 'iNativa Studio', logo: '/partners/Inativa.svg', scale: 1.35 },
  { name: 'VOORUS', logo: '/partners/voorus.svg', scale: 0.78 },
];
