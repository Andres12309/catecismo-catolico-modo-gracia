import { base } from '@/lib/db';

export type VideoLocal = {
  id: string;
  titulo: string;
  ruta: string;
  creado: number;
};

export function listarVideos(): VideoLocal[] {
  const db = base();
  if (!db) return [];
  return db.getAllSync<VideoLocal>('SELECT id, titulo, ruta, creado FROM videos ORDER BY creado DESC');
}

export function videoPorId(id: string): VideoLocal | null {
  const db = base();
  if (!db) return null;
  const filas = db.getAllSync<VideoLocal>('SELECT id, titulo, ruta, creado FROM videos WHERE id = ?', [id]);
  return filas[0] ?? null;
}

export async function cargarVideoLocal(): Promise<VideoLocal> {
  const DocumentPicker = require('expo-document-picker') as {
    getDocumentAsync: (options: {
      type: string;
      copyToCacheDirectory: boolean;
      multiple: boolean;
    }) => Promise<{ canceled: boolean; assets?: { uri: string; name: string }[] }>;
  };
  const elegido = await DocumentPicker.getDocumentAsync({
    type: 'video/*',
    copyToCacheDirectory: true,
    multiple: false,
  });
  const asset = elegido.canceled ? undefined : elegido.assets?.[0];
  if (!asset) throw new Error('cancelado');

  const sistema = require('expo-file-system') as typeof import('expo-file-system');
  const carpeta = new sistema.Directory(sistema.Paths.document, 'videos');
  carpeta.create({ intermediates: true, idempotent: true });
  const id = `${Date.now()}`;
  const destino = new sistema.File(carpeta, `${id}.mp4`);
  await new sistema.File(asset.uri).copy(destino);

  const db = base();
  if (!db) throw new Error('sin-base');
  const titulo = asset.name.replace(/\.[^.]+$/, '') || 'Video';
  const creado = Date.now();
  db.runSync('INSERT INTO videos (id, titulo, ruta, creado) VALUES (?, ?, ?, ?)', [id, titulo, destino.uri, creado]);
  return { id, titulo, ruta: destino.uri, creado };
}

export function quitarVideo(id: string) {
  const actual = videoPorId(id);
  base()?.runSync('DELETE FROM videos WHERE id = ?', [id]);
  if (!actual) return;
  try {
    const sistema = require('expo-file-system') as typeof import('expo-file-system');
    const archivo = new sistema.File(actual.ruta);
    if (archivo.exists) archivo.delete();
  } catch {
    // La fila ya no está. El archivo se puede quedar si el módulo nativo falta.
  }
}
