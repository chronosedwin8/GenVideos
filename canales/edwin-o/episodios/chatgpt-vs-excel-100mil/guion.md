---
canal: edwin-o
tipo: experimento
tema: ChatGPT vs. Excel con 100 000 filas: ¿quién comete menos errores?
slug: chatgpt-vs-excel-100mil
serie: Excel sin filtros (9)
programa: chatgpt.com (plan gratuito, archivo adjunto) + Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Nunca combines celdas antes de conocer este problema
voces: principal = Edwin · {ia} = Luisa (respuestas reales de ChatGPT) · {jefe} = Jaider (la gerente que pide el informe)
---

<!-- Resultados reales: codigo/resultados.md (ChatGPT) y codigo/resultados_excel.txt (Excel 365 por COM). Verdad: codigo/verdad.py -->

## ESCENA 01 · Provocación
[VISUAL] Contador que sube hasta 100 500 filas. Título "¿QUIÉN GANA?".
[VOZ]
[curious] Cien mil quinientas filas de ventas. Un año completo de una cadena de veinte tiendas. Le di el mismo archivo a ChatGPT y a Excel, con cinco trampas escondidas. Y un solo dato mal escrito, entre más de cien mil, cambió dos de las cinco respuestas de la inteligencia artificial.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "100 500 filas · 5 trampas".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Quédate hasta el final, porque Excel también tropezó, y de una forma que seguramente te ha pasado.

## ESCENA 03 · Contexto
[VISUAL] Cronología: mar 2026 ChatGPT para Excel (beta) · may 2026 en todos los planes · "Sube tu archivo y pregunta".
[VOZ]
¿Por qué importa esta prueba? Porque hoy cualquiera puede subirle un archivo enorme a la inteligencia artificial y pedirle conclusiones. ChatGPT ya trabaja incluso dentro de Excel, con un complemento que desde mayo de dos mil veintiséis está en todos sus planes. La pregunta ya no es si la IA puede leer cien mil filas. Es si podemos confiar en lo que concluye.

## ESCENA 04 · El escenario
[VISUAL] Hoja con columnas ID, Fecha, Tienda, Categoría, Cantidad, Precio. Foto de un supermercado.
[VOZ]
El escenario: una cadena de supermercados con veinte tiendas y ocho categorías de productos, de bebidas a carnes. Cada fila es una venta: fecha, tienda, categoría, cantidad y precio. Y la gerente pide lo de siempre:
{jefe}Necesito las ventas del año, las tres mejores tiendas, la mejor categoría y el mejor mes. Hoy mismo.{/jefe}

## ESCENA 05 · Las cinco trampas
[VISUAL] Lista con las 5 trampas y su cantidad: 500 duplicados · 302 devoluciones · 100 precios vacíos · 24 formas de escribir 8 categorías · 1 precio digitado ×100.
[VOZ]
Escondí cinco trampas. Quinientas filas duplicadas. Trescientas dos devoluciones con cantidad negativa. Cien ventas sin precio. Las categorías escritas de veinticuatro formas: carnes, carnes en mayúsculas y carnes con un espacio al final. Y la más pequeña de todas: una sola venta donde alguien escribió el precio cien veces más alto. Once bebidas a trescientos cuarenta y uno, cuando valían tres coma cuarenta y uno.

## ESCENA 06 · Las reglas
[VISUAL] Reglas: mismo archivo · mismo mensaje · plan gratuito · la verdad calculada en Python.
[VOZ]
Las reglas: el mismo archivo y el mismo mensaje. ChatGPT en su plan gratuito, con el archivo adjunto. Excel en su versión de Microsoft trescientos sesenta y cinco. Y la respuesta correcta la calculé antes en Python, para saber exactamente quién acierta y quién no.

## ESCENA 07 · ChatGPT: la respuesta
[VISUAL] Chat (recreación de una respuesta real): "He analizado el archivo completo: 100.500 registros…". Totales: 3.052.024,63 · sin duplicados 3.037.087,14.
[VOZ]
Ronda uno, ChatGPT. Escribió código, lo ejecutó, y en menos de un minuto me dio todo. Ventas del año: tres millones cincuenta y dos mil. Sin duplicados: tres millones treinta y siete mil. Los dos números, exactos. Y además encontró cuatro de las cinco trampas: los duplicados, las devoluciones, los precios vacíos y las categorías mal escritas.

## ESCENA 08 · Lo que no vio
[VISUAL] Chat con la frase resaltada: "Los precios disponibles no son negativos ni cero". Lupa sobre el ID 61130.
[VOZ]
Pero hubo una frase que me llamó la atención. Al revisar los precios, dijo esto:
{ia}Los precios disponibles no son negativos ni cero.{/ia}
Revisó que no hubiera precios negativos ni en cero. Pero no revisó si había precios absurdos. Y ahí estaba la venta de las once bebidas a trescientos cuarenta y uno.

## ESCENA 09 · El efecto del dato
[VISUAL] Comparar: Respuesta de ChatGPT (T18 · T10 · T16 / agosto) vs Verdad (T18 · T16 · T13 / enero). Flecha: T10 baja al 8.º puesto.
[VOZ]
¿Y qué importa una sola fila entre cien mil? Mira esto. Por esa venta, la tienda T diez apareció como la segunda mejor del año. Sin el error, cae al octavo puesto. Y agosto apareció como el mejor mes, cuando en realidad fue enero. Un solo dato mal digitado cambió dos de las cinco respuestas.

## ESCENA 10 · La pregunta correcta
[VISUAL] Chat: "¿Revisaste si hay precios fuera de lo normal para su categoría?" y la respuesta real.
[VOZ]
Entonces le hice una pregunta concreta: ¿revisaste si hay precios fuera de lo normal para su categoría? Y fue honesto:
{ia}No. En el análisis anterior revisé precios vacíos, precios negativos, cantidades negativas y duplicados, pero no hice una prueba estadística para detectar precios atípicos.{/ia}
En quince segundos encontró la venta, calculó que era unas noventa y tres veces el precio normal, y advirtió que la tienda y el mes quedaban artificialmente favorecidos.

## ESCENA 11 · Excel: el primer tropiezo
[VISUAL] Doble clic al CSV: todo en la columna A. Luego Texto en columnas: precios "9.12" alineados a la izquierda → SUMAPRODUCTO = 0.
[VOZ]
Ronda dos, Excel. Y aquí viene el tropiezo que te prometí. Abrí el archivo en Excel en español, y todo quedó en una sola columna, porque el archivo usaba comas como separador. Separé las columnas y calculé el total: cero. ¿Cero? Los precios venían con punto decimal, y Excel en español los guardó como texto.

## ESCENA 12 · Cómo se arregla
[VISUAL] Fórmula =VALOR.NUMERO(F2;".";",") → 9,12. Alternativa: Datos › desde texto o CSV con la configuración regional.
[FORMULA] =VALOR.NUMERO(F2;".";",")
[VOZ]
La solución: la función valor punto número, indicándole que el separador decimal del archivo es el punto. O mejor, importar el archivo con Power Query y la configuración regional correcta, como te mostré en el video de las fechas. Una vez arreglado, el total coincidió: tres millones cincuenta y dos mil.

## ESCENA 13 · Excel encuentra el error en un segundo
[VISUAL] Fórmulas =MAX(Ventas[Precio]) → 341 · =MEDIANA(Ventas[Precio]) → 3,84 · =BUSCARX(MAX(...);Ventas[Precio];Ventas[ID]) → 61130.
[FORMULA] =BUSCARX(MAX(Ventas[Precio]);Ventas[Precio];Ventas[ID])
[VOZ]
Y ahora lo interesante. En Excel, el precio absurdo apareció con una sola fórmula: el máximo de la columna de precios. Trescientos cuarenta y uno, cuando la mediana es tres coma ochenta y cuatro. Con buscar equis encontré el ID de esa venta en un segundo. No hizo falta estadística avanzada. Solo mirar el valor más alto.

## ESCENA 14 · El resultado limpio en Excel
[VISUAL] Quitar duplicados → 100 000 filas. AGRUPARPOR por tienda (T18 · T16 · T13) y por mes (enero · julio · agosto).
[FORMULA] =LET(ok;Ventas[Precio]<50;AGRUPARPOR(FILTRAR(Ventas[Tienda];ok);FILTRAR(Ventas[Cantidad]*Ventas[Precio];ok);SUMA;0;0;-2))
[VOZ]
Después quité los duplicados con la herramienta de datos, y con agrupar por armé el ranking sin la venta errónea. Mejores tiendas: T dieciocho, T dieciséis y T trece. Mejor mes: enero. Exactamente la verdad que había calculado en Python.

## ESCENA 15 · Resultado
[VISUAL] Tabla de 4 criterios: Tiempo · Precisión · Errores · Calidad, ChatGPT vs Excel.
[VOZ]
El resultado. En tiempo, ChatGPT ganó: un análisis completo en menos de un minuto. En precisión, los dos calcularon bien. En errores, ChatGPT no vio el precio absurdo, y eso cambió dos respuestas. Excel tropezó al abrir el archivo, pero el tropiezo fue evidente: un total en cero no engaña a nadie. Y en calidad, ChatGPT explicó mejor, pero Excel me dejó ver cada número.

## ESCENA 16 · La lección
[VISUAL] Título "Los errores ruidosos vs. los errores silenciosos". Comparar: Excel en cero (lo notas) vs IA con T10 segunda (no lo notas).
[VOZ]
Y esta es la lección más importante. El error de Excel fue ruidoso: un total en cero te obliga a revisar. El error de la inteligencia artificial fue silencioso: un ranking que se veía perfectamente razonable. Los errores silenciosos son los peligrosos, porque nadie los busca.

## ESCENA 17 · Cómo pedir un análisis de verdad
[VISUAL] Mensaje recomendado en 4 líneas: revisa duplicados · vacíos · negativos · y valores fuera de lo normal por categoría; dime qué excluiste.
[VOZ]
Te dejo el mensaje que yo usaría la próxima vez. Antes de calcular, revisa duplicados, valores vacíos, valores negativos y valores fuera de lo normal en cada categoría. Después dime qué filas excluiste y por qué. Con esa sola instrucción, la IA hace desde el principio la revisión que en mi prueba tuve que pedirle al final. Y tú sabes exactamente qué quedó por fuera.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Mi regla con cualquier archivo grande, lo analice yo o lo analice una IA: antes de creer un resultado, miro el valor más alto, el más bajo y el que más se repite. Tres fórmulas, y la mitad de los errores aparecen solos.

## ESCENA 19 · Veredicto
[VISUAL] Comparar: Sigue valiendo (revisar extremos, saber qué preguntar, importar bien los datos) vs Deja de hacer (calcular a mano, confiar en la primera respuesta).
[VOZ]
El veredicto: para cien mil filas, la IA es una herramienta excelente, y deberías usarla. Pero no reemplaza a quien sabe qué revisar. Lo que sigue valiendo: revisar los valores extremos, saber qué preguntarle a la IA e importar bien los datos. Lo que puedes dejar de hacer: resumir a mano miles de filas. Y lo que nunca deberías hacer: presentar la primera respuesta sin revisarla.

## ESCENA 20 · Debate
[VISUAL] Píldora "💬 ¿Habrías notado el precio de 341?".
[VOZ]
Sé sincero: si ChatGPT te hubiera entregado ese ranking, ¿te habrías dado cuenta de que la segunda tienda estaba inflada? Te leo en los comentarios.

## ESCENA 21 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de Power Query, de agrupar por y de análisis de datos que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 22 · Cierre
[VISUAL] Cierre con próximo video: "Nunca combines celdas".
[VOZ]
En el próximo video te muestro por qué combinar celdas parece buena idea, hasta que intentas ordenar, filtrar o sumar. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
