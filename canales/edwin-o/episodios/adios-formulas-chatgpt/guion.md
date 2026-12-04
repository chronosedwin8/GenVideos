---
canal: edwin-o
tipo: experimento
tema: ¿Ya no necesitas aprender fórmulas de Excel gracias a ChatGPT? Seis problemas reales
slug: adios-formulas-chatgpt
serie: Excel sin filtros (3)
programa: chatgpt.com (plan gratuito) + Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Por qué Excel cambia tus fechas y destruye tus datos?
voces: principal = Edwin · {ia} = Luisa (lee la explicación real de ChatGPT)
---

<!-- Resultados reales en codigo/resultados.md · pruebas en Excel por COM: codigo/probar.py -->

## ESCENA 01 · Provocación
[VISUAL] Título "¿ADIÓS A LAS FÓRMULAS?" con una fórmula larga que se borra sola.
[VOZ]
[curious] ¿Para qué memorizar fórmulas de Excel si ChatGPT te las escribe en dos segundos? Es una pregunta que me hacen muchísimo. Así que le di seis problemas reales, probé cada respuesta en Excel, y lo que encontré no es lo que esperaba.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "6 problemas · 6 pruebas".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque la misma pregunta, hecha dos veces, me dio dos fórmulas distintas. Y solo una funcionaba en todos los casos.

## ESCENA 03 · Contexto
[VISUAL] Cronología: ene 2026 Copilot con modo agente en Excel · abr 2026 funciones de agente por defecto en Microsoft 365 · may 2026 ChatGPT para Excel en todos los planes.
[VOZ]
¿Por qué esta pregunta importa en dos mil veintisiete? Porque la inteligencia artificial ya vive dentro de Excel. En abril de dos mil veintiséis, Microsoft volvió las funciones de agente de Copilot la experiencia por defecto para sus suscriptores. Y ChatGPT tiene su propio complemento para Excel. Escribir una fórmula ya no requiere saber escribirla.

## ESCENA 04 · La duda real
[VISUAL] Comparar: "Antes: memorizar sintaxis" vs "Ahora: pedirla en español".
[VOZ]
Entonces, la duda es legítima. Si antes tenías que memorizar en qué orden van los argumentos de cada función, y ahora basta con pedirlo en español, ¿qué sentido tiene estudiar fórmulas? Vamos a comprobarlo con un experimento.

## ESCENA 05 · El escenario
[VISUAL] Lista de 6 problemas con íconos: ventas de Ana · días hábiles · dominio del correo · edad · precio o «No existe» · promedio con vacías.
[VOZ]
El escenario: seis problemas que aparecen en cualquier oficina. El total que vendió Ana en la primera quincena de marzo. Los días hábiles de un proyecto sin contar festivos. El dominio de un correo. La edad exacta de una persona. Un precio que, si no existe, diga no existe. Y un promedio donde las celdas vacías cuenten como cero.

## ESCENA 06 · Las reglas
[VISUAL] Lista de reglas: plan gratuito · un solo mensaje · "dame solo la fórmula" · prueba en Excel con casos difíciles.
[VOZ]
Las reglas: ChatGPT en su plan gratuito, un solo mensaje con los seis casos, y la instrucción de darme solo la fórmula. Después pruebo cada una en Excel con datos normales, y también con casos difíciles. Porque una fórmula no se prueba con el caso fácil.

## ESCENA 07 · La respuesta
[VISUAL] Chat (recreación de una respuesta real) con las 6 fórmulas apareciendo una tras otra.
[VOZ]
Respondió en segundos, con seis fórmulas limpias, en español, con punto y coma. Sumar punto si punto conjunto, días punto lab, derecha con encontrar, si fecha, buscar equis con si punto error, y un promedio un poco raro. A primera vista, todo perfecto.

## ESCENA 08 · Prueba 1: la quincena de Ana
[VISUAL] Hoja con ventas de Ana. Fórmula con "<="&FECHA(2026;3;15) → 1.050. Venta del 15/03 a las 15:00 resaltada en rojo.
[FORMULA] =SUMAR.SI.CONJUNTO(C2:C50;B2:B50;"Ana";A2:A50;">="&FECHA(2026;3;1);A2:A50;"<="&FECHA(2026;3;15))
[VOZ]
Prueba uno. Con fechas normales funciona perfecto. Pero en muchos sistemas la fecha trae la hora. Agregué una venta de Ana del quince de marzo a las tres de la tarde, por mil. Y la fórmula dio mil cincuenta, cuando el total real es dos mil cincuenta. La venta quedó por fuera, sin ningún aviso.

## ESCENA 09 · Por qué falló
[VISUAL] Línea de tiempo del 15 de marzo: 00:00 (incluido) · 15:00 (fuera). Fórmula corregida "<"&FECHA(2026;3;16) → 2.050.
[VOZ]
¿Por qué? Porque para Excel, el quince de marzo a secas es el quince a la medianoche. Todo lo que pasó después de las doce de la noche ya es mayor. La versión segura dice: menor que el dieciséis. Y aquí viene lo curioso.

## ESCENA 10 · La misma pregunta, otra fórmula
[VISUAL] Segundo chat: la pregunta "como un principiante" y la respuesta con "<"&FECHA(2026;3;16). Píldora "Recordó el chat anterior".
[VOZ]
En otro chat le pregunté lo mismo, como lo haría un principiante, sin rangos ni detalles. ChatGPT recordó la conversación anterior, porque la memoria de chats estaba activada, y esta vez escribió la versión segura. Y lo explicó así:
{ia}Fecha dos mil veintiséis, tres, dieciséis: límite exclusivo para incluir hasta el quince de marzo.{/ia}
Misma pregunta, dos fórmulas. Una falla con la hora y la otra no. ¿Cómo sabes cuál te tocó? Solo si entiendes la fórmula.

## ESCENA 11 · Pruebas 2 y 3
[VISUAL] Hoja: DIAS.LAB → 19 ✓. Dominio: empresa.com ✓, correo.edu.co ✓, "sin-arroba.com" → #¡VALOR!.
[VOZ]
Pruebas dos y tres. Días punto lab, del dos al veintisiete de marzo con un festivo: diecinueve días hábiles. Correcto. El dominio del correo funciona, incluso con correos largos. Solo falla si el correo no tiene arroba. Pero eso, más que un error de la fórmula, es un dato que habría que limpiar.

## ESCENA 12 · Prueba 4: la función que Excel esconde
[VISUAL] Fórmula =SIFECHA(A2;HOY();"Y") → 30. Tarjeta "SIFECHA no aparece en el asistente de funciones".
[VOZ]
Prueba cuatro, la edad. Usó si fecha, una función que funciona perfecto pero que Excel ni siquiera muestra en su lista de funciones. Es una función heredada que pocos conocen. Probé con alguien que cumple años hoy, y dio la edad exacta. Aquí ChatGPT sabe más que mucha gente.

## ESCENA 13 · Prueba 5: el precio
[VISUAL] Fórmula de ChatGPT vs alternativa: =BUSCARX(A2;Precios!A:A;Precios!B:B;"No existe").
[VOZ]
Prueba cinco. Funciona: si el código no existe, dice no existe. Pero hay un detalle de oficio. Buscar equis ya tiene su propio argumento para cuando no encuentra nada. Envolverla en si punto error funciona, pero esconde cualquier otro error, incluso uno que deberías ver.

## ESCENA 14 · Prueba 6: el promedio raro
[VISUAL] Fórmula de ChatGPT =PROMEDIO(A2:A100)*(CONTAR(A2:A100)/FILAS(A2:A100)) → 6,06 ✓. Alternativa simple =SUMA(A2:A100)/FILAS(A2:A100). PROMEDIO y PROMEDIOA → 200 ✗.
[VOZ]
Y prueba seis. Su fórmula da el resultado correcto, seis coma cero seis. Pero si la desarmas, es lo mismo que sumar y dividir entre el número de filas, que es mucho más simple. Y con la columna vacía, la suya da error y la simple da cero. Ojo con el atajo que muchos usan: promedio a también ignora las celdas vacías. Daría doscientos.

## ESCENA 15 · Resultado
[VISUAL] Marcador: 6/6 funcionan en el caso normal · 2 fallan en casos límite · 1 detalle de oficio. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado. En tiempo, imposible competir: seis fórmulas en segundos. En precisión, las seis funcionan en el caso normal. En errores, dos fallan en casos límite que ChatGPT no previó: la hora dentro de la fecha y la columna vacía. Y en calidad, una fórmula es más complicada de lo necesario y otra esconde errores.

## ESCENA 16 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
En mis clases lo veo todo el tiempo: el estudiante que entiende la fórmula la adapta en un minuto cuando cambian los datos. El que solo la copió, vuelve a empezar desde cero.

## ESCENA 17 · Veredicto
[VISUAL] Comparar: "Sigue valiendo" (pedir con precisión, leer la fórmula, probar con casos límite) vs "Deja de hacer" (memorizar la sintaxis, escribir todo a mano).
[VOZ]
El veredicto: no necesitas memorizar la sintaxis de cada función. Para eso, la IA es una ayuda enorme. Pero sí necesitas tres habilidades que la IA no te quita. Pedir con precisión, porque la pregunta define la respuesta. Leer la fórmula, para saber qué hace cada parte. Y probarla con casos difíciles, porque ahí es donde fallan.

## ESCENA 18 · La regla práctica
[VISUAL] Lista: 1. ¿Qué pasa con la hora? 2. ¿Y si está vacío? 3. ¿Y si no existe? 4. ¿Hay una forma más simple?
[VOZ]
Te dejo una regla práctica. Cada vez que la IA te dé una fórmula, hazle cuatro preguntas. ¿Qué pasa si la fecha trae hora? ¿Qué pasa si la celda está vacía? ¿Qué pasa si el dato no existe? ¿Y existe una forma más simple? Con esas cuatro preguntas habrías atrapado todos los problemas de hoy.

## ESCENA 19 · Cómo pedirla bien
[VISUAL] Plantilla de mensaje en 4 partes: mi Excel · dónde están los datos · la regla · un ejemplo con el resultado esperado.
[VOZ]
Y para pedirla bien, usa una plantilla de cuatro partes. Primero, tu Excel: versión e idioma, porque cambia el separador y el nombre de las funciones. Segundo, dónde están los datos, con columnas y filas. Tercero, la regla exacta, por ejemplo: incluidos ambos días, aunque la fecha traiga hora. Y cuarto, un ejemplo con el resultado que esperas. Con ese ejemplo puedes comprobar la fórmula en un segundo.

## ESCENA 20 · Debate
[VISUAL] Píldora "💬 ¿Memorizar fórmulas o aprender a revisarlas?".
[VOZ]
Y ahora te toca a ti: ¿crees que en las escuelas y cursos deberían dejar de enseñar fórmulas de memoria y enseñar a revisarlas? Te leo en los comentarios.

## ESCENA 21 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos que explican sumar punto si punto conjunto, buscar equis y las funciones de fecha con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 22 · Cierre
[VISUAL] Cierre con próximo video: "¿Por qué Excel cambia tus fechas?".
[VOZ]
En el próximo video descubrimos por qué Excel convierte tus códigos en fechas y se come los ceros. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
