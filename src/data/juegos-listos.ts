export type VariacionMandamiento = 'escena' | 'imagen';

export type VarianteJuego = {
  id: string;
  etiqueta: string;
  detalle: string;
};

export type TemaJuego = {
  id: string;
  titulo: string;
  bajada: string;
  ruta: '/juego/mandamientos' | '/juego/moises';
  marcas: { texto: string; sub: string }[];
  variantes: VarianteJuego[];
};

export const temasJuego: TemaJuego[] = [
  {
    id: 'mandamientos',
    titulo: 'Los diez mandamientos',
    bajada: 'Amar a Dios y amar al prójimo.',
    ruta: '/juego/mandamientos',
    marcas: [
      { texto: 'I–III', sub: 'Dios' },
      { texto: 'IV–X', sub: 'Prójimo' },
    ],
    variantes: [
      { id: 'escena', etiqueta: 'La escena', detalle: 'Mira y nombra' },
      { id: 'imagen', etiqueta: 'La imagen', detalle: 'Elige la pintura' },
    ],
  },
  {
    id: 'moises',
    titulo: 'La historia de Moisés',
    bajada: 'De la cesta del río a la Ley del Sinaí.',
    ruta: '/juego/moises',
    marcas: [
      { texto: 'I', sub: 'Egipto' },
      { texto: 'II', sub: 'Desierto' },
    ],
    variantes: [
      { id: 'memoria', etiqueta: 'Memoria', detalle: 'Las parejas' },
      { id: 'preguntas', etiqueta: 'Preguntas', detalle: 'Elige y V o F' },
      { id: 'adivinanzas', etiqueta: 'Adivinanzas', detalle: 'La pista' },
    ],
  },
];
