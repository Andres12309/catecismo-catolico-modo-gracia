export type Tabla = 'dios' | 'projimo';
export type GrupoEdad = 'ninos' | 'adolescentes';

export type Voz = {
  escena: string;
  pide: string;
};

export type Mandamiento = {
  id: number;
  romano: string;
  titulo: string;
  tabla: Tabla;
  distractores: [number, number];
  voces: Record<GrupoEdad, Voz>;
};

export const mandamientos: Mandamiento[] = [
  {
    id: 1,
    romano: 'I',
    titulo: 'Amarás a Dios sobre todas las cosas',
    tabla: 'dios',
    distractores: [10, 3],
    voces: {
      ninos: {
        escena: 'Leo deja el balón y el premio en el suelo y levanta la mirada hacia la cruz.',
        pide: 'Dios va primero. El juego y los premios se quedan después.',
      },
      adolescentes: {
        escena: 'Iván deja el celular, la medalla y el dinero sobre la mesa y mira hacia la cruz.',
        pide: 'Dios queda por encima del celular, del premio y del dinero.',
      },
    },
  },
  {
    id: 2,
    romano: 'II',
    titulo: 'No tomarás el nombre de Dios en vano',
    tabla: 'dios',
    distractores: [8, 5],
    voces: {
      ninos: {
        escena: 'En la capilla, Ana se lleva un dedo a los labios delante de la cruz y la vela.',
        pide: 'El nombre de Dios se dice con cuidado, como en la capilla: para rezar, no para burlarse.',
      },
      adolescentes: {
        escena: 'En la puerta de la iglesia, Javier se lleva un dedo a los labios. Sus amigos siguen riéndose atrás.',
        pide: 'Aunque el grupo se ría, el nombre de Dios no es una broma. En su casa se entra con respeto.',
      },
    },
  },
  {
    id: 3,
    romano: 'III',
    titulo: 'Santificarás las fiestas',
    tabla: 'dios',
    distractores: [1, 4],
    voces: {
      ninos: {
        escena: 'El domingo, papá, mamá y los niños caminan por las flores hacia la iglesia.',
        pide: 'El domingo se camina hacia la iglesia. Es el día del Señor.',
      },
      adolescentes: {
        escena: 'El domingo, Mateo sube las gradas de la iglesia. Sus amigos se quedan abajo con las bolsas y el balón.',
        pide: 'El domingo se sube a Misa, aunque el plan de los amigos se quede abajo.',
      },
    },
  },
  {
    id: 4,
    romano: 'IV',
    titulo: 'Honrarás a tu padre y a tu madre',
    tabla: 'projimo',
    distractores: [5, 8],
    voces: {
      ninos: {
        escena: 'Un niño toma la canasta junto con su mamá y la mira con respeto.',
        pide: 'A papá y a mamá se les ayuda y se les habla con cuidado.',
      },
      adolescentes: {
        escena: 'Andrés se sienta con su papá, deja el celular boca abajo y lo escucha.',
        pide: 'Honrar a los padres, ya más grandes, es guardar el celular y escucharlos.',
      },
    },
  },
  {
    id: 5,
    romano: 'V',
    titulo: 'No matarás',
    tabla: 'projimo',
    distractores: [8, 4],
    voces: {
      ninos: {
        escena: 'Tres niños abren los brazos para que un compañero, que estaba solo, entre con ellos.',
        pide: 'Nadie se queda solo ni se lastima. Cada niño importa para Dios.',
      },
      adolescentes: {
        escena: 'Lucas le tiende la mano a un compañero que está solo en la banca. Los demás siguen de largo.',
        pide: 'Pasar de largo cuando alguien queda solo también hiere. La vida del otro se defiende.',
      },
    },
  },
  {
    id: 6,
    romano: 'VI',
    titulo: 'No cometerás actos impuros',
    tabla: 'projimo',
    distractores: [9, 8],
    voces: {
      ninos: {
        escena: 'Marcos cierra la pantalla, la deja sobre la mesa y mira hacia la luz de la ventana.',
        pide: 'La pantalla se cierra cuando no cuida el cuerpo. El cuerpo es un regalo de Dios.',
      },
      adolescentes: {
        escena: 'Pablo cierra la pantalla del computador y corre la cortina para que entre el día.',
        pide: 'Cerrar la pantalla y volver a la luz guarda el cuerpo. La persona no se usa.',
      },
    },
  },
  {
    id: 7,
    romano: 'VII',
    titulo: 'No robarás',
    tabla: 'projimo',
    distractores: [10, 8],
    voces: {
      ninos: {
        escena: 'Clara pone la monedera en las manos de la niña a quien le pertenece.',
        pide: 'Lo que no es mío vuelve a las manos de su dueño.',
      },
      adolescentes: {
        escena: 'Valeria devuelve la billetera a quien la había perdido.',
        pide: 'La billetera encontrada se devuelve. Quedársela es robar, aunque nadie mire.',
      },
    },
  },
  {
    id: 8,
    romano: 'VIII',
    titulo: 'No darás falso testimonio ni mentirás',
    tabla: 'projimo',
    distractores: [2, 4],
    voces: {
      ninos: {
        escena: 'Pedro, junto al vaso roto, le cuenta a su papá lo que pasó de verdad.',
        pide: 'Si el vaso se rompió, se dice. La verdad no se cambia.',
      },
      adolescentes: {
        escena: 'Tomás pone el celular roto sobre la mesa y le dice a su papá la verdad.',
        pide: 'Decir la verdad del celular roto vale más que un cuento para quedar bien.',
      },
    },
  },
  {
    id: 9,
    romano: 'IX',
    titulo: 'No consentirás pensamientos ni deseos impuros',
    tabla: 'projimo',
    distractores: [6, 10],
    voces: {
      ninos: {
        escena: 'Sofía, sentada en la cama, cruza las manos sobre el corazón y deja la pantalla apagada.',
        pide: 'El corazón también se cuida. No hay que quedarse en un pensamiento que no respeta.',
      },
      adolescentes: {
        escena: 'De noche, Martín se lleva la mano al corazón y deja el celular boca abajo en la cama.',
        pide: 'El corazón se guarda: el celular se deja y no se consiente un deseo que no respeta a la persona.',
      },
    },
  },
  {
    id: 10,
    romano: 'X',
    titulo: 'No codiciarás los bienes ajenos',
    tabla: 'projimo',
    distractores: [7, 1],
    voces: {
      ninos: {
        escena: 'Diego mira la bicicleta del vecino y se queda con su patinete, sin alargar la mano.',
        pide: 'Lo del vecino se puede mirar sin querer quitárselo.',
      },
      adolescentes: {
        escena: 'Bruno mira el teléfono nuevo de su amigo y sigue con su mochila, sin alargar la mano.',
        pide: 'Ver lo nuevo del otro, sin desear que lo pierda, es vencer la envidia.',
      },
    },
  },
];

export function mandamientoPorId(id: number) {
  return mandamientos.find((item) => item.id === id);
}

export function nombreTabla(tabla: Tabla) {
  return tabla === 'dios' ? 'Amar a Dios' : 'Amar al prójimo';
}

export function nombreGrupo(grupo: GrupoEdad) {
  return grupo === 'ninos' ? 'Niños' : 'Adolescentes';
}
