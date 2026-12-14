import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Palette } from '@/constants/palette';
import { levels, type Level } from '@/data/catequesis';
import { sentir } from '@/lib/sentir';

export function columnasDe(ancho: number, alto: number) {
  const horizontal = ancho > alto;
  if (horizontal && ancho >= 900) return 3;
  if (horizontal) return 2;
  if (ancho >= 720) return 2;
  return 1;
}

export function Tablero({
  variante,
  onPress,
}: {
  variante: 'inicio' | 'camino';
  onPress: (id: string) => void;
}) {
  const { width, height } = useWindowDimensions();
  const columnas = columnasDe(width, height);

  return (
    <View style={styles.grid}>
      {levels.map((level) => (
        <View key={level.id} style={{ width: `${100 / columnas}%`, padding: 6 }}>
          {variante === 'inicio' ? (
            <FichaInicio level={level} onPress={() => onPress(level.id)} />
          ) : (
            <FichaCamino level={level} onPress={() => onPress(level.id)} />
          )}
        </View>
      ))}
    </View>
  );
}

function FichaInicio({ level, onPress }: { level: Level; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        sentir('toque');
        onPress();
      }}
      style={({ pressed }) => [styles.inicio, { backgroundColor: level.color }, pressed && styles.pressed]}>
      <Text style={styles.pasoClaro}>{level.step}</Text>
      <Text style={styles.tituloClaro}>{level.short}</Text>
      <Text numberOfLines={2} style={styles.lineaClara}>
        {level.audience}
      </Text>
    </Pressable>
  );
}

function FichaCamino({ level, onPress }: { level: Level; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        sentir('toque');
        onPress();
      }}
      style={({ pressed }) => [styles.camino, pressed && styles.pressed]}>
      <View style={[styles.riel, { backgroundColor: level.color }]}>
        <Text style={styles.numero}>{level.step.replace('Nivel ', '')}</Text>
      </View>
      <View style={styles.copia}>
        <Text style={styles.titulo}>{level.title}</Text>
        <Text numberOfLines={2} style={styles.promesa}>
          {level.audience}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  inicio: {
    minHeight: 132,
    borderRadius: 24,
    padding: 16,
    justifyContent: 'flex-end',
    gap: 4,
  },
  camino: {
    minHeight: 96,
    borderRadius: 22,
    backgroundColor: Palette.paper,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.line,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  riel: {
    width: 64,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numero: {
    color: Palette.white,
    fontSize: 26,
    fontWeight: '800',
  },
  copia: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 4,
  },
  pasoClaro: {
    color: Palette.goldSoft,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  tituloClaro: {
    color: Palette.white,
    fontSize: 26,
    lineHeight: 30,
    fontWeight: '800',
  },
  lineaClara: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 13,
    lineHeight: 18,
  },
  titulo: {
    color: Palette.ink,
    fontSize: 18,
    fontWeight: '800',
  },
  promesa: {
    color: Palette.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
});
