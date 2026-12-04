# Ficha · CONTARA en Excel (serie «Funciones esenciales de Excel»)

- **Canal:** edwin-o · **Tipo:** tutorial · **Playlist:** Funciones esenciales de Excel · **Publicación:** 2027-02-04 07:00 (UTC-5)
- **Duración real de la voz:** 8.6 min · voz clonada de Edwin (eleven_v3), nombres de funciones escritos como se pronuncian.
- **Programa:** Excel para Microsoft 365 en español. Separador «;», decimal «,», miles «.».

## Caso actual (verificado en la web, 28 nov 2026)
Microsoft, mar 2025: RECORTAR.RANGO (TRIMRANGE) y referencias recortadas (A:.A) disponibles para todos en Windows (Microsoft 365). En Excel de Edwin: =@RECORTAR.RANGO(…) y =CONTARA(K:.K) funcionan.

## Aporte de Edwin (confirmar)
En el colegio revisa cada semana quiénes entregaron un trabajo; cuando una lista no cuadra, casi siempre son espacios invisibles.  ← escena marcada `<!-- APORTE: confirmar -->` en guion.md.

## Datos y fórmulas (probados en el Excel 365 de Edwin por COM, 28 nov 2026)
- Lista K3:K17 con 3 vacías → CONTARA 12; tareas L3:L17 → 9; faltan 3
- =CONTAR.BLANCO(L3:L17) → 6 (incluye renglones sin nombre)
- Celda con espacio → CONTARA 3 (visibles 2); ="" también cuenta
- =SI(K3="";"";CONTARA($K$3:K3)) → 1, 2, –, 3 … 12
- =CONTARA(K3:L17) → 21
- Reto: Ana, 25, vacía, espacio, #N/D, Sí → CONTARA 5 · CONTAR 1

## Fuentes para la descripción
- Blog de Excel de Microsoft, mar 2025: RECORTAR.RANGO (TRIMRANGE) y referencias recortadas disponibles para todos en Windows (Microsoft 365)
- Microsoft Support: función CONTARA

## Shorts
- **short-1** (38 s, vertical nativo, guion en `short-1/guion.md`) · 2027-02-05 12:00 · Veo 2 nombres, Excel cuenta 3 😱 #shorts
- **short-2** (31 s, vertical nativo, guion en `short-2/guion.md`) · 2027-02-08 12:00 · ¿Quién no entregó? Una fórmula en Excel #shorts

## SEO
- Título: **Función CONTARA en Excel: cuenta listas y descubre quién falta**
- Alternativos: CONTARA en Excel: el espacio invisible que daña tu conteo · Cómo contar celdas con texto en Excel
- Etiquetas: función contara excel, contara en excel, contar celdas con texto excel, contar.blanco excel, recortar.rango excel, numeración automática excel, funciones de excel, fórmulas de excel, excel desde cero, excel para principiantes, trucos de excel, excel en español, curso de excel, edwin o
