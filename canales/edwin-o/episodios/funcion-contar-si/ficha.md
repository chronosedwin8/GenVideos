# Ficha · CONTAR.SI en Excel (serie «Funciones esenciales de Excel»)

- **Canal:** edwin-o · **Tipo:** tutorial · **Playlist:** Funciones esenciales de Excel · **Publicación:** 2027-02-11 07:00 (UTC-5)
- **Duración real de la voz:** 8.7 min · voz clonada de Edwin (eleven_v3), nombres de funciones escritos como se pronuncian.
- **Programa:** Excel para Microsoft 365 en español. Separador «;», decimal «,», miles «.».

## Caso actual (verificado en la web, 28 nov 2026)
Microsoft 365, 2024: casillas de verificación en las celdas (Insertar > Casilla); marcada = VERDADERO. No llegan a Excel 2024 perpetuo. Fuentes: Exceljet, ICAEW.

## Aporte de Edwin (confirmar)
En sus talleres con docentes, CONTAR.SI arma un tablero de seguimiento (aprobados, en riesgo, entregas) listo para la reunión de padres.  ← escena marcada `<!-- APORTE: confirmar -->` en guion.md.

## Datos y fórmulas (probados en el Excel 365 de Edwin por COM, 28 nov 2026)
- =CONTAR.SI(D3:D12;"Aprobado") → 6 (sin distinguir mayúsculas)
- ">=80" → 3 · "<60" → 4 · ">="&J3 con 60 → 6
- "Café*" → 3 · "*café*" → 3
- =CONTAR.SI(E3:E12;VERDADERO) → 7 · /CONTARA → 70 % (con "VERDADERO" entre comillas también da 7)
- "<>Aprobado" → 4
- Duplicados: =CONTAR.SI($B$3:$B$12;B3)>1 → Ana VERDADERO
- CONTAR.SI.CONJUNTO aprobados y entregaron → 4

## Fuentes para la descripción
- Microsoft 365, 2024: casillas de verificación dentro de las celdas (Insertar > Casilla); Exceljet e ICAEW
- Microsoft Support: función CONTAR.SI

## Shorts
- **short-1** (41 s, vertical nativo, guion en `short-1/guion.md`) · 2027-02-12 12:00 · Cuenta casillas marcadas en Excel ☑️ #shorts
- **short-2** (43 s, vertical nativo, guion en `short-2/guion.md`) · 2027-02-15 12:00 · Encuentra nombres repetidos en Excel #shorts

## SEO
- Título: **CONTAR.SI en Excel: cuenta con condiciones y casillas marcadas**
- Alternativos: Cómo usar CONTAR.SI en Excel (con ejemplos) · Contar casillas de verificación en Excel
- Etiquetas: contar.si excel, contar si excel, contar casillas excel, casillas de verificación excel, encontrar duplicados excel, contar.si.conjunto, funciones de excel, fórmulas de excel, excel desde cero, excel para principiantes, trucos de excel, excel en español, curso de excel, edwin o
