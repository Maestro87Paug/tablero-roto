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

### Retos

Reglas opcionales que se eligen antes de cada partida, desde la pantalla de rangos (aparece a partir de la segunda partida). Se pueden juntar varias.

- **Rival:** Rival listo (prevé la mejor respuesta del jugador), Ejército de damas, Mutantes.
- **Gambitos:** Tres cerrojos, Gambitos caducos.
- **Coronación:** Coronación de pago, Coronación al azar.
- **Escuadra:** Escuadra corta, Barracón pequeño, Última fila, Aterrizaje pesado, Sin héroes.
- **Casillas:** Casillas gastadas.

## 4. Tienda

3 gambitos, 2 piezas, 1 casilla, 2 trucos, relanzar (2), sobre de gambitos, piezas o casillas (6, eliges 1 de 3), ampliar escuadra (7, 11 y 15), tragaperras (3, una tirada por tienda) y cementerio con las 5 últimas pérdidas: cada recuperación encarece las siguientes. Se pueden vender piezas y gambitos.

## 5. Gambitos (204, máximo 5)

- **Comunes:** Botín del borde, Peón veterano, Muro, Paracaidista, Cazador, Estreno, Cantera, Alarde, Refuerzos, Vigía, Diezmo, Orgullo herido, Herradura, Regateo, Tratante, Hucha, Traspié, Trampero, Cosecha, Familia real, Reservistas, Camada, Chatarra, Buscador de oro, Siesta, Banquero, Entre sombras, Pincel mágico, Hacha de guerra, Criatura del pozo, Colmillo, Chalán, Escudero, Ardilla, Inversor, Sepulturero, Eclipse, Amanecer, Superviviente, Bala rápida, Farol de almas, Luna cazadora, Vela, Enigma, Templario, Caballo de guerra, Escudo familiar, Escudo viejo, Coraza de héroe, Caballero oscuro, Primer paso, Colgante, Sacerdote, Oruga, Cabriola, Cetro, Búnker, Gallina, Látigo, Fiebre del oro, Vicio, Liquidación, Semilla rara, Dilema, Copión, Efecto dominó, Máscara de mercader, Mazmorra, Bola de demolición, Tiovivo, Máscara de la peste, Empujón, Espartano, Carta de la abuela, Llave de la vida, Torbellino, Rey Midas, Rueda de la fortuna, Geoda, Batea, Trébol dorado, Caballo sabio.
- **Raros:** Alfil torcido, Carga, Tierra quemada, Cimientos, Pértiga, Horquilla, Salto de rana, Guardia real, Emboscada, Asedio, Semillero, Médium, Venganza, Baluarte, Herrero, Campo de cepos, Capilla, Chivo expiatorio, Herencia, Relincho, Trofeo, Tregua, Jaque mate, Gorro de recluta, Huevo de dragón, Piedra filosofal, Fanfarria, Trono, Capa de héroe, Paso espectral, Calma total, Mirada de piedra, Abrojos, Paje, Banco de oro, Mimo, Potro azabache, Guardia de honor, Soborno, Dama oculta, Diosa, Pegaso, Bufón, Reina del invierno, Novia fantasma, Violeta, Exorcista, Narciso, Druida, Espía, Vaquero, Trampa doble, Cebo, Hada, Sol naciente, Brujo, Yin y yang, Alquimista, Estrella fugaz, Aterrizaje heroico, Estandarte, Halcón, Yelmo de invierno, Chambelán, Flor de lis, Dinastía, Trueque, Balanza, Ermitaño, Temple, Plegaria, Sacrificio, Salvavidas, Gula, Farero, Mosquetero, Caldero, Impuesto real, Bruja negra, Reliquia, Grito, Piedra del alma, Última palabra.
- **Legendarios:** Última en pie, Relevo, Trueno, Corcel real, Peón jinete, Anarquía, Corona eterna, Reloj de arena, Paciencia, Dados trucados, Sumo alfil, Matagigantes, Cabalgata final, Mellizos, Segundo aliento, Contactos, Lavanda, Crisálida, Enroque, Espada en la piedra, Princesa, Demonio, Peón torreón, Liche, Salón de los caídos, Nigromante, Se busca, Serafín, Condecoración, Evolución, Valquiria, Moneda de la suerte, Inventor, Regalo de la abuela, Rey Once, Emperador, Corona blanca, Trofeo de caza, Fuego fatuo.

El efecto exacto de cada uno está en `GAMBITS` y en la colección del juego. Los que reaccionan a algo (capturar, desplegar, coronar, esperar, atrapar, bendecir, bañar en oro, derrumbe...) están en `POWERS`: una función por suceso. Su azar sale de una semilla guardada en el combate, así que cerrar y volver a abrir no cambia la suerte.

En mitad del combate se puede vender un gambito: se toca para leerlo y sale el botón de venta. No gasta turno.

## 6. Casillas y trucos

- Casillas: Oro, Santuario, Cepo, Bendita, Espejo, Baño de oro.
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

Colección (gambitos, objetos y jefes), 23 logros y 21 tableros de colores, uno de ellos con los colores que elija el jugador. Completar una partida con un gambito le da una medalla del rango jugado. Música por escena, con su propio botón aparte del de efectos, y ritmo rápido en el menú.

**Tutorial.** Seis lecciones sobre el tablero real: capturar, flechas, acero, reserva, derrumbe y coronar. Se ofrece antes de la primera partida y se repite desde la portada o la ayuda. Usa una partida aparte que nunca se guarda.

## 9. Lo que el original tiene y aquí no

Varios modificadores (reserva limitada, menos interés aparte de los rangos).

**Lo que es nuestro y no del original:** la rana que lee los mensajes, sus avisos cuando te equivocas en el tutorial y las flechas con la jugada del rival. Ninguna fuente consultada menciona un personaje que hable ni avisos por errores; del tutorial original solo consta que existe, que enseña combinaciones de gambitos y que se puede saltar.

## 10. Equilibrio

Un bot que mira una jugada por delante, sin usar trucos, casillas, sobres ni tragaperras, completa cerca de la mitad de las partidas en el rango Peón (34 de 72 con los 204 gambitos; 37 de 72 con los 86 anteriores) y cerca de una de cada diez en el rango Rey (18 simuladas, con 66 gambitos, sin repetir desde entonces). Sin probar con personas.

Con retos, el mismo bot en rango Peón pierde estos combates, frente al 12% sin ninguno: Rival listo 17%, Ejército de damas 19%, Mutantes 17%, Gambitos caducos 17%, Barracón pequeño 15%. Los demás quedan entre el 9% y el 14%, dentro del margen de error (unos 180 combates cada uno). Tres cerrojos, Mutantes y Escuadra corta juntos: 20%.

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
