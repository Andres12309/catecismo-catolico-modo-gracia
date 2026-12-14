import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Image, type ImageSource } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Celebracion, Marcador, Podio, useMarcador } from '@/components/catequesis/celebracion';
import { AppBar, Button, Screen } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';
import { type Level } from '@/data/catequesis';
import { bloques, cierreDe, conDibujo, temasDe, type TemaDibujo } from '@/data/temas';
import { shuffle } from '@/lib/shuffle';
import { sentir } from '@/lib/sentir';

const nextIcon = { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' } as const;
const prevIcon = { ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' } as const;

type Card = { key: string; tema: TemaDibujo };

function repartir(total: number, ancho: number, alto: number) {
  if (total <= 0 || ancho <= 0 || alto <= 0) return { columnas: 1, filas: 1 };
  let columnas = 1;
  let mejor = Number.POSITIVE_INFINITY;
  for (let cols = 1; cols <= total; cols += 1) {
    const filas = Math.ceil(total / cols);
    const huecos = cols * filas - total;
    const forma = Math.abs(Math.log((ancho / cols) / (alto / filas)));
    const puntaje = huecos * 3 + forma * 5;
    if (puntaje < mejor) {
      mejor = puntaje;
      columnas = cols;
    }
  }
  return { columnas, filas: Math.ceil(total / columnas) };
}

const CartaMemoria = memo(function CartaMemoria({
  card,
  open,
  won,
  color,
  columnas,
  alto,
  onPress,
}: {
  card: Card;
  open: boolean;
  won: boolean;
  color: string;
  columnas: number;
  alto: number;
  onPress: (card: Card) => void;
}) {
  return (
    <View style={{ width: `${100 / columnas}%`, height: alto, padding: 4 }}>
      <Pressable
        accessibilityLabel={open ? card.tema.title : 'Carta'}
        onPress={() => onPress(card)}
        style={({ pressed }) => [styles.memory, won && styles.memoryWon, pressed && styles.memoryPressed]}>
        {open ? (
          <Image contentFit="cover" recyclingKey={card.tema.id} source={card.tema.image} style={styles.fill} />
        ) : (
          <View style={[styles.back, { backgroundColor: color }]}>
            <View style={styles.backMark} />
          </View>
        )}
      </Pressable>
    </View>
  );
});

function mazo(items: TemaDibujo[]): Card[] {
  return shuffle(
    items.flatMap((tema) => [
      { key: `${tema.id}-a-${Math.random()}`, tema },
      { key: `${tema.id}-b-${Math.random()}`, tema },
    ]),
  );
}

export function MemoriaJuego({ temas, level, equipos = 1 }: { temas: TemaDibujo[]; level: Level; equipos?: number }) {
  const marca = useMarcador(equipos);
  const [cards, setCards] = useState(() => mazo(temas));
  const [up, setUp] = useState<string[]>([]);
  const [won, setWon] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [premio, setPremio] = useState<TemaDibujo | null>(null);
  const [racha, setRacha] = useState(0);
  const [mejorRacha, setMejorRacha] = useState(0);
  const [caja, setCaja] = useState({ width: 0, height: 0 });
  const insets = useSafeAreaInsets();
  const lock = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const tapRef = useRef<(card: Card) => void>(() => undefined);
  const onCarta = useCallback((card: Card) => {
    tapRef.current(card);
  }, []);

  function tap(card: Card) {
    if (lock.current || done || premio || won.includes(card.tema.id) || up.includes(card.key)) return;
    const next = [...up, card.key];
    if (next.length < 2) {
      sentir('toque');
      setUp(next);
      return;
    }
    const first = cards.find((item) => item.key === next[0]);
    if (first && first.tema.id === card.tema.id) {
      const siguiente = racha + 1;
      const ultima = won.length + 1 === temas.length;
      setRacha(siguiente);
      setMejorRacha((actual) => Math.max(actual, siguiente));
      sentir(ultima ? 'fiesta' : 'acierto');
      setWon((current) => [...current, first.tema.id]);
      setUp([]);
      setPremio(first.tema);
      return;
    }
    setRacha(0);
    sentir('error');
    setUp(next);
    lock.current = true;
    timer.current = setTimeout(() => {
      setUp([]);
      lock.current = false;
      marca.pasar();
    }, 700);
  }

  function cerrarPremio() {
    const completo = won.length === temas.length;
    if (premio) marca.sumar();
    marca.pasar();
    setPremio(null);
    if (completo) setDone(true);
  }

  tapRef.current = tap;
  const reparto = repartir(cards.length, caja.width, caja.height);
  const celdaAlto = reparto.filas > 0 ? caja.height / reparto.filas : 0;
  const abiertas = useMemo(() => new Set(up), [up]);
  const ganadas = useMemo(() => new Set(won), [won]);

  function again() {
    if (timer.current) clearTimeout(timer.current);
    lock.current = false;
    setCards(mazo(temas));
    setUp([]);
    setWon([]);
    setDone(false);
    setPremio(null);
    setRacha(0);
    marca.reset();
  }

  return (
    <View style={styles.juego}>
      <AppBar title="Memoria" subtitle={level.title} />
      {racha > 1 ? <Text style={styles.racha}>Racha {racha}</Text> : null}
      {done && mejorRacha > 1 ? <Text style={styles.racha}>Mejor racha {mejorRacha}</Text> : null}
      {done && marca.equipos > 1 ? (
        <View style={styles.tablero}>
          <Podio puntos={marca.puntos} />
        </View>
      ) : (
        <View
          style={[styles.tablero, marca.equipos === 1 && !done && { marginBottom: insets.bottom }]}
          onLayout={(evento) => {
            const { width, height } = evento.nativeEvent.layout;
            setCaja((actual) => (actual.width === width && actual.height === height ? actual : { width, height }));
          }}>
          {celdaAlto > 0 ? (
            <View style={styles.memoryGrid}>
              {cards.map((card) => (
                <CartaMemoria
                  key={card.key}
                  alto={celdaAlto}
                  card={card}
                  color={level.color}
                  columnas={reparto.columnas}
                  onPress={onCarta}
                  open={abiertas.has(card.key) || ganadas.has(card.tema.id)}
                  won={ganadas.has(card.tema.id)}
                />
              ))}
            </View>
          ) : null}
        </View>
      )}
      {marca.equipos > 1 || done ? (
        <View style={[styles.pie, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          {marca.equipos > 1 && !done ? <Marcador puntos={marca.puntos} turno={marca.turno} /> : null}
          {done ? <Button label="Otra vez" onPress={again} /> : null}
        </View>
      ) : null}
      {premio ? (
        <Celebracion
          equipo={marca.actual}
          frase={premio.frase}
          image={premio.image}
          onClose={cerrarPremio}
          suma={marca.equipos > 1}
          title={premio.title}
        />
      ) : null}
    </View>
  );
}

function puesto(tema: TemaDibujo) {
  const bloque = bloques.find((item) => item.id === tema.bloqueId)?.orden ?? 0;
  return bloque * 1000 + tema.orden;
}

function historiaDe(items: TemaDibujo[]) {
  return [...items].sort((a, b) => puesto(a) - puesto(b));
}

function distractores(clave: TemaDibujo, juego: TemaDibujo[], nivel: TemaDibujo[], cantidad: number) {
  const mismo = shuffle(juego.filter((tema) => tema.id !== clave.id && tema.bloqueId === clave.bloqueId));
  const otros = shuffle(juego.filter((tema) => tema.id !== clave.id && tema.bloqueId !== clave.bloqueId));
  const resto = shuffle(nivel.filter((tema) => tema.id !== clave.id && !juego.some((item) => item.id === tema.id)));
  return [...mismo, ...otros, ...resto].slice(0, cantidad);
}

type OpcionTexto = { id: string; texto: string; ok: boolean };

type Ronda =
  | { tipo: 'ver'; clave: TemaDibujo; opciones: OpcionTexto[] }
  | { tipo: 'decir'; clave: TemaDibujo; opciones: OpcionTexto[] }
  | { tipo: 'sigue'; anterior: TemaDibujo; clave: TemaDibujo; opciones: OpcionTexto[] }
  | { tipo: 'mira'; clave: TemaDibujo };

function textosDe(clave: TemaDibujo, otros: TemaDibujo[], campo: 'title' | 'frase'): OpcionTexto[] {
  return shuffle([
    { id: clave.id, texto: clave[campo], ok: true },
    ...otros.slice(0, 2).map((tema) => ({ id: tema.id, texto: tema[campo], ok: false })),
  ]);
}

function armarRondas(juego: TemaDibujo[], nivel: TemaDibujo[]): Ronda[] {
  const historia = historiaDe(juego);
  return shuffle(juego).map((clave, indice) => {
    const otros = distractores(clave, juego, nivel, 2);
    if (indice % 3 === 2) {
      const anterior = [...historia].reverse().find((tema) => puesto(tema) < puesto(clave));
      const limpias = otros.filter((tema) => tema.id !== anterior?.id);
      if (anterior && limpias.length >= 1) {
        return { tipo: 'sigue' as const, anterior, clave, opciones: textosDe(clave, limpias, 'title') };
      }
    }
    if (otros.length === 0) return { tipo: 'mira' as const, clave };
    if (indice % 3 === 1) return { tipo: 'decir' as const, clave, opciones: textosDe(clave, otros, 'title') };
    return { tipo: 'ver' as const, clave, opciones: textosDe(clave, otros, 'frase') };
  });
}

function tituloRonda(ronda: Ronda) {
  if (ronda.tipo === 'ver') return '¿Qué cuenta?';
  if (ronda.tipo === 'decir') return '¿De qué escena es?';
  if (ronda.tipo === 'sigue') return '¿Qué sigue?';
  return 'Mira';
}

function esAcierto(ronda: Ronda, id: string) {
  if (ronda.tipo === 'mira') return true;
  return ronda.opciones.some((opcion) => opcion.id === id && opcion.ok);
}

function pistaDe(frase: string) {
  const punto = frase.indexOf('. ');
  return punto > 16 ? frase.slice(0, punto + 1) : frase;
}

function CartaCompleta({ source, label }: { source: ImageSource; label?: string }) {
  const { width, height } = useWindowDimensions();
  const lado = Math.min(width - 40, Math.max(200, height * 0.4));
  return (
    <View style={[styles.carta, { width: lado, height: lado }]}>
      <Image accessibilityLabel={label} contentFit="contain" source={source} style={styles.fill} />
    </View>
  );
}

export function OrdenJuego({ temas, level, equipos = 1 }: { temas: TemaDibujo[]; level: Level; equipos?: number }) {
  const marca = useMarcador(equipos);
  const insets = useSafeAreaInsets();
  const historia = useMemo(() => historiaDe(temas), [temas]);
  const [paso, setPaso] = useState(0);
  const [racha, setRacha] = useState(0);
  const [tropiezos, setTropiezos] = useState(0);
  const [fallo, setFallo] = useState<string | null>(null);
  const [listo, setListo] = useState(false);
  const [done, setDone] = useState(false);
  const [premio, setPremio] = useState(false);
  const [turnoOpciones, setTurnoOpciones] = useState(0);
  const siguiente = historia[paso];
  const ultimo = paso > 0 ? historia[paso - 1] : null;
  const opciones = useMemo(() => {
    if (!siguiente) return [];
    const malas = shuffle(historia.slice(paso + 1)).slice(0, 2);
    return shuffle([siguiente, ...malas]);
  }, [historia, paso, siguiente, turnoOpciones]);

  function elegir(tema: TemaDibujo) {
    if (done || premio || listo || !siguiente) return;
    if (tema.id !== siguiente.id) {
      sentir('error');
      setRacha(0);
      setTropiezos((valor) => valor + 1);
      setFallo(tema.id);
      marca.pasar();
      return;
    }
    const ultima = paso + 1 === historia.length;
    sentir(ultima || racha + 1 >= 3 ? 'fiesta' : 'acierto');
    setRacha((valor) => valor + 1);
    setFallo(null);
    setListo(true);
    if (marca.equipos > 1) marca.sumar();
  }

  function avanzar() {
    const ultima = paso + 1 >= historia.length;
    marca.pasar();
    setListo(false);
    setTropiezos(0);
    setFallo(null);
    setPaso((actual) => actual + 1);
    if (ultima) setPremio(true);
  }

  function again() {
    setPaso(0);
    setRacha(0);
    setTropiezos(0);
    setFallo(null);
    setListo(false);
    setDone(false);
    setPremio(false);
    setTurnoOpciones((valor) => valor + 1);
    marca.reset();
  }

  const cierre = historia[historia.length - 1];

  return (
    <View style={styles.juego}>
      <AppBar title="Ordenar" subtitle={level.title} />
      {done ? (
        <ScrollView
          contentContainerStyle={[styles.relato, { paddingBottom: insets.bottom + 24 }]}
          showsVerticalScrollIndicator={false}>
          {marca.equipos > 1 ? <Podio puntos={marca.puntos} /> : <Text style={styles.frase}>La historia, en orden</Text>}
          {historia.map((tema, indice) => (
            <View key={tema.id} style={styles.historiaFila}>
              <View style={styles.historiaFoto}>
                <Image contentFit="contain" source={tema.image} style={styles.fill} />
                <View style={styles.numero}>
                  <Text style={styles.numeroText}>{indice + 1}</Text>
                </View>
              </View>
              <View style={styles.historiaTexto}>
                <Text style={styles.historiaTitulo}>{tema.title}</Text>
                <Text style={styles.historiaFrase}>{tema.frase}</Text>
              </View>
            </View>
          ))}
          <Button label="Otra vez" onPress={again} />
        </ScrollView>
      ) : (
        <ScrollView
          contentContainerStyle={[styles.relato, { paddingBottom: insets.bottom + 20 }]}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.racha}>
            Paso {Math.min(paso + 1, Math.max(historia.length, 1))} de {historia.length}
            {racha >= 2 ? `  ·  racha ${racha}` : ''}
          </Text>
          {paso > 0 ? (
            <View style={styles.pasos}>
              {historia.slice(0, paso).map((tema, indice) => (
                <View key={tema.id} style={styles.pasoChip}>
                  <Text style={styles.pasoChipText}>
                    {indice + 1}. {tema.title}
                  </Text>
                </View>
              ))}
            </View>
          ) : null}
          {marca.equipos > 1 ? <Marcador puntos={marca.puntos} turno={marca.turno} /> : null}
          {listo && siguiente ? (
            <>
              <CartaCompleta label={siguiente.title} source={siguiente.image} />
              <Text style={styles.frase}>{siguiente.title}</Text>
              <Text style={styles.pregunta}>{siguiente.frase}</Text>
              <Button label={paso + 1 >= historia.length ? 'Ver la historia' : 'Siguiente'} onPress={avanzar} />
            </>
          ) : siguiente ? (
            <>
              <Text style={styles.pregunta}>
                {ultimo ? `Después de ${ultimo.title}, ¿qué sigue?` : '¿Con qué empieza esta historia?'}
              </Text>
              {ultimo ? <Text style={styles.hint}>{ultimo.frase}</Text> : null}
              {tropiezos >= 2 ? <Text style={styles.pista}>Pista: {pistaDe(siguiente.frase)}</Text> : null}
              {opciones.map((tema) => {
                const mala = fallo === tema.id;
                return (
                  <Pressable
                    key={tema.id}
                    accessibilityRole="button"
                    onPress={() => elegir(tema)}
                    style={[styles.textoOpcion, mala && styles.choiceBad]}>
                    <Text style={[styles.textoOpcionLabel, mala && styles.choiceTextOn]}>{tema.title}</Text>
                  </Pressable>
                );
              })}
            </>
          ) : (
            <Text style={styles.hint}>Elige un tema</Text>
          )}
        </ScrollView>
      )}
      {premio && cierre ? (
        <Celebracion
          equipo={null}
          frase={cierreDe(historia)}
          image={cierre.image}
          onClose={() => {
            setPremio(false);
            setDone(true);
          }}
          suma={false}
          title="La historia quedó en orden"
        />
      ) : null}
    </View>
  );
}

export function MostrarJuego({ temas, level }: { temas: TemaDibujo[]; level: Level }) {
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);
  const tema = temas[index] ?? temas[0];
  if (!tema) {
    return (
      <Screen header={<AppBar title="Mostrar" />}>
        <Text style={styles.hint}>Elige un tema</Text>
      </Screen>
    );
  }

  return (
    <View style={styles.stage}>
      <AppBar title={tema.title} subtitle={level.title} />
      <View style={styles.stageBody}>
        <Image accessibilityLabel={tema.title} contentFit="contain" source={tema.image} style={styles.hero} />
        <Text style={styles.frase}>{tema.frase}</Text>
      </View>
      <View style={[styles.stageNav, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <RoundButton
          disabled={index === 0}
          icon="prev"
          label="Anterior"
          onPress={() => setIndex((current) => Math.max(0, current - 1))}
        />
        <View style={styles.dots}>
          {temas.map((item, dot) => (
            <View key={item.id} style={[styles.dot, dot === index && styles.dotOn]} />
          ))}
        </View>
        <RoundButton
          disabled={index === temas.length - 1}
          icon="next"
          label="Siguiente"
          onPress={() => setIndex((current) => Math.min(temas.length - 1, current + 1))}
        />
      </View>
    </View>
  );
}

export function CualJuego({ temas, level, equipos = 1 }: { temas: TemaDibujo[]; level: Level; equipos?: number }) {
  const insets = useSafeAreaInsets();
  const marca = useMarcador(equipos);
  const nivel = useMemo(() => conDibujo(temasDe(level.id)), [level.id]);
  const [rondas, setRondas] = useState(() => armarRondas(temas, nivel));
  const [index, setIndex] = useState(0);
  const [elegida, setElegida] = useState<string | null>(null);
  const [acierto, setAcierto] = useState<boolean | null>(null);
  const [vistos, setVistos] = useState<{ tema: TemaDibujo; ok: boolean }[]>([]);
  const [racha, setRacha] = useState(0);
  const [done, setDone] = useState(false);
  const ronda = rondas[index];

  function elegir(id: string) {
    if (elegida || !ronda || done) return;
    const ok = esAcierto(ronda, id);
    const ultima = index + 1 >= rondas.length;
    sentir(ok ? (ultima || racha + 1 >= 3 ? 'fiesta' : 'acierto') : 'error');
    setElegida(id);
    setAcierto(ok);
    setRacha(ok ? racha + 1 : 0);
    setVistos((actual) => [...actual, { tema: ronda.clave, ok }]);
    if (ok && marca.equipos > 1) marca.sumar();
  }

  function cerrar() {
    marca.pasar();
    const at = index;
    setElegida(null);
    setAcierto(null);
    if (at + 1 >= rondas.length) setDone(true);
    else setIndex(at + 1);
  }

  function again() {
    setRondas(armarRondas(temas, nivel));
    setIndex(0);
    setElegida(null);
    setAcierto(null);
    setVistos([]);
    setRacha(0);
    setDone(false);
    marca.reset();
  }

  if (!ronda) {
    return (
      <Screen header={<AppBar title="¿Cuál?" />}>
        <Text style={styles.hint}>Elige un tema</Text>
      </Screen>
    );
  }

  const aciertos = vistos.filter((item) => item.ok).length;

  return (
    <View style={styles.juego}>
      <AppBar title={done ? '¿Cuál?' : tituloRonda(ronda)} subtitle={`${done ? level.title : `${index + 1} de ${rondas.length} · ${level.title}`}`} />
      {marca.equipos > 1 && !done ? (
        <View style={styles.marcadorWrap}>
          <Marcador puntos={marca.puntos} turno={marca.turno} />
        </View>
      ) : null}
      {done ? (
        <ScrollView
          contentContainerStyle={[styles.relato, { paddingBottom: insets.bottom + 24 }]}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.frase}>
            {aciertos} de {rondas.length}
          </Text>
          {marca.equipos > 1 ? <Podio puntos={marca.puntos} /> : null}
          {vistos.map((item) => (
            <View key={item.tema.id} style={styles.historiaFila}>
              <View style={[styles.historiaFoto, item.ok ? styles.bien : styles.mal]}>
                <Image contentFit="contain" source={item.tema.image} style={styles.fill} />
              </View>
              <View style={styles.historiaTexto}>
                <Text style={styles.historiaTitulo}>{item.tema.title}</Text>
                <Text style={styles.historiaFrase}>{item.tema.frase}</Text>
              </View>
            </View>
          ))}
          <Button label="Otra vez" onPress={again} />
        </ScrollView>
      ) : (
        <ScrollView
          contentContainerStyle={[styles.relato, { paddingBottom: insets.bottom + 20 }]}
          showsVerticalScrollIndicator={false}>
          {racha >= 2 ? <Text style={styles.racha}>Racha {racha}</Text> : null}
          {ronda.tipo === 'ver' || ronda.tipo === 'mira' ? (
            <CartaCompleta label={elegida ? ronda.clave.title : 'Escena'} source={ronda.clave.image} />
          ) : null}
          {ronda.tipo === 'decir' ? <Text style={styles.pregunta}>{ronda.clave.frase}</Text> : null}
          {ronda.tipo === 'ver' ? <Text style={styles.hint}>Mira la escena completa y elige lo que enseña.</Text> : null}
          {ronda.tipo === 'decir' ? <Text style={styles.hint}>¿De cuál escena es esta frase?</Text> : null}
          {ronda.tipo === 'sigue' ? (
            <Text style={styles.pregunta}>
              Después de {ronda.anterior.title}. {ronda.anterior.frase}
            </Text>
          ) : null}
          {ronda.tipo === 'mira' ? <Text style={styles.pregunta}>{ronda.clave.frase}</Text> : null}
          {ronda.tipo !== 'mira'
            ? ronda.opciones.map((opcion) => {
                const buena = elegida != null && opcion.ok;
                const mala = elegida === opcion.id && !opcion.ok;
                return (
                  <Pressable
                    key={opcion.id}
                    accessibilityRole="button"
                    onPress={() => elegir(opcion.id)}
                    style={[styles.textoOpcion, buena && styles.choiceGood, mala && styles.choiceBad, elegida != null && !buena && !mala && styles.tenue]}>
                    <Text style={[styles.textoOpcionLabel, (buena || mala) && styles.choiceTextOn]}>{opcion.texto}</Text>
                  </Pressable>
                );
              })
            : null}
          {elegida && ronda.tipo !== 'ver' && ronda.tipo !== 'mira' ? (
            <CartaCompleta label={ronda.clave.title} source={ronda.clave.image} />
          ) : null}
          {elegida ? (
            <>
              <Text style={styles.frase}>{ronda.clave.title}</Text>
              {ronda.tipo !== 'decir' ? <Text style={styles.hint}>{ronda.clave.frase}</Text> : null}
              {acierto && marca.equipos > 1 && marca.actual ? (
                <Text style={[styles.racha, { color: marca.actual.color }]}>+1 {marca.actual.nombre}</Text>
              ) : null}
              <Button label={index + 1 >= rondas.length ? 'Cerrar' : 'Siguiente'} onPress={cerrar} />
            </>
          ) : ronda.tipo === 'mira' ? (
            <Button label="Así es" onPress={() => elegir('ok')} />
          ) : null}
        </ScrollView>
      )}
    </View>
  );
}

function RoundButton({
  onPress,
  disabled,
  label,
  icon,
}: {
  onPress: () => void;
  disabled: boolean;
  label: string;
  icon: 'prev' | 'next';
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={() => {
        sentir('toque');
        onPress();
      }}
      style={[styles.round, disabled && styles.roundOff]}>
      <SymbolView name={icon === 'next' ? nextIcon : prevIcon} size={22} tintColor={Palette.ink} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  juego: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  frase: {
    color: Palette.ink,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  marcadorWrap: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  tablero: {
    flex: 1,
  },
  pie: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  memoryGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  memory: {
    flex: 1,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: Palette.navy,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  memoryWon: {
    borderColor: Palette.gold,
  },
  memoryPressed: {
    transform: [{ scale: 0.94 }],
  },
  racha: {
    color: Palette.gold,
    fontWeight: '800',
    fontSize: 16,
    textAlign: 'center',
  },
  fill: {
    width: '100%',
    height: '100%',
  },
  back: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backMark: {
    width: '28%',
    aspectRatio: 1,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: Palette.goldSoft,
  },
  bien: {
    borderColor: Palette.green,
  },
  mal: {
    borderColor: Palette.terracotta,
  },
  hint: {
    color: Palette.muted,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
  },
  pista: {
    color: Palette.terracotta,
    fontWeight: '800',
    fontSize: 15,
  },
  pregunta: {
    color: Palette.ink,
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '700',
  },
  carta: {
    alignSelf: 'center',
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: Palette.paper,
    borderWidth: 2,
    borderColor: Palette.line,
  },
  pasos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  pasoChip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: Palette.goldSoft,
  },
  pasoChipText: {
    color: Palette.ink,
    fontWeight: '800',
    fontSize: 13,
  },
  textoOpcion: {
    minHeight: 54,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    justifyContent: 'center',
    backgroundColor: Palette.paper,
    borderWidth: 2,
    borderColor: Palette.line,
  },
  textoOpcionLabel: {
    color: Palette.ink,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
  },
  numero: {
    position: 'absolute',
    left: 4,
    top: 4,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.navy,
  },
  numeroText: {
    color: Palette.white,
    fontWeight: '800',
    fontSize: 12,
  },
  relato: {
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 12,
  },
  historiaFila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  historiaFoto: {
    width: 92,
    height: 92,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: Palette.paper,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  historiaTexto: {
    flex: 1,
  },
  historiaTitulo: {
    color: Palette.ink,
    fontWeight: '800',
    fontSize: 16,
  },
  historiaFrase: {
    color: Palette.muted,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '600',
  },
  tenue: {
    opacity: 0.4,
  },
  stage: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  stageBody: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    gap: 16,
  },
  hero: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 28,
    backgroundColor: Palette.paper,
  },
  stageNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    gap: 12,
  },
  dots: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Palette.line,
  },
  dotOn: {
    backgroundColor: Palette.gold,
    width: 18,
  },
  round: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.paper,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.line,
  },
  roundOff: {
    opacity: 0.35,
  },
  choiceGood: {
    backgroundColor: Palette.green,
    borderColor: Palette.green,
  },
  choiceBad: {
    backgroundColor: Palette.terracotta,
    borderColor: Palette.terracotta,
  },
  choiceTextOn: {
    color: Palette.white,
  },
});
