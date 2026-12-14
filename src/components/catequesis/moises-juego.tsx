import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Image } from 'expo-image';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Marcador, Podio, useMarcador } from '@/components/catequesis/celebracion';
import { AppBar, Button } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';
import {
  adivinanzasMoises,
  etapaPorId,
  etapasMoises,
  preguntasMoises,
  type AdivinanzaMoises,
  type PreguntaMoises,
} from '@/data/moises';
import { sentir } from '@/lib/sentir';

export type VariacionMoises = 'memoria' | 'preguntas' | 'adivinanzas';

type Carta = { id: string; etapa: string };

const subtitulo: Record<VariacionMoises, string> = {
  memoria: 'Memoria',
  preguntas: 'Preguntas',
  adivinanzas: 'Adivinanzas',
};

export function MoisesJuego({ equipos, variacion }: { equipos: number; variacion: VariacionMoises }) {
  const marcador = useMarcador(equipos);
  const [hecho, setHecho] = useState(false);
  const [ronda, setRonda] = useState(0);

  function reiniciar() {
    marcador.reset();
    setHecho(false);
    setRonda((valor) => valor + 1);
  }

  return (
    <Lienzo subtitle={subtitulo[variacion]}>
      {marcador.equipos > 1 ? <Marcador puntos={marcador.puntos} turno={marcador.turno} /> : null}
      {hecho ? (
        <Cierre aciertos={marcador.puntos[0] ?? 0} equipos={marcador.equipos} onAgain={reiniciar} puntos={marcador.puntos} />
      ) : variacion === 'memoria' ? (
        <Memoria key={ronda} onSumar={marcador.sumar} onPasar={marcador.pasar} onFin={() => setHecho(true)} />
      ) : (
        <Preguntas
          key={ronda}
          items={variacion === 'preguntas' ? preguntasMoises : adivinanzasMoises}
          onPasar={marcador.pasar}
          onSumar={marcador.sumar}
          onFin={() => setHecho(true)}
          conImagen={variacion === 'preguntas'}
        />
      )}
    </Lienzo>
  );
}

function Lienzo({ children, subtitle }: { children: ReactNode; subtitle: string }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.lienzo, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <AppBar subtitle={subtitle} title="Moisés" />
      <View style={styles.cuerpo}>{children}</View>
    </View>
  );
}

function Memoria({
  onFin,
  onPasar,
  onSumar,
}: {
  onFin: () => void;
  onPasar: () => void;
  onSumar: () => void;
}) {
  const { width, height } = useWindowDimensions();
  const [cartas] = useState<Carta[]>(() => mezclar(pares()));
  const [abiertas, setAbiertas] = useState<string[]>([]);
  const [hechas, setHechas] = useState<string[]>([]);
  const [aviso, setAviso] = useState('Encuentra las dos pinturas de cada etapa.');
  const espera = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bloqueado = useRef(false);
  const columnas = width > height ? 6 : 3;
  const filas = cortar(cartas, columnas);

  useEffect(() => {
    return () => {
      if (espera.current) clearTimeout(espera.current);
    };
  }, []);

  function tocar(carta: Carta) {
    if (bloqueado.current || hechas.includes(carta.etapa) || abiertas.includes(carta.id)) return;
    const siguientes = [...abiertas, carta.id];
    if (siguientes.length > 2) return;
    setAbiertas(siguientes);
    if (siguientes.length < 2) return;
    const [primera, segunda] = siguientes.map((id) => cartas.find((item) => item.id === id));
    bloqueado.current = true;
    if (primera && segunda && primera.etapa === segunda.etapa) {
      const etapa = etapaPorId(primera.etapa);
      const todas = [...hechas, primera.etapa];
      onSumar();
      if (todas.length === etapasMoises.length) {
        sentir('fiesta');
        onFin();
        return;
      }
      sentir('acierto');
      setHechas(todas);
      setAviso(etapa?.frase ?? etapa?.titulo ?? '');
      setAbiertas([]);
      bloqueado.current = false;
      return;
    }
    sentir('error');
    onPasar();
    espera.current = setTimeout(() => {
      setAbiertas([]);
      bloqueado.current = false;
    }, 700);
  }

  return (
    <View style={styles.llenar}>
      <Etapas hechas={hechas} />
      <Text numberOfLines={2} style={styles.aviso}>
        {aviso}
      </Text>
      <View style={styles.tablero}>
        {filas.map((fila, indice) => (
          <View key={indice} style={styles.fila}>
            {fila.map((carta) => {
              const abierta = abiertas.includes(carta.id) || hechas.includes(carta.etapa);
              const etapa = etapaPorId(carta.etapa);
              return (
                <Pressable
                  key={carta.id}
                  accessibilityRole="button"
                  onPress={() => tocar(carta)}
                  style={[styles.carta, hechas.includes(carta.etapa) && styles.cartaHecha]}>
                  {abierta && etapa ? (
                    <Image contentFit="cover" source={etapa.imagen} style={styles.foto} />
                  ) : (
                    <View style={styles.reverso} />
                  )}
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

function Preguntas({
  conImagen,
  items,
  onFin,
  onPasar,
  onSumar,
}: {
  conImagen: boolean;
  items: (PreguntaMoises | AdivinanzaMoises)[];
  onFin: () => void;
  onPasar: () => void;
  onSumar: () => void;
}) {
  const { width, height } = useWindowDimensions();
  const horizontal = width > height;
  const [paso, setPaso] = useState(0);
  const [fase, setFase] = useState<'pregunta' | 'ensena'>('pregunta');
  const [apagadas, setApagadas] = useState<number[]>([]);
  const actual = items[paso];
  const etapa = actual ? etapaPorId(actual.etapa) : undefined;
  const vistas = etapasMoises
    .filter((item) => {
      const primera = items.findIndex((pregunta) => pregunta.etapa === item.id);
      return primera > -1 && primera < paso;
    })
    .map((item) => item.id);

  if (!actual || !etapa) return null;
  const esVf = 'tipo' in actual && actual.tipo === 'vf';

  function elegir(indice: number) {
    if (fase !== 'pregunta' || apagadas.includes(indice)) return;
    if (indice === actual.correcta) {
      sentir(paso === items.length - 1 ? 'fiesta' : 'acierto');
      onSumar();
      setFase('ensena');
      return;
    }
    sentir('error');
    onPasar();
    setApagadas((lista) => [...lista, indice]);
  }

  function siguiente() {
    if (paso + 1 >= items.length) {
      onFin();
      return;
    }
    setPaso((valor) => valor + 1);
    setFase('pregunta');
    setApagadas([]);
  }

  return (
    <View style={styles.llenar}>
      <Etapas activa={etapa.id} hechas={vistas} />
      <Text style={styles.paso}>
        {etapa.titulo} · {paso + 1}/{items.length}
      </Text>
      <View style={[styles.zona, horizontal && styles.zonaLado]}>
        {conImagen ? (
          <View style={styles.marco}>
            <Image contentFit="contain" source={etapa.imagen} style={styles.foto} />
          </View>
        ) : (
          <View style={styles.enigma}>
            <Text style={styles.enigmaTexto}>{actual.texto}</Text>
          </View>
        )}
        <View style={[styles.panel, horizontal && styles.panelLado]}>
          {conImagen && fase === 'pregunta' ? (
            <Text numberOfLines={3} style={styles.texto}>
              {actual.texto}
            </Text>
          ) : null}
          {fase === 'ensena' ? (
            <Animated.View entering={FadeIn.duration(220)} style={styles.panelInterior}>
              <Text numberOfLines={3} style={styles.porque}>
                {actual.porque}
              </Text>
              <Button label={paso === items.length - 1 ? 'Cerrar' : 'Siguiente'} onPress={siguiente} />
            </Animated.View>
          ) : (
            <View style={[styles.panelInterior, esVf && styles.vf]}>
              {actual.opciones.map((opcion, indice) => {
                const apagada = apagadas.includes(indice);
                return (
                  <Pressable
                    key={opcion}
                    accessibilityRole="button"
                    disabled={apagada}
                    onPress={() => elegir(indice)}
                    style={[styles.opcion, esVf && styles.opcionVf, apagada && styles.apagada]}>
                    <Text numberOfLines={2} style={styles.opcionTexto}>
                      {opcion}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

function Cierre({
  aciertos,
  equipos,
  onAgain,
  puntos,
}: {
  aciertos: number;
  equipos: number;
  onAgain: () => void;
  puntos: number[];
}) {
  return (
    <View style={styles.llenar}>
      <Etapas hechas={etapasMoises.map((etapa) => etapa.id)} />
      <View style={styles.cierreCentro}>
        <Text style={styles.cierreTitulo}>De la cesta al Sinaí</Text>
        <Text style={styles.aviso}>Dios libera a su pueblo y hace alianza con él.</Text>
        {equipos > 1 ? <Podio puntos={puntos} /> : <Text style={styles.aciertos}>{aciertos} aciertos</Text>}
      </View>
      <Button label="Otra vez" onPress={onAgain} />
    </View>
  );
}

function Etapas({ activa, hechas }: { activa?: string; hechas: string[] }) {
  return (
    <View style={styles.riel}>
      {etapasMoises.map((etapa, indice) => {
        const lista = hechas.includes(etapa.id);
        const viva = etapa.id === activa;
        return (
          <View key={etapa.id} style={[styles.piedra, lista && styles.piedraLista, viva && styles.piedraViva]}>
            <Text numberOfLines={1} style={[styles.piedraTexto, lista && styles.piedraTextoClara]}>
              {indice + 1}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

function pares(): Carta[] {
  return etapasMoises.flatMap((etapa) => [
    { id: `${etapa.id}-a`, etapa: etapa.id },
    { id: `${etapa.id}-b`, etapa: etapa.id },
  ]);
}

function mezclar<T>(lista: T[]) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const actual = copia[i];
    copia[i] = copia[j];
    copia[j] = actual;
  }
  return copia;
}

function cortar<T>(lista: T[], columnas: number) {
  const filas: T[][] = [];
  for (let i = 0; i < lista.length; i += columnas) filas.push(lista.slice(i, i + columnas));
  return filas;
}

const styles = StyleSheet.create({
  lienzo: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  cuerpo: {
    flex: 1,
    paddingHorizontal: 12,
    gap: 8,
  },
  llenar: {
    flex: 1,
    gap: 8,
    minHeight: 0,
  },
  riel: {
    flexDirection: 'row',
    gap: 4,
  },
  piedra: {
    flex: 1,
    height: 26,
    borderRadius: 8,
    backgroundColor: Palette.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  piedraLista: {
    backgroundColor: Palette.goldSoft,
  },
  piedraViva: {
    borderWidth: 2,
    borderColor: Palette.gold,
  },
  piedraTexto: {
    color: '#C9D3E4',
    fontSize: 12,
    fontWeight: '800',
  },
  piedraTextoClara: {
    color: Palette.navy,
  },
  aviso: {
    color: Palette.ink,
    fontSize: 14,
    lineHeight: 18,
  },
  tablero: {
    flex: 1,
    gap: 6,
    minHeight: 0,
  },
  fila: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    minHeight: 0,
  },
  carta: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Palette.paper,
    borderWidth: 1,
    borderColor: Palette.line,
  },
  cartaHecha: {
    borderColor: Palette.gold,
    borderWidth: 2,
  },
  reverso: {
    flex: 1,
    backgroundColor: Palette.navy,
  },
  foto: {
    width: '100%',
    height: '100%',
  },
  paso: {
    color: Palette.gold,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  zona: {
    flex: 1,
    gap: 8,
    minHeight: 0,
  },
  zonaLado: {
    flexDirection: 'row',
  },
  marco: {
    flex: 1,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: Palette.paper,
    borderWidth: 1,
    borderColor: Palette.line,
    minHeight: 0,
  },
  enigma: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: Palette.navy,
    borderRadius: 18,
    padding: 16,
    minHeight: 0,
    overflow: 'hidden',
  },
  enigmaTexto: {
    color: Palette.white,
    fontFamily: 'serif',
    fontSize: 26,
    lineHeight: 32,
  },
  panel: {
    gap: 6,
  },
  panelLado: {
    flex: 1,
    justifyContent: 'center',
  },
  panelInterior: {
    gap: 6,
  },
  vf: {
    flexDirection: 'row',
  },
  texto: {
    color: Palette.ink,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '700',
  },
  opcion: {
    backgroundColor: Palette.paper,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.line,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  opcionVf: {
    flex: 1,
    alignItems: 'center',
  },
  apagada: {
    opacity: 0.28,
  },
  opcionTexto: {
    color: Palette.ink,
    fontSize: 15,
    lineHeight: 19,
    fontWeight: '700',
  },
  porque: {
    color: Palette.ink,
    fontSize: 16,
    lineHeight: 21,
  },
  cierreCentro: {
    flex: 1,
    justifyContent: 'center',
    gap: 8,
  },
  cierreTitulo: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 32,
    lineHeight: 36,
    fontWeight: '800',
  },
  aciertos: {
    color: Palette.navy,
    fontSize: 22,
    fontWeight: '800',
  },
});
