import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Marcador, Podio, useMarcador } from '@/components/catequesis/celebracion';
import { AppBar, Button } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';
import { type Level } from '@/data/catequesis';
import { pasosParaBloques, type PasoHistoria } from '@/data/biblia';
import { shuffle } from '@/lib/shuffle';
import { sentir } from '@/lib/sentir';

type Opcion = { texto: string; ok: boolean };

function opcionesDe(paso: PasoHistoria) {
  return shuffle(
    paso.opciones.map((texto, indice) => ({
      texto,
      ok: indice === paso.correcta,
    })),
  );
}

export function OrdenHistoria({
  bloques,
  level,
  equipos = 1,
}: {
  bloques: string[];
  level: Level;
  equipos?: number;
}) {
  const marca = useMarcador(equipos);
  const insets = useSafeAreaInsets();
  const pasos = useMemo(() => pasosParaBloques(bloques), [bloques]);
  const [pasoIndice, setPasoIndice] = useState(0);
  const [racha, setRacha] = useState(0);
  const [tropiezos, setTropiezos] = useState(0);
  const [fallo, setFallo] = useState<string | null>(null);
  const [listo, setListo] = useState(false);
  const [done, setDone] = useState(false);
  const [baraja, setBaraja] = useState(0);
  const paso = pasos[pasoIndice];
  const opciones = useMemo(() => (paso ? opcionesDe(paso) : []), [paso, baraja]);

  function elegir(opcion: Opcion) {
    if (done || listo || !paso) return;
    if (!opcion.ok) {
      sentir('error');
      setRacha(0);
      setTropiezos((valor) => valor + 1);
      setFallo(opcion.texto);
      marca.pasar();
      return;
    }
    const ultima = pasoIndice + 1 === pasos.length;
    sentir(ultima || racha + 1 >= 3 ? 'fiesta' : 'acierto');
    setRacha((valor) => valor + 1);
    setFallo(null);
    setListo(true);
    if (marca.equipos > 1) marca.sumar();
  }

  function avanzar() {
    const ultima = pasoIndice + 1 >= pasos.length;
    marca.pasar();
    setListo(false);
    setTropiezos(0);
    setFallo(null);
    if (ultima) {
      setDone(true);
      return;
    }
    setPasoIndice((actual) => actual + 1);
  }

  function again() {
    setPasoIndice(0);
    setRacha(0);
    setTropiezos(0);
    setFallo(null);
    setListo(false);
    setDone(false);
    setBaraja((valor) => valor + 1);
    marca.reset();
  }

  if (!paso && !done) {
    return (
      <View style={styles.juego}>
        <AppBar title="Ordenar" subtitle={level.title} />
        <View style={styles.cuerpo}>
          <Text style={styles.pregunta}>Elige un bloque de la historia.</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.juego}>
      <AppBar title={done ? 'La historia' : (paso?.relato ?? 'Ordenar')} subtitle={level.title} />
      {done ? (
        <View style={[styles.cuerpo, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          {marca.equipos > 1 ? <Podio puntos={marca.puntos} /> : <Text style={styles.porque}>Así va la historia, en su orden.</Text>}
          <View style={styles.pasos}>
            {pasos.map((item, indice) => (
              <View key={item.id} style={styles.chip}>
                <Text style={styles.chipText}>
                  {indice + 1}. {item.opciones[item.correcta]}
                </Text>
              </View>
            ))}
          </View>
          <Button label="Otra vez" onPress={again} />
        </View>
      ) : paso ? (
        <View style={[styles.cuerpo, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <Text style={styles.cuenta}>
            {pasoIndice + 1} de {pasos.length}
            {racha >= 2 ? `  ·  racha ${racha}` : ''}
          </Text>
          {marca.equipos > 1 ? <Marcador puntos={marca.puntos} turno={marca.turno} /> : null}
          <Text style={styles.pregunta}>{paso.pregunta}</Text>
          <View style={styles.opciones}>
            {opciones.map((opcion) => {
              const mala = fallo === opcion.texto;
              const bien = listo && opcion.ok;
              return (
                <Pressable
                  key={opcion.texto}
                  accessibilityRole="button"
                  disabled={listo}
                  onPress={() => elegir(opcion)}
                  style={[styles.opcion, mala && styles.mala, bien && styles.bien]}>
                  <Text style={[styles.opcionTexto, (mala || bien) && styles.opcionClara]}>{opcion.texto}</Text>
                </Pressable>
              );
            })}
          </View>
          {listo ? <Text style={styles.porque}>{paso.porque}</Text> : null}
          {!listo && tropiezos >= 2 ? <Text style={styles.pista}>Pista: {paso.pista}</Text> : null}
          {listo ? (
            <Button label={pasoIndice + 1 >= pasos.length ? 'Ver la historia' : 'Siguiente'} onPress={avanzar} />
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  juego: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  cuerpo: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 12,
  },
  cuenta: {
    color: Palette.gold,
    fontWeight: '800',
    fontSize: 13,
  },
  pregunta: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
  },
  opciones: {
    flex: 1,
    justifyContent: 'center',
    gap: 10,
  },
  opcion: {
    minHeight: 64,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'center',
    backgroundColor: Palette.paper,
    borderWidth: 2,
    borderColor: Palette.line,
  },
  opcionTexto: {
    color: Palette.ink,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
  },
  opcionClara: {
    color: Palette.white,
  },
  bien: {
    backgroundColor: Palette.green,
    borderColor: Palette.green,
  },
  mala: {
    backgroundColor: Palette.terracotta,
    borderColor: Palette.terracotta,
  },
  porque: {
    color: Palette.navy,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
  },
  pista: {
    color: Palette.terracotta,
    fontWeight: '800',
    fontSize: 15,
  },
  pasos: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    gap: 8,
  },
  chip: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Palette.goldSoft,
  },
  chipText: {
    color: Palette.ink,
    fontWeight: '800',
    fontSize: 14,
  },
});
