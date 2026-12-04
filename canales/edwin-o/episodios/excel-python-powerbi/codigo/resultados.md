# El mismo reto en Excel, Python y Power BI · 28 nov 2026
**Reto:** 3 sucursales (Centro, Norte, Sur), cada una con su archivo de ventas (40 filas, ene–mar 2026; generar.py).
Hay que unirlas, calcular el total por producto y mes, y el total por sucursal.

## Excel 365 (probado por COM, probar_excel.py): una sola fórmula
`=LET(d;APILARV(Centro:Sur!A2:D41);PIVOTARPOR(INDICE(d;;2);MES(INDICE(d;;1));INDICE(d;;3)*INDICE(d;;4);SUMA))`
| Producto | 1 | 2 | 3 | Total |
|---|---|---|---|---|
| Café | 1224 | 1980 | 1332 | 4536 |
| Chocolate | 1524 | 2124 | 2148 | 5796 |
| Galletas | 500,5 | 572 | 435,5 | 1508 |
| Té | 1225,5 | 1016,5 | 731,5 | 2973,5 |
| Total | 4474 | 5692,5 | 4647 | 14813,5 |
- Necesita los datos ya dentro del libro (una hoja por sucursal) y un rango fijo A2:D41. Para el mes siguiente hay que pegar los datos y ampliar el rango.
- Para leer los archivos sueltos sin copiarlos, el camino de Excel es Power Query (Datos › Obtener datos › Desde carpeta).

## Python 3.14 + pandas (ejecutado, analisis.py): 12 líneas
- Mismos números: Café 1224 / 1980 / 1332; Chocolate 1524 / 2124 / 2148…
- Por sucursal: Centro 4615 · Norte 4739 · Sur 5459,5 (suma 14813,5 ✓).
- Lee cualquier cantidad de archivos `ventas_*.csv`: el mes siguiente se vuelve a ejecutar sin tocar nada.
- Requiere instalar Python y pandas y saber leer el error si algo falla.

## Power BI (no se ejecutó: no está instalado en el equipo; según la documentación oficial de Microsoft)
- Power BI Desktop es gratuito. «Obtener datos › Carpeta» usa el mismo motor de Power Query que Excel.
- Una medida DAX como `Total = SUMX(Ventas; Ventas[Cantidad] * Ventas[Precio])`, una matriz Producto × Mes y un tablero interactivo para compartir.
- Para publicar y compartir en el servicio de Power BI se necesita una licencia de pago (Pro o Premium).
- En el video se muestra como «así se haría», sin decir que se probó.

## Veredicto para el guion
- **Excel primero:** todos lo tienen. Las fórmulas modernas resuelven el reto en una línea y enseñan a pensar en datos.
- **Power BI:** si tu trabajo es presentar tableros a otros. Se aprende rápido si ya sabes Power Query.
- **Python:** si repites el proceso con muchos archivos, automatizas o vas hacia ciencia de datos. La IA ayuda a escribirlo, pero hay que entenderlo.
- No es «cuál gana», sino qué problema tienes. Los tres se conectan: Power Query está en Excel y en Power BI, y Python está dentro de Excel desde sep 2024.
