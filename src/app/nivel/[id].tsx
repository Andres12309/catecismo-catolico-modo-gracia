import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { AppBar, EquiposPicker, Screen, Title } from '@/components/catequesis/ui';
import { useGo } from '@/components/catequesis/use-go';
import { Palette } from '@/constants/palette';
import { pasosParaBloques } from '@/data/biblia';
import { getLevel } from '@/data/catequesis';
import { crucigramasDe } from '@/data/crucigramas';
import { bloquesDe, modos, paraPartida, temasDe, temasDelBloque, type Modo } from '@/data/temas';
import { oneParam } from '@/lib/shuffle';
import { sentir } from '@/lib/sentir';

export default function NivelScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const level = getLevel(oneParam(id));
  const go = useGo();
  const lista = level ? bloquesDe(level.id) : [];
  const [activos, setActivos] = useState<string[]>([]);
  const [forLevel, setForLevel] = useState(level?.id);
  const [modo, setModo] = useState<Modo>('memoria');
  const [equipos, setEquipos] = useState(1);
  const [cruce, setCruce] = useState(level ? crucigramasDe(level.id)[0]?.id : undefined);

  if (level && forLevel !== level.id) {
    setForLevel(level.id);
    setActivos([]);
    setCruce(crucigramasDe(level.id)[0]?.id);
  }

  if (!level) {
    return (
      <Screen header={<AppBar title="Niveles" />}>
        <Title>No está este nivel</Title>
      </Screen>
    );
  }

  const cruces = crucigramasDe(level.id);
  const esCrucigrama = modo === 'crucigrama';
  const ordenHistoria = level.id === 'reconciliacion' && modo === 'orden';
  const pasosOrden = ordenHistoria ? pasosParaBloques(activos) : [];
  const marcados = temasDe(level.id).filter((tema) => activos.includes(tema.bloqueId));
  const partida = esCrucigrama || ordenHistoria ? [] : paraPartida(marcados, modo);
  const regla = modos.find((item) => item.id === modo);
  const ready = ordenHistoria
    ? pasosOrden.length >= 3
    : esCrucigrama
      ? cruces.some((item) => item.id === cruce)
      : partida.length >= (regla?.min ?? 1);
  const enPartida = new Set(partida.map((tema) => tema.id));

  function toggle(bloqueId: string) {
    setActivos((current) =>
      current.includes(bloqueId) ? current.filter((item) => item !== bloqueId) : [...current, bloqueId],
    );
  }

  return (
    <Screen
      header={<AppBar title={level.title} subtitle={level.step} />}
      footer={
        <Pressable
          accessibilityRole="button"
          disabled={!ready}
          onPress={() => {
            sentir('fiesta');
            go.armar(
              level.id,
              modo,
              esCrucigrama && cruce ? [cruce] : ordenHistoria ? activos : partida.map((tema) => tema.id),
              equipos,
            );
          }}
          style={[styles.go, { backgroundColor: level.color }, !ready && styles.goOff]}>
          <Text style={styles.goText}>
            {esCrucigrama
              ? 'Jugar crucigrama'
              : ordenHistoria
                ? ready
                  ? `Ordenar · ${pasosOrden.length}`
                  : 'Elige 3'
                : ready
                  ? `${regla?.label ?? 'Jugar'} · ${partida.length}`
                  : `Elige ${regla?.min ?? 1}`}
          </Text>
        </Pressable>
      }>
      <EquiposPicker color={level.color} onChange={setEquipos} value={equipos} />
      <Text style={styles.cuenta}>
        {esCrucigrama
          ? 'Ya viene armado, con varios temas. Aquí no se eligen escenas.'
          : ordenHistoria
            ? 'Cada pregunta dice de qué historia habla. El orden es el de la Biblia, no el de las imágenes.'
            : `${partida.length} ${partida.length === 1 ? 'escena' : 'escenas'} en la partida`}
      </Text>
      <View style={styles.modes}>
        {modos.map((item) => {
          const on = modo === item.id;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              onPress={() => {
                sentir('toque');
                setModo(item.id);
              }}
              style={[styles.mode, on && { backgroundColor: level.color }]}>
              <Text style={[styles.modeText, on && styles.modeTextOn]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {esCrucigrama
        ? cruces.map((item) => {
            const on = cruce === item.id;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                onPress={() => {
                  sentir('toque');
                  setCruce(item.id);
                }}
                style={[styles.bloque, on && styles.bloqueOn]}>
                <Text style={styles.bloqueTitle}>{item.title}</Text>
                <Text style={styles.abarca}>{item.abarca}</Text>
                <Text style={styles.nombres}>{item.palabras.length} palabras</Text>
              </Pressable>
            );
          })
        : lista.map((bloque) => {
        const on = activos.includes(bloque.id);
        const temas = temasDelBloque(bloque.id);
        const entran = on ? temas.filter((tema) => enPartida.has(tema.id)).length : 0;
        const preguntasBloque = ordenHistoria ? pasosParaBloques([bloque.id]).length : 0;
        return (
          <Pressable
            key={bloque.id}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => {
              sentir('toque');
              toggle(bloque.id);
            }}
            style={[styles.bloque, on && styles.bloqueOn]}>
            <View style={styles.cabeza}>
              <View style={styles.copy}>
                <Text style={styles.bloqueTitle}>{bloque.title}</Text>
                <Text style={styles.abarca}>
                  {ordenHistoria
                    ? `${preguntasBloque} ${preguntasBloque === 1 ? 'pregunta' : 'preguntas'}`
                    : on
                      ? `${entran} de ${temas.length}`
                      : `${temas.length} escenas`}
                </Text>
              </View>
              <View style={[styles.mark, on && { backgroundColor: level.color, borderColor: level.color }]}>
                <Text style={[styles.markText, on && styles.markTextOn]}>{on ? '✓' : String(temas.length)}</Text>
              </View>
            </View>
            <Text style={styles.nombres}>{temas.map((tema) => tema.title).join(' · ')}</Text>
          </Pressable>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  bloque: {
    backgroundColor: Palette.paper,
    borderRadius: 20,
    padding: 10,
    gap: 10,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  bloqueOn: {
    borderColor: Palette.gold,
  },
  cabeza: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  nombres: {
    color: Palette.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  cuenta: {
    color: Palette.muted,
    fontWeight: '700',
    fontSize: 13,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  bloqueTitle: {
    color: Palette.ink,
    fontWeight: '800',
    fontSize: 16,
  },
  abarca: {
    color: Palette.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  mark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Palette.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: {
    color: Palette.ink,
    fontWeight: '800',
    fontSize: 12,
  },
  markTextOn: {
    color: Palette.white,
  },
  modes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  mode: {
    flexGrow: 1,
    flexBasis: '30%',
    minHeight: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.paper,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.line,
    paddingHorizontal: 4,
  },
  modeText: {
    color: Palette.ink,
    fontWeight: '700',
    fontSize: 12,
  },
  modeTextOn: {
    color: Palette.white,
  },
  go: {
    minHeight: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goOff: {
    opacity: 0.4,
  },
  goText: {
    color: Palette.white,
    fontWeight: '800',
    fontSize: 18,
  },
});
