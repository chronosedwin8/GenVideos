---
canal: edwin-o
tipo: tutorial
tema: La función PROMEDIO en Excel
slug: funcion-promedio
serie: Funciones esenciales de Excel (2 de 10)
programa: Excel para Microsoft 365 en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026; revisa al final
siguiente_video: La función CONTAR (funcion-contar)
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). -->

## ESCENA 01 · Gancho
[VISUAL] Dos hojas iguales: una con una celda vacía (promedio 77,5) y otra con un cero (promedio 62). Signo de interrogación gigante.
[VOZ]
[curious] Mismo estudiante, mismas notas, pero en una hoja su promedio es setenta y siete coma cinco, y en la otra es sesenta y dos. [excited] ¿La diferencia? Una celda vacía. Hoy te explico por qué pasa, y cómo calcular promedios en Excel sin caer en esa trampa.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "PROMEDIO" + píldora "2 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Este es el segundo video de la serie de funciones esenciales de Excel, y hoy le toca a promedio. La usas para notas, ventas, temperaturas, tiempos de entrega, y para casi cualquier dato que quieras resumir en un solo número. Quédate hasta el final, porque te voy a mostrar el error del promedio de promedios, que comete hasta gente con experiencia.

## ESCENA 03 · El caso: la temperatura del planeta
[VISUAL] Foto del planeta / sol. Tabla: 2023 → 1,48 °C · 2024 → 1,60 °C · 2025 → 1,47 °C. Fuente: Copernicus (ene 2026).
[VOZ]
Un caso real. El servicio europeo Copernicus, que mide el clima del planeta, informó en enero de dos mil veintiséis que el año dos mil veinticinco fue el tercero más caliente desde que hay registros. Estuvo uno coma cuarenta y siete grados por encima de la época preindustrial. Dos mil veinticuatro estuvo en uno coma sesenta, y dos mil veintitrés, en uno coma cuarenta y ocho. Y el dato que más preocupó fue el promedio de esos tres años: por primera vez superó el grado y medio. Ese cálculo lo haces en Excel con una sola función.

## ESCENA 04 · Qué es PROMEDIO
[VISUAL] Tarjeta: "PROMEDIO = suma ÷ cantidad de números". Mini animación: 85+72+90+64+89 = 400 → 400 ÷ 5 = 80.
[VOZ]
La función promedio calcula la media aritmética. Es decir, suma todos los números y divide entre cuántos números hay. Si un estudiante sacó ochenta y cinco, setenta y dos, noventa, sesenta y cuatro y ochenta y nueve, la suma da cuatrocientos. Hay cinco notas, así que cuatrocientos entre cinco: ochenta. promedio hace esas dos cuentas en un solo paso, y se actualiza si cambias cualquier nota.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =PROMEDIO(número1;[número2];…).
[FORMULA] =PROMEDIO(B3:B7)
[VOZ]
La sintaxis es igual a la de suma. Igual, promedio, abres paréntesis, y le das el rango de números. También puedes darle varios rangos o números sueltos, separados con punto y coma. Y algo importante: promedio solo tiene en cuenta los números. Las celdas vacías y los textos los ignora. Eso es una ventaja, pero también es la trampa del principio. Ya vas a ver por qué.

## ESCENA 06 · Ejemplo 1: el promedio de un estudiante
[VISUAL] Hoja Notas: Examen 1 a 5 con 85, 72, 90, 64, 89. En B8: =PROMEDIO(B3:B7) → 80.
[FORMULA] =PROMEDIO(B3:B7)
[VOZ]
Primer ejemplo. Tengo las cinco notas de un estudiante en la columna B. Me ubico debajo y escribo: igual, promedio, B tres dos puntos B siete, cierro paréntesis y Enter. Resultado: ochenta, igual que la cuenta que hicimos a mano. Y si el profesor corrige el segundo examen y sube la nota, el promedio cambia en ese mismo instante.

## ESCENA 07 · Ejemplo 2: vacío no es lo mismo que cero
[VISUAL] Comparar: izquierda, examen 3 vacío → 77,5 (divide entre 4). Derecha, examen 3 = 0 → 62 (divide entre 5).
[VOZ]
Segundo ejemplo, y aquí está la trampa. Si el estudiante no presentó el tercer examen y dejo la celda vacía, promedio la ignora y divide entre cuatro: setenta y siete coma cinco. Pero si escribo un cero, promedio sí lo cuenta, y divide entre cinco: sesenta y dos. Ninguno de los dos está mal. Depende de tu regla. Si el examen no presentado vale cero, escribe el cero. Si está pendiente, déjala vacía. Lo importante es que decidas tú, y no que Excel decida por ti.

## ESCENA 08 · Ejemplo 3: el clima con dos decimales
[VISUAL] Hoja Clima: K3:K5 = 1,48 · 1,60 · 1,47. =PROMEDIO(K3:K5) → 1,51666667. Luego =REDONDEAR(PROMEDIO(K3:K5);2) → 1,52.
[FORMULA] =REDONDEAR(PROMEDIO(K3:K5);2)
[VOZ]
Tercer ejemplo, con los datos de Copernicus. Escribo los tres años y aplico promedio. El resultado es uno coma cincuenta y uno, seis, seis, seis… con muchos decimales. Para presentarlo bonito, lo envuelvo en redondear, con un dos para dejar dos decimales: uno coma cincuenta y dos. Más de un grado y medio. Ojo: redondear cambia el valor de verdad, mientras que los botones de quitar decimales solo cambian cómo se ve.

## ESCENA 09 · Ejemplo 4: promedio de ventas por día
[VISUAL] Hoja Ventas diarias (lunes a sábado): 320, 280, 410, 0, 350, 460. =PROMEDIO(B2:B7) y comparación con un día cerrado vacío.
[FORMULA] =PROMEDIO(B2:B7)
[VOZ]
Cuarto ejemplo, uno de negocio. Tengo las ventas de una semana, y el jueves la tienda estuvo cerrada. Si escribo cero ese día, el promedio diario baja, porque ese cero cuenta como un día de venta. Si la pregunta es cuánto vendo en un día abierto, mejor dejo el jueves vacío. Con el cero, el promedio da trescientos tres. Sin el cero, trescientos sesenta y cuatro. Mismo dato, dos preguntas distintas. Por eso, antes de calcular un promedio, pregúntate qué quieres medir.

## ESCENA 10 · Ejemplo 5: ignora los ceros con PROMEDIO.SI
[VISUAL] Misma hoja con el jueves en 0. =PROMEDIO.SI(B2:B7;">0") → 364. Píldora "Spoiler: las funciones .SI vienen en esta serie".
[FORMULA] =PROMEDIO.SI(B2:B7;">0")
[VOZ]
¿Y si la hoja ya viene con ceros, y no quieres borrarlos? Para eso existe una prima de promedio: promedio punto si. Escribo: igual, promedio punto si, el rango de ventas, punto y coma, y entre comillas: mayor que cero. Excel promedia solo los días con ventas: trescientos sesenta y cuatro, sin tocar los datos originales. Las funciones con condición, como contar si y sumar si, las vamos a ver con calma más adelante en esta misma serie, así que no te las pierdas.

## ESCENA 11 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 🏫: "Más de 20 años calculando notas". Celda vacía vs. cero.
[VOZ]
Como profesor, llevo más de veinte años calculando notas, y este es el error que más he visto en hojas de calificaciones. Un estudiante que no presentó un examen termina con mejor promedio que otro que sí lo presentó y sacó una nota baja. ¿Por qué? Porque su celda quedó vacía, y Excel simplemente no la tuvo en cuenta.

## ESCENA 12 · La trampa del promedio de promedios
[VISUAL] Tabla: Grupo A, 2 estudiantes, promedio 90 · Grupo B, 8 estudiantes, promedio 70. =PROMEDIO → 80 ❌. =SUMAPRODUCTO(O3:O4;P3:P4)/SUMA(O3:O4) → 74 ✅.
[FORMULA] =SUMAPRODUCTO(O3:O4;P3:P4)/SUMA(O3:O4)
[VOZ]
Y ahora, la trampa que te prometí: el promedio de promedios. El grupo A tiene dos estudiantes, con promedio de noventa. El grupo B tiene ocho estudiantes, con promedio de setenta. Si sacas el promedio de los dos promedios, te da ochenta. Pero es falso, porque el grupo B tiene muchos más estudiantes. El promedio real del curso es setenta y cuatro. Se calcula con suma producto de estudiantes por promedio, dividido entre el total de estudiantes. A eso se le llama promedio ponderado.

## ESCENA 13 · Errores comunes
[VISUAL] Lista: #¡DIV/0! (rango sin números) · notas guardadas como texto · rango que incluye el total.
[VOZ]
Tres errores rápidos. Uno: si el rango no tiene ningún número, promedio devuelve el error de división entre cero. Dos: si las notas se guardaron como texto, promedio no las ve. Y tres, muy común: seleccionas el rango y, sin querer, incluyes la celda del total. Ese número gigante dispara el promedio hacia arriba.

## ESCENA 14 · El truco: la barra de estado
[VISUAL] Selección de un rango; barra de estado muestra Promedio, Recuento y Suma. Píldora "Clic derecho para elegir qué ver".
[VOZ]
Un truco rápido. Si solo quieres consultar un promedio, sin escribir ninguna fórmula, selecciona las celdas y mira la barra de estado, abajo a la derecha. Excel te muestra el promedio, el recuento y la suma. Y si haces clic derecho sobre esa barra, puedes elegir que también te muestre el mínimo y el máximo.

## ESCENA 15 · Tu reto
[VISUAL] Mini hoja: tiempos de entrega 3, 5, 4, vacío, 8 días. "?"
[VOZ]
Tu reto. Tienes los días de entrega de cinco pedidos: tres, cinco, cuatro, uno pendiente que todavía no llega, y ocho. ¿Cuál es el promedio de entrega con la celda pendiente vacía? Y si alguien escribe cero en el pendiente, ¿cuánto cambia? Déjame tus dos resultados en los comentarios.

## ESCENA 16 · Resumen
[VISUAL] Resumen de 3 ideas.
[VOZ]
Repasemos. Uno: promedio suma y divide entre la cantidad de números. Dos: una celda vacía no es lo mismo que un cero, y eso cambia el resultado. Tres: nunca promedies promedios de grupos de distinto tamaño. Usa el promedio ponderado.

## ESCENA 17 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR.
[VOZ]
Si quieres profundizar, en el canal encontrarás videos que explican estos temas con mayor detalle, con pantallas reales de Excel. Y pásate por la tienda, en edwinortiz punto net barra tienda, donde vas a encontrar muchas soluciones hechas en Excel para tu trabajo.

## ESCENA 18 · Cierre
[VISUAL] Cierre: "Siguiente: la función CONTAR" + Suscríbete.
[VOZ]
En el próximo video vemos contar, y te voy a enseñar a descubrir los números que están escondidos como texto en tu hoja. Suscríbete y activa la campanita para completar la serie. Recuerda: el poder de la tecnología te va a cambiar el mundo.
