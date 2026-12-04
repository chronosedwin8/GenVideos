# Ficha · SI.ERROR en Excel (serie «Funciones esenciales de Excel»)

- **Canal:** edwin-o · **Tipo:** tutorial · **Playlist:** Funciones esenciales de Excel · **Publicación:** 2027-02-23 07:00 (UTC-5)
- **Duración real de la voz:** 8.5 min · voz clonada de Edwin (eleven_v3), nombres de funciones escritos como se pronuncian.
- **Programa:** Excel para Microsoft 365 en español. Separador «;», decimal «,», miles «.».

## Caso actual (verificado en la web, 28 nov 2026)
Microsoft, 27 ene 2026: el modo agente de Copilot en Excel, disponible de forma general en Windows (licencia Microsoft 365 Copilot; no en la UE ni el Reino Unido); Windows Central: ayuda a corregir fórmulas.

## Aporte de Edwin (confirmar)
Revisando archivos de empresas, ha visto reportes con SI.ERROR en todas las fórmulas: limpios, pero con totales mal desde hacía tiempo.  ← escena marcada `<!-- APORTE: confirmar -->` en guion.md.

## Datos y fórmulas (probados en el Excel 365 de Edwin por COM, 28 nov 2026)
- 1.200/30 → 40 · 800/0 → #¡DIV/0! · 950/19 → 50
- =SI.ERROR(B4/C4;0) → 0 · ;"Sin clientes"
- PROMEDIO con el 0 → 30 ❌ · =PROMEDIO(SI.ERROR(B3:B5/C3:C5;"")) → 45
- BUSCARV P-999 → #N/D → "No encontrado"
- BUSCARV columna 3 de 2 → #¡REF!; SI.ERROR lo tapa («No encontrado»); SI.ND lo deja ver
- =SUMA(B3:B5)/SUMA(C3:C5) → 60,2

## Fuentes para la descripción
- Blog de Excel de Microsoft, 27 ene 2026: el modo agente de Copilot, disponible de forma general en Excel para Windows; Windows Central sobre la corrección de fórmulas
- Microsoft Support: función SI.ERROR y función SI.ND

## Shorts
- **short-1** (43 s, vertical nativo, guion en `short-1/guion.md`) · 2027-02-24 12:00 · Adiós al #¡DIV/0! en Excel #shorts
- **short-2** (37 s, vertical nativo, guion en `short-2/guion.md`) · 2027-02-27 12:00 · SI.ERROR te puede MENTIR #shorts

## SEO
- Título: **SI.ERROR en Excel: adiós #¡DIV/0! (y cuándo NO usarlo)**
- Alternativos: Cómo quitar los errores en Excel con SI.ERROR · SI.ERROR vs SI.ND en Excel
- Etiquetas: si.error excel, si error excel, quitar errores excel, div/0 excel, si.nd excel, errores de excel, funciones de excel, fórmulas de excel, excel desde cero, excel para principiantes, trucos de excel, excel en español, curso de excel, edwin o
