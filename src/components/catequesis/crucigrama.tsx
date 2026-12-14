import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Marcador, Podio, useMarcador } from '@/components/catequesis/celebracion';
import { AppBar, Button } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';
import type { Level } from '@/data/catequesis';
import { type Crucigrama, type PalabraCruz } from '@/data/crucigramas';
import { sentir } from '@/lib/sentir';

const teclas = [...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'];

function medidas(palabras: PalabraCruz[]) {
  let filas = 0;
  let columnas = 0;
  for (const palabra of palabras) {
    const finFila = palabra.dir === 'abajo' ? palabra.row + palabra.respuesta.length : palabra.row + 1;
    const finCol = palabra.dir === 'lado' ? palabra.col + palabra.respuesta.length : palabra.col + 1;
    filas = Math.max(filas, finFila);
    columnas = Math.max(columnas, finCol);
  }
  return { filas, columnas };
}

function celdasDe(palabra: PalabraCruz) {
  return Array.from({ length: palabra.respuesta.length }, (_, indice) => ({
    row: palabra.dir === 'abajo' ? palabra.row + indice : palabra.row,
    col: palabra.dir === 'lado' ? palabra.col + indice : palabra.col,
    letra: palabra.respuesta[indice] ?? '',
  }));
}

function clave(row: number, col: number) {
  return `${row},${col}`;
}

export function CrucigramaJuego({
  puzzle,
  level,
  equipos = 1,
}: {
  puzzle: Crucigrama;
  level: Level;
  equipos?: number;
}) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const marca = useMarcador(equipos);
  const { filas, columnas } = useMemo(() => medidas(puzzle.palabras), [puzzle]);
  const numeros = useMemo(() => {
    const inicios = [...new Set(puzzle.palabras.map((palabra) => clave(palabra.row, palabra.col)))].sort((a, b) => {
      const [filaA, colA] = a.split(',').map(Number);
      const [filaB, colB] = b.split(',').map(Number);
      return (filaA ?? 0) - (filaB ?? 0) || (colA ?? 0) - (colB ?? 0);
    });
    return new Map(inicios.map((item, indice) => [item, indice + 1]));
  }, [puzzle]);
  const ocupadas = useMemo(() => {
    const mapa = new Map<string, string>();
    for (const palabra of puzzle.palabras) {
      for (const celda of celdasDe(palabra)) mapa.set(clave(celda.row, celda.col), celda.letra);
    }
    return mapa;
  }, [puzzle]);
  const [letras, setLetras] = useState<Record<string, string>>({});
  const [activaId, setActivaId] = useState(puzzle.palabras[0]?.id ?? '');
  const [cursor, setCursor] = useState(0);
  const [listas, setListas] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const activa = puzzle.palabras.find((palabra) => palabra.id === activaId) ?? puzzle.palabras[0];
  const bloqueadas = useMemo(() => {
    const conjunto = new Set<string>();
    for (const id of listas) {
      const palabra = puzzle.palabras.find((item) => item.id === id);
      if (!palabra) continue;
      for (const celda of celdasDe(palabra)) conjunto.add(clave(celda.row, celda.col));
    }
    return conjunto;
  }, [listas, puzzle]);

  const teclaAncho = Math.floor((width - 16 - 32) / 9);
  const celda = Math.max(
    22,
    Math.min(40, Math.floor((width - 12) / columnas), Math.floor(Math.max(140, height - 320) / filas)),
  );

  function elegir(palabra: PalabraCruz, indice = 0) {
    setActivaId(palabra.id);
    setCursor(Math.max(0, Math.min(indice, palabra.respuesta.length - 1)));
  }

  function palabrasEn(row: number, col: number) {
    return puzzle.palabras.filter((palabra) =>
      celdasDe(palabra).some((celdaItem) => celdaItem.row === row && celdaItem.col === col),
    );
  }

  function tocar(row: number, col: number) {
    const ahi = palabrasEn(row, col);
    if (ahi.length === 0) return;
    const actual = ahi.find((palabra) => palabra.id === activa?.id);
    const siguiente = ahi.length > 1 && actual ? (ahi.find((palabra) => palabra.id !== actual.id) ?? actual) : ahi[0];
    if (!siguiente) return;
    const indice = celdasDe(siguiente).findIndex((celdaItem) => celdaItem.row === row && celdaItem.col === col);
    sentir('toque');
    elegir(siguiente, indice);
  }

  function escribir(letra: string) {
    if (!activa || done || listas.includes(activa.id)) return;
    const camino = celdasDe(activa);
    let indice = cursor;
    while (indice < camino.length && bloqueadas.has(clave(camino[indice]?.row ?? -1, camino[indice]?.col ?? -1))) indice += 1;
    const punto = camino[indice];
    if (!punto) return;
    const id = clave(punto.row, punto.col);
    const estabaCompleta = camino.every((celdaItem) => letras[clave(celdaItem.row, celdaItem.col)]);
    const proximas = { ...letras, [id]: letra };
    setLetras(proximas);
    const texto = camino.map((celdaItem) => proximas[clave(celdaItem.row, celdaItem.col)] ?? '').join('');
    const completa = camino.every((celdaItem) => proximas[clave(celdaItem.row, celdaItem.col)]);
    if (completa && texto === activa.respuesta) {
        const ya = listas.length + 1 === puzzle.palabras.length;
        sentir(ya ? 'fiesta' : 'acierto');
        const siguientes = [...listas, activa.id];
        setListas(siguientes);
        if (marca.equipos > 1) marca.sumar();
        marca.pasar();
        if (ya) setDone(true);
        else {
          const falta = puzzle.palabras.find((palabra) => !siguientes.includes(palabra.id));
          if (falta) elegir(falta, 0);
        }
        return;
      }
    if (completa && !estabaCompleta) {
      sentir('error');
      marca.pasar();
    }
    const despues = camino.findIndex(
      (celdaItem, posicion) => posicion > indice && !bloqueadas.has(clave(celdaItem.row, celdaItem.col)),
    );
    setCursor(despues >= 0 ? despues : indice);
  }

  function borrar() {
    if (!activa || done || listas.includes(activa.id)) return;
    const camino = celdasDe(activa);
    let indice = cursor;
    let punto = camino[indice];
    if (punto && letras[clave(punto.row, punto.col)] && !bloqueadas.has(clave(punto.row, punto.col))) {
      const id = clave(punto.row, punto.col);
      setLetras((actual) => {
        const copia = { ...actual };
        delete copia[id];
        return copia;
      });
      return;
    }
    indice -= 1;
    while (indice >= 0 && bloqueadas.has(clave(camino[indice]?.row ?? -1, camino[indice]?.col ?? -1))) indice -= 1;
    punto = camino[indice];
    if (!punto) return;
    setCursor(indice);
    const id = clave(punto.row, punto.col);
    if (!bloqueadas.has(id)) {
      setLetras((actual) => {
        const copia = { ...actual };
        delete copia[id];
        return copia;
      });
    }
  }

  function again() {
    setLetras({});
    setListas([]);
    setDone(false);
    setCursor(0);
    setActivaId(puzzle.palabras[0]?.id ?? '');
    marca.reset();
  }

  const numero = activa ? numeros.get(clave(activa.row, activa.col)) : undefined;

  return (
    <View style={styles.juego}>
      <AppBar title={puzzle.title} subtitle={level.title} />
      <View style={styles.pistaCaja}>
        <Text style={styles.racha}>
          {listas.length} de {puzzle.palabras.length}
          {marca.equipos > 1 && marca.actual ? `  ·  ${marca.actual.nombre}` : ''}
        </Text>
        {activa ? (
          <Text style={styles.pista}>
            {numero}. {activa.dir === 'lado' ? 'Horizontal' : 'Vertical'}. {activa.pista}
          </Text>
        ) : null}
        {marca.equipos > 1 && !done ? <Marcador puntos={marca.puntos} turno={marca.turno} /> : null}
      </View>
      <View style={styles.centro}>
        <View>
          {Array.from({ length: filas }, (_, row) => (
            <View key={row} style={styles.fila}>
              {Array.from({ length: columnas }, (_, col) => {
                const id = clave(row, col);
                if (!ocupadas.has(id)) return <View key={id} style={{ width: celda, height: celda }} />;
                const palabraAqui = palabrasEn(row, col);
                const enActiva = activa ? celdasDe(activa).some((celdaItem) => celdaItem.row === row && celdaItem.col === col) : false;
                const esCursor =
                  enActiva &&
                  activa &&
                  celdasDe(activa)[cursor]?.row === row &&
                  celdasDe(activa)[cursor]?.col === col;
                const lista = bloqueadas.has(id);
                const numeroCelda = numeros.get(id);
                return (
                  <Pressable
                    key={id}
                    accessibilityLabel={letras[id] ? letras[id] : 'Casilla'}
                    onPress={() => tocar(row, col)}
                    style={[
                      styles.casilla,
                      { width: celda, height: celda },
                      enActiva && styles.casillaActiva,
                      lista && styles.casillaLista,
                      esCursor && styles.casillaCursor,
                    ]}>
                    {numeroCelda && palabraAqui.some((palabra) => palabra.row === row && palabra.col === col) ? (
                      <Text style={[styles.numero, esCursor && styles.numeroCursor]}>{numeroCelda}</Text>
                    ) : null}
                    <Text style={[styles.letra, { fontSize: Math.max(13, celda - 16) }, esCursor && styles.letraCursor]}>
                      {letras[id] ?? ''}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      </View>
      {done ? (
        <View style={[styles.cierre, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          {marca.equipos > 1 ? <Podio puntos={marca.puntos} /> : <Text style={styles.pista}>{puzzle.abarca}</Text>}
          <Button label="Otra vez" onPress={again} />
        </View>
      ) : (
        <View style={[styles.teclado, { paddingBottom: Math.max(insets.bottom, 8) }]}>
          {teclas.map((letra) => (
            <Pressable key={letra} accessibilityLabel={letra} onPress={() => escribir(letra)} style={[styles.tecla, { width: teclaAncho }]}>
              <Text style={styles.teclaTexto}>{letra}</Text>
            </Pressable>
          ))}
          <Pressable accessibilityLabel="Borrar" onPress={borrar} style={[styles.tecla, styles.teclaBorrar]}>
            <Text style={styles.teclaTexto}>Borrar</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  juego: {
    flex: 1,
    backgroundColor: Palette.cream,
  },
  pistaCaja: {
    paddingHorizontal: 16,
    gap: 4,
  },
  racha: {
    color: Palette.gold,
    fontWeight: '800',
    fontSize: 14,
  },
  pista: {
    color: Palette.ink,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fila: {
    flexDirection: 'row',
  },
  casilla: {
    backgroundColor: Palette.paper,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  casillaActiva: {
    backgroundColor: Palette.goldSoft,
  },
  casillaLista: {
    backgroundColor: '#DCE8E3',
  },
  casillaCursor: {
    backgroundColor: Palette.navy,
  },
  numero: {
    position: 'absolute',
    top: 1,
    left: 2,
    color: Palette.muted,
    fontSize: 8,
    fontWeight: '800',
  },
  numeroCursor: {
    color: Palette.goldSoft,
  },
  letra: {
    color: Palette.ink,
    fontWeight: '800',
  },
  letraCursor: {
    color: Palette.white,
  },
  teclado: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingTop: 6,
  },
  tecla: {
    minHeight: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.paper,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.line,
  },
  teclaBorrar: {
    width: '28%',
    backgroundColor: Palette.goldSoft,
  },
  teclaTexto: {
    color: Palette.ink,
    fontWeight: '800',
    fontSize: 14,
  },
  cierre: {
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 10,
  },
});
