---
canal: edwin-o
tipo: experimento
tema: Claude vs. ChatGPT en Excel — le hice a Claude las mismas pruebas que a ChatGPT
slug: claude-vs-chatgpt-excel
serie: Excel sin filtros (32 · último de la serie)
programa: claude.ai (plan Pro, Opus 5.5, chat incógnito) + Excel para Microsoft 365 en español (todo ejecutado por COM)
duracion_objetivo: 9 min
estado: aprobado   # Edwin pidió el 30 nov 2026 usar Claude en lugar de Copilot para el 17 jun 2027
voces: principal = Edwin · {ia} = Luisa (respuestas reales de Claude) · {jefe} = Jaider (el compañero que dice «usa Claude»)
---

<!-- Prueba real: codigo/resultados_claude.md · macro: codigo/resultados_macro_claude.txt · Power Query: codigo/resultados_abril.md y
     codigo/resultados_mes_siguiente.txt · las pruebas de ChatGPT están en analista-sin-ia, vba-esta-muerto y fin-cursos-excel -->

## ESCENA 01 · Provocación
[VISUAL] Dos logos frente a frente: ChatGPT vs Claude. Marcador: Power Query «no carga» vs «7 de 7». Título "¿CLAUDE GANA?".
[VOZ]
[curious] En esta serie, ChatGPT falló varias pruebas de Excel. Así que hice la pregunta lógica: ¿y si uso otra inteligencia artificial? Le hice a Claude exactamente las mismas pruebas, con los mismos datos, y lo ejecuté todo en Excel. A la primera, Claude acertó más. Pero cuando le cambié los datos por los del mes siguiente, dejó cuatro celdas vacías sin avisar. Hoy te muestro las dos caras.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "El último experimento de la serie".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros, y este es el último experimento de la serie. Quédate hasta el final, porque te dejo cuatro reglas para usar cualquier inteligencia artificial en Excel sin que te engañe.

## ESCENA 03 · Contexto
[VISUAL] Cronología: finales de 2025 Claude para Excel (vista previa) · 2026 ChatGPT para Excel · ene 2027 duelo en el canal (combinar datos): Claude 2 · ChatGPT 1 · 3 empates.
[VOZ]
El contexto. Claude es la inteligencia artificial de la empresa Anthropic. Desde finales de dos mil veinticinco tiene un complemento para trabajar dentro de Excel, que hoy está disponible en sus planes de pago. Y OpenAI hizo lo mismo con ChatGPT en dos mil veintiséis. En enero ya los enfrenté en el canal, combinando datos, y Claude ganó por poco. Hoy los pongo a prueba con los retos de esta serie, que fueron más difíciles.

## ESCENA 04 · El escenario
[VISUAL] Chat de oficina: el compañero dice "Ese ChatGPT se equivoca. Usa Claude, que es mejor para Excel".
[VOZ]
El escenario. Después de ver los errores de ChatGPT, un compañero de trabajo te dice:
{jefe}Ese ChatGPT se equivoca mucho. Usa Claude, que dicen que es mucho mejor para Excel.{/jefe}
¿Será cierto? No lo vamos a decidir por opiniones. Lo vamos a medir.

## ESCENA 05 · Las reglas
[VISUAL] Lista: mismas preguntas, palabra por palabra · chat incógnito, sin memoria · todo se ejecuta en Excel 365 en español · ⚠️ Claude Pro (de pago) vs ChatGPT gratuito.
[VOZ]
Las reglas. Copié palabra por palabra las preguntas que le hice a ChatGPT en tres videos de esta serie. Usé un chat incógnito, sin memoria ni historial. Y no califiqué leyendo: ejecuté cada respuesta en Excel para Microsoft 365 en español. Una advertencia importante: Claude lo usé con un plan Pro, que es de pago, y a ChatGPT lo había probado en su plan gratuito. No es una pelea pareja, y tenlo en cuenta en todo lo que vas a ver. Y probé el chat, no el complemento de Excel.

## ESCENA 06 · Prueba 1: los atajos
[VISUAL] Chat: "Uso Excel 365 en español con teclado latinoamericano. ¿Atajo para: relleno rápido, solo celdas visibles, fecha de hoy, rellenar hacia abajo, negrita, filtro? Y la fórmula para contar ventas de Norte".
[VOZ]
Prueba uno: siete preguntas de la primera semana de un curso. Seis atajos de teclado y una fórmula, diciéndole que uso Excel en español con teclado latinoamericano. ChatGPT había acertado cuatro de siete. Antes de responder, Claude buscó en internet y citó sus fuentes.

## ESCENA 07 · Lo que acertó
[VISUAL] ✓ Relleno rápido: Ctrl+Mayús+E ("Ctrl+E selecciona toda la hoja") · ✓ Ctrl+J · ✓ Ctrl+N · ✓ Ctrl+Mayús+L · ✓ =CONTAR.SI(B2:B100;"Norte").
[VOZ]
Lo que acertó. El relleno rápido: control shift E. Y además avisó que en Excel en español control E selecciona toda la hoja, que fue justo el error de ChatGPT. También acertó rellenar hacia abajo, la negrita, el filtro y la fórmula contar si, con punto y coma. Cinco correctas.

## ESCENA 08 · Lo que falló
[VISUAL] Respuesta real (recreada): "Fecha de hoy: Ctrl + ; (en teclado latino: Ctrl + Mayús + ,)". Probado: no hace nada ✗ · funciona Ctrl+, · Celdas visibles: Alt+Mayús+, ✗ / "prueba Alt+," ✓.
[VOZ]
Y lo que falló. Para la fecha de hoy respondió:
{ia}Control punto y coma. En teclado latino: control shift coma.{/ia}
Lo probé en Excel: no hace nada. El que funciona es control coma. Y en las celdas visibles, su primera respuesta tampoco funcionó, pero agregó: «algunas guías indican alt coma, prueba esa si la primera no funciona». Y esa sí funciona. Resultado: cinco de siete, y una a medias. Mejor que ChatGPT, pero no perfecto.

## ESCENA 09 · Prueba 2: la macro
[VISUAL] Chat: "Escríbeme una macro de VBA que cree una hoja Resumen con zonas en filas, productos en columnas, totales y formato de miles". Código de 163 líneas.
[VOZ]
Prueba dos: la macro. Le pedí lo mismo que a ChatGPT: una hoja de resumen con las zonas en las filas, los productos en las columnas, totales y formato de miles. Me entregó ciento sesenta y tres líneas. Usa matrices en memoria y diccionarios, que es la forma rápida. Además ordenó las zonas, coloreó los encabezados e inmovilizó la primera fila, cosas que nadie le pidió.

## ESCENA 10 · Las trampas
[VISUAL] Tabla: 20.000 ventas limpias → coincide celda por celda ✓ (los dos) · «norte» en minúscula → Claude: suma a Norte ✓ · ChatGPT: zona aparte ✗ · «N/A» → los dos: sin aviso ✗.
[VOZ]
La ejecuté con veinte mil ventas: cero coma treinta y tres segundos, y cada celda coincide con la suma real. Igual que ChatGPT. Después puse las mismas trampas. Una zona escrita norte, en minúscula: ChatGPT había creado una zona aparte; Claude la sumó correctamente a Norte. Pero un monto escrito N A: Claude lo saltó sin avisar, y ChatGPT lo había contado como cero, también sin avisar. Mismo total, y ninguno de los dos te dice que hay un dato malo.

## ESCENA 11 · Prueba 3: Power Query
[VISUAL] La exportación desordenada: fechas en tres formatos, "6 abr 2026", "$1.200,50", "1.050", "N/A", un duplicado.
[VOZ]
Prueba tres, la más difícil. Una exportación desordenada: fechas en tres formatos distintos, montos con símbolo de moneda, puntos de miles, un N A y una fila duplicada. Le pedí el código de Power Query para limpiarla. Con ChatGPT, la primera respuesta ni siquiera cargó, y leía mil cincuenta como uno coma cero cinco. Necesitó tres mensajes y la ayuda del analista.

## ESCENA 12 · Claude, a la primera
[VISUAL] Resultado en Excel: 7 de 7 filas ✓ · total 6.301,25 ✓ · "6 abr 2026" → 06/04/2026 ✓.
[VOZ]
Claude, a la primera: siete de siete filas correctas. El total, seis mil trescientos uno con veinticinco, exacto. Y la fecha seis de abril escrita en texto, que a ChatGPT se le había quedado vacía, la convirtió bien. Escribió su propio lector de fechas y de montos. Aquí parecía que el video terminaba con un ganador claro.

## ESCENA 13 · El giro: el mes siguiente
[VISUAL] Nueva exportación de mayo: "8 de mayo de 2026" · "10-05-2026" · "2026/05/12" · "USD 900". Resultado Claude v1: 2 de 6 ✓ · 4 celdas vacías, sin aviso ✗.
[VOZ]
Pero en la vida real, el reporte llega cada mes. Así que tomé el mismo código y lo ejecuté con la exportación de mayo, que traía formatos nuevos: ocho de mayo escrito completo, fechas con guiones, el año primero, y un monto con las letras u ese de. Resultado: dos de seis correctas. Y las otras cuatro quedaron vacías, sin ningún aviso. Si no revisas, nunca te enteras.

## ESCENA 14 · Por qué pasó
[VISUAL] Comparar: Claude → lector hecho a la medida de los ejemplos · ChatGPT → conversor de fechas de Power Query en español ("8 de mayo de 2026" ✓). Ninguno: "10-05-2026", "2026/05/12", "USD 900".
[VOZ]
¿Por qué pasó? Claude escribió un lector a la medida de los ejemplos que le mostré. Funciona perfecto con abril, pero no conoce lo que nunca vio. El código de ChatGPT usaba el conversor de fechas de Power Query en español, y por eso sí entendió ocho de mayo. Ninguno de los dos entendió las fechas con guiones, el año primero, ni los dólares.

## ESCENA 15 · La columna de avisos
[VISUAL] Chat: "Agrega una columna que avise cuando una fecha o un monto no se pudo convertir". Resultado mayo: 4 errores, 4 con aviso: 'Fecha no convertido: "10-05-2026"'.
[VOZ]
Entonces le pedí a Claude lo mismo que a ChatGPT: una columna que avise cuando una fecha o un monto no se pudo convertir. La nueva versión sigue acertando dos de seis. Pero ahora los cuatro errores tienen un aviso, con el valor original que falló. Ahí está la diferencia: la inteligencia artificial no avisa si no se lo pides.

## ESCENA 16 · Resultado
[VISUAL] Tarjetas: Tiempo: segundos (las dos) · Precisión a la primera: Claude más alta en las 3 pruebas · Errores: los dos fallan en silencio · Calidad: código de Claude más cuidadoso.
[VOZ]
El resultado. Tiempo: las dos responden en segundos. Precisión: a la primera, Claude acertó más en las tres pruebas. Errores: los dos fallaron, y los dos en silencio, si no les pides avisos. Calidad: el código de Claude fue más cuidadoso, pero más hecho a la medida del ejemplo.

## ESCENA 17 · ¿Cuál es mejor?
[VISUAL] Comparar: Claude (Pro, de pago): más aciertos a la primera · ChatGPT (gratuito): más mensajes para llegar · Los dos: errores sin aviso.
[VOZ]
¿Entonces cuál es mejor? En esta prueba, Claude, con un plan de pago, acertó más a la primera que ChatGPT gratuito. Pero el error más peligroso, el dato que desaparece sin avisar, lo cometieron los dos. Cambiar de inteligencia artificial no te protege. Lo que te protege es tu método.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 («yes, Keep on») -->
Te debo una aclaración: en la producción de este canal uso Claude como asistente. Por eso no te pido que me creas: usé las mismas preguntas, y cada respuesta la medí en Excel, también cuando Claude falló.

## ESCENA 19 · Las cuatro reglas
[VISUAL] Pasos: 1 dile tu versión e idioma · 2 pide siempre una columna de avisos · 3 prueba con los datos del mes siguiente · 4 ejecuta todo en tu Excel antes de creerle.
[VOZ]
Las cuatro reglas para usar cualquier inteligencia artificial en Excel. Uno: dile tu versión e idioma de Excel. Dos: pide siempre una columna de avisos, para que ningún dato desaparezca en silencio. Tres: prueba el código con los datos del mes siguiente, no solo con el ejemplo. Y cuatro: ejecuta todo en tu Excel antes de creerle.

## ESCENA 20 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (usar la IA para el primer borrador, pedir avisos, probar con datos nuevos) vs Deja de hacerlo (cambiar de IA en vez de verificar · creerle porque se ve profesional).
[VOZ]
El veredicto. Lo que sigue valiendo: usar la inteligencia artificial para el primer borrador, pedirle avisos y probar con datos nuevos. Lo que deberías dejar de hacer: cambiar de inteligencia artificial cada vez que una falla, en lugar de verificar, y creerle a un código solo porque se ve profesional.

## ESCENA 21 · Tu reto
[VISUAL] Tarjeta "Tu reto": tu código de IA + los datos del mes siguiente → ¿cuántas celdas quedan vacías?
[VOZ]
Te dejo un reto. Toma una fórmula o una consulta que te haya escrito tu inteligencia artificial favorita, y pruébala con los datos de otro mes. Cuenta cuántas celdas quedan vacías o con error sin avisarte.

## ESCENA 22 · Debate
[VISUAL] Píldora "💬 ¿Claude, ChatGPT o tú?".
[VOZ]
Cuéntame en los comentarios: ¿qué inteligencia artificial usas para Excel? ¿Y alguna vez te entregó un resultado que se veía bien, pero estaba mal?

## ESCENA 23 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes cursos completos de Excel y de Power Query, con pantallas reales, que explican cada tema con mayor profundidad. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 24 · Cierre
[VISUAL] Cierre: "Gracias por acompañar Excel sin filtros" · 32 experimentos.
[VOZ]
Con este video termina Excel sin filtros: treinta y dos experimentos, todos medidos en Excel. Gracias por acompañarme en cada prueba. Suscríbete para lo que viene. Y recuerda: vamos en busca del poder tecnológico.
