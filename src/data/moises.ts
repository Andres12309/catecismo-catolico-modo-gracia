import type { ImageSource } from 'expo-image';

export type EtapaMoises = {
  id: string;
  titulo: string;
  frase: string;
  imagen: ImageSource;
};

export type PreguntaMoises = {
  etapa: string;
  tipo: 'opcion' | 'vf';
  texto: string;
  opciones: string[];
  correcta: number;
  porque: string;
};

export type AdivinanzaMoises = {
  etapa: string;
  texto: string;
  opciones: [string, string, string];
  correcta: number;
  porque: string;
};

export const etapasMoises: EtapaMoises[] = [
  {
    id: 'cesta',
    titulo: 'La cesta',
    frase: 'Dios guarda al niño Moisés en el río, porque lo elige para liberar a su pueblo.',
    imagen: require('../../assets/temas/r36.jpg'),
  },
  {
    id: 'zarza',
    titulo: 'La zarza',
    frase: 'La zarza arde y no se consume. Desde ahí Dios llama a Moisés y lo envía.',
    imagen: require('../../assets/temas/r37.jpg'),
  },
  {
    id: 'pascua',
    titulo: 'La Pascua',
    frase: 'La Pascua es la noche en que Dios saca a Israel de la esclavitud.',
    imagen: require('../../assets/temas/pascua.jpg'),
  },
  {
    id: 'mar',
    titulo: 'El mar',
    frase: 'Dios abre el mar y el pueblo lo cruza en seco. Él es quien salva.',
    imagen: require('../../assets/temas/r41.jpg'),
  },
  {
    id: 'mana',
    titulo: 'El maná',
    frase: 'En el desierto Dios alimenta a su pueblo con pan del cielo.',
    imagen: require('../../assets/moises/el-mana.jpg'),
  },
  {
    id: 'sinai',
    titulo: 'El Sinaí',
    frase: 'En el Sinaí Dios sella la alianza y entrega su Ley.',
    imagen: require('../../assets/temas/r42.jpg'),
  },
];

export const preguntasMoises: PreguntaMoises[] = [
  {
    etapa: 'cesta',
    tipo: 'opcion',
    texto: '¿Dónde esconde la madre al niño Moisés?',
    opciones: ['En una cesta del río', 'En el desierto', 'En el monte'],
    correcta: 0,
    porque: 'Lo deja en una cesta entre los juncos del río, y su hermana lo vigila.',
  },
  {
    etapa: 'cesta',
    tipo: 'opcion',
    texto: '¿Quién encuentra la cesta?',
    opciones: ['La hija del faraón', 'Aarón', 'Un pastor'],
    correcta: 0,
    porque: 'La hija del faraón lo saca del agua y lo toma como hijo.',
  },
  {
    etapa: 'cesta',
    tipo: 'vf',
    texto: 'Moisés nació en el desierto.',
    opciones: ['Verdadero', 'Falso'],
    correcta: 1,
    porque: 'Nació en Egipto. El desierto viene después, cuando Dios ya lo ha llamado.',
  },
  {
    etapa: 'zarza',
    tipo: 'opcion',
    texto: '¿Qué hace la zarza mientras Dios habla?',
    opciones: ['Arde y no se consume', 'Se apaga enseguida', 'Se vuelve de piedra'],
    correcta: 0,
    porque: 'El fuego no la acaba. Es la señal de que Dios está ahí.',
  },
  {
    etapa: 'zarza',
    tipo: 'opcion',
    texto: '¿A qué envía Dios a Moisés?',
    opciones: ['A sacar al pueblo de Egipto', 'A construir un palacio', 'A quedarse en el rebaño'],
    correcta: 0,
    porque: 'Le pide ir ante el faraón y decir: deja ir a mi pueblo.',
  },
  {
    etapa: 'zarza',
    tipo: 'vf',
    texto: 'Ante la zarza, el suelo es santo y Moisés se quita las sandalias.',
    opciones: ['Verdadero', 'Falso'],
    correcta: 0,
    porque: 'Dios le dice que ese lugar es santo. Por eso se descalza.',
  },
  {
    etapa: 'pascua',
    tipo: 'opcion',
    texto: '¿Qué recuerda la Pascua?',
    opciones: ['La salida de la esclavitud', 'El nacimiento de Moisés', 'La zarza'],
    correcta: 0,
    porque: 'Es la noche en que el Señor libera a Israel.',
  },
  {
    etapa: 'pascua',
    tipo: 'opcion',
    texto: '¿Qué signo acompaña esa cena?',
    opciones: ['El cordero y el pan sin levadura', 'Una barca', 'Una corona'],
    correcta: 0,
    porque: 'El cordero anuncia la liberación y el pan se come de prisa, listos para salir.',
  },
  {
    etapa: 'pascua',
    tipo: 'vf',
    texto: 'La Pascua es una fiesta de Egipto al faraón.',
    opciones: ['Verdadero', 'Falso'],
    correcta: 1,
    porque: 'Es la fiesta del Señor, memoria de la liberación.',
  },
  {
    etapa: 'mar',
    tipo: 'opcion',
    texto: '¿Cómo cruza el pueblo el mar?',
    opciones: ['En seco, por el camino que Dios abre', 'Nadando', 'En barcas del faraón'],
    correcta: 0,
    porque: 'Dios abre el mar. El pueblo pasa a pie enjuto.',
  },
  {
    etapa: 'mar',
    tipo: 'opcion',
    texto: '¿Quién salva al pueblo en el mar?',
    opciones: ['Dios', 'El río Nilo', 'La hija del faraón'],
    correcta: 0,
    porque: 'Moisés extiende la mano, y es Dios quien abre el paso.',
  },
  {
    etapa: 'mar',
    tipo: 'vf',
    texto: 'El pueblo cruzó el mar a nado.',
    opciones: ['Verdadero', 'Falso'],
    correcta: 1,
    porque: 'Lo cruzó en seco. El agua quedó como un muro a cada lado.',
  },
  {
    etapa: 'mana',
    tipo: 'opcion',
    texto: '¿Con qué alimenta Dios al pueblo en el desierto?',
    opciones: ['Con el maná, pan del cielo', 'Con el trigo de Egipto', 'Con peces del mar'],
    correcta: 0,
    porque: 'Cada mañana recoge el pan que el Señor le da.',
  },
  {
    etapa: 'mana',
    tipo: 'opcion',
    texto: '¿Para qué sirve el maná?',
    opciones: ['Para que el pueblo no muera de hambre', 'Para construir el monte', 'Para apagar la zarza'],
    correcta: 0,
    porque: 'Dios cuida a los suyos en el camino, no solo al sacarlos.',
  },
  {
    etapa: 'mana',
    tipo: 'vf',
    texto: 'El maná se compraba en el mercado de Egipto.',
    opciones: ['Verdadero', 'Falso'],
    correcta: 1,
    porque: 'No se compra. Es don de Dios en el desierto.',
  },
  {
    etapa: 'sinai',
    tipo: 'opcion',
    texto: '¿Qué entrega Dios en el Sinaí?',
    opciones: ['Su Ley, en dos tablas', 'Una cesta nueva', 'El maná'],
    correcta: 0,
    porque: 'Sella la alianza y da los mandamientos para que el pueblo viva como suyo.',
  },
  {
    etapa: 'sinai',
    tipo: 'opcion',
    texto: 'Las tablas enseñan a vivir…',
    opciones: ['Amando a Dios y al prójimo', 'Como el faraón', 'Sin acordarse de Dios'],
    correcta: 0,
    porque: 'La Ley guarda el amor a Dios y el amor al hermano.',
  },
  {
    etapa: 'sinai',
    tipo: 'vf',
    texto: 'En el Sinaí Dios hace alianza con su pueblo.',
    opciones: ['Verdadero', 'Falso'],
    correcta: 0,
    porque: 'El monte es el lugar de la alianza y de la Ley.',
  },
];

export const adivinanzasMoises: AdivinanzaMoises[] = [
  {
    etapa: 'cesta',
    texto: 'Duermo entre juncos, el río me mece y una princesa me encuentra. ¿Quién soy?',
    opciones: ['Moisés', 'El faraón', 'José'],
    correcta: 0,
    porque: 'Es el niño de la cesta. Dios le guarda la vida.',
  },
  {
    etapa: 'cesta',
    texto: 'No soy barco y llevo un niño. El agua no me hunde. ¿Qué soy?',
    opciones: ['La cesta', 'El mar', 'El monte'],
    correcta: 0,
    porque: 'La cesta esconde a Moisés entre los juncos.',
  },
  {
    etapa: 'zarza',
    texto: 'Ardo y no me consumo. Un pastor se descalza ante mí. ¿Qué soy?',
    opciones: ['La zarza', 'El maná', 'La cesta'],
    correcta: 0,
    porque: 'Desde la zarza Dios llama a Moisés y le dice que el suelo es santo.',
  },
  {
    etapa: 'zarza',
    texto: 'Dios me envía a decir: deja ir a mi pueblo. ¿Quién soy?',
    opciones: ['Moisés', 'La hija del faraón', 'Un panadero'],
    correcta: 0,
    porque: 'La zarza es la llamada. Moisés es el enviado.',
  },
  {
    etapa: 'pascua',
    texto: 'Soy la noche en que Dios saca a su pueblo de Egipto. ¿Cómo me llamo?',
    opciones: ['La Pascua', 'El Sinaí', 'La zarza'],
    correcta: 0,
    porque: 'La Pascua recuerda la liberación.',
  },
  {
    etapa: 'pascua',
    texto: 'Me comen de prisa, sin levadura, listos para caminar. ¿Qué soy?',
    opciones: ['El pan de la Pascua', 'El maná', 'Las tablas'],
    correcta: 0,
    porque: 'Esa noche el pan no espera a fermentar: el pueblo sale.',
  },
  {
    etapa: 'mar',
    texto: 'Me abro en dos y el pueblo pasa en seco. ¿Qué soy?',
    opciones: ['El mar', 'La cesta', 'La zarza'],
    correcta: 0,
    porque: 'Dios abre el mar para salvar a los suyos.',
  },
  {
    etapa: 'mar',
    texto: 'No nado y no voy en barca. Cruzo entre dos muros de agua. ¿Quién pasa?',
    opciones: ['El pueblo de Dios', 'El faraón de paseo', 'Los peces'],
    correcta: 0,
    porque: 'Israel cruza a pie enjuto. Quien salva es el Señor.',
  },
  {
    etapa: 'mana',
    texto: 'Caigo con la mañana y me recogen en canastas, en pleno desierto. ¿Qué soy?',
    opciones: ['El maná', 'La arena', 'El cordero'],
    correcta: 0,
    porque: 'Es el pan del cielo con que Dios alimenta al pueblo.',
  },
  {
    etapa: 'mana',
    texto: 'No tengo horno ni mercado, y aun así doy de comer. ¿Quién me envía?',
    opciones: ['Dios', 'El faraón', 'El río'],
    correcta: 0,
    porque: 'El maná no se compra. Es don del Señor.',
  },
  {
    etapa: 'sinai',
    texto: 'En lo alto de un monte Dios escribe su Ley en dos piedras. ¿Dónde?',
    opciones: ['En el Sinaí', 'En el río', 'En Egipto'],
    correcta: 0,
    porque: 'El Sinaí es el monte de la alianza.',
  },
  {
    etapa: 'sinai',
    texto: 'Somos dos y cabemos en las manos de Moisés. Enseñamos a amar a Dios y al prójimo. ¿Qué somos?',
    opciones: ['Las tablas', 'Las canastas', 'Las sandalias'],
    correcta: 0,
    porque: 'Las tablas guardan la Ley de la alianza.',
  },
];

export function etapaPorId(id: string) {
  return etapasMoises.find((etapa) => etapa.id === id);
}
