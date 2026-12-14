import { useMemo } from 'react';
import { useLocalSearchParams } from 'expo-router';

import { CrucigramaJuego } from '@/components/catequesis/crucigrama';
import { CualJuego, MemoriaJuego, MostrarJuego, OrdenJuego } from '@/components/catequesis/imagen-juegos';
import { OrdenHistoria } from '@/components/catequesis/orden-historia';
import { AppBar, Screen, Title } from '@/components/catequesis/ui';
import { getLevel } from '@/data/catequesis';
import { crucigramaPorId } from '@/data/crucigramas';
import { esModo, paraPartida, temasPorIds } from '@/data/temas';
import { oneParam } from '@/lib/shuffle';

export default function PartidaScreen() {
  const params = useLocalSearchParams<{ nivel?: string; modo?: string; temas?: string; equipos?: string }>();
  const nivel = oneParam(params.nivel);
  const modo = oneParam(params.modo);
  const raw = oneParam(params.temas) ?? '';
  const equiposRaw = Number(oneParam(params.equipos) ?? '1');
  const equipos = equiposRaw >= 2 && equiposRaw <= 4 ? equiposRaw : 1;
  const level = getLevel(nivel);
  const puzzle = modo === 'crucigrama' ? crucigramaPorId(raw.split(',').filter(Boolean)[0]) : undefined;
  const picked = useMemo(
    () => (esModo(modo) && modo !== 'crucigrama' ? paraPartida(temasPorIds(raw.split(',').filter(Boolean)), modo) : []),
    [modo, raw],
  );

  if (level && puzzle) {
    return <CrucigramaJuego key={`${puzzle.id}-${equipos}`} equipos={equipos} level={level} puzzle={puzzle} />;
  }

  if (level && modo === 'orden' && level.id === 'reconciliacion') {
    const bloques = raw.split(',').filter(Boolean);
    return <OrdenHistoria key={`${raw}-${equipos}`} bloques={bloques} equipos={equipos} level={level} />;
  }

  if (!level || !esModo(modo) || picked.length === 0) {
    return (
      <Screen header={<AppBar title="Juego" />}>
        <Title>Elige temas</Title>
      </Screen>
    );
  }

  if (modo === 'memoria') return <MemoriaJuego key={`${raw}-${equipos}`} equipos={equipos} level={level} temas={picked} />;
  if (modo === 'orden') return <OrdenJuego key={`${raw}-${equipos}`} equipos={equipos} level={level} temas={picked} />;
  if (modo === 'mostrar') return <MostrarJuego key={raw} level={level} temas={picked} />;
  return <CualJuego key={`${raw}-${equipos}`} equipos={equipos} level={level} temas={picked} />;
}
