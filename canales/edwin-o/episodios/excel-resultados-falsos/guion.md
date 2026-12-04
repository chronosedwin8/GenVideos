---
canal: edwin-o
tipo: experimento
tema: Tu archivo de Excel puede estar mal aunque todos los resultados parezcan correctos
slug: excel-resultados-falsos
serie: Excel sin filtros (2)
programa: Excel para Microsoft 365 en español (separador ;)
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Ya no necesitas aprender fórmulas gracias a ChatGPT?
voces: principal = Edwin · {jefe} = Jaider (el jefe que pide el informe)
---

<!-- Los 5 errores se probaron en Excel 365 real por COM: codigo/probar.py y codigo/resultados_com.txt -->

## ESCENA 01 · Provocación
[VISUAL] Hoja con un total en verde "20.560 ✓" que se agrieta. Título "¿RESULTADOS FALSOS?".
[VOZ]
[curious] Tu archivo no muestra ni un solo error. Ningún numeral, ningún triángulo verde. Los totales se ven perfectos. Y aun así, puede estar calculando algo completamente diferente. Hoy te muestro cinco trampas reales, y cómo descubrirlas en segundos.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Errores que no avisan".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros, la serie donde ponemos a prueba lo que casi nadie revisa. Quédate hasta el final, porque la quinta trampa hace que Excel te muestre números viejos como si fueran nuevos.

## ESCENA 03 · Contexto: el caso real
[VISUAL] Foto de documentos económicos; tarjeta "Reinhart y Rogoff · 2010". Cifra "−0,1 % → 2,2 %".
[VOZ]
Esto no es teoría. En dos mil diez, dos economistas de Harvard, Reinhart y Rogoff, publicaron un estudio sobre deuda y crecimiento que políticos de varios países citaron para defender recortes de gasto. En dos mil trece, un estudiante de posgrado intentó repetir sus cálculos y no le daban. Revisó la hoja de cálculo original y encontró el problema: la fórmula del promedio llegaba hasta la fila cuarenta y cuatro, cuando los datos llegaban hasta la cuarenta y nueve.

## ESCENA 04 · Por qué importa
[VISUAL] Hoja con filas 30–49; resaltado 30–44 y las filas 45–49 en gris: Australia, Austria, Bélgica, Canadá, Dinamarca. Cifra "−0,1 % → 2,2 %" con nota "error de Excel + otras decisiones del estudio".
[VOZ]
Cinco países quedaron por fuera del cálculo: Australia, Austria, Bélgica, Canadá y Dinamarca. El error de la fórmula, por sí solo, movía el resultado unas tres décimas. Y al corregirlo junto con otras decisiones discutibles del estudio, el crecimiento de los países más endeudados pasaba de menos cero coma uno por ciento a más dos coma dos. Los autores reconocieron el error de Excel, aunque defendieron su conclusión general. La lección es enorme: el archivo no mostró ningún error. Simplemente estaba mal.

## ESCENA 05 · El escenario
[VISUAL] Hoja "Informe de ventas": 24 ventas con Vendedor, Zona, Monto, Comisión. Total abajo.
[VOZ]
Así que armé un archivo trampa. Un informe de ventas del mes, con veinticuatro ventas, la zona, el monto y la comisión de cada vendedor. Y el jefe lo pide con prisa:
{jefe}Necesito el total de ventas y las comisiones antes de la reunión. Están bien, ¿verdad?{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: 5 trampas · ninguna muestra error · todo probado en Excel real.
[VOZ]
Las reglas del experimento: escondí cinco trampas. Ninguna muestra un mensaje de error. Todas las probé en Excel real, con los mismos datos. Y para cada una te doy dos cosas: cómo se ve el problema y cómo lo descubres.

## ESCENA 07 · Trampa 1: el rango que no creció
[VISUAL] Hoja: =SUMA(D2:D20) → 16.250. Filas 21–25 agregadas después, fuera del rango. Real: 20.560.
[FORMULA] =SUMA(D2:D20) · =SUMA(D2:D25)
[VOZ]
Trampa uno: el rango que no creció. El total dice dieciséis mil doscientos cincuenta. Se ve perfecto. Pero el informe se armó cuando había diecinueve ventas, y después alguien agregó cinco filas debajo. La fórmula sigue sumando de la dos a la veinte. El total real es veinte mil quinientos sesenta. Faltan cuatro mil trescientos diez. Es exactamente el error de Reinhart y Rogoff.

## ESCENA 08 · Cómo descubrirla
[VISUAL] Clic en el total: el rango resaltado no llega al final. Luego Ctrl+T y la fórmula con la columna de la tabla.
[VOZ]
¿Cómo la descubres? Haz doble clic en el total. Excel pinta el rango que está sumando, y verás que no llega al final. La solución de fondo: convierte los datos en una tabla con control T. Así, cada fila nueva entra sola en el total.

## ESCENA 09 · Trampa 2: el número que reemplazó a la fórmula
[VISUAL] Columna Comisión: todas =D*5%, excepto E7 que tiene 75 escrito a mano. Debería ser 32.
[VOZ]
Trampa dos: la comisión es el cinco por ciento de cada venta, y toda la columna tiene la fórmula. Toda, menos una celda. Alguien escribió ahí setenta y cinco a mano, porque así quedó el mes pasado. Debería ser treinta y dos. Y como setenta y cinco parece una comisión normal, nadie lo nota.

## ESCENA 10 · Cómo descubrirla
[VISUAL] Fórmulas › Mostrar fórmulas: la celda E7 se ve distinta. Formato condicional con =NO(ESFORMULA(E2)).
[VOZ]
La descubres con un clic: en la pestaña fórmulas, mostrar fórmulas. De repente toda la columna muestra fórmulas, y el número escrito a mano salta a la vista. Y si quieres una alarma permanente, usa formato condicional con la función es fórmula, para pintar de rojo cualquier celda que no tenga fórmula.

## ESCENA 11 · Trampa 3: uno más uno más uno igual a cuatro
[VISUAL] Hoja: 1 · 1 · 1 → total 4. Luego se muestran los decimales: 1,4 · 1,4 · 1,4 = 4,2.
[VOZ]
Trampa tres, mi favorita. La hoja muestra uno, uno y uno, y el total dice cuatro. [laughs] Parece que Excel no sabe sumar. Pero cada valor en realidad es uno coma cuatro. El formato oculta los decimales, pero Excel suma los valores reales. Quitar decimales solo cambia cómo se ve el número, no el número.

## ESCENA 12 · Cómo resolverla
[VISUAL] =SUMA(REDONDEAR(J1:J3;0)) → 3. Píldora "Redondea el valor, no el formato".
[VOZ]
Si necesitas que el total coincida con lo que se ve, por ejemplo en una factura, redondea el valor de verdad con la función redondear. Y si no, aumenta los decimales antes de discutir con Excel.

## ESCENA 13 · Trampa 4: el filtro que no filtra la suma
[VISUAL] Tabla filtrada en "Norte". SUMA = 20.560 (todo) · SUBTOTALES(109) = 13.350 (solo lo visible).
[FORMULA] =SUBTOTALES(109;Ventas[Monto])
[VOZ]
Trampa cuatro. Filtras la zona Norte y miras el total. Dice veinte mil quinientos sesenta. Pero ese es el total de todas las zonas, porque la función suma también cuenta las filas ocultas. Lo que se ve en Norte suma trece mil trescientos cincuenta. Para sumar solo lo visible, usa subtotales con el código ciento nueve.

## ESCENA 14 · Trampa 5: el cálculo manual
[VISUAL] Barra de estado con "Calcular". D2 cambia de 1.200 a 5.000 y el total sigue en 20.560. Luego pasa a 24.360.
[VOZ]
Y la quinta, la más peligrosa. Cambio una venta de mil doscientos a cinco mil, y el total no se mueve. Sigue en veinte mil quinientos sesenta. ¿Por qué? Porque el libro está en cálculo manual. Basta con abrir primero un archivo que tenga esa opción, y los demás quedan igual. Excel te muestra números viejos como si fueran nuevos.

## ESCENA 15 · Cómo descubrirla
[VISUAL] Fórmulas › Opciones para el cálculo › Automático. El total salta a 24.360.
[VOZ]
La pista está en la barra de estado: si abajo aparece la palabra calcular, el libro tiene cálculos pendientes. Ve a fórmulas, opciones para el cálculo, y elige automático. En ese instante el total salta a veinticuatro mil trescientos sesenta.

## ESCENA 16 · Bonus: la herramienta que casi nadie usa
[VISUAL] Fórmulas › Rastrear precedentes: flechas azules desde las celdas que alimentan el total. Luego Comprobación de errores.
[VOZ]
Un bonus que casi nadie usa. Selecciona el total, ve a fórmulas y pulsa rastrear precedentes. Excel dibuja flechas azules desde cada celda que alimenta ese resultado. Si una flecha llega desde un lugar raro, o si faltan flechas, ya sabes dónde buscar. Y en la misma pestaña, comprobación de errores revisa la hoja completa por ti.

## ESCENA 17 · Resultado
[VISUAL] Tabla: 5 trampas, lo que mostraba el archivo, el valor real y la herramienta para detectarla.
[VOZ]
Resultado del experimento: cinco trampas, cero mensajes de error, y un informe que habría llegado a la reunión con un total equivocado, una comisión inflada y números desactualizados. Lo que las descubrió no fue una herramienta mágica. Fueron cinco hábitos que toman segundos. Y fíjate en el costo: revisar todo tomó menos de un minuto, mientras que explicar en la reunión por qué el total estaba mal habría tomado mucho más, y habría costado tu credibilidad. En Excel, revisar siempre es más barato que corregir.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Te cuento lo que hago yo antes de entregar cualquier archivo. Calculo el mismo total por dos caminos distintos, por ejemplo sumando por filas y por columnas. Si los dos no coinciden, no envío nada hasta encontrar la diferencia.

## ESCENA 19 · Veredicto
[VISUAL] Lista de revisión: doble clic en el total · mostrar fórmulas · ver decimales · subtotales con filtros · cálculo automático.
[VOZ]
El veredicto: un archivo sin errores visibles no es un archivo correcto. Lo que vale es la revisión: doble clic al total, mostrar fórmulas, mirar los decimales, sumar con subtotales cuando hay filtros y confirmar el cálculo automático. Y lo que deberías dejar de hacer: confiar en un número solo porque se ve bonito.

## ESCENA 20 · Debate
[VISUAL] Píldora "💬 ¿Cuál de las 5 te ha pasado?".
[VOZ]
Cuéntame en los comentarios: ¿cuál de estas cinco trampas te ha pasado alguna vez? ¿Y cuál crees que es la más peligrosa en una empresa?

## ESCENA 21 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos que explican las tablas, subtotales y el formato condicional con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 22 · Cierre
[VISUAL] Cierre con próximo video: "¿Ya no necesitas aprender fórmulas?".
[VOZ]
En el próximo video le pongo a ChatGPT seis problemas de Excel, para responder una pregunta incómoda: ¿todavía vale la pena aprender fórmulas? Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
