import type { LevelId } from '@/data/catequesis';

export type Direccion = 'lado' | 'abajo';

export type PalabraCruz = {
  id: string;
  row: number;
  col: number;
  dir: Direccion;
  respuesta: string;
  pista: string;
};

export type Crucigrama = {
  id: string;
  levelId: LevelId;
  title: string;
  abarca: string;
  palabras: PalabraCruz[];
};

function p(
  id: string,
  row: number,
  col: number,
  dir: Direccion,
  respuesta: string,
  pista: string,
): PalabraCruz {
  return { id, row, col, dir, respuesta, pista };
}

export const crucigramas: Crucigrama[] = [
  {
    id: 'inicio',
    levelId: 'iniciacion',
    title: 'Los primeros nombres',
    abarca: 'Dios, Jesús, María, la cruz, el bautismo y la oración.',
    palabras: [
      p('i-padre', 6, 0, 'lado', 'PADRE', 'Jesús nos enseñó a llamar así a Dios.'),
      p('i-dios', 6, 2, 'abajo', 'DIOS', 'Nos ama antes de que hagamos nada, y es eterno.'),
      p('i-amen', 4, 4, 'abajo', 'AMEN', 'Significa: así es, yo creo y confío.'),
      p('i-agua', 4, 1, 'lado', 'AGUA', 'En el bautismo, con ella Dios nos hace hijos.'),
      p('i-jesus', 9, 0, 'lado', 'JESUS', 'El Hijo de Dios, que nos llama por nuestro nombre.'),
      p('i-maria', 0, 1, 'abajo', 'MARIA', 'Dijo sí a Dios y es nuestra Madre.'),
      p('i-cruz', 2, 0, 'lado', 'CRUZ', 'Signo de que Jesús nos salvó y de que somos suyos.'),
      p('i-luz', 0, 3, 'abajo', 'LUZ', 'La vela del bautismo recuerda la fe que nos dieron.'),
    ],
  },
  {
    id: 'dios',
    levelId: 'reconciliacion',
    title: 'Quién es Dios',
    abarca: 'El Dios eterno, la Trinidad, la imagen, la luz y María.',
    palabras: [
      p('d-imagen', 0, 0, 'lado', 'IMAGEN', 'El ser humano puede conocer la verdad, amar y elegir el bien.'),
      p('d-gracia', 0, 3, 'abajo', 'GRACIA', 'Don gratuito: Dios preservó a María de todo pecado en atención a Cristo.'),
      p('d-alma', 2, 3, 'lado', 'ALMA', 'Dios la crea directamente. Con el cuerpo forma a la persona.'),
      p('d-padre', 3, 1, 'abajo', 'PADRE', 'Primera Persona, creador del cielo y de la tierra.'),
      p('d-maria', 4, 0, 'lado', 'MARIA', 'Virgen de Nazaret, Madre de Dios, porque su hijo es el Hijo eterno.'),
      p('d-hijo', 4, 6, 'abajo', 'HIJO', 'Se hizo verdadero hombre. No se encarnan el Padre ni el Espíritu.'),
      p('d-cruz', 6, 4, 'abajo', 'CRUZ', 'Entrega del Hijo por amor a los hombres.'),
      p('d-eterno', 7, 1, 'lado', 'ETERNO', 'Dios es el Alfa y la Omega: no tiene principio ni fin.'),
      p('d-luz', 9, 2, 'lado', 'LUZ', 'El primer día Dios la separó de las tinieblas. Aún no es el sol.'),
    ],
  },
  {
    id: 'historia',
    levelId: 'reconciliacion',
    title: 'La historia de la salvación',
    abarca: 'Adán y Eva, Israel, José, Moisés, la Pascua y Belén.',
    palabras: [
      p('h-adan', 0, 0, 'lado', 'ADAN', 'Dios lo formó de la tierra y le infundió el aliento de vida.'),
      p('h-alianza', 0, 2, 'abajo', 'ALIANZA', 'Pacto de Dios con su pueblo: en el Sinaí le entrega la Ley.'),
      p('h-moises', 0, 9, 'abajo', 'MOISES', 'Dios lo llama desde la zarza que arde y no se consume.'),
      p('h-pascua', 1, 5, 'abajo', 'PASCUA', 'Noche en que el Señor saca a Israel de la esclavitud.'),
      p('h-belen', 2, 0, 'abajo', 'BELEN', 'Ahí nace el Salvador prometido: Dios con nosotros.'),
      p('h-israel', 2, 2, 'lado', 'ISRAEL', 'Nombre que recibe Jacob, y pueblo de la promesa.'),
      p('h-eva', 3, 0, 'lado', 'EVA', 'Dios la creó de la misma humanidad del varón, con igual dignidad.'),
      p('h-jose', 3, 11, 'abajo', 'JOSE', 'Vendido por sus hermanos; Dios lo usa para salvar a la familia.'),
      p('h-cordero', 4, 5, 'lado', 'CORDERO', 'En la Pascua anuncia a Jesús, Cordero de Dios.'),
    ],
  },
  {
    id: 'misa',
    levelId: 'comunion',
    title: 'La Misa',
    abarca: 'La reunión, el Credo, el altar, el pan, el cáliz y la comunión.',
    palabras: [
      p('m-paz', 0, 0, 'abajo', 'PAZ', 'Se ofrece antes de acercarse a comulgar.'),
      p('m-altar', 1, 0, 'lado', 'ALTAR', 'Mesa a la que se acercan el pan y el vino.'),
      p('m-amen', 1, 3, 'abajo', 'AMEN', 'Al comulgar dice: sí, creo que esto es Jesús.'),
      p('m-comunion', 2, 5, 'abajo', 'COMUNION', 'Recibir el Cuerpo y la Sangre de Cristo.'),
      p('m-credo', 3, 1, 'lado', 'CREDO', 'Después de la Palabra, la Iglesia dice junta lo que cree.'),
      p('m-caliz', 3, 1, 'abajo', 'CALIZ', 'El vino consagrado es la Sangre de Cristo, entregada por nosotros.'),
      p('m-misa', 6, 0, 'lado', 'MISA', 'El domingo el pueblo de Dios se reúne para celebrarla.'),
      p('m-pan', 9, 3, 'lado', 'PAN', 'Consagrado, es el Cuerpo de Cristo.'),
    ],
  },
  {
    id: 'biblia',
    levelId: 'biblia',
    title: 'La Escritura',
    abarca: 'Adán, Israel, Moisés, José, David, los profetas y Belén.',
    palabras: [
      p('b-moises', 0, 4, 'abajo', 'MOISES', 'Dios lo elige para liberar a su pueblo.'),
      p('b-david', 0, 8, 'abajo', 'DAVID', 'Rey de quien nacerá el Mesías.'),
      p('b-belen', 0, 10, 'abajo', 'BELEN', 'En esa ciudad nace Jesús, Dios con nosotros.'),
      p('b-profeta', 1, 2, 'lado', 'PROFETA', 'Anuncia al Salvador y guarda la esperanza de Israel.'),
      p('b-eva', 1, 6, 'abajo', 'EVA', 'Con Adán, imagen de Dios, hombre y mujer.'),
      p('b-jose', 2, 1, 'abajo', 'JOSE', 'Dios lo pone en Egipto para que haya pan en el hambre.'),
      p('b-israel', 4, 0, 'lado', 'ISRAEL', 'Pueblo de la alianza, nacido de los doce hijos de Jacob.'),
      p('b-adan', 4, 7, 'lado', 'ADAN', 'El primer hombre, a quien Dios dio el aliento de vida.'),
    ],
  },
  {
    id: 'credo',
    levelId: 'credo',
    title: 'El Credo',
    abarca: 'El Padre, el Hijo, María, la cruz, la Iglesia y el amén.',
    palabras: [
      p('c-maria', 0, 1, 'lado', 'MARIA', 'Está en el Credo porque de ella nació el Hijo.'),
      p('c-iglesia', 0, 4, 'abajo', 'IGLESIA', 'Creemos en ella: una, santa, católica y apostólica.'),
      p('c-luz', 0, 8, 'abajo', 'LUZ', 'Signo de la fe recibida en el bautismo.'),
      p('c-credo', 1, 6, 'abajo', 'CREDO', 'Símbolo de la fe que la Iglesia entrega y se dice en plural.'),
      p('c-cruz', 1, 6, 'lado', 'CRUZ', 'El Hijo padeció, murió y fue sepultado.'),
      p('c-padre', 3, 0, 'lado', 'PADRE', 'Creemos en Dios Padre, creador del cielo y de la tierra.'),
      p('c-amen', 3, 1, 'abajo', 'AMEN', 'Cierra el Credo: me adhiero a esta fe.'),
      p('c-hijo', 5, 3, 'lado', 'HIJO', 'Un solo Señor, Jesucristo, que se hizo hombre.'),
    ],
  },
  {
    id: 'fe',
    levelId: 'confirmacion',
    title: 'Confirmados',
    abarca: 'El Espíritu, el obispo, la Biblia, el Credo, el domingo y la misión.',
    palabras: [
      p('f-crisma', 0, 1, 'lado', 'CRISMA', 'Aceite santo con el que el obispo unge al confirmando.'),
      p('f-credo', 0, 1, 'abajo', 'CREDO', 'Fe de la Iglesia que el confirmado profesa.'),
      p('f-iglesia', 0, 3, 'abajo', 'IGLESIA', 'El Espíritu la reúne en un solo cuerpo.'),
      p('f-obispo', 3, 6, 'abajo', 'OBISPO', 'Impone las manos y pide el don del Espíritu.'),
      p('f-biblia', 5, 2, 'lado', 'BIBLIA', 'Libros que la Iglesia reconoce como Palabra de Dios.'),
      p('f-fuego', 6, 1, 'abajo', 'FUEGO', 'Signo del Espíritu Santo, que confirma y envía.'),
      p('f-testigo', 8, 0, 'lado', 'TESTIGO', 'El confirmado cuenta con su vida lo que cree.'),
      p('f-domingo', 10, 0, 'lado', 'DOMINGO', 'La Iglesia pide participar ese día de la Misa.'),
    ],
  },
];

export function crucigramasDe(levelId: LevelId) {
  return crucigramas.filter((item) => item.levelId === levelId);
}

export function crucigramaPorId(id: string | undefined) {
  return crucigramas.find((item) => item.id === id);
}
