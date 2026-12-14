import { type Href, router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Screen } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';
import { buscarActualizacion, infoBuild } from '@/lib/actualizacion';
import { base } from '@/lib/db';
import { sentir } from '@/lib/sentir';
import { cargarVideoLocal, listarVideos, quitarVideo, type VideoLocal } from '@/lib/videos';

const datos = infoBuild();

export default function AjustesScreen() {
  const [videos, setVideos] = useState<VideoLocal[]>(() => listarVideos());
  const [mensaje, setMensaje] = useState(
    datos.puedeBuscar
      ? 'Puedes buscar una actualización de JavaScript sin generar otro APK.'
      : 'En el cliente de desarrollo las actualizaciones no se descargan. El APK preview sí puede buscarlas.',
  );
  const [buscando, setBuscando] = useState(false);
  const [aviso, setAviso] = useState(base() ? '' : 'El almacén local llega con el APK nuevo.');

  const recargar = useCallback(() => setVideos(listarVideos()), []);

  async function buscar() {
    if (buscando) return;
    setBuscando(true);
    setMensaje('Buscando…');
    try {
      setMensaje(await buscarActualizacion());
    } catch {
      setMensaje('No se pudo revisar. Comprueba la conexión e inténtalo de nuevo.');
    } finally {
      setBuscando(false);
    }
  }

  async function cargar() {
    setAviso('');
    try {
      await cargarVideoLocal();
      recargar();
      sentir('acierto');
    } catch (error) {
      if (error instanceof Error && error.message === 'cancelado') return;
      setAviso('No se pudo guardar el video. Esa función llega con el APK nuevo.');
      sentir('error');
    }
  }

  return (
    <Screen tabBar>
      <Text style={styles.title}>Ajustes</Text>
      <Text style={styles.line}>La instalación, las actualizaciones y los videos que cargas en el teléfono.</Text>

      <View style={styles.card}>
        <Text style={styles.kicker}>Esta instalación</Text>
        <Fila label="Versión" value={datos.version} />
        <Fila label="Compilación" value={datos.compilacion} />
        <Fila label="Canal" value={datos.canal} />
        <Fila label="Runtime" value={datos.runtime} />
        <Fila label="Actualización" value={datos.actualizacion} />
      </View>

      <Button label={buscando ? 'Buscando…' : 'Buscar actualización'} onPress={buscar} />
      <Text style={styles.note}>{mensaje}</Text>

      <View style={styles.card}>
        <Text style={styles.kicker}>Videos en el teléfono</Text>
        <Text style={styles.copy}>
          Carga un video desde el dispositivo. Queda guardado en la app para verlo sin internet. Más adelante se pueden sumar otros desde aquí.
        </Text>
        <Button label="Cargar video" onPress={cargar} tone="gold" />
        {aviso ? <Text style={styles.note}>{aviso}</Text> : null}
        {videos.length === 0 ? (
          <Text style={styles.empty}>Todavía no hay videos cargados.</Text>
        ) : (
          videos.map((video) => (
            <View key={video.id} style={styles.row}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  sentir('toque');
                  router.push(`/video/${video.id}` as Href);
                }}
                style={styles.play}>
                <Text style={styles.videoTitle} numberOfLines={1}>
                  {video.titulo}
                </Text>
                <Text style={styles.videoDate}>{new Date(video.creado).toLocaleDateString('es')}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => {
                  quitarVideo(video.id);
                  recargar();
                  sentir('toque');
                }}>
                <Text style={styles.quitar}>Quitar</Text>
              </Pressable>
            </View>
          ))
        )}
      </View>
    </Screen>
  );
}

function Fila({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fila}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: Palette.ink,
    fontFamily: 'serif',
    fontSize: 40,
    lineHeight: 44,
    fontWeight: '800',
  },
  line: {
    color: Palette.muted,
    fontSize: 15,
    lineHeight: 21,
    marginTop: -6,
  },
  card: {
    backgroundColor: Palette.paper,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Palette.line,
    padding: 16,
    gap: 10,
  },
  kicker: {
    color: Palette.gold,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 4,
  },
  label: {
    color: Palette.muted,
    fontSize: 14,
  },
  value: {
    color: Palette.ink,
    fontSize: 14,
    fontWeight: '700',
    flexShrink: 1,
    textAlign: 'right',
  },
  note: {
    color: Palette.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  copy: {
    color: Palette.ink,
    fontSize: 15,
    lineHeight: 21,
  },
  empty: {
    color: Palette.muted,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: Palette.line,
    paddingTop: 10,
  },
  play: {
    flex: 1,
    gap: 2,
  },
  videoTitle: {
    color: Palette.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  videoDate: {
    color: Palette.muted,
    fontSize: 12,
  },
  quitar: {
    color: Palette.terracotta,
    fontSize: 13,
    fontWeight: '700',
  },
});
