import { useLocalSearchParams } from 'expo-router';

import { MandamientosJuego } from '@/components/catequesis/mandamientos-juego';

export default function MandamientosScreen() {
  const { equipos, variacion } = useLocalSearchParams<{ equipos?: string; variacion?: string }>();
  const total = Number(equipos);
  return (
    <MandamientosJuego
      equipos={Number.isFinite(total) && total > 0 ? total : 1}
      variacion={variacion === 'imagen' ? 'imagen' : 'escena'}
    />
  );
}
