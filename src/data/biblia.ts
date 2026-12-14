import biblia from '@/data/biblia-catolica.json';

export type Libro = (typeof biblia.libros)[number];
export type PasoHistoria = (typeof biblia.historia)[number];

export const bibliaCatolica = biblia;

export function libroPorId(id: string) {
  return biblia.libros.find((libro) => libro.id === id);
}

export function pasosParaBloques(bloques: readonly string[]): PasoHistoria[] {
  const elegidos = new Set(bloques);
  return biblia.historia
    .filter((paso) => paso.bloques.some((bloque) => elegidos.has(bloque)))
    .sort((a, b) => a.orden - b.orden);
}
