---
canal: edwin-o
tipo: experimento
tema: ¿Por qué Excel cambia tus fechas y destruye tus datos? (y cómo evitarlo)
slug: excel-cambia-fechas
serie: Excel sin filtros (4)
programa: Excel para Microsoft 365 en español (fechas día/mes/año, listas con ;)
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿La IA convierte a cualquiera en analista de datos?
voces: principal = Edwin · {jefe} = Jaider (el compañero que manda el archivo)
---

<!-- Pruebas reales en Excel 365 de Edwin (COM): codigo/probar.py · resultados en codigo/resultados.md -->

## ESCENA 01 · Provocación
[VISUAL] Celda donde se escribe SEPT1 y se convierte en "sep-01". Título "¡FECHAS INCORRECTAS!".
[VOZ]
[curious] Escribo el código sept uno en Excel, presiono Enter… y Excel lo convierte en septiembre de dos mil uno. No me preguntó nada. Hoy te muestro por qué Excel cambia tus datos sin permiso, qué tan grave puede ser, y cómo evitarlo para siempre.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Lo que Excel cambia sin avisar".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a mostrar un archivo que convierte la mitad de una columna en fechas equivocadas y la otra mitad en texto.

## ESCENA 03 · Contexto: la ciencia contra Excel
[VISUAL] Foto de ADN / laboratorio. Cifras: "1 de cada 5" (2016) · "más del 30 %" (2021). Fuente.
[VOZ]
Esto no es un problema pequeño. En dos mil dieciséis, un estudio revisó artículos científicos de genética que publicaban listas de genes en Excel, y encontró que alrededor de uno de cada cinco tenía nombres de genes convertidos en fechas. En dos mil veintiuno, otro estudio con más de once mil artículos lo subió a más del treinta por ciento.

## ESCENA 04 · Renombraron genes humanos
[VISUAL] Cronología: ago 2020 HGNC renombra ~27 genes (SEPT1 → SEPTIN1, MARCH1 → MARCHF1) · oct 2023 Microsoft agrega la opción para desactivar la conversión.
[VOZ]
El problema llegó a tal punto que en dos mil veinte el comité que nombra los genes humanos cambió el nombre de unos veintisiete genes. sept uno pasó a llamarse septin uno, y march uno, march efe uno. Fue más fácil renombrar genes que cambiar Excel. Hasta que, en octubre de dos mil veintitrés, Microsoft agregó una opción para desactivar estas conversiones.

## ESCENA 05 · El escenario
[VISUAL] Hoja vacía con una lista de "cosas para escribir": 1-2 · 3/4 · SEPT1 · MAR1 · 00123 · tarjeta de 16 dígitos · 2E3.
[VOZ]
Pero tú no trabajas con genes. Trabajas con códigos de producto, números de documento, cuentas y fechas. Así que hice un experimento en Excel, en español: escribí doce datos típicos de oficina, exactamente como los escribirías tú, y anoté qué guardó Excel en cada celda.

## ESCENA 06 · Las reglas
[VISUAL] Lista: Excel 365 en español · escribir como siempre · revisar el valor real, no solo lo que se ve.
[VOZ]
La regla: no basta con mirar la celda. Hay que revisar qué valor guardó de verdad, porque lo que ves y lo que hay adentro no siempre es lo mismo.

## ESCENA 07 · Resultado 1: todo es una fecha
[VISUAL] Hoja: 1-2 → 1-feb · 3/4 → 3-abr · 12-10 → 12-oct. Globo "Eran tallas, no fechas".
[VOZ]
Primer grupo. Escribo uno guion dos, que podría ser una talla o un número de lote, y Excel guarda el uno de febrero. Tres barra cuatro, que puede ser una fracción, se vuelve el tres de abril. Y doce guion diez, el doce de octubre. Para Excel, cualquier cosa que parezca una fecha, es una fecha.

## ESCENA 08 · Resultado 2: los códigos con mes
[VISUAL] Hoja: SEPT1 → sep-01 · MAR1 → mar-01 · DIC1 → dic-01 · MARCH1 → MARCH1 (texto).
[VOZ]
Segundo grupo, los códigos. sept uno se volvió septiembre de dos mil uno. mar uno, marzo de dos mil uno. dic uno, diciembre de dos mil uno. Y fíjate en este detalle: march uno no cambió, porque en Excel en español march no es un mes. El problema depende del idioma de tu Excel.

## ESCENA 09 · Resultado 3: los ceros que desaparecen
[VISUAL] Hoja: 00123 → 123 · 0012345678 → 12345678. Íconos de documento de identidad y código postal.
[VOZ]
Tercer grupo: los ceros a la izquierda. Cero cero uno dos tres se vuelve ciento veintitrés. Un número de documento que empieza con ceros pierde los ceros. Si después buscas ese documento con buscar equis, no lo vas a encontrar.

## ESCENA 10 · Resultado 4: el dígito que se vuelve cero
[VISUAL] Hoja: 4111111111111111 → 4,1111E+15 → valor real 4111111111111110. Píldora "Excel guarda 15 dígitos".
[VOZ]
Cuarto, el más peligroso. Escribo un número de dieciséis dígitos, como el de una tarjeta. Excel lo muestra en notación científica, y cuando reviso el valor real, el último dígito se volvió cero. Excel trabaja con quince dígitos de precisión. Todo lo que pase de ahí se pierde, y no hay forma de recuperarlo.

## ESCENA 11 · Resultado 5: la letra E
[VISUAL] Hoja: 2E3 → 2,00E+03 → 2000. Globo "Era un código de producto".
[VOZ]
Y el quinto me encanta. El código de producto dos E tres se convierte en dos mil. ¿Por qué? Porque en notación científica, dos E tres significa dos por diez a la tres. Si tus productos tienen una E en medio de números, ten cuidado.

## ESCENA 12 · El caso del archivo CSV
[VISUAL] Mensaje del compañero + archivo pedidos.csv con fechas 04/03/2026, 04/13/2026, 12/01/2026, 01/25/2026.
[VOZ]
Ahora la prueba más común en una empresa. Un compañero te escribe:
{jefe}Te mando el archivo de pedidos que exporté del sistema. Ábrelo y saca los pedidos por mes.{/jefe}
El sistema está configurado en inglés, así que escribe las fechas como mes, día y año. Y tu Excel, en español, las lee como día, mes y año.

## ESCENA 13 · Lo que pasó
[VISUAL] Hoja abierta: P-1 → 4 de marzo ✗ · P-2 → texto · P-3 → 12 de enero ✗ · P-4 → texto.
[VOZ]
Hice doble clic y esto pasó. El tres de abril quedó como cuatro de marzo. El uno de diciembre, como doce de enero. Y las fechas donde el día era mayor que doce quedaron como texto, porque no existe el mes trece. La misma columna terminó con fechas equivocadas y con textos. Los filtros, el orden y las sumas por mes, todo falla en silencio.

## ESCENA 14 · Solución 1: antes de escribir
[VISUAL] Formato de celdas › Texto antes de escribir → 00123 se conserva. Apóstrofo: '00123.
[VOZ]
Ahora, las soluciones, todas probadas. Primera, para los datos que escribes a mano: dale formato de texto a la columna antes de escribir. Así, cero cero uno dos tres se queda tal cual, y también los dieciséis dígitos. Si es una sola celda, empieza con un apóstrofo, y Excel la guarda como texto.

## ESCENA 15 · Solución 2: la opción de 2023
[VISUAL] Archivo › Opciones › Datos › Conversión automática de datos, con sus casillas: ceros a la izquierda, 15 dígitos, letra E, fechas.
[VOZ]
Segunda: la opción que Microsoft agregó. Ve a archivo, opciones, datos, y busca conversión automática de datos. Ahí puedes desactivar, una por una, la eliminación de los ceros, los números largos en notación científica, la letra E y las fechas. Eso sí: aplica a lo que escribas o pegues después, no repara lo que ya cambió.

## ESCENA 16 · Solución 3: importar bien
[VISUAL] Datos › desde texto o CSV → editor de Power Query → Cambiar tipo › Usar configuración regional › Fecha · Inglés (Estados Unidos).
[VOZ]
Y tercera, para los archivos que vienen de otros sistemas: no los abras con doble clic. Impórtalos desde la pestaña datos, con la opción de texto o CSV. En el editor, cambia el tipo de la columna usando la configuración regional del origen, en este caso inglés de Estados Unidos. Así Excel entiende que el primer número es el mes.

## ESCENA 17 · ¿Y lo que ya se dañó?
[VISUAL] Hoja: =TEXTO(A1;"00000") → 00123. =FECHA(AÑO(A2);DIA(A2);MES(A2)) → 3 de abril. =FECHA(DERECHA(A3;4);IZQUIERDA(A3;2);EXTRAE(A3;4;2)) → 13 de abril.
[FORMULA] =TEXTO(A1;"00000") · =FECHA(AÑO(A2);DIA(A2);MES(A2)) · =FECHA(DERECHA(A3;4);IZQUIERDA(A3;2);EXTRAE(A3;4;2))
[VOZ]
¿Y si el daño ya está hecho? Hay arreglos, también probados. Si los códigos tenían cinco dígitos, la función texto con cinco ceros les devuelve los ceros. Si una fecha quedó con el día y el mes al revés, la armas otra vez con la función fecha, intercambiando día y mes. Y las que quedaron como texto, las separas con derecha, izquierda y extrae. Lo único que no tiene arreglo es el dígito dieciséis: ese se perdió.

## ESCENA 18 · Resultado
[VISUAL] Tabla final: 12 datos · 10 cambiados sin aviso · 1 se perdió para siempre (dígito 16) · 3 soluciones.
[VOZ]
El resultado del experimento: de doce datos típicos de oficina, Excel cambió diez sin avisar. Uno se perdió para siempre, el dígito dieciséis de la tarjeta. Y el archivo exportado quedó con fechas equivocadas que parecen correctas. El problema no es que Excel sea malo. Es que intenta adivinar, y a veces adivina mal.

## ESCENA 19 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Un consejo que doy siempre: los números que no se suman, como documentos, teléfonos o códigos, no son números. Son textos. Si no vas a sumarlos, guárdalos como texto desde el principio.

## ESCENA 20 · Veredicto
[VISUAL] Resumen: 1. Formato texto para identificadores · 2. Desactiva las conversiones que no necesitas · 3. Importa, no abras con doble clic.
[VOZ]
El veredicto: lo que sigue siendo valioso es entender los tipos de datos. Saber cuándo algo es un número, una fecha o un texto. Y lo que deberías dejar de hacer es abrir archivos CSV con doble clic y confiar en lo que ves. Tres hábitos y se acabó el problema.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Qué dato te ha cambiado Excel?".
[VOZ]
Cuéntame en los comentarios: ¿qué dato te ha cambiado Excel sin permiso? Tengo curiosidad por ver cuál es el más común.

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos que explican Power Query, las fechas y los formatos con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "¿La IA convierte a cualquiera en analista de datos?".
[VOZ]
En el próximo video ponemos a prueba a la inteligencia artificial con dos trampas clásicas del análisis de datos. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
