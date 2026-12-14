import { useLocalSearchParams } from 'expo-router';

import { MoisesJuego, type VariacionMoises } from '@/components/catequesis/moises-juego';

export default function MoisesScreen() {
  const { equipos, variacion } = useLocalSearchParams<{ equipos?: string; variacion?: string }>();
  const total = Number(equipos);
  const modo: VariacionMoises =
    variacion === 'preguntas' || variacion === 'adivinanzas' ? variacion : 'memoria';
  return <MoisesJuego equipos={Number.isFinite(total) && total > 0 ? total : 1} variacion={modo} />;
}
