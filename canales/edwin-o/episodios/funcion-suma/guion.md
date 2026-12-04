---
canal: edwin-o
tipo: tutorial
tema: La función SUMA en Excel
slug: funcion-suma
serie: Funciones esenciales de Excel (1 de 10)
programa: Excel para Microsoft 365 en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # Edwin pidió el lote completo el 28 nov 2026 y no quiere validaciones intermedias; revisa al final
siguiente_video: La función PROMEDIO (funcion-promedio)
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). -->

## ESCENA 01 · Gancho
[VISUAL] Columna de gastos. El cursor selecciona todo, se escribe =SUMA(B2:B8) y aparece 80 con destello.
[VOZ]
[curious] ¿Todavía sumas con la calculadora del celular y luego copias el resultado en Excel? [excited] Mira esto: una sola fórmula, y Excel suma toda la columna por ti. Y si cambias un número, el total se corrige solo.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "SUMA" + píldora "1 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Hoy empezamos una serie de diez videos con las funciones esenciales de Excel, y arrancamos con la más usada del mundo: suma. Parece fácil, pero quédate, porque al final te voy a mostrar cómo sumar doce hojas con una sola fórmula, y los tres errores que hacen que tu total salga mal sin que te des cuenta.

## ESCENA 03 · El caso: el Mundial de los goles
[VISUAL] Foto de estadio. Cifra "308 goles". Barras: Catar 2022 = 172 · 2026 = 308. Píldora "104 partidos".
[VOZ]
Un dato para empezar. El Mundial de dos mil veintiséis fue el más goleador de la historia: trescientos ocho goles en ciento cuatro partidos. El récord anterior era de Catar dos mil veintidós, con ciento setenta y dos goles. Claro, ahora jugaron cuarenta y ocho selecciones y hubo muchos más partidos. Ahora imagina que llevas el registro de cada partido en una hoja de Excel. ¿Cómo sacas ese total sin equivocarte? No hace falta sumar uno por uno: lo haces con una sola función. Y esa función es la protagonista de hoy.

## ESCENA 04 · Qué es SUMA
[VISUAL] Tarjeta: "SUMA: suma todos los números de un rango". Mini hoja con una columna y el total.
[VOZ]
La función suma hace exactamente lo que dice su nombre: suma números. Le das un rango de celdas, y te devuelve el total. La gran ventaja frente a la calculadora es que el resultado queda conectado a los datos. Si mañana corriges un valor, el total se actualiza solo. Por eso, en una hoja bien hecha, los totales nunca se escriben a mano: siempre se calculan con una fórmula.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =SUMA(número1;[número2];…) con cada parte explicada.
[FORMULA] =SUMA(B2:B8)
[VOZ]
Así se escribe. Igual, suma, abres paréntesis, y le das lo que quieres sumar. Puede ser un rango, como B dos a B ocho, que se escribe con dos puntos en el medio. También puedes darle varios rangos o números sueltos, separados con punto y coma. Ojo con eso: en Excel en español, normalmente el separador es el punto y coma. Si tu Excel usa la coma, es por la configuración regional de tu computador, y funciona igual.

## ESCENA 06 · Ejemplo 1: los gastos de la semana
[VISUAL] Hoja "Gastos": lunes 12, martes 8, miércoles 15, jueves 10, viernes 9, sábado 20, domingo 6. En B9 se escribe =SUMA(B2:B8) → 80. Luego el sábado cambia de 20 a 30 y el total pasa a 90.
[FORMULA] =SUMA(B2:B8)
[VOZ]
Primer ejemplo: los gastos de una semana. Tengo los días en la columna A y lo que gasté en la columna B. Me ubico debajo, en B nueve, y escribo: igual, suma, B dos dos puntos B ocho, cierro paréntesis y Enter. Total de la semana: ochenta. Ahora mira la magia. Si el sábado en realidad gasté treinta y no veinte, cambio ese número, y el total pasa a noventa al instante. Con la calculadora, tendrías que volver a sumar todo.

## ESCENA 07 · Ejemplo 2: Autosuma en un segundo
[VISUAL] Teclas Alt + = . Tabla de productos por trimestre: Café 120, 150, 130, 160 → 560; Té → 350; Chocolate → 830. Total general 1.740.
[FORMULA] =SUMA(E2:H2)
[VOZ]
Segundo ejemplo, y aquí va el atajo que más tiempo te ahorra. Tengo las ventas de tres productos por trimestre. Me paro al final de la fila del café y presiono Alt y la tecla igual. Excel escribe la fórmula suma solito, y adivina el rango. Enter: quinientos sesenta. Arrastro hacia abajo, y tengo el té con trescientos cincuenta y el chocolate con ochocientos treinta. Y para el total general, otra Autosuma: mil setecientos cuarenta.

## ESCENA 08 · Ejemplo 3: rangos separados
[VISUAL] Se resaltan dos columnas no vecinas (T1 y T4). =SUMA(E2:E4;H2:H4) → 895.
[FORMULA] =SUMA(E2:E4;H2:H4)
[VOZ]
Tercer ejemplo. ¿Y si solo quiero sumar el primer y el último trimestre? No están juntos, pero no importa. Escribo suma, selecciono la columna del primer trimestre, pongo punto y coma, y selecciono la del cuarto. Excel suma los dos rangos: ochocientos noventa y cinco. Un truco: mientras seleccionas, mantén presionada la tecla Control, y puedes elegir rangos separados con el mouse.

## ESCENA 09 · Ejemplo 4: sumar varias hojas a la vez
[VISUAL] Pestañas Enero, Febrero, Marzo, cada una con un total en B2: 1.200, 1.350, 1.100. En la hoja Resumen: =SUMA(Enero:Marzo!B2) → 3.650.
[FORMULA] =SUMA(Enero:Marzo!B2)
[VOZ]
Y ahora el cuarto ejemplo, el que te prometí. Tienes una hoja por cada mes, y en todas, el total está en la misma celda, B dos. En vez de sumar hoja por hoja, escribes: igual, suma, Enero, dos puntos, Marzo, signo de admiración, B dos. Eso se llama una suma tridimensional. Excel suma la celda B dos de todas las hojas que están entre enero y marzo. Resultado: tres mil seiscientos cincuenta. Si tienes doce meses, es la misma fórmula: de enero a diciembre.

## ESCENA 10 · Ejemplo 5: el porcentaje de cada gasto
[VISUAL] Hoja Gastos con columna C "% del total": =B2/SUMA($B$2:$B$8) → lunes 15 %, sábado 25 %. Se resaltan los signos $.
[FORMULA] =B2/SUMA($B$2:$B$8)
[VOZ]
Quinto ejemplo: suma también vive dentro de otras fórmulas. Quiero saber qué porcentaje del total representa cada día. Escribo: B dos, dividido entre suma de B dos a B ocho. Pero antes de arrastrar, fijo el rango con la tecla F cuatro, que le pone los signos de dólar. Así el total no se mueve cuando copio la fórmula hacia abajo. Le doy formato de porcentaje, y listo: el lunes fue el quince por ciento, y el sábado, el veinticinco por ciento de todo lo que gasté.

## ESCENA 11 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 🏫: "En mis cursos: la calculadora del celular". Comparar: total escrito a mano ❌ vs SUMA ✅.
[VOZ]
En mis cursos con secretarias, auxiliares administrativos y emprendedores, todavía veo algo muy común: sacan el total con la calculadora del celular y lo escriben a mano en la celda. Funciona, hasta que alguien cambia un dato. Ahí el total queda mal, y nadie se da cuenta. Mi consejo: si un número se puede calcular, que lo calcule Excel.

## ESCENA 12 · Tres errores que dañan tu total
[VISUAL] Lista de errores: 1) número guardado como texto (triángulo verde, total 65 en vez de 80) · 2) una celda con #N/D → todo el total da error · 3) filas nuevas fuera del rango.
[VOZ]
Ahora, los tres errores que hacen que tu total salga mal. Uno: números guardados como texto. Si un número quedó como texto, por ejemplo porque lo pegaste de otro sistema, suma lo ignora sin avisar. Mira: el total da sesenta y cinco en vez de ochenta. La pista es un triangulito verde en la esquina de la celda. Dos: si una sola celda del rango tiene un error, el total también se vuelve error. Y tres: agregas filas nuevas debajo, pero la fórmula sigue sumando el rango viejo.

## ESCENA 13 · El truco: conviértelo en tabla
[VISUAL] Teclas Ctrl + T. La tabla crece con una fila nueva y la fila de totales se actualiza.
[VOZ]
Para ese tercer error hay un truco profesional. Selecciona tus datos y presiona Control T para convertirlos en tabla. Luego activa la fila de totales. Desde ese momento, cada fila nueva que agregues entra sola en la suma. Y otro truco rápido: si solo quieres ver un total sin escribir fórmulas, selecciona las celdas y mira la barra de estado, abajo a la derecha. Ahí Excel te muestra la suma al instante.

## ESCENA 14 · Tu reto
[VISUAL] Mini hoja con 5 valores y una celda con "?" Píldora "Escríbelo en los comentarios".
[VOZ]
Tu reto. Tienes cinco facturas: cien, doscientos cincuenta, ochenta, ciento veinte y cincuenta. Y quieres el total más un cargo fijo de veinte. ¿Cómo lo haces con una sola fórmula suma? Pista: suma acepta un rango y un número suelto al mismo tiempo. Déjame tu fórmula y tu resultado en los comentarios.

## ESCENA 15 · Resumen
[VISUAL] Resumen de 3 ideas.
[VOZ]
Repasemos. Uno: suma suma un rango, y el total se actualiza solo. Dos: Alt e igual te escribe la fórmula en un segundo. Tres: con dos puntos y signo de admiración, sumas varias hojas a la vez. Y siempre revisa que tus números no estén guardados como texto.

## ESCENA 16 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR + píldora edwinortiz.net/tienda.
[VOZ]
Y si quieres ver este tema con mayor profundidad, en el canal encontrarás videos que lo explican paso a paso, con pantallas reales de Excel. Además, pásate por la tienda, en edwinortiz punto net barra tienda. Allí vas a encontrar muchas soluciones hechas en Excel, listas para usar en tu trabajo.

## ESCENA 17 · Cierre
[VISUAL] Cierre: "Siguiente: la función PROMEDIO" + Suscríbete.
[VOZ]
En el próximo video de la serie vemos promedio, y te voy a mostrar por qué una celda vacía y un cero pueden cambiar por completo tu resultado. Suscríbete y activa la campanita para no perderte ninguna de las diez funciones. Recuerda: el poder de la tecnología te va a cambiar el mundo.
