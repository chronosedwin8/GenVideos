---
canal: edwin-o
tipo: experimento
tema: ¿VBA está muerto? Las nuevas formas de automatizar Excel en 2027, con pruebas reales (y una macro escrita por ChatGPT)
slug: vba-esta-muerto
serie: Excel sin filtros (25)
programa: Excel para Microsoft 365 en español (VBA) + chatgpt.com (plan gratuito)
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: El truco que hace tus fórmulas de Excel más fáciles de entender
voces: principal = Edwin · {ia} = Luisa (respuesta real de ChatGPT) · {jefe} = Jaider (el jefe que pide el resumen)
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt y codigo/resultados_macro.txt · macro de ChatGPT: codigo/macro_chatgpt.bas -->

## ESCENA 01 · Provocación
[VISUAL] Lápida "VBA 1993–2027" que se resquebraja: una macro se ejecuta en Excel 365. Título "¿VBA ESTÁ MUERTO?".
[VOZ]
[curious] Cada año alguien anuncia que VBA está muerto. Que las macros ya no sirven y que todo se hace con inteligencia artificial. Hoy, en noviembre de dos mil veintiséis, ejecuté macros en Excel, le pedí una a ChatGPT y medí los resultados. Te cuento qué está vivo, qué está en riesgo, y qué conviene aprender.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Macros en 2027".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a mostrar el cambio de una línea que hizo una macro cuarenta veces más rápida.

## ESCENA 03 · Contexto
[VISUAL] Cronología: 1993 VBA llega a Excel · 2022 Microsoft bloquea por defecto las macros de archivos descargados de internet · hoy: Office Scripts, Power Query, Python en Excel, IA.
[VOZ]
El contexto. VBA llegó a Excel en los años noventa, y durante décadas fue la forma de automatizar casi todo. En dos mil veintidós, Microsoft empezó a bloquear por defecto las macros de los archivos que vienen de internet, por seguridad, porque muchos ataques usaban macros. Y hoy hay alternativas: Office Scripts, Power Query, Python en Excel y la inteligencia artificial.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: miles de archivos con macros en empresas · un botón "Generar informe". Píldora "¿Aprenderlo o dejarlo?".
[VOZ]
¿Por qué importa? Porque en muchas empresas hay archivos con macros que hacen tareas críticas: informes, facturas, cierres de mes. Si VBA de verdad estuviera muerto, habría que rehacerlos. Y si no lo está, aprenderlo todavía vale la pena.

## ESCENA 05 · El escenario
[VISUAL] Hoja Ventas: 20.000 filas (Venta · Zona · Producto · Monto). Botón "Crear resumen".
[VOZ]
El escenario: una hoja con veinte mil ventas, con zona, producto y monto. Y el jefe pide lo de siempre:
{jefe}Necesito un botón que me arme el resumen por zona y producto, para no tener que hacerlo a mano cada semana.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: ¿VBA funciona hoy? · macro lenta vs macro bien escrita · macro escrita por ChatGPT · datos con trampas.
[VOZ]
Las reglas: tres pruebas. Uno: comprobar si VBA sigue funcionando en Excel trescientos sesenta y cinco. Dos: comparar una macro mal escrita con una bien escrita. Y tres: pedirle la macro a ChatGPT, ejecutarla tal cual, y revisarla con datos limpios y con datos con trampas.

## ESCENA 07 · Prueba 1: ¿sigue vivo?
[VISUAL] Editor de VBA con un módulo · Excel 16.0 · la macro se ejecuta · "30/11/2026".
[VOZ]
Prueba uno. Abrí Excel para Microsoft trescientos sesenta y cinco, actualizado, creé un módulo y ejecuté una macro. Funcionó, como siempre. VBA sigue incluido en Excel de escritorio para Windows, y los archivos con macros de hace veinte años todavía abren. Así que no, no está muerto. Pero eso no significa que esté sano.

## ESCENA 08 · Prueba 2: la macro lenta
[VISUAL] Código: For i = 2 To 20001 · Cells(i, 5).Value = … → 2,50 s.
[VOZ]
Prueba dos. Escribí una macro como la que se ve en muchos tutoriales: recorre las veinte mil filas, una por una, y escribe en cada celda si la venta es alta o normal. Tardó dos coma cinco segundos. Parece poco, pero con más datos o más columnas, esas macros se vuelven lentísimas.

## ESCENA 09 · La macro bien escrita
[VISUAL] Código: datos = Range("D2:D20001").Value · bucle en memoria · Range("F2:F20001").Value = res → 0,061 s (×41). Mismos resultados ✓.
[VOZ]
Ahora la misma lógica, bien escrita: leo toda la columna de una vez y la guardo en memoria, decido alta o normal ahí, y escribo todos los resultados de un solo golpe. Sesenta y una milésimas. Cuarenta y una veces más rápida, con exactamente los mismos resultados. El problema nunca fue VBA. Fue cómo se escribe.

## ESCENA 10 · Prueba 3: la macro de ChatGPT
[VISUAL] Chat: el pedido → respuesta real (recreada): Sub CrearResumen() … 155 líneas, con diccionarios y matrices.
[VOZ]
Prueba tres. Le pedí a ChatGPT, en su plan gratuito, la macro del jefe: una hoja de resumen con zonas en las filas, productos en las columnas, totales y formato de miles. En segundos me entregó ciento cincuenta y cinco líneas. Y la revisé antes de ejecutarla: usa matrices en memoria y diccionarios, que es la forma rápida. Mejor escrita que muchas macros que he visto en empresas.

## ESCENA 11 · Con datos limpios
[VISUAL] Hoja Resumen: Sur · Centro · Norte × Pan · Té · Café + totales. Total 9.063.009 ✓ · 0,23 s.
[VOZ]
La ejecuté con los datos limpios. Doscientas treinta milésimas de segundo, y una tabla de tres zonas por tres productos, con totales. Comparé cada celda con una suma calculada por fuera, y todas coincidieron. Nueve millones sesenta y tres mil nueve en total. Para datos limpios, perfecta.

## ESCENA 12 · Con datos con trampas
[VISUAL] Tres filas trampa: "norte" en minúscula · Monto "N/A" · Monto "1.200" como texto. Resumen: aparece una zona "norte" aparte ✗ · el N/A cuenta como 0 sin aviso ✗ · "1.200" bien ✓.
[VOZ]
Luego agregué tres filas trampa, de las que aparecen en cualquier archivo real. Una zona escrita norte, en minúscula. Un monto que dice N A. Y otro que dice mil doscientos, pero como texto. Resultado: el texto lo interpretó bien. Pero la macro creó una zona nueva llamada norte, en minúscula, separada de Norte. Y el N A lo contó como cero, sin avisar.

## ESCENA 13 · Lo que eso significa
[VISUAL] Comparar: lo que hizo la IA (estructura, velocidad) vs lo que faltó (mayúsculas, avisos). Píldora "La IA escribe VBA; tú lo revisas".
[VOZ]
¿Qué significa esto? Que la IA escribe VBA, y bastante bien. Pero no conoce tus datos. Para arreglar esos dos detalles hay que entender el código: hacer que el diccionario no distinga mayúsculas, y que la macro avise cuando un monto no es número. Y eso solo lo puede hacer alguien que sepa leer VBA.

## ESCENA 14 · Resultado
[VISUAL] Tarjetas: ¿Vive? Sí, en Excel de escritorio · Velocidad: ×41 bien escrita · IA: 155 líneas correctas con datos limpios · Trampas: 2 de 3 sin aviso.
[VOZ]
El resultado. ¿Está vivo? Sí, en Excel de escritorio. Tiempo: una macro bien escrita es cuarenta y una veces más rápida que una mal escrita. Precisión: la macro de la IA fue perfecta con datos limpios. Errores: con datos reales, dos de tres trampas pasaron sin aviso. Calidad: el código era bueno, pero necesitaba a alguien que lo entendiera.

## ESCENA 15 · Dónde VBA sí está en riesgo
[VISUAL] Lista: no funciona en Excel para la web ni en móviles · macros de archivos descargados: bloqueadas por defecto · muchas empresas las desactivan.
[VOZ]
Ahora, ¿dónde sí está en riesgo? Las macros de VBA no funcionan en Excel para la web ni en el celular. Los archivos con macros que llegan de internet vienen bloqueados por defecto, y muchas empresas desactivan las macros por seguridad. Si tu trabajo es cada vez más en la nube, VBA te sirve cada vez menos.

## ESCENA 16 · Las alternativas
[VISUAL] Tarjetas: Power Query (traer y limpiar datos) · fórmulas modernas (AGRUPARPOR, FILTRAR) · Office Scripts (Excel en la web, cuentas de trabajo) · Python en Excel.
[VOZ]
Las alternativas. Para traer y limpiar datos, Power Query hace sin código mucho de lo que antes hacían las macros. Para resúmenes, las fórmulas nuevas como agrupar por. Para automatizar en la nube, Microsoft tiene Office Scripts, que funciona con cuentas de trabajo o de estudio. Y para análisis, Python en Excel. Cada una cubre una parte, ninguna lo cubre todo.

## ESCENA 17 · Entonces, ¿qué aprender?
[VISUAL] Ruta: 1 Power Query · 2 fórmulas modernas · 3 leer VBA (y pedirlo a la IA) · 4 Office Scripts si tu empresa usa la nube.
[VOZ]
Entonces, ¿qué aprender en dos mil veintisiete? Mi recomendación: primero Power Query y las fórmulas modernas, porque resuelven sin código la mayoría de tareas. Después, aprende a leer VBA, aunque la IA lo escriba por ti, para poder revisarlo y corregirlo. Y si tu empresa trabaja en la nube, mira Office Scripts. Saber leer VBA tiene una ventaja extra: puedes pedirle a la IA cambios concretos, como que el diccionario no distinga mayúsculas, en lugar de pedirle todo de nuevo y esperar que esta vez salga bien.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Varios de los archivos más útiles que he hecho para empresas siguen funcionando con macros. Lo que cambió es que hoy, antes de escribir una macro, me pregunto si Power Query o una fórmula lo resuelven sin código.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (VBA para el escritorio, leer y revisar código, macros con matrices) vs Deja de hacerlo (macros celda por celda · pegar código de IA sin probarlo con datos reales).
[VOZ]
El veredicto: VBA no está muerto, pero ya no es la primera opción para todo. Lo que sigue valiendo: VBA para automatizar en Excel de escritorio, saber leer y revisar código, y escribir macros que trabajen en memoria. Lo que deberías dejar de hacer: macros que recorren celda por celda, y usar código de IA sin probarlo con datos reales.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": pídele a la IA una macro para tu informe y pruébala con tres filas trampa.
[VOZ]
Te dejo un reto. Pídele a la IA una macro para un informe que hagas cada semana. Antes de usarla, agrégale a tus datos tres filas trampa: una palabra en minúscula, un texto donde va un número y una celda vacía. Y mira qué hace.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Sigues usando macros?".
[VOZ]
Cuéntame en los comentarios: ¿en tu trabajo todavía se usan macros? ¿Y tú crees que VBA está muerto?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes cursos de macros y VBA, con pantallas reales de Excel, que explican estos temas con mayor profundidad. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "El truco que hace tus fórmulas fáciles de entender".
[VOZ]
En el próximo video te muestro el truco que hace tus fórmulas más fáciles de entender: nombres y la función let. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
