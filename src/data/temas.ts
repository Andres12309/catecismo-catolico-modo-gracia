import type { ImageSource } from 'expo-image';

import type { LevelId } from '@/data/catequesis';
import { imagenes } from '@/data/imagenes';
import { bloques, temasBase, type Bloque, type Prioridad, type TemaBase } from '@/data/mapa';

export type { Bloque, Prioridad };
export { bloques };

export type Modo = 'memoria' | 'orden' | 'mostrar' | 'cual' | 'crucigrama';

export type Tema = Omit<TemaBase, 'imagen'> & {
  image: ImageSource | null;
};

export type TemaDibujo = Tema & { image: ImageSource };

export const temas: Tema[] = temasBase.map(({ imagen, ...tema }) => ({
  ...tema,
  image: imagen ? imagenes[imagen] : null,
}));

export const modos: { id: Modo; label: string; min: number; cupo: number }[] = [
  { id: 'memoria', label: 'Memoria', min: 2, cupo: 8 },
  { id: 'orden', label: 'Ordenar', min: 3, cupo: 6 },
  { id: 'mostrar', label: 'Mostrar', min: 1, cupo: 16 },
  { id: 'cual', label: '¿Cuál?', min: 1, cupo: 10 },
  { id: 'crucigrama', label: 'Cruces', min: 0, cupo: 1 },
];

const cupoReconciliacion: Record<Modo, number> = {
  memoria: 18,
  orden: 12,
  mostrar: 18,
  cual: 12,
  crucigrama: 1,
};

export const prioridades: { id: Prioridad; label: string }[] = [
  { id: 1, label: 'Primero' },
  { id: 2, label: 'Seguir' },
  { id: 3, label: 'Más' },
];

export const tamanosEquipo = [1, 2, 3, 4] as const;

export function bloquesDe(levelId: LevelId) {
  return bloques.filter((bloque) => bloque.levelId === levelId).sort((a, b) => a.orden - b.orden);
}

export function temasDelBloque(bloqueId: string) {
  return temas.filter((tema) => tema.bloqueId === bloqueId).sort((a, b) => a.orden - b.orden);
}

export function temasDe(levelId: LevelId) {
  return temas.filter((tema) => tema.levelId === levelId).sort((a, b) => a.orden - b.orden);
}

export function temasPorIds(ids: string[]) {
  const wanted = new Set(ids);
  return temas.filter((tema) => wanted.has(tema.id)).sort((a, b) => a.orden - b.orden);
}

export function conDibujo(items: readonly Tema[]): TemaDibujo[] {
  return items.filter((tema): tema is TemaDibujo => tema.image != null);
}

export function paraPartida(items: readonly Tema[], modo: Modo): TemaDibujo[] {
  const reconciliacion = items.length > 0 && items.every((item) => item.levelId === 'reconciliacion');
  const cupo = reconciliacion
    ? cupoReconciliacion[modo]
    : (modos.find((item) => item.id === modo)?.cupo ?? 8);
  return conDibujo(items)
    .slice()
    .sort((a, b) => a.prioridad - b.prioridad || a.orden - b.orden)
    .slice(0, cupo);
}

export function cierreDe(items: Tema[]) {
  const titles: string[] = [];
  for (const tema of items) {
    const bloque = bloques.find((item) => item.id === tema.bloqueId);
    if (bloque && !titles.includes(bloque.title)) titles.push(bloque.title);
  }
  return titles.join(' · ');
}

export function esModo(value: string | undefined): value is Modo {
  return value === 'memoria' || value === 'orden' || value === 'mostrar' || value === 'cual' || value === 'crucigrama';
}
