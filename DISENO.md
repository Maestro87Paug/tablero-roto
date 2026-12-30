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

**Donde las fuentes no coinciden** (hay que comprobarlo jugando): tamaño inicial (5x5 o 4x6), qué dispara el derrumbe, cómo se reciben las piezas iniciales y cuántos combates tiene cada fase.

## 2. Nuestras reglas

Son decisiones de diseño, no una descripción del original. `index.html` manda si algo no coincide.

| Tema | Regla |
|---|---|
| Pantalla | Vertical u horizontal, automática o elegida por el jugador |
| Tablero | Empieza en 5x5 y llega a 6x7 |
| Turno | Mover una pieza o desplegar una de la reserva |
| Victoria | Capturar todas las piezas rivales |
| Derrumbe | Tras 4 turnos sin capturas, una casilla del borde se agrieta y cae al turno siguiente |
| Rival | Muestra con una flecha su próxima jugada |
| Armadura | Aguanta el primer golpe |
| Escuadra | 4 piezas al empezar, ampliable a 6; ejército de hasta 8 |
| Partida | 3 fases de 2 combates y 1 jefe (3 jefes de 4 posibles), 3 corazones |
| Ahorro | +1 moneda por cada 5 guardadas, máximo 5 |

## 3. Tienda

3 gambitos, 1 pieza, 2 casillas, 2 trucos, relanzar (2), sobre misterioso (6, eliges 1 de 3), ampliar escuadra (7 y 11) y tragaperras (3, una tirada por tienda).

## 4. Gambitos (15, máximo 5)

- Comunes: Botín del borde, Peón veterano, Muro, Paracaidista, Cazador, Estreno, Cantera.
- Raros: Alfil torcido, Carga, Tierra quemada, Cimientos, Pértiga.
- Legendarios: Última en pie, Relevo, Trueno.

## 5. Casillas y trucos

- Casillas: Oro, Santuario, Cepo, Bendita.
- Trucos (un uso, no gastan turno, máximo 2): Placa, Pausa, Cemento.

## 6. Jefes

- **La Marea:** cada 3 turnos inunda una fila.
- **El Carcelero:** no puedes desplegar desde la reserva.
- **La Niebla:** uno de cada dos turnos no ves las flechas.
- **El Maldito:** tres casillas que convierten tus piezas en peones.

## 7. Equilibrio

Un bot que mira una jugada por delante, sin usar trucos, casillas ni tragaperras, completa el 73% de las partidas (200 simuladas). Sin probar con personas.

Ideas tomadas de guías no oficiales, que no coinciden entre sí: sobres, tragaperras, casillas, ampliar escuadra, objetos de un uso y jefes que quitan una herramienta.

## Fuentes

- https://store.steampowered.com/app/3509230/Gambonanza/
- https://en.wikipedia.org/wiki/Gambonanza
- https://gambonanzaguide.com/how-to-play/ (guía de aficionados, la más detallada)
- https://www.gamebrief.net/blog/gambonanza-tips-guide
- https://www.gamebrief.net/blog/gambonanza-complete-guide-2026
- https://gamestrategyhub.com/games/gambonanza/boss-tips/
- https://boilingsteam.com/gambonanza-review/
- https://www.gamegrin.com/reviews/gambonanza-review/
