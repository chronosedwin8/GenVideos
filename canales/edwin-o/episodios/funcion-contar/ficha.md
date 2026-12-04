# Ficha · CONTAR en Excel (serie «Funciones esenciales de Excel»)

- **Canal:** edwin-o · **Tipo:** tutorial · **Playlist:** Funciones esenciales de Excel · **Publicación:** 2027-02-02 07:00 (UTC-5)
- **Duración real de la voz:** 8.5 min · voz clonada de Edwin (eleven_v3), nombres de funciones escritos como se pronuncian.
- **Programa:** Excel para Microsoft 365 en español. Separador «;», decimal «,», miles «.».

## Caso actual (verificado en la web, 28 nov 2026)
Microsoft Excel World Championship 2025 (Las Vegas, dic 2025): campeón Diarmuid Early (Irlanda); venció a Andrew Ngai, tricampeón. Fuentes: Microsoft Excel Blog, TechRadar, Esports Insider.

## Aporte de Edwin (confirmar)
Al exportar a Excel los datos de sistemas de inventario que ha desarrollado, códigos y cantidades llegan como texto; primero compara CONTAR con CONTARA.  ← escena marcada `<!-- APORTE: confirmar -->` en guion.md.

## Datos y fórmulas (probados en el Excel 365 de Edwin por COM, 28 nov 2026)
- Valores 150, vacío, 230, «Pendiente», 90, 310, «N/A», 120, vacío, 75 → CONTAR 6 · CONTARA 8 · CONTAR.BLANCO 2
- Fechas con «Sin fecha» → CONTAR 3; 01/02/2027 = 46.419
- Inventario con '180 y '95 como texto → CONTAR 3 · CONTARA 5 · SUMA 710 (real 985)
- =CONTAR(B3:B12)/FILAS(B3:B12) → 60 %
- 0 cuenta; VERDADERO en celda y "0" texto no (CONTAR(H2:H4) = 1)
- Reto: 12, «doce», vacía, fecha, 8, «N/A» → CONTAR 3 · CONTARA 5

## Fuentes para la descripción
- Microsoft Excel Blog y TechRadar, dic 2025: Diarmuid Early ganó el Microsoft Excel World Championship 2025 en Las Vegas
- Microsoft Support: función CONTAR

## Shorts
- **short-1** (43 s, vertical nativo, guion en `short-1/guion.md`) · 2027-02-03 12:00 · Excel no ve tus números (y no es un error) #shorts
- **short-2** (36 s, vertical nativo, guion en `short-2/guion.md`) · 2027-02-06 12:00 · ¿Por qué CONTAR cuenta las fechas? #shorts

## SEO
- Título: **Función CONTAR en Excel: cuenta números y descubre los falsos**
- Alternativos: CONTAR en Excel: ¿por qué cuenta menos? · Números guardados como texto en Excel: cómo encontrarlos
- Etiquetas: función contar excel, contar en excel, contar vs contara, números como texto excel, convertir texto a número excel, recuento numérico excel, funciones de excel, fórmulas de excel, excel desde cero, excel para principiantes, trucos de excel, excel en español, curso de excel, edwin o
