<p align="center">
  <img src="assets/images/icon.png" width="96" alt="Icono de Modo Gracia" />
</p>

<h1 align="center">Modo Gracia</h1>

<p align="center">
  Compañero de catequesis para la parroquia.<br />
  Seis niveles, de la iniciación a la Confirmación, y juegos listos para la sala.
</p>

<p align="center">
  <img src="assets/mandamientos/ninos/01-amar-a-dios.jpg" width="18%" alt="Amar a Dios: el niño deja el balón y el trofeo y mira la cruz" />
  <img src="assets/mandamientos/ninos/03-el-domingo.jpg" width="18%" alt="El domingo: la familia camina hacia la iglesia" />
  <img src="assets/mandamientos/ninos/05-no-hacer-dano.jpg" width="18%" alt="No hacer daño: los niños abren los brazos para que otro se sume" />
  <img src="assets/mandamientos/ninos/08-decir-la-verdad.jpg" width="18%" alt="Decir la verdad: el niño cuenta a su papá lo del vaso roto" />
  <img src="assets/moises/el-mana.jpg" width="18%" alt="El maná: pan del cielo en el desierto" />
</p>

Modo Gracia arma la sesión en el teléfono: el catequista elige nivel, bloques y modo de juego, o entra directo a un tema ya preparado. El lenguaje es el de la Iglesia. Cada frase enseña una cosa, y la imagen se ve entera.

Identificadores del proyecto: paquete `com.tecnosolutions.modogracia`, esquema `modogracia`, versión `1.0.0`.

## Para qué sirve en la sala

- Recorrer el camino de la iniciación cristiana sin preparar materiales sueltos.
- Jugar en equipo (de 1 a 4) con marcador, podio, vibración y un sonido breve en el acierto.
- Proyectar o pasar el teléfono: las pantallas de juego ocupan la vista y no se desplazan.
- Guardar videos de la parroquia en el propio aparato y verlos sin internet.
- Recibir correcciones de texto e imágenes por actualización, sin generar otro APK.

## Mapa de la app

Cinco pestañas. El resto son pantallas que se abren encima.

```mermaid
flowchart TD
  subgraph pestanas [Pestañas]
    Inicio
    Niveles
    Juegos
    Temas
    Ajustes
  end
  Inicio --> Nivel["Nivel: bloques y modo"]
  Niveles --> Nivel
  Nivel --> Partida["Partida: memoria, orden, mostrar, cuál o crucigrama"]
  Juegos --> Mandamientos["Diez mandamientos"]
  Juegos --> Moises["Historia de Moisés"]
  Temas --> Galeria["Galería de escenas"]
  Ajustes --> Video["Reproductor local"]
```

| Pestaña | Qué hace |
| --- | --- |
| Inicio | «Arma el juego». El tablero de los seis niveles, para entrar directo. |
| Niveles | El mismo camino, presentado como recorrido: del primer anuncio a la Confirmación. |
| Juegos | Temas ya armados. Cada tarjeta es un tema; los botones son sus variantes. |
| Temas | Galería de las escenas con dibujo, filtrable por nivel. Tres columnas. |
| Ajustes | Versión, canal, runtime, búsqueda de actualización y videos del teléfono. |

La app gira. En horizontal el tablero y los juegos se reacomodan; en los juegos listos la imagen y las opciones comparten la pantalla sin scroll.

## Los seis niveles

Cada nivel agrupa bloques. Cada bloque agrupa escenas. Hay **215 escenas** y **43 bloques**. La prioridad (`Primero`, `Seguir`, `Más`) decide qué entra primero cuando el modo tiene cupo.

| | Nivel | Para quién | Idea |
| --- | --- | --- | --- |
| 1 | Iniciación cristiana | Niños que empiezan, con su familia | Dios, Jesús, María, el bautismo, el mundo, la oración y la parroquia. |
| 2 | Reconciliación | Primera confesión | Trinidad, creación, imagen de Dios, pecado original, Abraham, José y la liberación. |
| 3 | Eucaristía | Primera Comunión | Del domingo al envío: Palabra, altar, entrega, comunión. |
| 4 | Año bíblico | Después de la primera Comunión | De la creación al Nuevo Testamento, en orden. |
| 5 | Promesas bautismales | Antes de la Confirmación | El Credo, dicho con la Iglesia. |
| 6 | Confirmación | Adolescentes que completan la iniciación | El Espíritu, el obispo, la Biblia, lo que la Iglesia pide y la misión. |

<p align="center">
  <img src="assets/temas/cruz.jpg" width="16%" alt="La cruz" />
  <img src="assets/temas/maria.jpg" width="16%" alt="María" />
  <img src="assets/temas/agua.jpg" width="16%" alt="El bautismo" />
  <img src="assets/temas/pan.jpg" width="16%" alt="El pan" />
  <img src="assets/temas/paloma.jpg" width="16%" alt="El Espíritu" />
  <img src="assets/temas/iglesia.jpg" width="16%" alt="La Iglesia" />
</p>

### Cómo se arma una partida

1. Se entra a un nivel desde Inicio o Niveles.
2. Se eligen los equipos (1 a 4: Azul, Verde, Rojo, Oro).
3. Se elige el modo.
4. Se marcan bloques. El crucigrama no usa bloques: ya viene armado.
5. El botón inferior cuenta las escenas que entran y arranca la partida.

La partida se abre en `/partida` con el nivel, el modo, los temas y los equipos en la ruta.

| Modo | Mínimo | Cupo | Qué ocurre |
| --- | --- | --- | --- |
| Memoria | 2 | 8 | Parejas de la misma escena. En Reconciliación el cupo sube a 18. |
| Ordenar | 3 | 6 | Poner las escenas en el orden del relato. En Reconciliación las preguntas salen de `src/data/biblia-catolica.json`: cada una nombra la historia y, al acertar, explica el paso. |
| Mostrar | 1 | 16 | Pasar la imagen y la frase, para contar. En Reconciliación, 18. |
| ¿Cuál? | 1 | 10 | Elegir la imagen que corresponde a la frase. En Reconciliación, 12. |
| Cruces | — | 1 | Crucigrama fijo del nivel. |

Solo entran escenas que tienen dibujo. Si un bloque mezcla frases con imagen y frases sin imagen, la partida se queda con las primeras.

### Crucigramas

Siete cruces, uno o dos por nivel. Las pistas usan el vocabulario de ese tramo, no una definición de diccionario.

| Nivel | Cruce |
| --- | --- |
| Iniciación | Los primeros nombres |
| Reconciliación | Quién es Dios · La historia de la salvación |
| Eucaristía | La Misa |
| Año bíblico | La Escritura |
| Promesas | El Credo |
| Confirmación | Confirmados |

## Juegos listos

La pestaña Juegos no parte por edades ni por niveles. Lista temas. El grupo de edad, cuando hace falta, se pregunta dentro del juego.

### Los diez mandamientos

Dos variantes. Al entrar se elige **Niños** o **Adolescentes**. Las fórmulas son las de la catequesis: I–III miran a Dios, IV–X al prójimo. Los mandamientos 6 y 9 se dicen con pudor (actos y pensamientos), sin detalle gráfico.

| Variante | Jugada |
| --- | --- |
| La escena | Una pintura y tres frases. Hay que nombrar el mandamiento. |
| La imagen | El título del mandamiento y tres pinturas. Hay que elegir la que corresponde. |

Si se falla, la escena nombra la tabla (Dios o prójimo) y la imagen muestra el texto de la escena. Al acertar, la misma pintura se queda y aparece lo que esa escena enseña. Diez piedras marcan el avance. Al cierre, el puntaje individual o el podio.

<p align="center">
  <img src="assets/mandamientos/ninos/01-amar-a-dios.jpg" width="18%" alt="I. Amar a Dios" />
  <img src="assets/mandamientos/ninos/02-nombre-de-dios.jpg" width="18%" alt="II. El nombre de Dios" />
  <img src="assets/mandamientos/ninos/03-el-domingo.jpg" width="18%" alt="III. El domingo" />
  <img src="assets/mandamientos/ninos/04-padre-y-madre.jpg" width="18%" alt="IV. Padre y madre" />
  <img src="assets/mandamientos/ninos/05-no-hacer-dano.jpg" width="18%" alt="V. No hacer daño" />
</p>
<p align="center">
  <img src="assets/mandamientos/ninos/06-cuidar-el-cuerpo.jpg" width="18%" alt="VI. Cuidar el cuerpo" />
  <img src="assets/mandamientos/ninos/07-devolver-lo-ajeno.jpg" width="18%" alt="VII. Devolver lo ajeno" />
  <img src="assets/mandamientos/ninos/08-decir-la-verdad.jpg" width="18%" alt="VIII. Decir la verdad" />
  <img src="assets/mandamientos/ninos/09-cuidar-el-corazon.jpg" width="18%" alt="IX. Cuidar el corazón" />
  <img src="assets/mandamientos/ninos/10-no-envidiar.jpg" width="18%" alt="X. No envidiar" />
</p>

Las de niños son de cuento: una acción, formas grandes, se leen de un vistazo. Las de adolescentes viven en `assets/mandamientos/adolescentes/` y cuentan la misma ley en situaciones de esa edad (el celular, el grupo, la Misa del domingo).

### La historia de Moisés

Un tema, seis etapas, tres variantes. No se divide por edad: las imágenes ya cuentan el relato.

| Etapa | Qué enseña |
| --- | --- |
| La cesta | Dios guarda al niño en el río. |
| La zarza | Arde y no se consume. Tierra santa, sandalias, envío al faraón. |
| La Pascua | La noche de la liberación: el cordero y el pan sin levadura. |
| El mar | El pueblo cruza en seco. |
| El maná | Pan del cielo, no pan comprado. |
| El Sinaí | La alianza y las dos tablas. |

| Variante | Jugada |
| --- | --- |
| Memoria | Doce cartas, dos de cada etapa. Al unir una pareja se enciende la piedra y se dice la frase. |
| Preguntas | Dieciocho preguntas, tres por etapa: dos de opción y una de verdadero o falso. |
| Adivinanzas | Doce pistas, dos por etapa, sin imagen. La respuesta abre el porqué. |

<p align="center">
  <img src="assets/temas/r36.jpg" width="15%" alt="La cesta en el río" />
  <img src="assets/temas/r37.jpg" width="15%" alt="La zarza ardiente" />
  <img src="assets/temas/pascua.jpg" width="15%" alt="La Pascua" />
  <img src="assets/temas/r41.jpg" width="15%" alt="El paso del mar" />
  <img src="assets/moises/el-mana.jpg" width="15%" alt="El maná" />
  <img src="assets/temas/r42.jpg" width="15%" alt="El Sinaí y las tablas" />
</p>

## Ajustes, actualizaciones y videos

Ajustes muestra versión, número de compilación, canal, runtime y el identificador corto de la actualización que está corriendo.

**Buscar actualización** consulta EAS Update. Si hay un paquete nuevo de JavaScript y recursos para ese runtime, lo descarga y reinicia. En el cliente de desarrollo el botón explica que ahí no se descargan: el APK del canal preview sí puede.

**Cargar video** abre el selector del teléfono, copia el archivo al almacenamiento de la app y anota título y ruta en SQLite (`modo-gracia.db`, tablas `ajustes` y `videos`). La reproducción usa `expo-video` con la imagen completa (`contain`). Se puede quitar un video desde la misma lista.

La base no se abre al arrancar. Si el binario todavía no trae `expo-sqlite`, la pantalla lo dice y el resto de la app sigue.

## Cómo está armado el código

Expo SDK 58, React Native 0.88, React 19, Expo Router y el compilador de React. Las carpetas `ios/` y `android/` no se editan: las genera el build (generación nativa continua). El comportamiento nativo vive en `app.json` y en los plugins.

```
src/app/                  pantallas. Cada archivo es una ruta.
  (tabs)/                 Inicio, Niveles, Juegos, Temas, Ajustes
  nivel/[id].tsx          armar la partida de un nivel
  partida.tsx             memoria, orden, mostrar, cuál, crucigrama
  juego/mandamientos.tsx  puente hacia el juego de los mandamientos
  juego/moises.tsx        puente hacia el juego de Moisés
  video/[id].tsx          reproductor de un video local
src/components/catequesis UI, tablero, juegos, marcador
src/data/                 niveles, escenas, crucigramas, mandamientos, Moisés
src/lib/                  SQLite, videos, actualizaciones, sonido y vibración
src/constants/palette.ts  colores
assets/temas/             escenas del camino
assets/mandamientos/      niños y adolescentes, separadas
assets/moises/            lo que no estaba ya en temas
assets/sonidos/           acierto, error, fiesta, toque
```

El alias `@/` apunta a `src/`. Las rutas se importan con `expo-router` (`Link`, `router`, `useLocalSearchParams`).

Los módulos nativos que pueden faltar en un cliente viejo (`expo-sqlite`, `expo-updates`, `expo-video`, `expo-haptics`, `expo-audio`) se cargan dentro de `try/catch`. Un `require` suelto en la raíz tumbaría ese cliente.

### Dónde vive cada contenido

| Quiero cambiar… | Archivo |
| --- | --- |
| Una frase o el orden de una escena | `src/data/mapa.ts` |
| Qué dibujo usa esa escena | el campo `imagen` en `mapa.ts` y el `require` en `src/data/imagenes.ts` |
| Un modo, su mínimo o su cupo | `src/data/temas.ts` |
| Un crucigrama | `src/data/crucigramas.ts` |
| La frase de un mandamiento | `src/data/mandamientos.ts` (`voces.ninos` o `voces.adolescentes`) |
| La pintura de un mandamiento | el JPG del mismo nombre en `assets/mandamientos/…`. El `require` ya es literal. |
| Una etapa, pregunta o adivinanza de Moisés | `src/data/moises.ts` |
| Un tema de la pestaña Juegos | `src/data/juegos-listos.ts` |
| Un color | `src/constants/palette.ts` |

Los `require` de imágenes tienen que ser literales. Un camino armado con variables no lo resuelve el empaquetador.

### Paleta

| Token | Hex | Uso |
| --- | --- | --- |
| ink | `#1C2434` | Texto principal |
| navy | `#243352` | Barras, hero, splash |
| gold | `#8C6A2F` | Acento |
| goldSoft | `#E7D3A1` | Indicador de pestaña, kicker |
| cream | `#F6F0E6` | Fondo |
| paper | `#FFFBF5` | Tarjetas |
| terracotta | `#B85C38` | Confirmación |
| green | `#2F6F5E` | Reconciliación |
| blue | `#3D6B8C` | Iniciación |
| muted | `#6E6256` | Texto secundario |

### Convenciones de contenido

- Una frase corta y original. No es un pie de foto ni una copia del catecismo.
- La imagen enseña la fe y se muestra entera cuando hay que verla toda (`contentFit="contain"`). En la memoria, donde las dos copias son la misma, puede recortarse.
- El nombre del archivo dice lo que la imagen representa, y las de un grupo viven en su carpeta.
- Los juegos listos no usan `ScrollView`. Llenan la pantalla con flex. La pantalla general (`Screen`) sí desplaza, porque es una lista.

## Pila

| | |
| --- | --- |
| Expo | 58 |
| React Native | 0.88 |
| React | 19 |
| Navegación | Expo Router, pestañas nativas |
| Imágenes | expo-image |
| Animación | react-native-reanimated 4 |
| Datos locales | expo-sqlite |
| Video | expo-video y expo-document-picker |
| Sonido y vibración | expo-audio y expo-haptics |
| Actualizaciones | expo-updates, runtime por `appVersion` |
| Builds | EAS Build y EAS Update |

El gestor es npm. Para dependencias de Expo se usa `npx expo install`, que fija la versión compatible con el SDK. No se usa `npm install` suelto para paquetes de Expo.

## Empezar

```bash
npm install
npx expo start --dev-client
```

El script `npm start` ya lanza el cliente de desarrollo. Hace falta un development build instalado: Expo Go no trae SQLite, video ni el resto de módulos nativos de este proyecto.

Comprobaciones antes de dar una tarea por cerrada:

```bash
npx expo lint
npx tsc --noEmit
npx expo-doctor
```

Si las versiones nativas se desalinean: `npx expo install --fix`.

| Script | Qué hace |
| --- | --- |
| `npm start` | Metro con cliente de desarrollo |
| `npm run android` / `ios` | Compilación local |
| `npm run web` | Expo web |
| `npm run prebuild` | Genera `ios/` y `android/` |
| `npm run lint` | ESLint con la config de Expo |
| `npm run build:dev:android` | APK de desarrollo |
| `npm run build:preview:android` | APK interno del canal preview |
| `npm run build:prod:android` | Build de producción |

## Builds y actualizaciones

Tres perfiles en `eas.json`. El CLI se invoca con `npx eas-cli`.

| Perfil | Qué instala | Canal | Cuándo usarlo |
| --- | --- | --- | --- |
| `development` | APK con cliente de desarrollo | — | Programar contra Metro. Las actualizaciones OTA no se aplican. |
| `preview` | APK interno, sin cliente de desarrollo | `preview` | Probar en el teléfono lo que verá la catequesis, y recibir updates. |
| `production` | Tienda. `autoIncrement` activo | `production` | Publicar. |

Android, en desarrollo y en preview, sale como APK interno. El runtime sigue la versión de `app.json` (`1.0.0`): un update solo entra en un binario con ese mismo runtime. Subir la versión de la app exige un build nuevo.

Publicar JavaScript y recursos al canal preview, sin otro APK:

```bash
npx eas-cli update --channel preview --platform android --environment preview --message "Qué cambió" --non-interactive
```

En el teléfono con el APK preview: Ajustes → Buscar actualización.

Un cambio de módulo nativo (un plugin nuevo, una librería con código nativo) no viaja por update. Hay que generar otro build. Texto, lógica JS e imágenes sí viajan.

Proyecto en EAS: [modo-gracia](https://expo.dev/accounts/andresdev1868/projects/modo-gracia).

## Sumar contenido

**Una escena del camino.** En `mapa.ts`, una línea `t(...)` dentro del bloque que le toca, con prioridad 1, 2 o 3. Si lleva dibujo, el id de imagen tiene que existir en `imagenes.ts` y el JPG en `assets/temas/`. La galería de Temas la muestra sola.

**Una pintura de mandamiento.** Se reemplaza el JPG conservando el nombre (`01-amar-a-dios.jpg`, etc.). La frase de `mandamientos.ts` tiene que contar lo mismo que se ve. Niños y adolescentes no comparten archivo.

**Una etapa de Moisés.** Se agrega la etapa en `etapasMoises`, tres preguntas en `preguntasMoises` y dos adivinanzas en `adivinanzasMoises`. El memorama arma las parejas a partir de las etapas: no hace falta otra lista.

**Otro tema en Juegos.** Una entrada en `temasJuego` con ruta, marcas y variantes, más la pantalla en `src/app/juego/` y el componente en `src/components/catequesis/`. La tarjeta de la pestaña sale sola de ese arreglo. El juego nuevo llena la pantalla: no se envuelve en `Screen` si `Screen` desplaza.

**Un video de catequesis.** No hace falta tocarlo en el repo. En el APK, Ajustes → Cargar video.

## Qué queda fuera de este repositorio

Las carpetas nativas generadas, el keystore (lo guarda EAS) y los videos que cada teléfono carga en local. El canal preview y el de producción son distintos: publicar en uno no mueve el otro.
