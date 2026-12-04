---
canal: edwin-o
tipo: experimento
tema: ¿ChatGPT puede reemplazar a Excel? Prueba real con un archivo de ventas
slug: chatgpt-reemplaza-excel
serie: Excel sin filtros (1)
programa: chatgpt.com (plan gratuito) + Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Tu archivo de Excel puede estar mal aunque todo parezca correcto
voces: principal = Edwin · {ia} = Luisa (lee las respuestas reales de ChatGPT)
---

<!-- Resultados reales en codigo/resultados.md (chat del 28 nov 2026, fórmulas probadas por COM). -->

## ESCENA 01 · Provocación
[VISUAL] Título "¿EXCEL ESTÁ ACABADO?" con logo de Excel agrietado; píldora "Prueba real".
[VOZ]
[curious] Cada semana alguien dice que Excel está acabado, que ya no hace falta, porque ChatGPT lo hace todo. Pues hoy no vamos a opinar. Le di el mismo trabajo a ChatGPT y a Excel, con trampas escondidas, y vamos a ver quién gana.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Mitos, errores y verdades".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Empieza una serie nueva: Excel sin filtros, donde ponemos a prueba los mitos y las verdades que nadie te cuenta. Y quédate hasta el final, porque ChatGPT cometió un error que no muestra ningún mensaje.

## ESCENA 03 · Contexto: por qué importa
[VISUAL] Cronología: oct 2023 conversión de datos · ene 2026 Copilot con modo agente en Excel · mar 2026 ChatGPT para Excel (beta) · may 2026 disponible en todos los planes.
[VOZ]
¿Por qué esta discusión importa tanto? Porque en dos mil veintiséis la inteligencia artificial se metió de lleno en las hojas de cálculo. En enero, Microsoft dejó disponible el modo agente de Copilot en Excel. Y en marzo, OpenAI lanzó ChatGPT para Excel, un complemento que trabaja dentro de tus libros. En mayo lo abrió para todos sus planes, incluido el gratuito.

## ESCENA 04 · La paradoja
[VISUAL] Ícono de ChatGPT entrando en el logo de Excel. Título "ChatGPT… DENTRO de Excel".
[VOZ]
Fíjate en el detalle: la empresa de ChatGPT no construyó algo para reemplazar a Excel. Construyó algo para trabajar dentro de Excel. Eso ya es una pista. Pero no nos quedemos con la pista: vamos a comprobarlo.

## ESCENA 05 · El escenario
[VISUAL] Hoja con las ventas: Fecha, Factura, Vendedor, Región, Producto, Cantidad, Precio. 79 filas.
[HOJA] ventas.csv (codigo/)
[VOZ]
El escenario: una distribuidora pequeña con setenta y nueve ventas de enero a marzo. Cuatro vendedores, tres regiones y cinco productos. Lo típico que llega a tu correo un lunes por la mañana. Y escondí cuatro trampas que pasan en la vida real.

## ESCENA 06 · Las trampas y las reglas
[VISUAL] Lista de 4 trampas con íconos + "Reglas: mismo archivo, mismas preguntas, todo se verifica".
[VOZ]
Primera trampa: una factura repetida dos veces. Segunda: una devolución registrada con cantidad negativa. Tercera: una venta sin vendedor. Y cuarta, la más traicionera: la región Norte escrita con un espacio al final, que para Excel es otra región. Las reglas: el mismo mensaje para todos, el plan gratuito de ChatGPT, y cada número lo compruebo en Excel.

## ESCENA 07 · Ronda 1: la pregunta
[VISUAL] Chat: el mensaje de Edwin con las cuatro preguntas.
[VOZ]
Ronda uno. Le pego los datos a ChatGPT y le pido cuatro cosas: el total por región, el vendedor que más vendió, el total por mes con un gráfico, y que me diga si ve algo raro. Respondió en cuarenta y dos segundos.

## ESCENA 08 · Ronda 1: la respuesta
[VISUAL] Chat con la respuesta (recreación de una respuesta real) + tabla: Norte 5.507.500 · Sur 3.839.800 · Centro 2.486.400.
[VOZ]
Norte, cinco millones quinientos siete mil quinientos. Sur, tres millones ochocientos treinta y nueve mil ochocientos. Centro, dos millones cuatrocientos ochenta y seis mil cuatrocientos. Lo comprobé en Excel, y todo está correcto. Y encontró las cuatro trampas. Mira cómo explicó la del espacio:
{ia}Encontré registros con el valor Norte con un espacio al final. Los normalicé como Norte para evitar que se contabilicen como una región diferente.{/ia}

## ESCENA 09 · Ronda 1: el marcador
[VISUAL] Marcador: ChatGPT 4 de 4 trampas · 0 errores de cálculo. Píldora "Supuso una moneda que no le dije".
[VOZ]
[surprised] Cuatro de cuatro, y cero errores de cálculo. Solo hizo una cosa por su cuenta: supuso una moneda que yo nunca le dije. Un detalle pequeño, pero te dice algo importante: cuando le falta un dato, lo inventa con mucha seguridad.

## ESCENA 10 · Ronda 2: llegan datos nuevos
[VISUAL] Diez filas nuevas de abril entrando a la hoja. Píldora "Ronda 2".
[VOZ]
Ronda dos, la vida real: llegan diez ventas nuevas de abril. Con ChatGPT tengo que volver a pegarlas y pedirle que actualice todo. Lo hizo en trece segundos: Norte subió a seis millones cuatrocientos noventa mil seiscientos, y Carlos sigue de primero. Correcto otra vez.

## ESCENA 11 · El accidente que se volvió prueba
[VISUAL] Chat: el mismo bloque enviado dos veces; respuesta de la IA. Píldora "No las sumó dos veces ✓".
[VOZ]
Y aquí pasó algo que no planeé. Por un error mío, le envié las mismas diez filas dos veces. Una herramienta descuidada las habría sumado otra vez. ChatGPT respondió esto:
{ia}Detecté que las diez facturas coinciden con los registros ya procesados. Para evitar duplicar las ventas, no las he sumado nuevamente.{/ia}
[excited] Punto para ChatGPT.

## ESCENA 12 · Ronda 3: la pregunta clave
[VISUAL] Título "¿Y el mes que viene?". Chat: "¿Cómo hago para que se actualice solo en Excel?".
[VOZ]
Pero aquí viene la pregunta clave. ChatGPT analiza muy bien, pero cada mes tengo que volver a pegarle los datos. Así que le pregunté: ¿cómo hago para que este informe se actualice solo en Excel? Y fíjate en la ironía: para dejar de depender de él, me respondió… con fórmulas de Excel.

## ESCENA 13 · Lo que propuso
[VISUAL] Lista: Tabla con Ctrl+T · columna Total · SUMAPRODUCTO con ESPACIOS · SUMAR.SI.CONJUNTO por mes · control de duplicados.
[VOZ]
Su propuesta fue muy buena: convertir los datos en una tabla con control T, agregar una columna de total, usar suma producto con espacios para limpiar la región, y sumar si conjunto para cada mes. Incluso agregó una columna que avisa si una factura se repite. Probé cada fórmula en Excel.

## ESCENA 14 · Error 1: la fórmula que Excel rechaza
[VISUAL] Fórmula =SUMAR.SI(TablaVentas[Vendedor];D2#;TablaVentas[Cantidad]*TablaVentas[Precio]) → diálogo de error de Excel.
[VOZ]
Primer tropiezo. Para sumar por vendedor escribió sumar punto si, pero en el último argumento puso una multiplicación: cantidad por precio. Y sumar punto si exige un rango, no un cálculo. Excel no deja ni escribirla. Esa es fácil de ver, porque Excel te avisa.

## ESCENA 15 · Error 2: el error silencioso
[VISUAL] Hoja con 12 meses y la columna total en 0. Luego la corrección FECHA.MES(J2#+0;1) con los valores reales.
[VOZ]
El segundo es peor. Como la pregunta se envió tres veces por error, me dio tres versiones distintas. En una generó los doce meses del año y los sumó con una sola fórmula. Excel no mostró ningún error. Solo ceros. Doce ceros. La razón: la función fecha punto mes no acepta ese rango derramado. Si sumas cero al rango, funciona. Si no sabes Excel, entregas un informe con ceros sin darte cuenta.

## ESCENA 16 · Resultado en cuatro criterios
[VISUAL] Tabla de 4 criterios: Tiempo · Precisión · Errores · Calidad, con ChatGPT y Excel.
[VOZ]
Comparemos en cuatro criterios. Tiempo: ChatGPT respondió en menos de un minuto; en Excel, armar el informe la primera vez toma más, pero después se actualiza solo en cero segundos. Precisión: los dos dieron los mismos números. Errores: en el análisis, ChatGPT no tuvo ninguno; en las fórmulas que me dio, tuvo dos. Y calidad: ChatGPT explica muy bien y da recomendaciones; Excel no te explica nada, pero te deja ver cada cálculo.

## ESCENA 17 · Quién gana
[VISUAL] Comparar: ChatGPT (analizar un lote, detectar rarezas, explicar) vs Excel (sistema que se actualiza solo, fórmulas que puedes auditar).
[VOZ]
Resultado. Para analizar un lote de datos y detectar cosas raras, ChatGPT fue rápido y preciso. Pero para tener un sistema que se actualiza solo, que puedes revisar celda por celda y que mañana da el mismo resultado, Excel sigue siendo la base. Y ojo: ChatGPT escribió la solución en Excel… con dos errores que solo detecta alguien que sabe Excel.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Te cuento algo de mis años como profe y consultor. Las personas que más aprovechan la IA no son las que menos saben de Excel, sino las que más saben. Porque saben qué preguntar y se dan cuenta cuando la respuesta no cuadra.

## ESCENA 19 · Veredicto
[VISUAL] Resumen: qué sigue valiendo (Tablas, leer fórmulas, verificar) y qué dejar de memorizar (sintaxis exacta, fórmulas largas de memoria).
[VOZ]
El veredicto: ChatGPT no reemplaza a Excel. Reemplaza a la persona que solo sabe copiar y pegar. Lo que sigue valiendo: estructurar los datos en tablas, leer una fórmula y comprobar un resultado. Lo que puedes dejar de hacer a la antigua: memorizar la sintaxis exacta de cada función. Para eso, la IA es una gran ayuda.

## ESCENA 20 · Debate
[VISUAL] Píldora "💬 ¿Confiarías tu informe a ChatGPT sin revisarlo?".
[VOZ]
Ahora te pregunto a ti: ¿le entregarías a tu jefe un informe hecho por ChatGPT sin revisar una sola fórmula? Déjame tu respuesta en los comentarios.

## ESCENA 21 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos que explican las tablas, sumar si conjunto y las fórmulas modernas con mayor profundidad, con pantallas reales de Excel. Y si necesitas soluciones listas, pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 22 · Cierre
[VISUAL] Cierre con próximo video: "Tu archivo puede estar mal aunque todo parezca correcto".
[VOZ]
En el próximo video te muestro cómo un archivo de Excel puede estar mal aunque todos los resultados se vean perfectos. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
