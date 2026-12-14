import { router, type Href } from 'expo-router';

export function useGo() {
  return {
    level(id: string) {
      router.push(`/nivel/${id}` as Href);
    },
    armar(nivel: string, modo: string, ids: string[], equipos = 1) {
      router.push(`/partida?nivel=${nivel}&modo=${modo}&temas=${ids.join(',')}&equipos=${equipos}` as Href);
    },
  };
}
