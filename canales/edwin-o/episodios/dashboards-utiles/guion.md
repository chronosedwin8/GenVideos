---
canal: edwin-o
tipo: experimento
tema: Dashboards en Excel: ¿información útil o solo gráficos bonitos? Tres trampas probadas con gráficos reales
slug: dashboards-utiles
serie: Excel sin filtros (28)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Excel no es una base de datos: cuándo dar el salto
voces: principal = Edwin · {jefe} = Jaider (el gerente que mira el tablero)
---

<!-- Gráficos reales creados y exportados por COM: codigo/grafico_*.png · resultados en codigo/resultados_com.txt -->

## ESCENA 01 · Provocación
[VISUAL] Gráfico real: Norte 980 vs Sur 1.000 con el eje desde 970: la columna del Sur se ve 3,5 veces más alta. Título "¿BONITO O ÚTIL?".
[VOZ]
[curious] Mira este gráfico. La sede Sur parece vender más del triple que la sede Norte. La diferencia real es del dos por ciento. No hay ningún error en los datos: el truco está en el gráfico. Hoy pongo a prueba los dashboards de Excel, con gráficos reales, y te muestro cuándo un tablero informa y cuándo solo decora.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Tableros que dicen la verdad".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a dar las cinco preguntas que debe responder cualquier tablero antes de mostrarlo.

## ESCENA 03 · Contexto
[VISUAL] Tarjeta: "Truncating the Y-Axis: Threat or Menace?" (conferencia CHI). Hallazgo: la exageración persiste aun cuando el gráfico marca el corte.
[VOZ]
El contexto. Los investigadores de visualización de datos han estudiado mucho el eje recortado. En un estudio presentado en CHI, una de las conferencias más importantes de interacción entre personas y computadores, encontraron que recortar el eje hace que las diferencias parezcan más grandes. Y que el efecto se mantiene incluso cuando el gráfico avisa que el eje está cortado.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: gerente con 5 minutos · tablero · decisión. Píldora "Un tablero se mira, no se lee".
[VOZ]
¿Por qué importa? Porque un tablero no se lee con calma: se mira en segundos, en una reunión, y con eso se toman decisiones. Si el gráfico exagera o esconde algo, la decisión sale mal, aunque todos los números de la hoja estén correctos.

## ESCENA 05 · El escenario
[VISUAL] Datos: Sedes (Norte 980 · Sur 1.000) · Canales (Tienda 30 · Web 25 · Distribuidores 25 · Teléfono 20) · Meses (ene–jun).
[VOZ]
El escenario: un tablero de ventas con tres gráficos. Ventas por sede, ventas por canal y ventas por mes. Datos sencillos, que cualquier empresa tiene. Y el gerente dice:
{jefe}Quiero un tablero bonito para la junta. Que se vea profesional.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: gráficos hechos en Excel y exportados tal cual · tres trampas comunes · la versión útil de cada uno.
[VOZ]
Las reglas: hice cada gráfico en Excel y lo exporté tal cual, sin retoques. Probé tres trampas muy comunes en los tableros, y para cada una, la versión útil.

## ESCENA 07 · Trampa 1: el eje recortado
[VISUAL] Dos gráficos reales lado a lado: eje desde 0 (diferencia mínima) vs eje desde 970 (Sur parece 3,5 veces más).
[VOZ]
Trampa uno: el eje recortado. Norte vendió novecientos ochenta y Sur mil. Con el eje desde cero, las dos columnas se ven casi iguales, que es la verdad. Pero si el eje empieza en novecientos setenta, la columna de Norte mide diez y la de Sur treinta y cinco. Visualmente, Sur parece vender tres veces y media más.

## ESCENA 08 · Por qué pasa en Excel
[VISUAL] Formato del eje › Límites: Mínimo "Automático" vs fijo. Consejo: en columnas y barras, el eje empieza en 0.
[VOZ]
¿Y por qué pasa? A veces Excel ajusta el eje automáticamente, y a veces alguien lo recorta a propósito para que la diferencia se vea más dramática. La regla es sencilla: en gráficos de columnas y de barras, el eje debe empezar en cero, porque lo que comparamos es el largo de la barra. Revísalo en formato del eje, en límites, mínimo.

## ESCENA 09 · Trampa 2: la torta 3D
[VISUAL] Gráfico real de torta 3D: Distribuidores (25), al frente, se ve más grande que Tienda (30). Al lado, el mismo dato en barras.
[VOZ]
Trampa dos: la torta en tres dimensiones. Mismos datos: tienda treinta, web veinticinco, distribuidores veinticinco y teléfono veinte. En la torta 3D, la porción de distribuidores, que está al frente, se ve más grande que la de tienda, aunque es menor. La perspectiva agranda lo que está cerca. En un gráfico de barras, el orden es obvio al primer vistazo. Y si tienes que usar una torta, que sea plana, con pocas porciones y con los porcentajes escritos.

## ESCENA 10 · Trampa 3: el gráfico que no se actualiza
[VISUAL] Gráfico con rango fijo A1:B7 · se agrega julio → 6 puntos (julio no aparece). Gráfico sobre Tabla → se agrega agosto → 8 puntos ✓.
[VOZ]
Trampa tres: el gráfico que no se actualiza. Hice un gráfico de ventas por mes con el rango de enero a junio. Agregué julio en la fila siguiente, y el gráfico siguió mostrando seis meses. Nadie se da cuenta, porque el gráfico se ve completo. Es de los errores más peligrosos, porque el gráfico no se ve roto: se ve completo. Luego convertí los datos en tabla con control T, rehice el gráfico, agregué agosto, y apareció solo.

## ESCENA 11 · El gerente no lo nota
[VISUAL] Tablero "bonito": eje recortado + torta 3D + mes faltante. Tres errores, ninguna alerta.
[VOZ]
Ahora imagina las tres trampas juntas en el tablero de la junta. Una sede que parece vender el triple, un canal que parece más grande de lo que es, y un mes que no aparece. Tres errores, y ningún mensaje de Excel. Y el tablero se ve muy profesional.

## ESCENA 12 · Resultado
[VISUAL] Tarjetas: Eje recortado: 2 % se ve como ×3,5 · Torta 3D: 25 parece mayor que 30 · Rango fijo: julio invisible · Errores visibles: 0.
[VOZ]
El resultado. Eje recortado: una diferencia del dos por ciento se ve como tres veces y media. Torta 3D: un veinticinco parece más grande que un treinta. Rango fijo: un mes completo desaparece del gráfico. Y en los tres casos, Excel no mostró ninguna advertencia. Los datos estaban bien; el tablero, no.

## ESCENA 13 · Qué hace útil a un tablero
[VISUAL] Lista: responde una pregunta concreta · compara con algo (meta, mes anterior) · muestra pocas cifras clave · está al día · dice de dónde salen los datos.
[VOZ]
Entonces, ¿qué hace útil a un tablero? Primero, responde una pregunta concreta, por ejemplo, ¿estamos cumpliendo la meta del mes? Segundo, compara con algo: una meta, el mes anterior o el año pasado. Tercero, muestra pocas cifras clave, no veinte. Cuarto, está al día. Y quinto, dice de dónde salen los datos y cuándo se actualizaron. Por ejemplo: ventas del mes, ciento cinco por ciento de la meta, cuatro puntos más que el mes pasado. Eso se entiende en un segundo.

## ESCENA 14 · Gráficos que sí ayudan
[VISUAL] Guía: comparar categorías → barras · evolución en el tiempo → líneas · parte de un todo con pocas partes → barras apiladas o torta 2D · una cifra → tarjeta grande.
[VOZ]
¿Y qué gráfico usar? Para comparar categorías, barras. Para ver la evolución en el tiempo, líneas. Para mostrar partes de un total, barras apiladas, o una torta plana si son muy pocas partes. Y para una cifra importante, una tarjeta grande con el número y su comparación. Los efectos 3D, las sombras y los degradados casi nunca ayudan.

## ESCENA 15 · El tablero que se actualiza solo
[VISUAL] Flujo: datos en Tabla → tabla dinámica o AGRUPARPOR → gráficos → Datos › Actualizar todo.
[VOZ]
Y para que esté al día, la base es la misma que vimos en toda la serie: los datos en una tabla, los cálculos con tablas dinámicas o con fórmulas como agrupar por, y los gráficos encima. Si tus datos vienen de varios archivos, Power Query los trae y los limpia antes. Así, cuando llegan datos nuevos, presionas actualizar todo y el tablero completo se pone al día.

## ESCENA 16 · Bonito también importa
[VISUAL] Antes/después: mismo tablero con colores de marca sobrios, títulos que dicen la conclusión ("Sur supera a Norte por 2 %").
[VOZ]
Ojo, que bonito también importa. Un tablero ordenado, con colores sobrios y buena tipografía, se entiende más rápido. El problema no es que sea bonito, sino que sea solo bonito. Un truco que funciona muy bien: que el título de cada gráfico diga la conclusión. No ventas por sede, sino: Sur supera a Norte por dos por ciento.

## ESCENA 17 · Las cinco preguntas
[VISUAL] Lista de chequeo: ¿qué pregunta responde? · ¿contra qué compara? · ¿los ejes empiezan en cero? · ¿está al día? · ¿de dónde salen los datos?
[VOZ]
Y las cinco preguntas que te prometí, para revisar cualquier tablero antes de mostrarlo. ¿Qué pregunta responde? ¿Contra qué compara? ¿Los ejes de barras empiezan en cero? ¿Está al día? ¿Y dice de dónde salen los datos? Si falla en una, todavía no está listo.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Cuando diseño un tablero, empiezo con una hoja en blanco y una sola pregunta del cliente. Los gráficos vienen después.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (tableros con una pregunta, barras y líneas, datos en tablas, títulos con conclusión) vs Deja de hacerlo (ejes recortados en barras · tortas 3D · rangos fijos).
[VOZ]
El veredicto: un tablero de Excel puede ser muy útil, si responde una pregunta y dice la verdad. Lo que sigue valiendo: una pregunta clara, barras y líneas, datos en tablas y títulos que digan la conclusión. Lo que deberías dejar de hacer: recortar ejes en gráficos de barras, usar tortas en 3D, y hacer gráficos con rangos fijos.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": pasa las 5 preguntas a un tablero de tu trabajo.
[VOZ]
Te dejo un reto. Toma un tablero de tu trabajo y pásale las cinco preguntas. ¿Cuántas cumple? Y si encuentras un eje recortado o una torta 3D, ya sabes qué cambiar.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Bonito o útil?".
[VOZ]
Cuéntame en los comentarios: en tu trabajo, ¿los tableros son útiles o solo bonitos? ¿Cuál es el peor gráfico que has visto?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de gráficos y tableros con pantallas reales de Excel, que explican estos temas con mayor profundidad. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "Excel no es una base de datos".
[VOZ]
En el próximo video te muestro, con un archivo de un millón cien mil filas, por qué Excel no es una base de datos, y cuándo dar el salto. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
