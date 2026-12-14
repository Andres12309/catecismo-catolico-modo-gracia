import type { ImageSource } from 'expo-image';

import type { GrupoEdad } from '@/data/mandamientos';

export const imagenMandamiento: Record<GrupoEdad, Record<number, ImageSource>> = {
  ninos: {
    1: require('../../assets/mandamientos/ninos/01-amar-a-dios.jpg'),
    2: require('../../assets/mandamientos/ninos/02-nombre-de-dios.jpg'),
    3: require('../../assets/mandamientos/ninos/03-el-domingo.jpg'),
    4: require('../../assets/mandamientos/ninos/04-padre-y-madre.jpg'),
    5: require('../../assets/mandamientos/ninos/05-no-hacer-dano.jpg'),
    6: require('../../assets/mandamientos/ninos/06-cuidar-el-cuerpo.jpg'),
    7: require('../../assets/mandamientos/ninos/07-devolver-lo-ajeno.jpg'),
    8: require('../../assets/mandamientos/ninos/08-decir-la-verdad.jpg'),
    9: require('../../assets/mandamientos/ninos/09-cuidar-el-corazon.jpg'),
    10: require('../../assets/mandamientos/ninos/10-no-envidiar.jpg'),
  },
  adolescentes: {
    1: require('../../assets/mandamientos/adolescentes/01-dios-primero.jpg'),
    2: require('../../assets/mandamientos/adolescentes/02-nombre-de-dios.jpg'),
    3: require('../../assets/mandamientos/adolescentes/03-el-domingo.jpg'),
    4: require('../../assets/mandamientos/adolescentes/04-padre-y-madre.jpg'),
    5: require('../../assets/mandamientos/adolescentes/05-no-humillar.jpg'),
    6: require('../../assets/mandamientos/adolescentes/06-cuidar-el-cuerpo.jpg'),
    7: require('../../assets/mandamientos/adolescentes/07-devolver-lo-ajeno.jpg'),
    8: require('../../assets/mandamientos/adolescentes/08-decir-la-verdad.jpg'),
    9: require('../../assets/mandamientos/adolescentes/09-cuidar-el-corazon.jpg'),
    10: require('../../assets/mandamientos/adolescentes/10-no-envidiar.jpg'),
  },
};
