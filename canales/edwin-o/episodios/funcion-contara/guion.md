---
canal: edwin-o
tipo: tutorial
tema: La función CONTARA en Excel
slug: funcion-contara
serie: Funciones esenciales de Excel (4 de 10)
programa: Excel para Microsoft 365 en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026; revisa al final
siguiente_video: La función SI (funcion-si)
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). RECORTAR.RANGO = TRIMRANGE. -->

## ESCENA 01 · Gancho
[VISUAL] Lista de asistencia con 15 filas y huecos. =CONTARA → 12. Luego "¿Quién no entregó?" → 3 nombres resaltados.
[VOZ]
[curious] ¿Cuántas personas hay en esta lista? ¿Y cuántas no han entregado la tarea? [excited] Con dos fórmulas cortas lo sabes en un segundo, sin contar con el dedo en la pantalla. Hoy te muestro contara, la función que cuenta todo lo que no está vacío.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "CONTARA" + píldora "4 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Este es el cuarto video de la serie de funciones esenciales de Excel. En el anterior vimos contar, que solo cuenta números. Hoy vemos a su hermana, contara, que cuenta textos, números, fechas, y hasta cosas que no se ven. Quédate hasta el final, porque te voy a mostrar el truco nuevo de Excel para contar columnas completas sin que tu archivo se ponga lento.

## ESCENA 03 · El caso: el punto que recorta rangos
[VISUAL] Tarjeta: "Marzo 2025 · Microsoft 365: RECORTAR.RANGO y las referencias recortadas (A:.A)". Fuente: blog de Excel de Microsoft.
[VOZ]
Un caso reciente. En marzo de dos mil veinticinco, Microsoft habilitó para todos los usuarios de Excel trescientos sesenta y cinco en Windows una función llamada recortar rango, y un atajo que se escribe con un simple punto. Su objetivo es resolver un problema muy viejo: cuando usas la columna completa en una fórmula, Excel revisa más de un millón de filas, aunque solo uses cien. Con el punto, Excel recorta el rango hasta donde realmente hay datos. Y una de las funciones que más se beneficia de eso es la de hoy.

## ESCENA 04 · Qué es CONTARA
[VISUAL] Tarjeta: "CONTARA: cuenta las celdas que NO están vacías". Íconos: texto ✅, número ✅, fecha ✅, error ✅, vacía ❌.
[VOZ]
La función contara cuenta cuántas celdas de un rango no están vacías. La A del final viene de la palabra en inglés all, todo. A contara no le importa qué hay en la celda: un nombre, un número, una fecha, un error, o un sí. Si la celda tiene algo, cuenta. Solo deja por fuera las celdas que están realmente vacías. Por eso es la función ideal para responder preguntas como: cuántos clientes tengo registrados, cuántas personas llenaron el formulario, o cuántos productos tiene mi inventario.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =CONTARA(valor1;[valor2];…).
[FORMULA] =CONTARA(K3:K17)
[VOZ]
Se escribe igual que contar. Igual, contara, abres paréntesis, y le das el rango. También acepta varios rangos separados con punto y coma. La diferencia está en lo que cuenta: contar solo números, contara cualquier cosa. Por eso, para listas de nombres, productos o clientes, contara es la que necesitas.

## ESCENA 06 · Ejemplo 1: la lista de asistencia
[VISUAL] Hoja Asistencia: K3:K17 con 12 nombres y 3 huecos. =CONTARA(K3:K17) → 12.
[FORMULA] =CONTARA(K3:K17)
[VOZ]
Primer ejemplo. Tengo una lista de asistencia con quince renglones, pero algunos están vacíos. Escribo: igual, contara, K tres dos puntos K diecisiete, y Enter. Resultado: doce personas. Si hubiera usado contar, me habría dado cero, porque los nombres son texto. Y si mañana agrego a alguien en un renglón vacío, el conteo sube a trece solito.

## ESCENA 07 · Ejemplo 2: ¿quién entregó la tarea?
[VISUAL] Columna "Tarea" con "Sí" en 9 filas. =CONTARA(L3:L17) → 9. =CONTARA(K3:K17)-CONTARA(L3:L17) → 3 faltan.
[FORMULA] =CONTARA(K3:K17)-CONTARA(L3:L17)
[VOZ]
Segundo ejemplo. Al lado de cada nombre, escribo sí cuando la persona entrega la tarea. contara sobre esa columna me dice cuántas tareas llegaron: nueve. ¿Y cuántas faltan? Resto: contara de los nombres, menos contara de las tareas. Doce menos nueve: faltan tres. Y con un formato condicional, puedo pintar de rojo a esas tres personas para recordarles.

## ESCENA 08 · Ejemplo 3: CONTAR.BLANCO, la otra cara
[VISUAL] =CONTAR.BLANCO(L3:L17) → 6. Globo: "Ojo: incluye los 3 renglones sin nombre".
[FORMULA] =CONTAR.BLANCO(L3:L17)
[VOZ]
Tercer ejemplo. Si lo que quieres es contar las celdas vacías, existe contar punto blanco. Sobre la columna de tareas me da seis. ¿Seis? Sí, porque también cuenta los tres renglones que no tienen nombre. Por eso, en este caso, la resta del ejemplo anterior es más precisa. Moraleja: antes de confiar en un número, piensa qué celdas está mirando la fórmula.

## ESCENA 09 · Ejemplo 4: el espacio invisible
[VISUAL] Tres celdas: "Ana", " " (espacio, se ve vacía), "Luis". =CONTARA → 3. Lupa sobre la celda del medio: "un espacio". Luego =”” también cuenta.
[VOZ]
Cuarto ejemplo, y es una trampa clásica. Aquí veo dos nombres y una celda vacía, pero contara me dice tres. ¿Qué pasó? La celda del medio no está vacía: tiene un espacio. No se ve, pero existe, y contara lo cuenta. Lo mismo pasa con una fórmula que devuelve comillas vacías: parece vacía, pero tiene algo. La solución: selecciona esas celdas y presiona la tecla Suprimir, para dejarlas vacías de verdad.

## ESCENA 10 · Ejemplo 5: la columna completa con el punto
[VISUAL] =CONTARA(K:K)-1 frente a =CONTARA(K:.K). Globo sobre el punto: "Recorta hasta la última fila con datos".
[FORMULA] =CONTARA(K:.K)
[VOZ]
Quinto ejemplo, con la novedad del principio. Si tu lista crece cada semana, puedes contar la columna completa: contara de K dos puntos K, y le restas uno por el encabezado. Funciona, pero Excel revisa la columna entera. En Excel trescientos sesenta y cinco, escribe un punto justo después de los dos puntos: K, dos puntos, punto, K. Ahora Excel solo mira hasta la última fila con datos. Ojo: la fórmula solo funciona en Excel trescientos sesenta y cinco.

## ESCENA 11 · Ejemplo 6: numeración automática
[VISUAL] Columna J "N.º": =SI(K3="";"";CONTARA($K$3:K3)) arrastrada → 1, 2, (vacío), 3, 4… se salta los renglones vacíos.
[FORMULA] =SI(K3="";"";CONTARA($K$3:K3))
[VOZ]
Sexto ejemplo, uno que impresiona. Quiero numerar la lista, pero saltando los renglones vacíos. Escribo: si, K tres igual a comillas vacías, entonces comillas vacías; si no, contara desde K tres fijo, hasta K tres. Fíjate que solo el inicio del rango lleva signos de dólar. Al arrastrar, el rango crece fila por fila, y contara va contando cuántos nombres lleva. Resultado: uno, dos, el renglón vacío queda sin número, tres, cuatro… Y si agregas un nombre, la numeración se reacomoda sola.

## ESCENA 12 · Pregunta frecuente: ¿cuenta celdas o filas?
[VISUAL] =CONTARA(K3:L17) → 21 (12 nombres + 9 tareas). Globo: "Cuenta celdas, no personas".
[FORMULA] =CONTARA(K3:L17)
[VOZ]
Una pregunta frecuente: si le doy dos columnas, ¿contara cuenta personas? No. Cuenta celdas. Si selecciono los nombres y las tareas juntos, me da veintiuno: doce nombres más nueve tareas. Por eso, para contar personas, usa solo la columna de nombres, o la columna que siempre se llena.

## ESCENA 13 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 🏫: "En el colegio, cada semana…". Lista de entregas con CONTARA.
[VOZ]
En el colegio uso esta combinación todo el tiempo. Cada semana reviso quiénes entregaron un trabajo, y en vez de contar uno por uno, la hoja me dice cuántos llegaron y cuántos faltan. Además, cuando alguien me pasa una lista que no cuadra, lo primero que reviso son los espacios invisibles. Casi siempre ese es el problema.

## ESCENA 14 · Errores comunes
[VISUAL] Lista: espacios y comillas vacías · contar el encabezado · usar CONTARA para números con textos mezclados.
[VOZ]
Tres errores comunes. Uno: los espacios y las fórmulas con comillas vacías, que hacen que contara cuente de más. Dos: incluir el encabezado en el rango. Si cuentas la columna completa, recuerda restar uno. Y tres: usar contara cuando solo quieres los números. Si una columna de precios tiene la palabra pendiente, contara la cuenta como si fuera un precio.

## ESCENA 15 · El truco: Recuento en la barra de estado
[VISUAL] Selección de la lista: barra de estado "Recuento: 12".
[VOZ]
El truco rápido: selecciona tu lista y mira la barra de estado. El valor que dice Recuento funciona igual que contara. Es perfecto para un conteo rápido, sin escribir fórmulas. Pero cuando necesites que el número quede en la hoja y se actualice solo, usa la fórmula.

## ESCENA 16 · Tu reto
[VISUAL] Mini hoja: "Ana", 25, vacío, " ", #N/D, "Sí". "?"
[VOZ]
Tu reto. En una columna tienes: el nombre Ana, el número veinticinco, una celda vacía, una celda con un espacio, un error ene de, y la palabra sí. ¿Cuánto da contara? ¿Y cuánto da contar? Escríbeme tus dos respuestas en los comentarios.

## ESCENA 17 · Resumen
[VISUAL] Resumen de 3 ideas.
[VOZ]
Repasemos. Uno: contara cuenta todo lo que no está vacío, sea texto, número o error. Dos: con una resta de dos contara sabes cuántos faltan. Tres: cuidado con los espacios invisibles, y en Excel trescientos sesenta y cinco, usa el punto para contar columnas completas.

## ESCENA 18 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR.
[VOZ]
Si quieres ver estos temas con mayor profundidad, en el canal encontrarás videos con pantallas reales de Excel. Y pásate por la tienda, en edwinortiz punto net barra tienda, donde encontrarás muchas soluciones hechas en Excel.

## ESCENA 19 · Cierre
[VISUAL] Cierre: "Siguiente: la función SI" + Suscríbete.
[VOZ]
En el próximo video llega una de las más poderosas: la función si, para que tus hojas tomen decisiones solas. Suscríbete y activa la campanita para no perdértela. Recuerda: el poder de la tecnología te va a cambiar el mundo.
