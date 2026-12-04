# Ficha · SI en Excel (serie «Funciones esenciales de Excel»)

- **Canal:** edwin-o · **Tipo:** tutorial · **Playlist:** Funciones esenciales de Excel · **Publicación:** 2027-02-09 07:00 (UTC-5)
- **Duración real de la voz:** 8.9 min · voz clonada de Edwin (eleven_v3), nombres de funciones escritos como se pronuncian.
- **Programa:** Excel para Microsoft 365 en español. Separador «;», decimal «,», miles «.».

## Caso actual (verificado en la web, 28 nov 2026)
Microsoft, ago 2025: función COPILOT en Excel (Insiders, licencia Copilot); Microsoft advierte no usarla en tareas que exigen exactitud o reproducibilidad (The Register, PC Gamer).

## Aporte de Edwin (confirmar)
En los simuladores de exámenes que ha programado, la lógica central es: si la respuesta es igual a la correcta, suma un punto.  ← escena marcada `<!-- APORTE: confirmar -->` en guion.md.

## Datos y fórmulas (probados en el Excel 365 de Edwin por COM, 28 nov 2026)
- =SI(B3>=60;"Aprobado";"Reprobado") → Ana 85 A · Luis 45 R · Marta 60 A · Pedro 59 R · Sofía 92 A
- =SI(F3>=1000;F3*5%;0) → 60 · 0 · 50
- =SI(J3="Pagado";"✔";"Cobrar") → «pagado» en minúscula también coincide
- SI anidado → Sofía Excelente
- =SI(Y(B5>=60;B5<70);"Por poco";"-") → Marta
- =SI(O(B3>100;C3="VIP");"Gratis";10) → Gratis · Gratis · 10
- Celda vacía → Reprobado; con SI(B8="";"";…) → vacío
- =SI(B7>="60";…) con 92 → Reprobado (número < texto)
- Sin 3.er argumento → FALSO
- SI.CONJUNTO → Excelente

## Fuentes para la descripción
- Microsoft 365 Insider Blog, ago 2025: función COPILOT en Excel; The Register y PC Gamer (ago 2025) sobre la advertencia de exactitud y reproducibilidad
- Microsoft Support: función SI

## Shorts
- **short-1** (45 s, vertical nativo, guion en `short-1/guion.md`) · 2027-02-10 12:00 · Aprobado o reprobado AUTOMÁTICO en Excel #shorts
- **short-2** (34 s, vertical nativo, guion en `short-2/guion.md`) · 2027-02-13 12:00 · Sacó 92 y salió REPROBADO 😱 #shorts

## SEO
- Título: **Función SI en Excel: 7 ejemplos claros (aprobado o reprobado y más)**
- Alternativos: Cómo usar la función SI en Excel paso a paso · SI anidado, Y, O y SI.CONJUNTO en Excel
- Etiquetas: función si excel, si en excel, si anidado excel, si con y excel, si.conjunto excel, condicionales excel, funciones de excel, fórmulas de excel, excel desde cero, excel para principiantes, trucos de excel, excel en español, curso de excel, edwin o
