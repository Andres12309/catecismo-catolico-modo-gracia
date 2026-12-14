type Base = {
  execSync: (source: string) => void;
  runSync: (source: string, params?: (string | number)[]) => unknown;
  getAllSync: <T>(source: string, params?: (string | number)[]) => T[];
};

let abierta: Base | null = null;
let intento = false;

export function base(): Base | null {
  if (abierta || intento) return abierta;
  intento = true;
  try {
    const SQLite = require('expo-sqlite') as {
      openDatabaseSync: (name: string) => Base;
    };
    const db = SQLite.openDatabaseSync('modo-gracia.db');
    db.execSync(`
      CREATE TABLE IF NOT EXISTS ajustes (
        clave TEXT PRIMARY KEY NOT NULL,
        valor TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS videos (
        id TEXT PRIMARY KEY NOT NULL,
        titulo TEXT NOT NULL,
        ruta TEXT NOT NULL,
        creado INTEGER NOT NULL
      );
    `);
    abierta = db;
  } catch {
    abierta = null;
  }
  return abierta;
}
