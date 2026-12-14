export type LevelId =
  | 'iniciacion'
  | 'reconciliacion'
  | 'comunion'
  | 'biblia'
  | 'credo'
  | 'confirmacion';

export type Level = {
  id: LevelId;
  step: string;
  short: string;
  title: string;
  audience: string;
  color: string;
};

export const levels: Level[] = [
  {
    id: 'iniciacion',
    step: 'Nivel 1',
    short: 'Iniciación',
    title: 'Iniciación cristiana',
    audience: 'Niños que empiezan, con su familia',
    color: '#3D6B8C',
  },
  {
    id: 'reconciliacion',
    step: 'Nivel 2',
    short: 'Reconciliación',
    title: 'Reconciliación',
    audience: 'Quienes se preparan a la primera confesión',
    color: '#2F6F5E',
  },
  {
    id: 'comunion',
    step: 'Nivel 3',
    short: 'Eucaristía',
    title: 'Eucaristía',
    audience: 'Quienes se preparan a la primera Eucaristía',
    color: '#8C6A2F',
  },
  {
    id: 'biblia',
    step: 'Nivel 4',
    short: 'Biblia',
    title: 'Año bíblico',
    audience: 'Después de la primera Comunión',
    color: '#3E4C7A',
  },
  {
    id: 'credo',
    step: 'Nivel 5',
    short: 'Promesas',
    title: 'Promesas bautismales',
    audience: 'Antes de la Confirmación',
    color: '#243352',
  },
  {
    id: 'confirmacion',
    step: 'Nivel 6',
    short: 'Confirmación',
    title: 'Confirmación',
    audience: 'Adolescentes que completan la iniciación',
    color: '#B85C38',
  },
];

export function getLevel(id: string | undefined) {
  return levels.find((level) => level.id === id);
}
