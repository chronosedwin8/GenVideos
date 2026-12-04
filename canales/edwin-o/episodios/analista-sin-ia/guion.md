---
canal: edwin-o
tipo: experimento
tema: El analista de datos que no usa IA podría quedarse atrás. Prueba real limpiando datos con Power Query, con y sin ChatGPT
slug: analista-sin-ia
serie: Excel sin filtros (17)
programa: chatgpt.com (plan gratuito) + Power Query en Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: 3 funciones de Excel que reemplazan decenas de fórmulas
voces: principal = Edwin · {ia} = Luisa (respuestas reales de ChatGPT) · {jefe} = Jaider (el jefe que pide el informe)
---

<!-- Pruebas reales: codigo/resultados.md (cada código M se ejecutó en Power Query por COM) · conversación en codigo/prompt.txt -->

## ESCENA 01 · Provocación
[VISUAL] Dos analistas frente a la misma tabla desordenada; uno con ChatGPT abierto. Título "¿QUIÉN SE QUEDA ATRÁS?".
[VOZ]
[curious] Dicen que el analista que no usa inteligencia artificial se va a quedar atrás. Puede ser. Pero hice una prueba con datos reales de oficina, y el que peor terminó no fue el que no usó la IA. Fue el que la usó sin revisar. Te muestro los tres caminos, con los resultados exactos.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Tres analistas, los mismos datos".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a mostrar el detalle de Power Query que ni la IA ni muchos analistas conocen.

## ESCENA 03 · Contexto
[VISUAL] Tarjeta: Foro Económico Mundial · Informe sobre el futuro del empleo 2025 · "IA y big data: la habilidad que más crece". Más de 1.000 empleadores.
[VOZ]
El contexto. En enero de dos mil veinticinco, el Foro Económico Mundial publicó su informe sobre el futuro del empleo. Encuestó a más de mil empleadores, y la habilidad que más crece es inteligencia artificial y big data. Pero el pensamiento analítico sigue entre las más importantes. Hoy vamos a ver por qué hacen falta las dos.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: exportar · limpiar · analizar · presentar. Píldora "Antes de analizar, hay que limpiar".
[VOZ]
Antes de cualquier gráfico, el analista hace un trabajo que casi nadie ve: limpiar los datos. Si esa limpieza falla, todo lo que viene después está mal. Por eso elegí esa tarea para la prueba.

## ESCENA 05 · El escenario
[VISUAL] Hoja con la exportación: 8 filas. Resaltar las trampas: 2026-04-05 · 6 abr 2026 · 04/07/2026 · $1.200,50 · 1.050 · N/A · fila repetida.
[VOZ]
El escenario: una exportación de ventas que llega de dos sistemas distintos. Ocho filas, con seis trampas. Una fecha en formato año, mes y día. Otra escrita con letras: seis abr dos mil veintiséis. Montos con signo de pesos, con punto de miles y con coma decimal. Un N A donde debería haber un número. Y una fila repetida. Lo correcto, que calculé a mano y verifiqué, son siete ventas que suman seis mil trescientos uno con veinticinco. Y el jefe pide:
{jefe}Necesito las ventas limpias, por cliente y por mes, para la reunión de hoy.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: Camino 1 sin IA (botones de Power Query) · Camino 2 con IA, sin revisar · Camino 3 con IA y revisando. Medimos: ¿carga?, filas correctas, errores visibles o silenciosos.
[VOZ]
Las reglas: tres caminos con los mismos datos. Uno: sin IA, usando los botones del editor de Power Query. Dos: con ChatGPT, en su plan gratuito, copiando y pegando lo que responde. Tres: con ChatGPT, pero revisando el resultado como lo haría un analista. Y medimos cuatro cosas: si la consulta carga, cuántas filas quedan bien, y si los errores se ven o se esconden.

## ESCENA 07 · Camino 1: sin IA
[VISUAL] Editor de Power Query: Recortar · Poner en mayúsculas cada palabra · Reemplazar valores · Cambiar tipo usando la configuración regional (es-ES) · Quitar duplicados. La fecha "6 abr 2026" aparece como Error (en rojo).
[VOZ]
Camino uno, sin inteligencia artificial. En el editor de Power Query uso los botones de siempre: recortar los espacios, poner en mayúsculas cada palabra, reemplazar el signo de pesos y el N A, cambiar el tipo usando la configuración regional de español, y quitar duplicados. Seis de las siete filas quedan perfectas. Pero la fecha escrita con letras, seis abr dos mil veintiséis, aparece como error, en rojo. Es un problema, sí, pero se ve.

## ESCENA 08 · Camino 2: la primera respuesta
[VISUAL] Chat: el pedido completo · la respuesta: código M de 60 líneas. Al cargar: "[DataFormat.Error] We couldn't parse the input provided as a Date value."
[VOZ]
Camino dos. Le pegué a ChatGPT los mismos datos y le pedí el código M completo de Power Query para limpiarlos. En segundos me dio unas sesenta líneas, bien organizadas y con comentarios. Lo pegué en el editor avanzado y lo cargué. Resultado: la consulta no carga. Sale un mensaje en inglés que dice que no pudo convertir un texto en fecha.

## ESCENA 09 · El error que venía detrás
[VISUAL] Fórmula: Number.FromText("1.050", "en-US") → 1,05 · Number.FromText("1.050", "es-ES") → 1050. Lo mismo con 2.300 → 2,3.
[FORMULA] Number.FromText("1.050", "en-US")
[VOZ]
Y revisando su código encontré algo peor, que todavía no se veía. Para los montos sin coma, como mil cincuenta escrito con punto de miles, el código usa la configuración de Estados Unidos. Ahí el punto es decimal. Lo probé: mil cincuenta se convierte en uno coma cero cinco, y dos mil trescientos en dos coma tres. Si la fecha no hubiera fallado, esas dos ventas habrían entrado con un valor mil veces menor, sin ningún error.

## ESCENA 10 · La segunda respuesta
[VISUAL] Chat: "Al cargar la consulta me sale este error…" → respuesta real (recreada). Hoja: la consulta carga; total 6.301,25 ✓; Marta Díaz con la fecha vacía.
[VOZ]
Hice lo que haría cualquiera: le pegué el mensaje de error y le pedí el código corregido. Me respondió esto:
{ia}Seis abr dos mil veintiséis se convierte en seis de abril de dos mil veintiséis. Los valores que no puedan convertirse se quedan como nulos, en lugar de generar un error que interrumpa toda la consulta.{/ia}
La consulta ahora carga. Los montos están bien y el total da exacto: seis mil trescientos uno con veinticinco. Pero la venta de Marta Díaz quedó sin fecha. Vacía. Sin ningún aviso.

## ESCENA 11 · Por qué es peligroso
[VISUAL] Código: try … otherwise null. Informe por mes: abril sin la venta de Marta (1.050). Píldora "Total correcto, informe incorrecto".
[VOZ]
¿Por qué pasó? Porque el nuevo código envuelve cada conversión en un intento que, si falla, deja el dato vacío. Así la consulta nunca se detiene. Y ese es el problema: el total general está bien, así que nadie sospecha. Pero cuando el jefe pida las ventas por mes, la venta de Marta, de mil cincuenta, no va a aparecer en abril. Y ChatGPT me había dicho que esa fecha sí se convertiría.

## ESCENA 12 · Camino 3: con IA y revisando
[VISUAL] Chat: "Revisé el resultado: la fecha de Marta quedó vacía…" → código con columna Observaciones. Hoja: Marta → "Fecha no convertible". Al lado, su tabla de "resultado esperado": Marta OK ✗ · Pedro 07/04/2026 ✗.
[VOZ]
Camino tres: revisar. Le dije que la fecha de Marta había quedado vacía, y le pedí una columna que avisara cuando algo no se pudiera convertir. Su tercera versión agrega una columna llamada observaciones, y ahora la fila de Marta dice: fecha no convertible. Eso ya es útil, porque el error se ve. Pero ojo con un detalle: en la tabla de resultado esperado que me mostró, la fecha de Marta salía bien, y la de Pedro aparecía como siete de abril, cuando en día, mes y año es el cuatro de julio. Su propia tabla no coincidía con su código.

## ESCENA 13 · El detalle que nadie conocía
[VISUAL] Pruebas reales: "6 abr 2026" con es-ES → Error · con es-CO → Error · con es-MX → Error · "6 abr. 2026" con es-ES → 6/04/2026 ✓.
[FORMULA] Date.FromText("6 abr. 2026", [Culture="es-ES"])
[VOZ]
Entonces investigué por mi cuenta. Probé esa fecha con la configuración de España, de Colombia y de México, y las tres fallaron. Hasta que encontré la causa: Power Query, en español, espera la abreviatura del mes con punto. Seis, abr punto, dos mil veintiséis, sí se convierte. Agregué una línea al código para ponerle el punto, y con ese arreglo, las siete filas quedaron perfectas.

## ESCENA 14 · Resultado
[VISUAL] Tabla: Sin IA → 6 de 7, error visible · IA sin revisar → no carga, y luego 6 de 7 con error silencioso · IA + revisión → 7 de 7. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado. Tiempo: con IA, el código llegó en segundos; escribirlo a mano toma mucho más. Precisión: sin IA, seis de siete filas, con el error a la vista. Con IA sin revisar, primero nada, y después seis de siete con un error escondido. Con IA y revisando, siete de siete. Calidad: la mejor versión fue la que combinó la velocidad de la IA con el criterio del analista.

## ESCENA 15 · Lo que la IA hizo bien
[VISUAL] Lista con ✓: estructura y comentarios · recortar y nombre propio · detectar N/A · quitar duplicados · la idea de la columna Observaciones.
[VOZ]
Y seamos justos con la IA. Organizó el código por pasos, limpió los espacios, arregló los nombres, detectó el N A y quitó la fila repetida. Y la columna de observaciones es una buena idea. Para escribir código, es una ayuda enorme.

## ESCENA 16 · Lo que puso el analista
[VISUAL] Lista: saber que las fechas son día/mes/año · conocer los separadores de miles · revisar fila por fila, no solo el total · investigar el "abr." con punto.
[VOZ]
Pero hubo cuatro cosas que puso el analista. Saber que cuatro, siete, dos mil veintiséis es el cuatro de julio. Saber que un punto puede ser de miles o decimal. Revisar fila por fila, no solo el total. E investigar por qué una fecha fallaba.

## ESCENA 17 · Entonces, ¿quién se queda atrás?
[VISUAL] Tres tarjetas: Sin IA (lento, pero ve los errores) · IA sin criterio (rápido y peligroso) · IA con criterio (rápido y confiable).
[VOZ]
Entonces, ¿quién se queda atrás? El analista que no usa IA es más lento, pero ve sus errores. El que usa la IA sin revisar es rápido, y peligroso, porque entrega informes que parecen correctos. Y el que usa la IA con criterio es rápido y confiable. Ese es el perfil que más va a valer.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Cuando reviso el trabajo de un analista, no miro primero el total. Miro una fila al azar y la sigo desde el archivo original hasta el informe. Esa sola fila dice mucho de la calidad del trabajo.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (entender los datos, revisar fila por fila, conocer Power Query) vs Deja de hacerlo (escribir a mano todo el código · pegar código de IA sin probarlo).
[VOZ]
El veredicto: sí, el analista que no usa IA va a trabajar más lento. Pero el que la usa sin criterio es el que más riesgo corre. Lo que sigue valiendo: entender tus datos, revisar fila por fila y conocer bien Power Query. Lo que deberías dejar de hacer: escribir todo el código desde cero, y pegar código de IA sin probarlo.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": pídele a la IA el código de limpieza de una exportación tuya y cuenta cuántas filas quedan mal.
[VOZ]
Te dejo un reto. Pídele a la IA el código para limpiar una exportación real de tu trabajo. Antes de usarlo, compara tres filas con el archivo original. Y pídele siempre una columna que avise lo que no se pudo convertir.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Usas IA para limpiar datos?".
[VOZ]
Cuéntame en los comentarios: ¿ya usas la IA en tu trabajo con datos? ¿Y alguna vez te entregó algo que parecía correcto y no lo era?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de Power Query y de limpieza de datos que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "3 funciones que reemplazan decenas de fórmulas".
[VOZ]
En el próximo video te muestro tres funciones de Excel que reemplazan decenas de fórmulas. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
