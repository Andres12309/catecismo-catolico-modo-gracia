import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image, type ImageSource } from 'expo-image';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { Button } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';

export const coloresEquipo = [Palette.blue, Palette.green, Palette.terracotta, Palette.gold];
export const nombresEquipo = ['Azul', 'Verde', 'Rojo', 'Oro'];

export function useMarcador(total: number) {
  const equipos = Math.min(4, Math.max(1, total));
  const [puntos, setPuntos] = useState<number[]>(() => Array.from({ length: equipos }, () => 0));
  const [turno, setTurno] = useState(0);

  function sumar(indice = turno) {
    setPuntos((current) => current.map((valor, i) => (i === indice ? valor + 1 : valor)));
  }

  function sumarTodos() {
    setPuntos((current) => current.map((valor) => valor + 1));
  }

  function pasar() {
    if (equipos <= 1) return;
    setTurno((actual) => (actual + 1) % equipos);
  }

  function reset() {
    setPuntos(Array.from({ length: equipos }, () => 0));
    setTurno(0);
  }

  const actual =
    equipos > 1
      ? { nombre: nombresEquipo[turno] ?? 'Equipo', color: coloresEquipo[turno] ?? Palette.navy }
      : null;

  return { puntos, turno, sumar, sumarTodos, pasar, reset, actual, equipos };
}

export function Marcador({ puntos, turno }: { puntos: number[]; turno: number }) {
  return (
    <View style={styles.marcador}>
      {puntos.map((valor, indice) => {
        const activo = indice === turno;
        return (
          <View
            key={nombresEquipo[indice]}
            style={[
              styles.pill,
              { backgroundColor: coloresEquipo[indice] },
              activo && styles.pillOn,
            ]}>
            <Text style={styles.pillText}>
              {nombresEquipo[indice]} {valor}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

export function Podio({ puntos }: { puntos: number[] }) {
  const orden = puntos
    .map((valor, indice) => ({ valor, indice }))
    .sort((a, b) => b.valor - a.valor);
  const mejor = orden[0]?.valor ?? 0;

  return (
    <View style={styles.podio}>
      {orden.map(({ valor, indice }) => (
        <View
          key={nombresEquipo[indice]}
          style={[
            styles.barra,
            { backgroundColor: coloresEquipo[indice] },
            valor === mejor && valor > 0 && styles.barraTop,
          ]}>
          <Text style={styles.barraText}>{nombresEquipo[indice]}</Text>
          <Text style={styles.barraText}>{valor}</Text>
        </View>
      ))}
      <Text style={styles.cierre}>El equipo de adelante cuenta lo que vio.</Text>
    </View>
  );
}

export function Celebracion({
  title,
  frase,
  image,
  suma,
  equipo,
  onClose,
}: {
  title: string;
  frase: string;
  image: ImageSource;
  suma: boolean;
  equipo: { nombre: string; color: string } | null;
  onClose: () => void;
}) {
  return (
    <View style={styles.veil}>
      <Pressable style={StyleSheet.absoluteFill} onPress={() => undefined} />
      <Animated.View entering={ZoomIn.duration(320)} style={styles.card}>
        <Image contentFit="contain" source={image} style={styles.photo} />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.frase}>{frase}</Text>
        {suma && equipo ? (
          <View style={[styles.point, { backgroundColor: equipo.color }]}>
            <Text style={styles.pointText}>+1 {equipo.nombre}</Text>
          </View>
        ) : null}
        {suma && !equipo ? (
          <View style={[styles.point, { backgroundColor: Palette.gold }]}>
            <Text style={styles.pointText}>+1 para todos</Text>
          </View>
        ) : null}
        <Button label="Siguiente" onPress={onClose} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  marcador: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  pill: {
    flex: 1,
    minHeight: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.45,
  },
  pillOn: {
    opacity: 1,
    borderWidth: 2,
    borderColor: Palette.white,
  },
  pillText: {
    color: Palette.white,
    fontWeight: '800',
    fontSize: 13,
  },
  podio: {
    gap: 8,
  },
  barra: {
    minHeight: 48,
    borderRadius: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    opacity: 0.55,
  },
  barraTop: {
    opacity: 1,
    minHeight: 58,
  },
  barraText: {
    color: Palette.white,
    fontWeight: '800',
    fontSize: 18,
  },
  cierre: {
    color: Palette.ink,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 6,
  },
  veil: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(28,36,52,0.62)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
    zIndex: 30,
  },
  card: {
    width: '100%',
    zIndex: 2,
    backgroundColor: Palette.paper,
    borderRadius: 28,
    padding: 16,
    gap: 10,
  },
  photo: {
    width: '100%',
    height: 210,
    borderRadius: 20,
    backgroundColor: Palette.cream,
  },
  title: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 28,
    lineHeight: 32,
  },
  frase: {
    color: Palette.ink,
    fontSize: 17,
    lineHeight: 23,
  },
  point: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pointText: {
    color: Palette.white,
    fontWeight: '800',
    fontSize: 15,
  },
});
