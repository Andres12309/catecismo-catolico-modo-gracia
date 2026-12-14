import { memo, useCallback, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router, type Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Palette } from '@/constants/palette';
import { levels, type LevelId } from '@/data/catequesis';
import { bloques, bloquesDe, conDibujo, temasDelBloque, type TemaDibujo } from '@/data/temas';
import { sentir } from '@/lib/sentir';

const COLUMNAS = 3;

const filters: { id: LevelId | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todo' },
  ...levels.map((level) => ({ id: level.id, label: level.short })),
];

type Fila =
  | { key: string; tipo: 'titulo'; texto: string }
  | { key: string; tipo: 'fotos'; temas: TemaDibujo[] };

function filasDe(grupos: ReturnType<typeof bloquesDe>, mostrarNivel: boolean): Fila[] {
  const filas: Fila[] = [];
  for (const bloque of grupos) {
    const temas = conDibujo(temasDelBloque(bloque.id));
    if (temas.length === 0) continue;
    const nivel = levels.find((level) => level.id === bloque.levelId);
    const nombre = mostrarNivel && nivel ? `${nivel.short} · ${bloque.title}` : bloque.title;
    filas.push({ key: `${bloque.id}-titulo`, tipo: 'titulo', texto: `${nombre} · ${temas.length}` });
    for (let indice = 0; indice < temas.length; indice += COLUMNAS) {
      filas.push({
        key: `${bloque.id}-${indice}`,
        tipo: 'fotos',
        temas: temas.slice(indice, indice + COLUMNAS),
      });
    }
  }
  return filas;
}

const FilaFotos = memo(function FilaFotos({
  temas,
  onOpen,
}: {
  temas: TemaDibujo[];
  onOpen: (tema: TemaDibujo) => void;
}) {
  return (
    <View style={styles.fila}>
      {temas.map((tema) => (
        <Pressable
          key={tema.id}
          accessibilityLabel={tema.title}
          onPress={() => onOpen(tema)}
          style={styles.celda}>
          <Image
            cachePolicy="memory-disk"
            contentFit="cover"
            recyclingKey={tema.id}
            source={tema.image}
            style={styles.photo}
          />
          <Text numberOfLines={2} style={styles.caption}>
            {tema.title}
          </Text>
        </Pressable>
      ))}
      {Array.from({ length: COLUMNAS - temas.length }, (_, indice) => (
        <View key={`vacio-${indice}`} style={styles.celda} />
      ))}
    </View>
  );
});

export default function MaterialScreen() {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<LevelId | 'todos'>('reconciliacion');
  const grupos = useMemo(() => (filter === 'todos' ? bloques : bloquesDe(filter)), [filter]);
  const filas = useMemo(() => filasDe(grupos, filter === 'todos'), [grupos, filter]);
  const abrir = useCallback((tema: TemaDibujo) => {
    sentir('toque');
    router.push(`/partida?nivel=${tema.levelId}&modo=mostrar&temas=${tema.id}&equipos=1` as Href);
  }, []);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>Temas</Text>
      <View style={styles.filters}>
        {filters.map((item) => {
          const on = filter === item.id;
          return (
            <Pressable key={item.id} onPress={() => setFilter(item.id)} style={[styles.filter, on && styles.filterOn]}>
              <Text style={[styles.filterText, on && styles.filterTextOn]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <FlatList
        style={styles.lista}
        data={filas}
        extraData={filter}
        initialNumToRender={8}
        keyExtractor={(fila) => fila.key}
        maxToRenderPerBatch={6}
        removeClippedSubviews
        windowSize={5}
        contentContainerStyle={{ paddingBottom: insets.bottom + 108, paddingHorizontal: 16 }}
        renderItem={({ item }) =>
          item.tipo === 'titulo' ? (
            <Text style={styles.bloque}>{item.texto}</Text>
          ) : (
            <FilaFotos onOpen={abrir} temas={item.temas} />
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Palette.cream,
    gap: 12,
  },
  lista: {
    flex: 1,
  },
  title: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 34,
    lineHeight: 40,
    paddingHorizontal: 20,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 20,
  },
  filter: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.paper,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.line,
  },
  filterOn: {
    backgroundColor: Palette.navy,
    borderColor: Palette.navy,
  },
  filterText: {
    color: Palette.ink,
    fontWeight: '700',
    fontSize: 14,
  },
  filterTextOn: {
    color: Palette.white,
  },
  bloque: {
    color: Palette.gold,
    fontWeight: '800',
    fontSize: 15,
    marginTop: 8,
    marginBottom: 6,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  celda: {
    width: `${100 / COLUMNAS}%`,
    paddingHorizontal: 5,
    gap: 4,
  },
  photo: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: Palette.paper,
  },
  caption: {
    color: Palette.ink,
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 16,
    minHeight: 32,
  },
});
