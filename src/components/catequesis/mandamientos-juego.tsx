import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Image } from 'expo-image';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Marcador, Podio, useMarcador } from '@/components/catequesis/celebracion';
import { AppBar, Button } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';
import { imagenMandamiento } from '@/data/imagenes-mandamientos';
import {
  mandamientoPorId,
  mandamientos,
  nombreGrupo,
  nombreTabla,
  type GrupoEdad,
  type Mandamiento,
} from '@/data/mandamientos';
import { type VariacionMandamiento } from '@/data/juegos-listos';
import { sentir } from '@/lib/sentir';

const primera = [1, 2, 3];
const segunda = [4, 5, 6, 7, 8, 9, 10];

export function MandamientosJuego({
  equipos,
  variacion,
}: {
  equipos: number;
  variacion: VariacionMandamiento;
}) {
  const marcador = useMarcador(equipos);
  const [grupo, setGrupo] = useState<GrupoEdad | null>(null);
  const [hecho, setHecho] = useState(false);
  const [paso, setPaso] = useState(0);
  const [fase, setFase] = useState<'pregunta' | 'ensena'>('pregunta');
  const [fallos, setFallos] = useState(0);
  const [apagados, setApagados] = useState<number[]>([]);
  const [vistos, setVistos] = useState<number[]>([]);
  const [opciones, setOpciones] = useState(() => barajar(mandamientos[0]));

  const actual = mandamientos[paso];

  function limpiarPaso() {
    setFase('pregunta');
    setFallos(0);
    setApagados([]);
  }

  function reiniciar() {
    marcador.reset();
    setHecho(false);
    setPaso(0);
    limpiarPaso();
    setVistos([]);
    setOpciones(barajar(mandamientos[0]));
  }

  function elegir(id: number) {
    if (!actual || fase !== 'pregunta' || apagados.includes(id)) return;
    if (id === actual.id) {
      sentir(paso === mandamientos.length - 1 ? 'fiesta' : 'acierto');
      marcador.sumar();
      setVistos((lista) => [...lista, id]);
      setFase('ensena');
      return;
    }
    sentir('error');
    setApagados((lista) => [...lista, id]);
    setFallos((valor) => valor + 1);
    marcador.pasar();
  }

  function siguiente() {
    if (paso + 1 >= mandamientos.length) {
      setHecho(true);
      return;
    }
    const siguientePaso = paso + 1;
    setPaso(siguientePaso);
    limpiarPaso();
    const proximo = mandamientos[siguientePaso];
    if (proximo) setOpciones(barajar(proximo));
  }

  return (
    <Lienzo subtitle={variacion === 'imagen' ? 'La imagen' : 'La escena'}>
      {marcador.equipos > 1 && grupo ? <Marcador puntos={marcador.puntos} turno={marcador.turno} /> : null}
      {!grupo ? (
        <ElegirGrupo
          onElegir={(edad) => {
            sentir('toque');
            setGrupo(edad);
          }}
        />
      ) : hecho ? (
        <Cierre
          aciertos={marcador.puntos[0] ?? vistos.length}
          equipos={marcador.equipos}
          onAgain={reiniciar}
          onGrupo={() => {
            reiniciar();
            setGrupo(null);
          }}
          puntos={marcador.puntos}
        />
      ) : actual ? (
        <Ronda
          actual={actual}
          apagados={apagados}
          fallos={fallos}
          fase={fase}
          grupo={grupo}
          onElegir={elegir}
          onSiguiente={siguiente}
          opciones={opciones}
          paso={paso}
          variacion={variacion}
          vistos={vistos}
        />
      ) : null}
    </Lienzo>
  );
}

function Lienzo({ children, subtitle }: { children: ReactNode; subtitle: string }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.lienzo, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <AppBar subtitle={subtitle} title="Diez mandamientos" />
      <View style={styles.cuerpo}>{children}</View>
    </View>
  );
}

function ElegirGrupo({ onElegir }: { onElegir: (grupo: GrupoEdad) => void }) {
  return (
    <View style={styles.llenar}>
      <Text style={styles.preguntaGrupo}>¿Para quién es?</Text>
      <Pressable accessibilityRole="button" onPress={() => onElegir('ninos')} style={styles.grupo}>
        <Text style={styles.grupoTitulo}>Niños</Text>
        <Text style={styles.grupoBajada}>La casa, la Misa y el recreo.</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={() => onElegir('adolescentes')} style={styles.grupo}>
        <Text style={styles.grupoTitulo}>Adolescentes</Text>
        <Text style={styles.grupoBajada}>El grupo, el domingo y la pantalla.</Text>
      </Pressable>
    </View>
  );
}

function Ronda({
  actual,
  apagados,
  fallos,
  fase,
  grupo,
  onElegir,
  onSiguiente,
  opciones,
  paso,
  variacion,
  vistos,
}: {
  actual: Mandamiento;
  apagados: number[];
  fallos: number;
  fase: 'pregunta' | 'ensena';
  grupo: GrupoEdad;
  onElegir: (id: number) => void;
  onSiguiente: () => void;
  opciones: number[];
  paso: number;
  variacion: VariacionMandamiento;
  vistos: number[];
}) {
  const { width, height } = useWindowDimensions();
  const horizontal = width > height;
  const porImagen = variacion === 'imagen';
  const voz = actual.voces[grupo];
  const ensena = fase === 'ensena';

  return (
    <View style={styles.llenar}>
      <View style={styles.rielCabeza}>
        <Text style={styles.paso}>
          {paso + 1}/10 · {nombreGrupo(grupo)}
        </Text>
        <Tablas vistos={vistos} />
      </View>
      {porImagen ? (
        <Text numberOfLines={2} style={styles.mandato}>
          {actual.titulo}
        </Text>
      ) : null}
      <View style={[styles.zona, !porImagen && horizontal && styles.zonaLado]}>
        {porImagen && !ensena ? (
          <View style={[styles.fotos, horizontal && styles.fotosLado]}>
            {opciones.map((id) => {
              const apagado = apagados.includes(id);
              return (
                <Pressable
                  key={id}
                  accessibilityRole="button"
                  disabled={apagado}
                  onPress={() => onElegir(id)}
                  style={[styles.fotoOpcion, apagado && styles.apagada]}>
                  <Image contentFit="contain" source={imagenMandamiento[grupo][id]} style={styles.foto} />
                </Pressable>
              );
            })}
          </View>
        ) : (
          <View style={styles.marco}>
            <Image contentFit="contain" source={imagenMandamiento[grupo][actual.id]} style={styles.foto} />
            {!porImagen && !ensena ? (
              <View style={styles.pie}>
                <Text numberOfLines={2} style={styles.pieTexto}>
                  {voz.escena}
                </Text>
              </View>
            ) : null}
          </View>
        )}
        <View style={[styles.panel, horizontal && styles.panelLado]}>
          {ensena ? (
            <Animated.View entering={FadeIn.duration(220)} style={styles.panelInterior}>
              <Text numberOfLines={2} style={styles.pide}>
                {voz.pide}
              </Text>
              <Text numberOfLines={1} style={styles.tablaNombre}>
                {actual.tabla === 'dios' ? 'Primera tabla' : 'Segunda tabla'} · {nombreTabla(actual.tabla)}
              </Text>
              <Button label={paso === mandamientos.length - 1 ? 'Cerrar' : 'Siguiente'} onPress={onSiguiente} />
            </Animated.View>
          ) : porImagen ? (
            <View style={styles.panelInterior}>
              {fallos > 0 ? (
                <Text numberOfLines={2} style={styles.pista}>
                  {voz.escena}
                </Text>
              ) : (
                <Text style={styles.pista}>Toca la pintura que lo cuenta.</Text>
              )}
            </View>
          ) : (
            <View style={styles.panelInterior}>
              {fallos > 0 ? (
                <Text numberOfLines={1} style={styles.pista}>
                  Tabla «{nombreTabla(actual.tabla)}»
                </Text>
              ) : null}
              {opciones.map((id) => {
                const item = mandamientoPorId(id);
                const apagado = apagados.includes(id);
                if (!item) return null;
                return (
                  <Pressable
                    key={id}
                    accessibilityRole="button"
                    disabled={apagado}
                    onPress={() => onElegir(id)}
                    style={[styles.opcion, apagado && styles.apagada]}>
                    <Text style={styles.romano}>{item.romano}</Text>
                    <Text numberOfLines={2} style={styles.opcionTexto}>
                      {item.titulo}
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
  onGrupo,
  puntos,
}: {
  aciertos: number;
  equipos: number;
  onAgain: () => void;
  onGrupo: () => void;
  puntos: number[];
}) {
  return (
    <View style={styles.llenar}>
      <Tablas vistos={mandamientos.map((item) => item.id)} />
      <View style={styles.cierreCentro}>
        <Text style={styles.cierreTitulo}>Las dos tablas</Text>
        <Text style={styles.relato}>Un solo amor: a Dios y al prójimo.</Text>
        {equipos > 1 ? <Podio puntos={puntos} /> : <Text style={styles.aciertos}>{aciertos} de 10</Text>}
      </View>
      <Button label="Otra vez" onPress={onAgain} />
      <Button label="Cambiar grupo" onPress={onGrupo} tone="ghost" />
    </View>
  );
}

function Tablas({ vistos }: { vistos: number[] }) {
  return (
    <View style={styles.riel}>
      <Tabla numeros={primera} titulo="Dios" vistos={vistos} />
      <Tabla numeros={segunda} titulo="Prójimo" vistos={vistos} />
    </View>
  );
}

function Tabla({ numeros, titulo, vistos }: { numeros: number[]; titulo: string; vistos: number[] }) {
  return (
    <View style={styles.tabla}>
      <Text style={styles.tablaTitulo}>{titulo}</Text>
      <View style={styles.piedras}>
        {numeros.map((id) => {
          const item = mandamientoPorId(id);
          const lista = vistos.includes(id);
          return (
            <View key={id} style={[styles.piedra, lista && styles.piedraLista]}>
              <Text numberOfLines={1} style={[styles.piedraTexto, lista && styles.piedraTextoLista]}>
                {item?.romano}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function barajar(item: Mandamiento) {
  return mezclar([item.id, ...item.distractores]);
}

function mezclar(ids: number[]) {
  const copia = [...ids];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const actual = copia[i];
    copia[i] = copia[j];
    copia[j] = actual;
  }
  return copia;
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
  },
  preguntaGrupo: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 32,
    lineHeight: 36,
    fontWeight: '800',
  },
  grupo: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: Palette.paper,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Palette.line,
    padding: 18,
    gap: 4,
  },
  grupoTitulo: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 28,
    fontWeight: '800',
  },
  grupoBajada: {
    color: Palette.muted,
    fontSize: 15,
  },
  rielCabeza: {
    gap: 4,
  },
  paso: {
    color: Palette.gold,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  riel: {
    flexDirection: 'row',
    gap: 6,
  },
  tabla: {
    flex: 1,
    gap: 3,
  },
  tablaTitulo: {
    color: Palette.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  piedras: {
    flexDirection: 'row',
    gap: 3,
  },
  piedra: {
    flex: 1,
    height: 22,
    borderRadius: 6,
    backgroundColor: Palette.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  piedraLista: {
    backgroundColor: Palette.goldSoft,
  },
  piedraTexto: {
    color: '#C9D3E4',
    fontSize: 8,
    fontWeight: '800',
  },
  piedraTextoLista: {
    color: Palette.navy,
  },
  mandato: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 22,
    lineHeight: 26,
  },
  zona: {
    flex: 1,
    gap: 8,
    minHeight: 0,
  },
  zonaLado: {
    flexDirection: 'row',
  },
  fotos: {
    flex: 1,
    gap: 6,
    minHeight: 0,
  },
  fotosLado: {
    flexDirection: 'row',
  },
  fotoOpcion: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Palette.paper,
    borderWidth: 1,
    borderColor: Palette.line,
  },
  marco: {
    flex: 1.3,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: Palette.paper,
    borderWidth: 1,
    borderColor: Palette.line,
    minHeight: 0,
  },
  foto: {
    width: '100%',
    height: '100%',
  },
  pie: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(28, 36, 52, 0.82)',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pieTexto: {
    color: Palette.white,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '700',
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
  pista: {
    color: Palette.navy,
    fontSize: 13,
    fontWeight: '700',
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Palette.paper,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.line,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  apagada: {
    opacity: 0.28,
  },
  romano: {
    color: Palette.gold,
    fontWeight: '800',
    fontSize: 14,
    width: 26,
  },
  opcionTexto: {
    flex: 1,
    color: Palette.ink,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '700',
  },
  pide: {
    color: Palette.ink,
    fontSize: 16,
    lineHeight: 21,
  },
  tablaNombre: {
    color: Palette.gold,
    fontSize: 12,
    fontWeight: '800',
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
  relato: {
    color: Palette.ink,
    fontSize: 16,
    lineHeight: 22,
  },
  aciertos: {
    color: Palette.navy,
    fontSize: 22,
    fontWeight: '800',
  },
});
