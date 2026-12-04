# Ficha · PROMEDIO en Excel (serie «Funciones esenciales de Excel»)

- **Canal:** edwin-o · **Tipo:** tutorial · **Playlist:** Funciones esenciales de Excel · **Publicación:** 2027-01-28 07:00 (UTC-5)
- **Duración real de la voz:** 8.9 min · voz clonada de Edwin (eleven_v3), nombres de funciones escritos como se pronuncian.
- **Programa:** Excel para Microsoft 365 en español. Separador «;», decimal «,», miles «.».

## Caso actual (verificado en la web, 28 nov 2026)
Copernicus (C3S), ene 2026: 2025 tercer año más cálido, +1,47 °C; 2024 +1,60; 2023 +1,48 (ERA5). Promedio 2023–2025 > 1,5 °C.

## Aporte de Edwin (confirmar)
Más de 20 años calculando notas: quien no presentó el examen termina con mejor promedio que quien sacó una nota baja (celda vacía).  ← escena marcada `<!-- APORTE: confirmar -->` en guion.md.

## Datos y fórmulas (probados en el Excel 365 de Edwin por COM, 28 nov 2026)
- =PROMEDIO(B3:B7) → 80 (85, 72, 90, 64, 89)
- Examen 3 vacío → 77,5 · con 0 → 62
- =REDONDEAR(PROMEDIO(K3:K5);2) → 1,52 (1,48; 1,60; 1,47 → 1,5167)
- Ventas 320, 280, 410, 0, 350, 460 → 303,33; sin el 0 → 364
- =PROMEDIO.SI(B2:B7;">0") → 364
- Grupos 2×90 y 8×70: promedio de promedios 80; ponderado =SUMAPRODUCTO/SUMA → 74

## Fuentes para la descripción
- Copernicus Climate Change Service (C3S), ene 2026: 2025 fue el tercer año más cálido (+1,47 °C); 2024 +1,60 °C; 2023 +1,48 °C
- Microsoft Support: función PROMEDIO

## Shorts
- **short-1** (34 s, vertical nativo, guion en `short-1/guion.md`) · 2027-01-29 12:00 · ¿Vacío o cero? Tu promedio cambia en Excel #shorts
- **short-2** (43 s, vertical nativo, guion en `short-2/guion.md`) · 2027-02-01 12:00 · El promedio de promedios te engaña #shorts

## SEO
- Título: **Función PROMEDIO en Excel: la trampa del cero y el promedio ponderado**
- Alternativos: Cómo sacar el promedio en Excel (sin errores) · PROMEDIO en Excel: celda vacía vs cero
- Etiquetas: función promedio excel, promedio en excel, promedio ponderado excel, promedio.si excel, sacar promedio excel, sumaproducto excel, funciones de excel, fórmulas de excel, excel desde cero, excel para principiantes, trucos de excel, excel en español, curso de excel, edwin o
