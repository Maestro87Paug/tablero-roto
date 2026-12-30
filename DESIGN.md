# Aspecto de Tablero Roto

Recreativa antigua en pixel art, en vertical u horizontal. Referencia de estilo: Gambonanza. Todos los dibujos son propios y están escritos como mapas de caracteres en `index.html`.

## Color
- Tinta `#160c18` para contornos y sombras.
- Crema `#f8e9bd` para bordes, texto y fichas claras.
- Rosa `#8d4852` para paneles; `#54283a` para zonas hundidas.
- Tablero `#f0d9a8` y `#9d5559`, sin separación entre casillas.
- Verde `#3f8a4f` para avanzar, azul `#465f98` para cambiar y vender, rojo para peligro.
- El fondo cambia de color en cada combate: morado, verde, oliva y azul en el jefe.

## Componentes
- Botones y paneles: borde de 3px, anillo de tinta y sombra sólida debajo; al pulsar se hunden.
- Carril rosa para gambitos, crema para la reserva y crema con borde azul para los trucos; hueco vacío = punto.
- En horizontal, gambitos y reserva son columnas a los lados del tablero. En un móvil sujetado al revés de lo elegido, el juego entero gira 90°.
- Iconos y piezas: sprites con contorno de 1px generados en un canvas, escalados sin suavizado.
- Tipografía Pixelify Sans incluida en el archivo (solo el alfabeto latino), con ligaduras desactivadas.

## Movimiento y espectáculo
- Portada con letras de colores que ondean y piezas saltando.
- Al empezar un combate las casillas caen en cascada y las piezas aterrizan encima; en reposo respiran.
- Capturas: fogonazo, pieza que sale volando, chispas, nombre flotante, sacudida y monedas que vuelan al contador.
- Rótulos que cruzan la pantalla para combate, jefe, turno extra, derrumbe, marea, victoria y derrota.
- Jefes dibujados píxel a píxel detrás del tablero: pulpo (Marea), coloso de hierro (Carcelero), nube (Niebla) y encapuchado con calaveras (Maldito).
- Una rana con gorro rojo lee los mensajes.
- Fondo de manchas que se desplaza, rayos giratorios y motas; el color cambia por fase y por jefe.
- Gambitos y sobres coloreados por rareza: azul común, rosa raro, dorado legendario.

Con `prefers-reduced-motion` se desactivan las animaciones.
