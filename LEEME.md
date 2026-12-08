# Retina explicada 3D

Versión nueva de «Retina explicada» con el ojo en 3D real. La versión anterior (plana) sigue intacta en `..
etina-explicada`.

**Qué cambia respecto a la versión plana**

- El ojo en corte y la escena del gas y la postura se dibujan en 3D (WebGL, trazado de rayos sobre un modelo matemático, sin librerías externas: sigue siendo un único `index.html` que funciona sin conexión).
- Se puede **arrastrar para girar** el ojo; vuelve solo a su sitio a los pocos segundos. Un toque avanza (o retrocede si se toca el tercio izquierdo).
- La cámara se acerca sola a lo que se explica en cada paso (cristalino en la catarata, desgarro en el desprendimiento, etc.).
- El gas obedece a la gravedad: al girar la cabeza del paciente, la burbuja sube de verdad dentro del ojo.
- La resolución del 3D se adapta sola a la potencia del dispositivo.
- Si el dispositivo no tiene WebGL, se muestran las escenas planas de la versión anterior.

- La **mácula** es ahora un bloque de tejido en 3D: el corte de siempre en la cara frontal y, detrás, la superficie de la retina con relieve (la fóvea, el agujero, la membrana, las drusas).
- El **fondo de ojo** se ve como el interior curvo del ojo (un cuenco) con los vasos y las lesiones en relieve.

**Lo que ve el paciente** (en 2D): la rejilla de visión, que además aparece en una tarjeta «Así lo ve usted» junto al corte de la mácula y cambia con cada lesión, y el simulador de lentes, que ahora es una sola escena al volante (carretera y cartel de lejos, salpicadero y navegador a distancia intermedia, móvil de cerca) con versión nocturna y halos.

**Acabado del ojo**: iris con más detalle, músculos rectos (superior, inferior y lateral, esquemáticos) y la banda del cerclaje visible también por delante del corte, en transparencia. Los músculos se ocultan durante la crioterapia.

Los textos y las cifras son los mismos de la versión plana. Lo que sigue es el manual común.

---

# Retina explicada

Explicaciones animadas para la consulta: 17 temas (incluidos cirugía de catarata, simulador de lentes, vitrectomías y cerclaje), cada uno en 5 a 10 pasos con un título y una frase. No guarda ni envía ningún dato.

## En el ordenador

Doble clic en `index.html`. No necesita conexión ni instalar nada.

- Avanzar: botón **Siguiente**, flecha derecha, espacio, o clic en el dibujo.
- Retroceder: **Atrás**, flecha izquierda, o clic en el tercio izquierdo del dibujo. Los puntos de abajo saltan directamente a un paso (útil para comparar lentes).
- `R` repite la animación del paso, `F` pantalla completa, `Esc` vuelve a los temas.

## En el iPhone y la tablet

Hace falta que la carpeta esté publicada en una dirección web (https). Una vez publicada:

1. Abrir la dirección en Safari (iPhone, iPad) o Chrome (Android).
2. Compartir → **Añadir a pantalla de inicio**.
3. A partir de ahí se abre como una app, a pantalla completa y sin conexión.

Se avanza tocando el dibujo o deslizando el dedo.

## Publicarla (GitHub Pages, gratis)

1. En github.com, crear un repositorio público, por ejemplo `retina-explicada`.
2. **Add file → Upload files** y subir estos seis archivos: `index.html`, `manifest.webmanifest`, `sw.js`, `icono-180.png`, `icono-192.png`, `icono-512.png`.
3. **Settings → Pages → Branch: main / (root) → Save**.
4. En uno o dos minutos estará en `https://USUARIO.github.io/retina-explicada/`.

## Cambiar los textos

Todos los textos están en `index.html`, en la lista `TEMAS` (buscar `const TEMAS`): `t` es el título del paso y `s` la frase. Después de cambiar algo en una versión ya publicada, subir el número de `VERSION` en `sw.js` (por ejemplo `retina-v2`) para que los dispositivos se actualicen.

## De dónde salen los datos del simulador de lentes

El grado de desenfoque de cada escena se calcula a partir de la agudeza visual (logMAR, un ojo, corregido de lejos) a 0 D, -1,5 D (66 cm) y -2,5 D (40 cm):

| Lente | Lejos | Intermedia | Cerca | Fuente |
|---|---|---|---|---|
| Monofocal | -0,03 | 0,31 | 0,60 | Srinivasan 2025, metaanálisis de curvas de desenfoque, doi:10.1136/bmjophth-2024-002025 |
| Monofocal plus | -0,04 | 0,26 | 0,55 | Ídem |
| EDOF | 0,00 | 0,14 | 0,36 | Ídem |
| Trifocal | 0,01 | 0,14 | 0,14 | Kılınç 2025, serie prospectiva de 202 ojos con una sola lente, doi:10.1177/11206721251338516 |

Etiquetas: «Nítido sin gafas» hasta 0,2 logMAR, «Algo borroso» hasta 0,3 y «Mejor con gafas» por encima. Los halos son una ilustración: no hay una medida publicada que se pueda trasladar al dibujo.
