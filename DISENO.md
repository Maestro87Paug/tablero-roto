# Tablero Roto (nombre provisional)

Roguelike de ajedrez para móvil, inspirado en las mecánicas de Gambonanza. Nombre, arte, jefes, gambitos y niveles propios.

## 1. La referencia: Gambonanza

Roguelike de ajedrez por turnos de Blukulélé (2026). Recogido de Wikipedia, Steam, reseñas y guías de aficionados; no lo he jugado.

- Tablero pequeño que crece al vencer jefes y que se desmorona.
- Se gana capturando **todas** las piezas rivales. El rey es una pieza más y no hay jaque.
- Reserva de piezas fuera del tablero.
- Hasta 5 gambitos activos (mejoras pasivas), con tres rarezas.
- Casillas especiales, tienda entre combates con relanzamiento, interés por ahorrar y minijuegos de azar.
- Partida por fases, con un jefe al final de cada una.

**Lo que se le critica:** IA rival débil, mucho azar en piezas y ofertas, gambitos poco combinables, repetición de posiciones iniciales y animaciones lentas.

**Donde las fuentes no coinciden:** qué dispara el derrumbe, cuántos combates tiene cada fase, qué quita exactamente cada rango y si el interés existe. Lo que falta en ellas lo hemos decidido nosotros.

## 2. Nuestras reglas

Son decisiones de diseño, no una descripción del original. `index.html` manda si algo no coincide.

| Tema | Regla |
|---|---|
| Pantalla | Vertical u horizontal, automática o elegida por el jugador |
| Tablero | Empieza en 5x5 y llega a 7x7 |
| Escuadra inicial | Un peón y tres piezas de la ruleta, con una repetición |
| Turno | Mover una pieza o desplegar una de la reserva |
| Victoria | Capturar todas las piezas rivales |
| Coronación | El peón que llega al final elige: dama, torre, alfil o caballo. El rival corona siempre dama |
| Pérdidas | Las piezas capturadas en un combate ganado se pierden para toda la partida. Si se pierde un corazón, se repite con el ejército entero. Nunca se baja de 3 piezas: se alistan peones |
| Derrumbe | Tras 4 turnos sin capturas, una casilla del borde se agrieta y cae al turno siguiente |
| Rival | Muestra con flechas sus próximas jugadas (de 1 a 3) |
| Armadura | Aguanta el primer golpe |
| Pieza de oro | Un rival en uno de cada tres combates; capturarla da +4 |
| Fantasma | Copia que desaparece al acabar el combate y no cuenta como pérdida |
| Escuadra | 4 piezas al empezar, ampliable a 7; ejército de hasta 8 |
| Partida | 5 fases de 2 combates y 1 jefe, 3 corazones |
| Ahorro | +1 moneda por cada 5 guardadas, máximo 5 |

## 3. Rangos

Cada uno se abre completando una partida en el anterior y mantiene sus reglas.

1. **Peón:** reglas normales, con cementerio.
2. **Torre:** tienda un 20% más cara y esperar cuesta 1 moneda.
3. **Caballo:** se pierde el primer turno de cada combate, no se venden damas y cierra el cementerio.
4. **Alfil:** el derrumbe agrieta dos casillas y el interés es la mitad.
5. **Dama:** un rival más en cada combate.
6. **Rey:** 2 corazones y un sexto jefe, El Gran Roto, con las reglas de otros dos.

## 4. Tienda

3 gambitos, 2 piezas, 1 casilla, 2 trucos, relanzar (2), sobre de gambitos, piezas o casillas (6, eliges 1 de 3), ampliar escuadra (7, 11 y 15), tragaperras (3, una tirada por tienda) y cementerio con las 5 últimas pérdidas: cada recuperación encarece las siguientes. Se pueden vender piezas y gambitos.

## 5. Gambitos (66, máximo 5)

- **Comunes:** Botín del borde, Peón veterano, Muro, Paracaidista, Cazador, Estreno, Cantera, Alarde, Refuerzos, Vigía, Diezmo, Orgullo herido, Herradura, Regateo, Tratante, Hucha, Traspié, Trampero, Cosecha, Familia real, Reservistas, Camada, Chatarra, Buscador de oro, Siesta, Banquero, Entre sombras.
- **Raros:** Alfil torcido, Carga, Tierra quemada, Cimientos, Pértiga, Horquilla, Salto de rana, Guardia real, Emboscada, Asedio, Semillero, Médium, Venganza, Baluarte, Herrero, Campo de cepos, Capilla, Chivo expiatorio, Herencia, Relincho, Trofeo, Tregua, Jaque mate.
- **Legendarios:** Última en pie, Relevo, Trueno, Corcel real, Peón jinete, Anarquía, Corona eterna, Reloj de arena, Paciencia, Dados trucados, Sumo alfil, Matagigantes, Cabalgata final, Mellizos, Segundo aliento, Contactos.

## 6. Casillas y trucos

- Casillas: Oro, Santuario, Cepo, Bendita, Espejo.
- Trucos (un uso, no gastan turno, máximo 2): Placa, Pausa, Cemento.

## 7. Jefes

- **La Marea:** cada 3 turnos inunda una fila.
- **El Carcelero:** no puedes desplegar desde la reserva.
- **La Niebla:** uno de cada dos turnos no ves las flechas.
- **El Maldito:** tres casillas que convierten tus piezas en peones.
- **La Urraca:** cada captura suya te roba también una pieza de la reserva.
- **El Telón:** no ves sus piezas mientras colocas las tuyas.
- **La Medusa:** cada turno petrifica a dos de sus piezas, que no se pueden capturar.
- **El Trilero:** baraja tus piezas al empezar.
- **El Relojero:** si te captura, pierdes el turno siguiente (nunca dos seguidos).
- **El Damero:** si capturas en una casilla oscura, se agrieta.

## 8. Fuera de la partida

Colección (gambitos, objetos y jefes), 19 logros y 8 tableros de colores. Música por escena, con su propio botón aparte del de efectos, y ritmo rápido en el menú.

**Tutorial.** Seis lecciones sobre el tablero real: capturar, flechas, acero, reserva, derrumbe y coronar. Se ofrece antes de la primera partida y se repite desde la portada o la ayuda. Usa una partida aparte que nunca se guarda.

## 9. Lo que el original tiene y aquí no

Unos 135 gambitos más, varios modificadores de rango (cerrojos, promociones de pago, gambitos que caducan) y el modo de rival mejorado.

## 10. Equilibrio

Un bot que mira una jugada por delante, sin usar trucos, casillas, sobres ni tragaperras, completa entre el 50% y el 70% de las partidas en el rango Peón (dos tandas de 21) y cerca de una de cada diez en el rango Rey (18 simuladas). Los combates duran entre 4 y 30 turnos de media. Sin probar con personas.

La cifra anterior de 25 a 43 turnos por combate era un error del simulador, que no valoraba romper armaduras.

## Fuentes

- https://store.steampowered.com/app/3509230/Gambonanza/
- https://en.wikipedia.org/wiki/Gambonanza
- https://gambonanzaguide.com/how-to-play/ (guía de aficionados, la más detallada)
- https://gambonanzaguide.com/bosses/, /gambits/, /strain-system-guide/, /graveyard-system-guide/ y /collection-unlock-guide/
- https://game.wiki/gambonanza/gambits, /tiles y /strains
- https://www.gamebrief.net/blog/gambonanza-tips-guide
- https://www.gamebrief.net/blog/gambonanza-complete-guide-2026
- https://gamestrategyhub.com/games/gambonanza/boss-tips/
- https://boilingsteam.com/gambonanza-review/
- https://www.gamegrin.com/reviews/gambonanza-review/
