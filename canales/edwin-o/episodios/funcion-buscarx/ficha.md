# Ficha · BUSCARX en Excel (serie «Funciones esenciales de Excel»)

- **Canal:** edwin-o · **Tipo:** tutorial · **Playlist:** Funciones esenciales de Excel · **Publicación:** 2027-02-18 07:00 (UTC-5)
- **Duración real de la voz:** 8.8 min · voz clonada de Edwin (eleven_v3), nombres de funciones escritos como se pronuncian.
- **Programa:** Excel para Microsoft 365 en español. Separador «;», decimal «,», miles «.».

## Caso actual (verificado en la web, 28 nov 2026)
Microsoft 365 Insider Blog: nuevos modos regex en BUSCARX y COINCIDIRX (modo de coincidencia 3), solo Microsoft 365.

## Aporte de Edwin (confirmar)
En el sistema de matrículas que desarrolló, la operación más repetida era buscar al estudiante por documento y traer sus datos.  ← escena marcada `<!-- APORTE: confirmar -->` en guion.md.

## Datos y fórmulas (probados en el Excel 365 de Edwin por COM, 28 nov 2026)
- =BUSCARX(F2;A3:A7;C3:C7) con P-103 → 310 · P-101 → 1.200
- P-999 → #N/D · con "No existe" → No existe
- =BUSCARX("Teclado";B3:B7;A3:A7) → P-104
- =BUSCARX(F2;A3:A7;B3:D7) → Monitor · 310 · 25 (se desborda)
- 37 unidades: =BUSCARX(F5;H3:H6;I3:I6;;-1) → 5 % (sin -1: #N/D)
- Historial P-102 35/38: modo de búsqueda -1 → 38
- "p-103" → 310 (no distingue mayúsculas)
- Rangos de distinto tamaño → #¡VALOR!
- "P-10[45]" con modo 3 → Teclado

## Fuentes para la descripción
- Microsoft 365 Insider Blog: nuevos modos regex para BUSCARX y COINCIDIRX (modo de coincidencia 3)
- Microsoft Support: función BUSCARX

## Shorts
- **short-1** (37 s, vertical nativo, guion en `short-1/guion.md`) · 2027-02-19 12:00 · BUSCARV nunca pudo hacer esto #shorts
- **short-2** (37 s, vertical nativo, guion en `short-2/guion.md`) · 2027-02-22 12:00 · Tabla de descuentos con BUSCARX #shorts

## SEO
- Título: **BUSCARX en Excel: la función que reemplaza a BUSCARV (fácil)**
- Alternativos: Cómo usar BUSCARX en Excel paso a paso · BUSCARX: busca a la izquierda y varias columnas
- Etiquetas: buscarx excel, buscarx, xlookup excel, buscarv vs buscarx, buscar a la izquierda excel, tabla de descuentos excel, funciones de excel, fórmulas de excel, excel desde cero, excel para principiantes, trucos de excel, excel en español, curso de excel, edwin o
