---
canal: edwin-o
tipo: experimento
tema: Deja de hacer esto en Excel: Relleno rápido (Ctrl+Shift+E en Excel en español) y cuándo NO confiar en él
slug: deja-de-hacer-esto-excel
serie: Excel sin filtros (16)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Excel sin filtros · lote 3
voces: principal = Edwin · {jefe} = Jaider
---

<!-- Atajo probado con pulsaciones reales en Excel en español (28 nov 2026): Ctrl+E selecciona todo; Ctrl+Shift+E hace el relleno rápido (olvidate-del-mouse/codigo/atajos_com.txt). -->
<!-- Pruebas reales en Excel 365 (COM, método FlashFill): codigo/resultados_com.txt -->

## ESCENA 01 · Provocación
[VISUAL] Persona escribiendo nombres a mano fila por fila; contador "500 filas". Título "¡NO LO HAGAS ASÍ!".
[VOZ]
[curious] Quinientos nombres completos, y necesitas solo el nombre de pila. O quinientos correos, y necesitas solo el usuario. Mucha gente lo hace a mano, fila por fila, durante minutos. Excel lo hace con un ejemplo y una combinación de teclas. Pero ojo, porque en mi prueba también se equivocó, y te voy a mostrar exactamente dónde.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Ctrl+Shift+E".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Quédate hasta el final, porque te voy a mostrar cuándo usar el relleno rápido y cuándo una fórmula es mejor.

## ESCENA 03 · Contexto: la inteligencia que ya estaba en Excel
[VISUAL] Foto de un laboratorio de investigación. Cronología: 2010 idea en Microsoft Research · 2013 Relleno rápido en Excel 2013.
[VOZ]
Antes de que todos habláramos de inteligencia artificial, Excel ya tenía una función que aprende de ejemplos. Se llama relleno rápido, y llegó en Excel dos mil trece. Nació en Microsoft Research, del trabajo del investigador Sumit Gulwani sobre síntesis de programas: tú das un ejemplo, y Excel deduce un pequeño programa que lo repite en las demás filas.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: nombres · correos · códigos · fechas en texto. Píldora "Limpiar datos es la tarea más común".
[VOZ]
Y sigue siendo de las herramientas más útiles, porque limpiar y separar datos es probablemente la tarea más repetitiva en una oficina. Nombres, correos, códigos de productos, direcciones. Todo eso que llega pegado en una sola columna y hay que separar.

## ESCENA 05 · El escenario
[VISUAL] Hoja: Nombre completo (Ana María Ruiz, Luis Peña, Marta Lucía Díaz, Pedro Gómez, Sofía Torres Vega, Juan Carlos Pérez Mora) y Correo.
[VOZ]
El escenario: una lista de clientes con el nombre completo en una columna y el correo en otra. Y el pedido:
{jefe}Necesito el nombre de pila de cada cliente para personalizar un correo, y el usuario de cada correo para el sistema nuevo.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: forma manual vs Ctrl+Shift+E · contar pasos · revisar cada resultado.
[VOZ]
Las reglas: comparar la forma manual con el relleno rápido. Contar cuántos pasos lleva cada una. Y revisar cada resultado, uno por uno, porque rápido no siempre significa correcto.

## ESCENA 07 · La forma manual
[VISUAL] Escribir "Ana María", "Luis", "Marta Lucía"… uno por uno. Contador: 1 fila = 1 escritura.
[VOZ]
La forma manual: lees el nombre completo, escribes el nombre de pila en la celda de al lado, y bajas a la siguiente. Una escritura por fila. Con seis filas es soportable. Con quinientas, es una mañana entera, y con muchas oportunidades de equivocarte por cansancio.

## ESCENA 08 · El relleno rápido
[VISUAL] Escribir "Ana María" en B2 → Ctrl+Shift+E → la columna se llena sola.
[VOZ]
Con relleno rápido: escribo un solo ejemplo, Ana María, en la primera fila. Me paso a la celda de abajo y presiono control, shift y E. Excel llena toda la columna en un instante. Un ejemplo y tres teclas, sin importar si son seis filas o quinientas. Y ojo con este detalle, que probé: en Excel en español el atajo es control, shift y E. Control E, sola, selecciona toda la tabla. Si tu Excel está en inglés, ahí sí es control E. También está en la pestaña datos, con el botón relleno rápido.

## ESCENA 09 · Prueba 1: los correos
[VISUAL] Usuario del correo: ana.ruiz · luis.pena · marta · pedro.gomez · sofia → 5 de 5 ✓.
[VOZ]
Prueba uno: el usuario del correo. Escribí ana punto ruiz como ejemplo, y relleno rápido sacó todos los demás: luis punto peña, marta, pedro punto gómez y sofía. Cinco de cinco, perfecto. Cuando el patrón es claro, como todo lo que está antes de la arroba, relleno rápido no falla.

## ESCENA 10 · Prueba 2: los nombres
[VISUAL] Con los ejemplos "Ana María" y "Luis": Ana María ✓ · Luis ✓ · Marta Lucía ✓ · Pedro ✓ · Sofía Torres ✗ · Juan Carlos Pérez ✗.
[VOZ]
Prueba dos: el nombre de pila. Le di dos ejemplos, Ana María y Luis. Acertó en Marta Lucía y en Pedro. Pero con Sofía Torres Vega devolvió Sofía Torres, y con Juan Carlos Pérez Mora devolvió Juan Carlos Pérez. Se equivocó en dos de seis.

## ESCENA 11 · Por qué se equivocó
[VISUAL] Patrón deducido: "todo menos la última palabra". Funciona con un apellido; falla con dos apellidos.
[VOZ]
¿Por qué? Porque relleno rápido dedujo una regla: quitar la última palabra. Con nombres de un solo apellido funciona. Pero en Latinoamérica es común tener dos apellidos, y ahí la regla falla. Excel no sabe qué es un nombre y qué es un apellido. Solo ve patrones de texto. Y no te avisa cuando duda. Es exactamente lo mismo que vimos con la inteligencia artificial en otros videos de esta serie: herramientas muy rápidas, que dan resultados con mucha seguridad, y que necesitan a alguien que conozca los datos para revisarlos. La diferencia es que aquí la revisión toma diez segundos.

## ESCENA 12 · Más cosas que hace el relleno rápido
[VISUAL] "ana" + "ruiz" → "Ana Ruiz" (unir y mayúscula inicial) · "P-205" → 205, "PX-33" → 33 (número del código).
[VOZ]
Y relleno rápido no solo separa: también une y transforma. Tenía el nombre en una columna y el apellido en otra, los dos en minúsculas. Escribí Ana Ruiz, con mayúsculas, presioné control, shift y E, y armó todos los nombres completos con la primera letra en mayúscula. Y con códigos como P doscientos cinco o PX treinta y tres, con un solo ejemplo sacó el número de todos, incluso con prefijos de distinto largo. Ahí no se equivocó en ninguno.

## ESCENA 13 · Si el atajo no hace nada
[VISUAL] Lista: el ejemplo debe estar junto a los datos · sin filas vacías en medio · Datos › Relleno rápido · Opciones › Avanzadas (relleno rápido automático).
[VOZ]
¿Y si presionas el atajo y no pasa nada? Primero, revisa el idioma: en Excel en inglés es control E, y en español, control, shift y E. Después revisa tres cosas. El ejemplo tiene que estar en una columna pegada a los datos. No puede haber filas vacías en medio, porque Excel se detiene en la primera. Y la opción de relleno rápido automático debe estar activada, en archivo, opciones, avanzadas. Si nada de eso funciona, escribe un segundo ejemplo: a veces Excel necesita dos para entender el patrón.

## ESCENA 14 · Resultado
[VISUAL] Tabla de 4 criterios: Tiempo (segundos vs minutos) · Precisión (correos 5/5, nombres 4/6) · Errores (silenciosos) · Calidad.
[VOZ]
El resultado. En tiempo, relleno rápido gana por goleada: un ejemplo frente a una escritura por fila. En precisión, depende del patrón: cinco de cinco en los correos, cuatro de seis en los nombres. En errores, los dos fallos fueron silenciosos: Sofía Torres parece un nombre perfectamente normal. Y en calidad, el resultado son valores fijos, no fórmulas.

## ESCENA 15 · Valores fijos
[VISUAL] Cambiar "Luis Peña" por "Luis Alberto Peña": la columna del relleno rápido no cambia. Una fórmula sí lo haría.
[VOZ]
Eso de valores fijos importa. Relleno rápido escribe el resultado una sola vez. Si mañana corriges un nombre en la columna original, la columna del relleno rápido no se entera. Para datos que cambian, necesitas una fórmula.

## ESCENA 16 · La alternativa con fórmulas
[VISUAL] =TEXTOANTES(A2;" ") → Sofía · =TEXTODESPUES(A2;" ";-1) → Vega · =DIVIDIRTEXTO(A7;" ") → Juan | Carlos | Pérez | Mora.
[FORMULA] =TEXTOANTES(A2;" ") · =DIVIDIRTEXTO(A7;" ")
[VOZ]
Y aquí están las fórmulas modernas de texto. Texto antes, con un espacio, devuelve lo que está antes del primer espacio: Sofía. Texto después, con menos uno, devuelve la última palabra: Vega. Y dividir texto separa todas las palabras en columnas: Juan, Carlos, Pérez y Mora. Se actualizan solas y tú decides la regla, en lugar de que Excel la adivine.

## ESCENA 17 · Cuándo usar cada uno
[VISUAL] Dos tarjetas: Relleno rápido (limpieza de una sola vez, patrón claro) · Fórmulas (datos que cambian, reglas exactas).
[VOZ]
Entonces, ¿cuándo usar cada uno? Relleno rápido, para limpiezas de una sola vez con un patrón claro, como correos, códigos o fechas en texto. Fórmulas, cuando los datos van a cambiar o cuando la regla tiene excepciones, como los nombres con dos apellidos. Y en los dos casos, revisa una muestra antes de entregar.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Mi truco con el relleno rápido: después de usarlo, ordeno la columna nueva y miro los resultados más largos y los más cortos. Ahí aparecen casi siempre los casos donde se equivocó.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (Ctrl+Shift+E para patrones claros, revisar una muestra, fórmulas de texto) vs Deja de hacerlo (escribir a mano fila por fila).
[VOZ]
El veredicto: deja de escribir a mano fila por fila. Eso sí es tiempo perdido. Lo que sigue valiendo: usar relleno rápido para patrones claros, revisar una muestra del resultado, y conocer las fórmulas de texto para cuando la regla es más complicada. Rápido y revisado, siempre gana a rápido y ya.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": separa nombre y apellidos de 10 nombres con dos apellidos, con Ctrl+Shift+E y con fórmulas.
[VOZ]
Te dejo un reto. Escribe diez nombres con dos apellidos y separa el nombre de pila de dos formas: con relleno rápido y con texto antes. Cuenta cuántos aciertos tiene cada una. Te vas a sorprender.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Conocías el relleno rápido?".
[VOZ]
Cuéntame en los comentarios: ¿ya conocías el relleno rápido? ¿Y en qué tarea te ha ahorrado más tiempo?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de funciones de texto y de limpieza de datos que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre: "Excel sin filtros continúa".
[VOZ]
Con este video cerramos otro bloque de Excel sin filtros, y lo que viene trae todavía más experimentos. Suscríbete y activa la campana para no perderte nada. Y recuerda: vamos en busca del poder tecnológico.
