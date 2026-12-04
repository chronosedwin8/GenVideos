# Ficha · ¿Cómo toman decisiones los circuitos electrónicos? El lenguaje de los bits y las compuertas lógicas

- **Canal:** los-atemporales · **Tipo:** ciencia · **Temporada:** 9 · Electrónica básica (3 de 3)
- **Publicación:** mié 14 abr 2027, 4:00 p. m. · **Para niños:** no (bachillerato, 8.º a 11.º) · **Estilo:** blueprint
- **Objetivo:** comprender los estados binarios 0 y 1, conocer las compuertas AND, OR y NOT y descubrir cómo se construyen operaciones lógicas en los computadores.
- **Palabras clave:** compuertas lógicas, AND OR NOT, qué es un bit, sistema binario, tabla de verdad, sumador binario

## Cuentas verificadas (Python, 30 nov 2026)
- 1 byte = 8 bits = 2^8 = 256 combinaciones. La letra «A» es 65 en ASCII = 01000001.
- Semisumador: suma = A XOR B y acarreo = A AND B. En binario, 1 + 1 = 10 (suma 0, me llevo 1).
- Reto: luz = movimiento AND (NOT de_día). Con movimiento = 1 y de día = 1: NOT 1 = 0, y 1 AND 0 = **0** (no se enciende).

## Hechos verificados (fuentes)
1. Compuertas AND, OR y NOT, con sus tablas de verdad. Los transistores funcionan como interruptores que las construyen.
   Fuente: https://learn.sparkfun.com/tutorials/digital-logic · https://www.britannica.com/technology/logic-gate
2. George Boole publicó *An Investigation of the Laws of Thought* en 1854. Fuente: https://www.britannica.com/biography/George-Boole
3. Claude Shannon mostró en su tesis de maestría del MIT (1937, publicada en 1938) que los circuitos de relés pueden calcular con el álgebra de Boole.
   Fuente: https://www.britannica.com/biography/Claude-Shannon
4. NAND es una compuerta universal: con ella sola se puede construir cualquier otra. Fuente: SparkFun (misma página).
5. **Caso actual:** en septiembre de 2025, el youtuber sammyuri presentó **CraftGPT**, un pequeño modelo de lenguaje construido solo con circuitos de *redstone*
   dentro de Minecraft. Tiene unos 439 millones de bloques y 5.087.280 parámetros, y tarda unas 2 horas por respuesta aunque el juego vaya ~40.000 veces más rápido.
   Fuentes: https://github.com/sammyuri/craftgpt · https://www.tomshardware.com/tech-industry/artificial-intelligence/famed-gamer-creates-working-5-million-parameter-chatgpt-ai-model-in-minecraft-made-with-438-million-blocks-ai-trained-to-hold-conversations-working-model-runs-inference-in-the-game
6. Scratch tiene bloques de operadores «y», «o» y «no». Fuente: https://scratch.mit.edu (categoría Operadores).

## Errores comunes
1. Confundir el «o» de la lógica (inclusivo: uno o el otro **o los dos**) con el «o» del lenguaje diario («¿té o café?», que suele ser exclusivo = XOR).
2. Creer que el computador «entiende» palabras: solo combina ceros y unos.
3. Creer que 0 significa «nada»: es un estado (apagado, falso).

## Aporte de Edwin (confirmado por Edwin, 30 nov 2026)
- En sus clases de Scratch, los estudiantes confunden «y» con «o» al programar condiciones: ponen «tocando enemigo o tiene escudo» y el personaje pierde vidas
  con escudo. Al hacer la tabla de verdad en la pizarra, entienden el error.

## Invitados históricos
- George Boole (Irlanda, 1854) con su libro, y Claude Shannon (MIT, 1937) con un tablero de relés y un monociclo (era famoso por usarlo).

## Estilo blueprint
- Símbolos de las compuertas (ANSI), tablas de verdad, interruptores en serie y en paralelo, y un semisumador. Cajetín «PLANO 01/12».

## Fotos
- Un relé electromecánico antiguo.
- Un chip de compuertas lógicas (serie 7400) sobre una protoboard.
- Retrato de George Boole (dominio público).

## Shorts (2)
1. «¿Cómo suma un computador 1 + 1? 💻 #shorts»
2. «Alguien construyó un ChatGPT dentro de Minecraft #shorts»

## SEO
- Título: **¿Cómo toman decisiones los circuitos electrónicos? El lenguaje de los bits y las compuertas lógicas** (99 caracteres)
- Playlist: Electrónica básica
- Nota: mencionar Minecraft y ChatGPT solo como referencia del caso, sin logos en la miniatura.
