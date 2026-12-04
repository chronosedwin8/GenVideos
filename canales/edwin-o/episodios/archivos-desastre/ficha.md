# Ficha · ¿Por qué tus archivos de Excel terminan siendo un desastre? Lo medí

- **Canal:** edwin-o · **Serie:** Excel sin filtros (lote 3) · **Tipo:** experimento (ver `../../estructura-experimento.md`)
- **Publicación:** 2027-05-18 07:00 (UTC-5) · Shorts: 2027-05-19 12:00, 2027-05-22 12:00
- **Palabras clave:** excel lento, archivo de excel pesado, funciones volatiles excel, reducir tamaño archivo excel, control de rendimiento excel
- **Experimento y resultados reales:** `codigo/` (resultados_com.txt)
- **Voces:** principal = Edwin (clonada) · personajes con voces sintéticas de ElevenLabs (ver `guion.md`, campo `voces`)

## Qué se probó
Apliqué cuatro hábitos comunes a un archivo limpio de 20.000 ventas y medí el resultado. Una columna con INDIRECTO hizo que escribir en cualquier celda tardara 4,4 segundos (6 milésimas sin ella). Un bloque de celdas vacías con formato hizo el archivo 13 veces más pesado. Una celda olvidada llevó Ctrl+Fin a la fila 1.048.000, y 25 nombres quedaron rotos. Te muestro cómo limpiarlo, incluido el botón Control de rendimiento.

## Fuentes verificadas
- Raymond Panko (Universidad de Hawái): recopilación de auditorías de hojas de cálculo 1995–2007
- Microsoft: «Check Performance» (Control de rendimiento) en Excel para Windows (2024)
- Mediciones propias en Excel para Microsoft 365 en español (28 nov 2026)

## Aporte de Edwin (confirmar)
- La escena marcada `<!-- APORTE: confirmar -->` en `guion.md` resume una opinión o experiencia de Edwin como profe y consultor.
  Si no la reconoce, se cambia el texto y se regenera solo esa escena: `python scripts/tts_elevenlabs.py edwin-o archivos-desastre --escena NN`.

## Reglas de la serie aplicadas
- Ninguna cifra sin fuente; las respuestas de IA son reales (recreadas en pantalla con la etiqueta «respuesta real (recreada)»).
- Español neutro; nombres de funciones en la voz como se pronuncian.
- Shorts verticales nativos (guion, voz y escenas 9:16 propios); fotos e íconos de bibliotecas abiertas; efectos de sonido CC0.
