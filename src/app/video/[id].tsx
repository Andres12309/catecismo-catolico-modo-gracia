import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppBar, Screen } from '@/components/catequesis/ui';
import { Palette } from '@/constants/palette';
import { videoPorId } from '@/lib/videos';

type VideoModulo = typeof import('expo-video');

function moduloVideo(): VideoModulo | null {
  try {
    return require('expo-video') as VideoModulo;
  } catch {
    return null;
  }
}

const videoNativo = moduloVideo();

export default function VideoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const video = videoPorId(typeof id === 'string' ? id : '');

  return (
    <Screen header={<AppBar title={video?.titulo ?? 'Video'} subtitle="En el teléfono" />}>
      {!video ? (
        <Text style={styles.note}>Este video ya no está en el teléfono.</Text>
      ) : !videoNativo ? (
        <Text style={styles.note}>El reproductor llega con el APK nuevo.</Text>
      ) : (
        <Reproductor modulo={videoNativo} uri={video.ruta} />
      )}
    </Screen>
  );
}

function Reproductor({ modulo, uri }: { modulo: VideoModulo; uri: string }) {
  const player = modulo.useVideoPlayer(uri, (instancia) => {
    instancia.loop = false;
  });
  const Vista = modulo.VideoView;
  return (
    <View style={styles.marco}>
      <Vista player={player} style={styles.video} nativeControls contentFit="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  marco: {
    backgroundColor: Palette.ink,
    borderRadius: 22,
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  note: {
    color: Palette.muted,
    fontSize: 15,
    lineHeight: 21,
  },
});
