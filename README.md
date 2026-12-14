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

