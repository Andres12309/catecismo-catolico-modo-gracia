import Constants from 'expo-constants';

type UpdatesModulo = {
  isEnabled: boolean;
  channel?: string | null;
  runtimeVersion?: string | null;
  updateId?: string | null;
  isEmbeddedLaunch?: boolean;
  createdAt?: Date | null;
  checkForUpdateAsync: () => Promise<{ isAvailable: boolean }>;
  fetchUpdateAsync: () => Promise<unknown>;
  reloadAsync: () => Promise<void>;
};

export type InfoBuild = {
  version: string;
  compilacion: string;
  canal: string;
  runtime: string;
  actualizacion: string;
  puedeBuscar: boolean;
};

function updates(): UpdatesModulo | null {
  try {
    return require('expo-updates') as UpdatesModulo;
  } catch {
    return null;
  }
}

export function infoBuild(): InfoBuild {
  const modulo = updates();
  const runtime = modulo?.runtimeVersion || Constants.expoConfig?.version || '1.0.0';
  let actualizacion = 'Incluida en la app';
  if (modulo?.updateId && modulo.isEmbeddedLaunch === false) {
    const corta = modulo.updateId.slice(0, 8);
    const fecha = modulo.createdAt ? modulo.createdAt.toLocaleDateString('es') : '';
    actualizacion = fecha ? `${corta} · ${fecha}` : corta;
  }
  return {
    version: Constants.nativeAppVersion || Constants.expoConfig?.version || '1.0.0',
    compilacion: Constants.nativeBuildVersion || '—',
    canal: modulo?.channel || 'No disponible en este cliente',
    runtime,
    actualizacion,
    puedeBuscar: Boolean(modulo?.isEnabled),
  };
}

export async function buscarActualizacion(): Promise<string> {
  const modulo = updates();
  if (!modulo) return 'El buscador de actualizaciones llega con el APK nuevo.';
  if (!modulo.isEnabled) {
    return 'Este cliente de desarrollo no descarga actualizaciones. El APK preview sí las busca.';
  }
  const revision = await modulo.checkForUpdateAsync();
  if (!revision.isAvailable) return 'Ya tienes la última versión.';
  await modulo.fetchUpdateAsync();
  await modulo.reloadAsync();
  return 'Actualización lista. La app se va a reiniciar.';
}
