---
canal: edwin-o
tipo: experimento
tema: El problema de los datos duplicados que arruina tus informes (y por qué «Quitar duplicados» no basta)
slug: duplicados-excel
serie: Excel sin filtros (14)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Vale la pena aprender Python si la IA programa por ti?
voces: principal = Edwin · {jefe} = Jaider (la gerente que presenta el informe)
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt. Caso: experimento de 100 500 filas (chatgpt-vs-excel-100mil/codigo). -->

## ESCENA 01 · Provocación
[VISUAL] Informe de ventas con un total de 1.100 que se agrieta y muestra 600. Título "¡CUIDADO CON DUPLICADOS!".
[VOZ]
[curious] Imagina presentar un informe de ventas que está inflado casi al doble, y que nadie lo note, porque cada número, por separado, se ve perfecto. El culpable son los datos duplicados. Y lo peor: la herramienta de Excel para quitar duplicados no siempre los quita todos. Hoy te muestro por qué.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "El duplicado que sobrevive".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Quédate hasta el final, porque te voy a dar el orden correcto para limpiar duplicados sin que se te escape ninguno.

## ESCENA 03 · Contexto
[VISUAL] Recuerdo del experimento: 100 500 filas · 500 duplicados · +14.937 en las ventas.
[VOZ]
Hace unos videos le di a ChatGPT y a Excel un archivo de cien mil quinientas ventas. Tenía quinientas filas duplicadas, que inflaban las ventas en casi quince mil. Y es muy común: los duplicados aparecen cuando unes archivos de varias personas, cuando alguien pega dos veces el mismo reporte, o cuando un sistema exporta los mismos datos en dos días distintos.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: clientes contados dos veces · ventas infladas · correos enviados dos veces al mismo cliente.
[VOZ]
¿Por qué importa? Porque un duplicado no solo infla una suma. Cuenta dos veces al mismo cliente, duplica una comisión, o hace que le envíes dos veces el mismo correo a una persona. Y como los números duplicados se ven normales, nadie los busca.

## ESCENA 05 · El escenario
[VISUAL] Hoja: Ana Ruiz 100 · Luis Peña 200 · ana ruiz 100 · "Ana Ruiz " 100 · ANA RUIZ 100 · Luis Peña 200 · Marta Díaz 300.
[VOZ]
El escenario: una lista de compras de clientes que se armó copiando datos de tres personas distintas. Cada una escribió los nombres a su manera. Ana Ruiz aparece normal, en minúsculas, en mayúsculas, y una vez con un espacio al final que no se ve. Luis Peña aparece dos veces igual. Y la gerente quiere esto:
{jefe}¿Cuánto nos compraron en total y cuántos clientes distintos tenemos?{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: la verdad (3 clientes, 600) · cuatro herramientas · ¿cuál acierta?
[VOZ]
Las reglas: la respuesta correcta es tres clientes, Ana, Luis y Marta, con seiscientos en compras. Y voy a probar cuatro herramientas de Excel, para ver cuál llega a ese resultado.

## ESCENA 07 · Prueba 1: sumar sin limpiar
[VISUAL] =SUMA(B2:B8) → 1.100 (rojo) vs real 600.
[VOZ]
Prueba uno, lo que haría alguien con prisa: sumar la columna. Resultado: mil cien. Casi el doble de la realidad. Y en un informe, mil cien se ve tan razonable como seiscientos. Si ese número se usa para calcular comisiones o para comparar con el mes anterior, el error se multiplica en cada decisión que se tome con él.

## ESCENA 08 · Prueba 2: contar clientes con UNICOS
[VISUAL] =FILAS(UNICOS(A2:A8)) → 4 (rojo). La lista derramada muestra "Ana Ruiz" y "Ana Ruiz ".
[FORMULA] =FILAS(UNICOS(A2:A8))
[VOZ]
Prueba dos: contar clientes distintos con la función únicos. Resultado: cuatro. Excel trató como iguales a ana ruiz en minúsculas y en mayúsculas, porque únicos no distingue mayúsculas. Pero la Ana Ruiz con el espacio al final la contó como otra persona. Para Excel, ese espacio invisible la convierte en un cliente nuevo.

## ESCENA 09 · Prueba 3: CONTAR.SI
[VISUAL] =CONTAR.SI(A2:A8;"Ana Ruiz") → 3 (hay 4 registros de Ana).
[VOZ]
Prueba tres: contar cuántas veces aparece Ana Ruiz con contar punto si. Resultado: tres. Encuentra las versiones en minúsculas y en mayúsculas, pero no la del espacio. Hay cuatro compras de Ana, y la fórmula ve tres.

## ESCENA 10 · Prueba 4: Quitar duplicados
[VISUAL] Datos › Quitar duplicados → quedan: Ana Ruiz · Luis Peña · "Ana Ruiz " · Marta Díaz. Globo "¡Sobrevivió!".
[VOZ]
Prueba cuatro, la herramienta oficial: datos, quitar duplicados. Excel eliminó la segunda compra de Luis, y las versiones en minúsculas y mayúsculas de Ana. Pero quedaron cuatro filas, porque la Ana Ruiz con el espacio al final sobrevivió. Si sumas ahora, da setecientos, todavía cien de más.

## ESCENA 11 · Resultado
[VISUAL] Marcador: 4 herramientas · 0 llegaron a 600 sin limpiar. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado: cuatro herramientas y ninguna llegó a la respuesta correcta sin ayuda. Todas fueron rápidas, pero todas fallaron por el mismo motivo: un espacio que nadie ve. Y fíjate que ninguna mostró un error. Todas dieron un número que parecía razonable. Esa es la parte peligrosa de los duplicados: no se anuncian. Hay que salir a buscarlos, con una sospecha y con el orden correcto.

## ESCENA 12 · La solución: primero limpiar
[VISUAL] Columna auxiliar =NOMPROPIO(ESPACIOS(A2)) → "Ana Ruiz" en las 4 filas. Luego FILAS(UNICOS(ESPACIOS(A2:A8))) → 3.
[FORMULA] =NOMPROPIO(ESPACIOS(A2))
[VOZ]
La solución está en el orden. Primero se limpia, después se quitan duplicados. En una columna auxiliar uso espacios, que borra los espacios sobrantes, y nombre propio, que deja la primera letra en mayúscula. Ahora las cuatro versiones de Ana dicen exactamente lo mismo. Y únicos, aplicado sobre los nombres limpios, da tres. Tres clientes, como debía ser.

## ESCENA 13 · Y después, quitar duplicados
[VISUAL] Pegar la columna limpia como valores › Datos › Quitar duplicados → 3 clientes · 600.
[VOZ]
Después de limpiar, pego la columna como valores y ahora sí uso quitar duplicados. Quedan Ana, Luis y Marta. Y la suma da seiscientos. El mismo botón que antes falló, ahora funciona, porque los datos están limpios.

## ESCENA 14 · Cuidado: no todo lo repetido es error
[VISUAL] Dos compras iguales de Ana el mismo día con facturas distintas (F-201 y F-202) → NO son duplicados.
[VOZ]
Pero cuidado con el otro extremo. No todo lo repetido es un error. Si Ana compró dos veces lo mismo el mismo día, son dos ventas reales. Por eso, antes de borrar, busca un dato que identifique cada registro, como el número de factura. Si la factura se repite, es un duplicado. Si la factura es distinta, es otra venta.

## ESCENA 15 · El truco para verlos antes de borrar
[VISUAL] Inicio › Formato condicional › Reglas para resaltar celdas › Valores duplicados. Columna Control: =CONTAR.SI($C$2:$C$100;C2)>1.
[VOZ]
Y un truco para ver los duplicados antes de borrarlos. En inicio, formato condicional, reglas para resaltar celdas, valores duplicados. Excel los pinta de color y tú decides. O agrega una columna de control con contar punto si sobre el número de factura: si es mayor que uno, esa factura está repetida.

## ESCENA 16 · Elegir la columna clave
[VISUAL] Cuadro "Quitar duplicados" con casillas por columna: solo "Factura" marcada.
[VOZ]
Un detalle del cuadro de quitar duplicados que mucha gente pasa por alto: tiene una casilla por cada columna. Si las dejas todas marcadas, Excel solo borra las filas idénticas en todo. Si marcas solo la columna del número de factura, borra las filas que repiten factura, aunque cambie otro dato. Elegir bien esa columna clave es la mitad del trabajo.

## ESCENA 17 · Bonus: los que aparecen una sola vez
[VISUAL] =UNICOS(ESPACIOS(A2:A8);;VERDADERO) → Marta Díaz.
[FORMULA] =UNICOS(ESPACIOS(A2:A8);;VERDADERO)
[VOZ]
Y un bonus de la función únicos. Su tercer argumento, si escribes verdadero, devuelve solo los valores que aparecen exactamente una vez. En mi lista limpia, el resultado es Marta Díaz, la única clienta que compró una sola vez. Es perfecto para encontrar clientes nuevos, o productos que se vendieron una única vez.

## ESCENA 18 · Ojo con Power Query
[VISUAL] Comparar: Excel (Quitar duplicados no distingue mayúsculas) vs Power Query (sí distingue: "ANA RUIZ" ≠ "Ana Ruiz").
[VOZ]
Y si limpias con Power Query, ten en cuenta una diferencia. Allí quitar duplicados sí distingue mayúsculas y minúsculas: ANA RUIZ en mayúsculas y Ana Ruiz quedan como dos clientes. Por eso, en Power Query también conviene limpiar primero, recortando espacios y unificando mayúsculas, antes de quitar duplicados.

## ESCENA 19 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Mi orden de limpieza siempre es el mismo: espacios, mayúsculas, y solo al final, quitar duplicados. Si lo haces al revés, te quedan duplicados escondidos.

## ESCENA 20 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (limpiar antes de quitar duplicados, usar un identificador único) vs Deja de hacerlo (confiar en «Quitar duplicados» con datos sucios).
[VOZ]
El veredicto: quitar duplicados es una gran herramienta, pero no es mágica. Lo que sigue valiendo: limpiar primero con espacios y nombre propio, y tener un identificador único para cada registro. Lo que deberías dejar de hacer: presionar quitar duplicados sobre datos sucios y confiar en que ya está todo bien.

## ESCENA 21 · Tu reto
[VISUAL] Tarjeta "Tu reto": =FILAS(UNICOS(A:A)) vs =FILAS(UNICOS(ESPACIOS(A:A))) en tu propia lista.
[VOZ]
Te dejo un reto. En cualquier lista de clientes que tengas, calcula filas de únicos con la columna tal cual, y después con espacios. Si los dos números son distintos, tienes duplicados escondidos.

## ESCENA 22 · Debate
[VISUAL] Píldora "💬 ¿Cuántos duplicados escondidos encontraste?".
[VOZ]
Haz la prueba y cuéntame en los comentarios: ¿cuántos duplicados escondidos encontraste?

## ESCENA 23 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de limpieza de datos, de Power Query y de la función únicos que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 24 · Cierre
[VISUAL] Cierre con próximo video: "¿Python si la IA programa por ti?".
[VOZ]
En el próximo video le pido a ChatGPT un programa de Python, lo ejecuto con datos reales, y te muestro lo que encontré. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
