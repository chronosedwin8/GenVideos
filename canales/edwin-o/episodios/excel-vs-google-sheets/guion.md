---
canal: edwin-o
tipo: experimento
tema: Excel vs Google Sheets: ¿estás usando la herramienta equivocada? Las mismas fórmulas en los dos
slug: excel-vs-google-sheets
serie: Excel sin filtros (22)
programa: Excel para Microsoft 365 en español + Google Sheets (navegador)
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Por qué tus archivos de Excel terminan siendo un desastre?
voces: principal = Edwin · {jefe} = Jaider (el jefe que pide pasarse a Sheets)
---

<!-- Pruebas reales: codigo/resultados_sheets.txt (Google Sheets, cuenta de Edwin) y codigo/resultados_excel.txt (Excel 365 por COM), 28 nov 2026 -->

## ESCENA 01 · Provocación
[VISUAL] Misma fórmula en dos pantallas: Excel → 450 · Google Sheets → 150. Título "¿CUÁL TE MIENTE?".
[VOZ]
[curious] Escribí exactamente la misma fórmula en Excel y en Google Sheets. En Excel dio cuatrocientos cincuenta. En Google Sheets, ciento cincuenta. Ninguno mostró un error. Hoy pongo frente a frente a los dos programas, con las mismas fórmulas y los mismos datos. Y te digo cuál conviene para cada trabajo.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Excel vs Google Sheets".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a explicar por qué esa fórmula da dos resultados distintos, para que no te pase al mover un archivo.

## ESCENA 03 · Contexto
[VISUAL] Cronología: jun 2025 función AI en Google Sheets · sep 2026 Sheets sube su límite a 20 millones de celdas. Excel: 1.048.576 filas × 16.384 columnas por hoja.
[VOZ]
El contexto. Google Sheets ha crecido mucho. En junio de dos mil veinticinco agregó una función llamada A I, que le hace preguntas a Gemini desde una celda. Y en septiembre de dos mil veintiséis subió su límite a veinte millones de celdas por archivo. Excel, por su parte, permite en cada hoja un millón cuarenta y ocho mil filas por dieciséis mil columnas. Son herramientas distintas, pensadas para cosas distintas.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: un archivo que pasa de Excel a Sheets y de vuelta. Píldora "La fórmula viaja, el significado no siempre".
[VOZ]
¿Por qué importa? Porque cada vez más empresas usan las dos. El área comercial trabaja en Sheets, contabilidad en Excel, y los archivos van y vienen. Muchas fórmulas se escriben igual en los dos. Pero que se escriban igual no significa que hagan lo mismo.

## ESCENA 05 · El escenario
[VISUAL] Las mismas 12 ventas (Vendedor · Zona · Producto · Monto) en Excel y en Google Sheets. Total 2.960 en los dos.
[VOZ]
El escenario: las mismas doce ventas en los dos programas, con vendedor, zona, producto y monto. La suma da dos mil novecientos sesenta en los dos. Y el jefe dice:
{jefe}Google Sheets es gratis y todos lo pueden editar al mismo tiempo. ¿Para qué seguimos pagando Excel?{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: 17 fórmulas · las mismas en los dos · resultados anotados tal cual · sin plantillas ni complementos.
[VOZ]
Las reglas: escribí diecisiete fórmulas en Google Sheets, y las mismas en Excel. Las comunes, las modernas, y las que solo existen en uno de los dos. Anoté cada resultado tal cual, sin complementos ni extensiones.

## ESCENA 07 · Lo que funciona en los dos
[VISUAL] Lista con ✓ en ambos: SUMA · UNICOS · BUSCARX · LET · APILARV · REGEX. Nota: Sheets aceptó SUMA escrito en español.
[VOZ]
Lo que funciona en los dos: suma, únicos, buscar equis, let, apilar v y la extracción con expresiones regulares. Mismos resultados. Un detalle curioso: en Google Sheets escribí suma, en español, y también funcionó. Para el trabajo diario, la mayoría de fórmulas se comportan igual, y si vienes de Excel, en Sheets te vas a sentir en casa.

## ESCENA 08 · La fórmula que cambia de resultado
[VISUAL] =INDICE(ORDENAR(FILTRAR(A2:D13;B2:B13="Norte");4;-1);1;4) → Excel 450 · Sheets 150.
[FORMULA] =INDICE(ORDENAR(FILTRAR(A2:D13;B2:B13="Norte");4;-1);1;4)
[VOZ]
Y ahora, la fórmula del principio. Filtro las ventas de la zona Norte, las ordeno por monto con menos uno, y pido el primer monto. En Excel, menos uno significa de mayor a menor, y el primero es cuatrocientos cincuenta. En Google Sheets dio ciento cincuenta: el más pequeño.

## ESCENA 09 · Por qué pasa
[VISUAL] Excel: ORDENAR(…; columna; 1 o -1) · Sheets: SORT(…; columna; VERDADERO/FALSO = ¿ascendente?). -1 cuenta como VERDADERO. Con FALSO: Sheets 450 · Excel #¡VALOR!.
[VOZ]
¿Por qué? Porque el tercer argumento significa cosas distintas. En Excel es el orden: uno, ascendente; menos uno, descendente. En Google Sheets es una pregunta: ¿ascendente, sí o no? Y para Sheets, cualquier número distinto de cero es un sí. Lo comprobé al revés: con falso, Sheets dio cuatrocientos cincuenta, y Excel mostró el error valor. La misma fórmula, dos significados.

## ESCENA 10 · Lo que solo tiene Excel
[VISUAL] En Sheets → #NAME?: TOMAR · AGRUPARPOR · PIVOTARPOR · TEXTOANTES. En Excel ✓ (400 · 4 filas · 5 filas · "Ana").
[VOZ]
Lo que solo tiene Excel. Tomar, agrupar por, pivotar por y texto antes funcionaron en Excel. En Google Sheets, las cuatro dieron el error de nombre: no existen. Si tu informe en Excel usa agrupar por, y alguien lo abre en Sheets, esa parte del informe se rompe. Y a eso súmale Power Query y Power Pivot, que en Sheets no tienen equivalente directo.

## ESCENA 11 · Lo que solo tiene Sheets
[VISUAL] En Sheets ✓: QUERY (1.080) · GOOGLETRANSLATE ("spreadsheet") · GOOGLEFINANCE (cotización del dólar) · AI ("Alto"). En Excel → #¿NOMBRE?.
[VOZ]
Lo que solo tiene Sheets. Query, que consulta los datos con un lenguaje parecido a S Q L. Google translate, que tradujo hoja de cálculo como spreadsheet. Google finance, que trajo la cotización del dólar en el momento. Y la función A I, que en esta cuenta clasificó una venta como alta. En Excel, las cuatro dieron el error de nombre.

## ESCENA 12 · ¿Y la IA en Excel?
[VISUAL] =COPILOT(…) en el Excel de la prueba → #¿NOMBRE?. Nota (página de ayuda de Microsoft): requiere una licencia que incluya Copilot.
[VOZ]
¿Y Excel no tiene algo parecido a la función A I? Microsoft tiene una función llamada copilot, pero según su página de ayuda necesita una licencia que incluya Copilot. En el Excel de esta prueba, que no la tiene, dio el error de nombre. En este punto, hoy, Sheets lo pone más al alcance.

## ESCENA 13 · Resultado
[VISUAL] Marcador de 17 fórmulas: 7 iguales · 4 solo Excel · 4 solo Sheets · 2 (ORDENAR) con significado distinto. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado de las diecisiete fórmulas. Siete funcionaron igual en los dos. Cuatro, solo en Excel. Cuatro, solo en Sheets. Y las dos versiones de ordenar se comportaron distinto: una dio un error, que al menos se ve, y la otra dio un resultado diferente sin avisar, que es la más peligrosa de todas. Precisión: los dos programas calculan bien. Errores: el riesgo está en mover archivos de uno a otro sin revisar. Calidad: depende de la tarea, y eso es lo que vamos a ver ahora.

## ESCENA 14 · Cuándo Google Sheets
[VISUAL] Lista: muchas personas editando a la vez · formularios y datos en línea · equipos que ya trabajan en Google · costo cero para empezar.
[VOZ]
Entonces, ¿cuándo usar Google Sheets? Cuando muchas personas editan el mismo archivo al mismo tiempo, cuando los datos vienen de formularios o de internet, cuando tu equipo ya trabaja con Google, o cuando necesitas empezar sin costo. Para colaborar, es muy cómodo: ves en tiempo real quién está escribiendo y en qué celda, y el historial de versiones guarda cada cambio.

## ESCENA 15 · Cuándo Excel
[VISUAL] Lista: muchos datos · Power Query y Power Pivot · funciones como AGRUPARPOR · macros y automatización · trabajo sin conexión.
[VOZ]
¿Y cuándo Excel? Cuando trabajas con muchos datos, cuando necesitas Power Query o Power Pivot, cuando usas funciones como agrupar por o pivotar por, cuando hay macros, o cuando necesitas trabajar sin conexión. Y un dato justo: Excel también tiene versión web gratuita con una cuenta de Microsoft, y también permite editar en equipo, si guardas el archivo en OneDrive.

## ESCENA 16 · Si tu archivo viaja entre los dos
[VISUAL] Lista de chequeo: revisar fórmulas de ordenar · buscar errores de nombre · comparar dos totales · decidir cuál es el archivo "oficial".
[VOZ]
Y si tus archivos viajan entre los dos, cuatro consejos. Revisa todas las fórmulas que ordenan. Busca los errores de nombre después de abrir el archivo en el otro programa. Compara al menos dos totales antes y después. Y decide cuál de los dos es el archivo oficial, para que no existan dos versiones de la verdad.

## ESCENA 17 · ¿Herramienta equivocada?
[VISUAL] Dos columnas: "Colaborar" → Sheets · "Analizar y automatizar" → Excel. Píldora "La herramienta equivocada es la que eliges por costumbre".
[VOZ]
Entonces, ¿estás usando la herramienta equivocada? Solo si la elegiste por costumbre y no por la tarea. Para colaborar en algo sencillo, Sheets es excelente. Para analizar, limpiar y automatizar, Excel sigue siendo más completo. Y muchas veces, la mejor respuesta es usar los dos, sabiendo en qué se diferencian.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Con mis estudiantes uso Google Sheets para las actividades en grupo, porque todos ven los cambios al instante. Pero cuando el trabajo es serio, con muchos datos o con automatización, lo paso a Excel.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (Excel para análisis y automatización, Sheets para colaborar, revisar al cambiar de programa) vs Deja de hacerlo (elegir por costumbre · mover archivos sin revisar fórmulas).
[VOZ]
El veredicto: no hay un ganador absoluto. Lo que sigue valiendo: Excel para analizar y automatizar, Sheets para colaborar, y revisar siempre las fórmulas cuando un archivo cambia de programa. Lo que deberías dejar de hacer: elegir la herramienta por costumbre, y mover archivos de uno a otro como si fueran iguales.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": escribe =ORDENAR(…;1;-1) en Excel y en Sheets con los mismos datos y compara.
[VOZ]
Te dejo un reto. Escribe cinco números en Excel y en Google Sheets, y en los dos usa ordenar con menos uno al final. Compara los resultados. Ahora ya sabes por qué no coinciden.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Excel o Google Sheets?".
[VOZ]
Cuéntame en los comentarios: en tu trabajo, ¿usan Excel, Google Sheets o los dos? ¿Y alguna vez un archivo se dañó al pasar de uno a otro?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de Excel con pantallas reales que explican estas funciones con mayor profundidad. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "¿Por qué tus archivos terminan siendo un desastre?".
[VOZ]
En el próximo video mido, con números, por qué tus archivos de Excel se vuelven lentos y pesados. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
