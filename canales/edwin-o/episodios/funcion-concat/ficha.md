# Ficha · CONCAT en Excel (serie «Funciones esenciales de Excel»)

- **Canal:** edwin-o · **Tipo:** tutorial · **Playlist:** Funciones esenciales de Excel · **Publicación:** 2027-02-25 07:00 (UTC-5)
- **Duración real de la voz:** 8.8 min · voz clonada de Edwin (eleven_v3), nombres de funciones escritos como se pronuncian.
- **Programa:** Excel para Microsoft 365 en español. Separador «;», decimal «,», miles «.».

## Caso actual (verificado en la web, 28 nov 2026)
Mundial 2026: Kylian Mbappé, Bota de Oro con 10 goles; 22 en Mundiales (Messi 21); Messi 8, Bellingham 7, Haaland 7. Fuentes: beIN Sports, El Tiempo, SI.com (jul 2026).

## Aporte de Edwin (confirmar)
En el sistema de hojas de vida que desarrolló, los encabezados se armaban solos uniendo apellido en mayúsculas, nombre y cargo.  ← escena marcada `<!-- APORTE: confirmar -->` en guion.md.

## Datos y fórmulas (probados en el Excel 365 de Edwin por COM, 28 nov 2026)
- =CONCAT(A3;" ";B3) → Ana Torres · sin espacio → AnaTorres
- =A4&" "&B4 → Luis Rojas
- =CONCAT(F3;" anotó ";G3;" goles") → Kylian Mbappé anotó 10 goles
- =MINUSC(CONCAT(A3;".";B3;"@empresa.com")) → ana.torres@empresa.com
- =CONCAT("Total: $";C3) → Total: $1250,5 · con TEXTO(C3;"#.##0,00") → Total: $1.250,50
- Fecha: CONCAT → 46419 · TEXTO(…;"dd/mm/yyyy") → 01/02/2027 (en el Excel de Edwin "aaaa" da el día de la semana)
- =CONCAT(A3:A5) → AnaLuisMarta · UNIRCADENAS(", ";VERDADERO;A3:A5) → Ana, Luis, Marta
- Reto: P-101 | Laptop | $1.200 con TEXTO(1200;"#.##0")

## Fuentes para la descripción
- beIN Sports y El Tiempo, jul 2026: Kylian Mbappé, Bota de Oro del Mundial 2026 con 10 goles y 22 en Mundiales (Messi, 21)
- Microsoft Support: función CONCAT y función UNIRCADENAS

## Shorts
- **short-1** (42 s, vertical nativo, guion en `short-1/guion.md`) · 2027-02-26 12:00 · 100 correos con UNA fórmula en Excel #shorts
- **short-2** (38 s, vertical nativo, guion en `short-2/guion.md`) · 2027-03-01 12:00 · Tu número sale FEO al unirlo con texto #shorts

## SEO
- Título: **CONCAT en Excel: une textos, crea correos y frases automáticas**
- Alternativos: Cómo unir textos en Excel (CONCAT, & y UNIRCADENAS) · Crea 100 correos con una fórmula en Excel
- Etiquetas: concat excel, unir textos excel, concatenar excel, crear correos excel, unircadenas excel, función texto excel, funciones de excel, fórmulas de excel, excel desde cero, excel para principiantes, trucos de excel, excel en español, curso de excel, edwin o
