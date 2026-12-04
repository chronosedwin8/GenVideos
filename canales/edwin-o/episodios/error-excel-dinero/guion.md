---
canal: edwin-o
tipo: experimento
tema: El error de Excel que puede hacerte perder mucho dinero (3 casos reales y cómo evitarlos)
slug: error-excel-dinero
serie: Excel sin filtros (8)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ChatGPT vs. Excel con 100 000 filas (lote 2)
voces: principal = Edwin · {noticiero} = JC (titulares de los casos) · {jefe} = Jaider
---

<!-- Réplicas probadas en Excel 365 real (COM): codigo/probar.py · codigo/resultados_com.txt. Fuentes en ficha.md. -->

## ESCENA 01 · Provocación
[VISUAL] Título "¡MILLONES PERDIDOS!" con billetes que se desvanecen y una celda de Excel.
[VOZ]
[curious] Un signo menos. Una división mal hecha. Unas filas pegadas en el lugar equivocado. Errores que cualquiera comete un lunes por la mañana, y que a empresas reales les costaron millones. Hoy te cuento tres casos verdaderos, los repito en Excel delante de ti, y te doy los controles para que no te pase.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Errores caros".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a dar una lista de cinco controles que puedes aplicar hoy mismo en cualquier archivo que maneje dinero.

## ESCENA 03 · Contexto
[VISUAL] Íconos: banco · fondo de inversión · empresa de energía. Píldora "Ninguno fue un virus ni un ataque".
[VOZ]
¿Por qué hablar de esto en dos mil veintisiete? Porque hoy más gente que nunca toma decisiones con hojas de cálculo, y ahora también con fórmulas que escribe la inteligencia artificial. Y los tres casos que vas a ver tienen algo en común: ninguno fue un virus ni un ataque. Fueron errores humanos en Excel que nadie revisó a tiempo.

## ESCENA 04 · Caso 1: el signo menos
[VISUAL] Foto de Wall Street / bolsa. Titular estilo noticiero: "Fidelity, 1994".
[VOZ]
Primer caso.
{noticiero}Diciembre de mil novecientos noventa y cuatro. El fondo de inversión Magellan, de Fidelity, anuncia que no pagará el dividendo de fin de año que había estimado.{/noticiero}
¿La razón? Un error en una hoja de cálculo de impuestos.

## ESCENA 05 · Qué pasó
[VISUAL] Celda con −1.300 millones que pierde el signo y se vuelve +1.300 millones. Cifra "2.600 millones de diferencia".
[VOZ]
Un contador registró una pérdida de mil trescientos millones de dólares, pero sin el signo menos. Así, la pérdida se convirtió en una ganancia de mil trescientos millones. La diferencia entre lo que debía ser y lo que quedó: dos mil seiscientos millones de dólares. El fondo tuvo que comunicar a sus inversionistas que el dividendo anunciado no se pagaría.

## ESCENA 06 · La réplica
[VISUAL] Hoja: A5 = −1,3 · B5 = 1,3 → diferencia 2,6. Píldora "Un solo carácter".
[VOZ]
Lo repetí en Excel. Menos uno coma tres contra uno coma tres. La diferencia entre las dos celdas: dos coma seis. Un solo carácter, el guion del signo menos, y la cifra cambia en el doble del valor. Y lo peor: los dos números se ven perfectamente normales.

## ESCENA 07 · Caso 2: la división equivocada
[VISUAL] Foto de un edificio bancario. Titular: "JPMorgan, 2012 · la ballena de Londres".
[VOZ]
Segundo caso, el más famoso.
{noticiero}Dos mil doce. JPMorgan Chase reporta pérdidas de unos seis mil doscientos millones de dólares por las operaciones de un operador apodado la ballena de Londres.{/noticiero}
Las causas fueron muchas. Pero el informe interno del banco encontró un error en la hoja de cálculo que medía el riesgo.

## ESCENA 08 · Qué pasó
[VISUAL] Fórmula: (tasa nueva − tasa vieja) / PROMEDIO → 0,40 vs (tasa nueva − tasa vieja) / SUMA → 0,20. Píldora "El riesgo se veía la mitad".
[VOZ]
En un paso del modelo, la fórmula tenía que dividir entre el promedio de dos tasas, y dividía entre su suma. Según el informe, eso redujo la volatilidad calculada más o menos a la mitad. Es decir, el riesgo se veía más pequeño de lo que era. El modelo, además, dependía de copiar y pegar datos a mano en hojas de cálculo. El informe lo describió como un proceso propenso a errores, y el banco dejó de usar ese modelo en dos mil doce, después de descubrir los fallos. Ojo: el error de la fórmula no causó por sí solo la pérdida, pero hizo que el riesgo pareciera menor justo cuando más importaba.

## ESCENA 09 · La réplica
[VISUAL] Hoja: tasa vieja 2 %, tasa nueva 3 %. Con PROMEDIO: 0,4. Con SUMA: 0,2. "La mitad".
[VOZ]
Lo repetí con números sencillos. Tasa vieja, dos por ciento. Tasa nueva, tres por ciento. Si divido el cambio entre el promedio, el resultado es cero coma cuatro. Si lo divido entre la suma, cero coma dos. Exactamente la mitad. Una palabra distinta en la fórmula, suma en lugar de promedio, y el riesgo aparece reducido a la mitad.

## ESCENA 10 · Caso 3: las filas corridas
[VISUAL] Foto de torres de energía eléctrica. Titular: "TransAlta, 2003".
[VOZ]
Tercer caso.
{noticiero}Junio de dos mil tres. La empresa de energía TransAlta anuncia una pérdida de veinticuatro millones de dólares por un error administrativo en una subasta de contratos de transmisión eléctrica.{/noticiero}
Su director ejecutivo lo describió, literalmente, como un error de cortar y pegar en una hoja de Excel.

## ESCENA 11 · Qué pasó
[VISUAL] Dos columnas: Contrato / Precio ofertado. Las filas se desalinean y los precios quedan frente a contratos equivocados.
[VOZ]
Al preparar las ofertas, unas filas quedaron desalineadas, y la empresa terminó comprando más contratos de los que quería, a precios más altos. Y como las ofertas no se podían retirar una vez enviadas, no hubo marcha atrás.

## ESCENA 12 · La réplica
[VISUAL] Hoja: Producto / Precio. Se ordena SOLO la columna Precio → Cable 450, Tornillo 80, Motor 12, Batería 1. Diálogo "Ampliar la selección".
[VOZ]
Te muestro un error parecido, muy común en cualquier oficina. Tengo productos y precios: cable, doce. Tornillo, uno. Motor, cuatrocientos cincuenta. Batería, ochenta. Si selecciono solo la columna de precios y la ordeno, los precios se mueven, pero los productos no. Ahora el cable cuesta cuatrocientos cincuenta y el motor, doce. Excel lo advierte, y ofrece ampliar la selección. Pero si eliges continuar con la selección actual, los datos quedan mezclados para siempre.

## ESCENA 13 · Resultado del experimento
[VISUAL] Tabla de 3 casos: error · réplica en Excel · por qué nadie lo vio. Criterios: tiempo para cometerlo · tiempo para detectarlo.
[VOZ]
El resultado. Los tres errores se cometen en menos de un segundo: borrar un signo, escribir suma en vez de promedio, ordenar la columna equivocada. Ninguno muestra un mensaje de error, porque para Excel son operaciones válidas. Y en los tres casos, el problema no fue solo el error, sino que nadie lo detectó a tiempo. Ahí está la verdadera lección. Un error que se detecta en cinco minutos cuesta cinco minutos. El mismo error, detectado meses después, puede costar millones. Y casi siempre había alguna señal: un número que no cuadraba, una cifra demasiado buena o un riesgo que de pronto parecía muy pequeño. Las señales estaban ahí. Faltó alguien que se detuviera a mirarlas.

## ESCENA 14 · Control 1 y 2
[VISUAL] Lista: 1. Totales de control (el mismo total por dos caminos) · 2. Revisión por otra persona.
[VOZ]
Entonces, los cinco controles. Uno: totales de control. Calcula el mismo resultado por dos caminos distintos y compara. Si no coinciden, algo está mal. Dos: que otra persona revise. En los bancos se le llama el principio de los cuatro ojos. Un archivo que maneja dinero nunca debería pasar por una sola persona.

## ESCENA 15 · Control 3 y 4
[VISUAL] Lista: 3. Conecta, no copies y pegues (Power Query, tablas) · 4. Reglas de signo y validación de datos.
[VOZ]
Tres: conecta los datos en lugar de copiarlos y pegarlos a mano. Power Query y las tablas reducen muchísimo los errores de filas corridas. Cuatro: define reglas claras para los signos, por ejemplo, las pérdidas siempre en negativo, y usa validación de datos y formato condicional para que un signo equivocado salte a la vista.

## ESCENA 16 · Control 5
[VISUAL] Revisar › Proteger hoja, con las celdas de fórmulas bloqueadas y las de datos desbloqueadas.
[VOZ]
Y cinco: protege las fórmulas. Desbloquea solo las celdas donde se escriben datos y protege la hoja. Así nadie borra un signo o cambia una fórmula por accidente. Además, cuando ordenes, selecciona siempre la tabla completa, o mejor, usa una tabla con control T, que ordena todas las columnas juntas.

## ESCENA 17 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
En las empresas donde he trabajado como consultor, el error más caro casi nunca fue una fórmula complicada. Fue una fórmula sencilla que nadie revisó porque todos confiaban en el archivo.

## ESCENA 18 · Veredicto
[VISUAL] Resumen: "Excel no se equivoca: hace exactamente lo que le pides" + los 5 controles en una pantalla.
[VOZ]
El veredicto: Excel casi nunca se equivoca. Hace exactamente lo que le pides, incluso cuando le pides algo equivocado. Lo que sigue valiendo, y vale millones, es la disciplina de revisar: totales de control, otra persona, datos conectados, reglas de signos y fórmulas protegidas. Y lo que deberías dejar de hacer: confiar en un archivo solo porque siempre ha funcionado.

## ESCENA 19 · Debate
[VISUAL] Píldora "💬 ¿Cuál ha sido tu error más caro en Excel?".
[VOZ]
Te leo en los comentarios: ¿cuál ha sido el error más caro que has visto en una hoja de Excel? No hace falta que sea de millones.

## ESCENA 20 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de validación de datos, protección de hojas y Power Query que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 21 · Cierre
[VISUAL] Cierre: "Próximo lote de Excel sin filtros".
[VOZ]
Este fue el último video de este primer bloque de Excel sin filtros, y lo que viene es todavía más interesante. Suscríbete y activa la campana para no perderte nada. Y recuerda: vamos en busca del poder tecnológico.
