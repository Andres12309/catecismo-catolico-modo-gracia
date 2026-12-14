import { Platform, Vibration } from 'react-native';

export type Golpe = 'toque' | 'acierto' | 'error' | 'fiesta';

type Player = {
  seekTo: (seconds: number) => Promise<void>;
  play: () => void;
};

type Haptics = {
  selectionAsync: () => Promise<void>;
  notificationAsync: (type: string) => Promise<void>;
  NotificationFeedbackType: { Success: string; Error: string };
};

const sonidos: Partial<Record<Golpe, Player>> = {};
let haptics: Haptics | null = null;

try {
  const nativo = require('expo-haptics/build/ExpoHaptics').default;
  haptics = nativo ? (require('expo-haptics') as Haptics) : null;
} catch {
  haptics = null;
}

try {
  const audio = require('expo-audio') as {
    createAudioPlayer: (source: number) => Player;
    setAudioModeAsync: (mode: { playsInSilentMode: boolean; interruptionMode: string }) => Promise<void>;
  };
  audio.setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' }).catch(() => undefined);
  sonidos.toque = audio.createAudioPlayer(require('../../assets/sonidos/toque.wav'));
  sonidos.acierto = audio.createAudioPlayer(require('../../assets/sonidos/acierto.wav'));
  sonidos.error = audio.createAudioPlayer(require('../../assets/sonidos/error.wav'));
  sonidos.fiesta = audio.createAudioPlayer(require('../../assets/sonidos/fiesta.wav'));
} catch {
  // El cliente de desarrollo anterior no trae el módulo nativo de audio.
}

function vibrar(golpe: Golpe) {
  if (Platform.OS === 'web') return;
  const patron =
    golpe === 'toque' ? 12 : golpe === 'acierto' ? [0, 16, 34, 22] : golpe === 'error' ? [0, 26, 40, 26] : [0, 14, 28, 14, 28, 32];
  Vibration.vibrate(patron);
}

export function sentir(golpe: Golpe) {
  if (haptics) {
    try {
      const aviso =
        golpe === 'acierto' || golpe === 'fiesta'
          ? haptics.notificationAsync(haptics.NotificationFeedbackType.Success)
          : golpe === 'error'
            ? haptics.notificationAsync(haptics.NotificationFeedbackType.Error)
            : haptics.selectionAsync();
      aviso.catch(() => undefined);
    } catch {
      vibrar(golpe);
    }
  } else {
    vibrar(golpe);
  }
  const player = sonidos[golpe];
  if (!player) return;
  player
    .seekTo(0)
    .then(() => player.play())
    .catch(() => undefined);
}
