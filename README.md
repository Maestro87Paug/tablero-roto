# Tablero Roto

Roguelike de ajedrez para el navegador, pensado para el móvil, en vertical u horizontal.

El rival enseña con flechas su próxima jugada: cada turno es un puzle. Gana quien capture **todas** las piezas rivales. Son 15 combates en 5 fases, cada una con un jefe, y entre combates hay tienda, cementerio, sobres y tragaperras. Hay seis rangos de dificultad, 13 retos opcionales, 204 gambitos, colección con medallas, logros y tableros por desbloquear.

## Jugar

Abre `index.html` en el navegador. No necesita instalación, compilación ni internet: la tipografía va dentro del archivo.

La versión web también funciona sin conexión después de abrirla una vez con internet: `sw.js` guarda una copia en el dispositivo y la pone al día cada vez que se abre con red. Si se publica en otro sitio, hay que subir `index.html` y `sw.js` juntos y servirlos por HTTPS.

La primera vez ofrece un tutorial jugable de seis lecciones. Se puede repetir desde la portada y no toca la partida guardada.

La partida se guarda sola en el navegador tras cada jugada, cada compra y cada pieza colocada. Se puede cerrar en cualquier momento y pulsar **¡Continuar!** al volver. Hay una sola partida guardada por navegador y dirección: la del archivo local y la de la web son distintas. Los rangos, los logros y la colección se guardan aparte, en el mismo sitio. Si se borran los datos del navegador, se pierde todo.

## Créditos

Inspirado en las mecánicas de [Gambonanza](https://store.steampowered.com/app/3509230/), de Blukulélé. No está afiliado. El código, los nombres, los dibujos y los sonidos de este proyecto son propios.

La tipografía es [Pixelify Sans](https://github.com/eifetx/Pixelify-Sans), con licencia SIL Open Font License 1.1 ([LICENCIA-LETRA.txt](LICENCIA-LETRA.txt)).

Las reglas están en [DISENO.md](DISENO.md) y el estilo en [DESIGN.md](DESIGN.md).
