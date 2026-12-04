# Ficha · ¿VBA está muerto? Lo puse a prueba en 2027 (y le pedí una macro a ChatGPT)

- **Canal:** edwin-o · **Serie:** Excel sin filtros (lote 4) · **Tipo:** experimento (ver `../../estructura-experimento.md`)
- **Publicación:** 2027-05-25 07:00 (UTC-5) · Shorts: 2027-05-26 12:00, 2027-05-29 12:00
- **Palabras clave:** vba esta muerto, macros excel 2027, vba excel, macro chatgpt, office scripts
- **Experimento y resultados reales:** `codigo/` (macro_chatgpt.bas, probar_macro.py, resultados_com.txt, resultados_macro.txt)
- **Voces:** principal = Edwin (clonada) · personajes con voces sintéticas de ElevenLabs (ver `guion.md`, campo `voces`)

## Qué se probó
Ejecuté macros de VBA en Excel para Microsoft 365 en noviembre de 2026: siguen funcionando. Una macro que recorre 20.000 filas celda por celda tardó 2,5 s; la misma lógica en memoria, 0,061 s (41 veces más rápida). Y le pedí a ChatGPT (plan gratuito) la macro de un resumen: con datos limpios fue exacta, pero con datos reales creó una zona aparte por una minúscula y contó «N/A» como cero sin avisar.

## Fuentes verificadas
- Microsoft: las macros de VBA de archivos descargados de internet se bloquean por defecto en Office (anuncio de feb 2022)
- Prueba propia en chatgpt.com (plan gratuito), 30 nov 2026; macro ejecutada en Excel 365
- Pruebas propias en Excel para Microsoft 365 en español (30 nov 2026); resultados en el archivo del episodio

## Aporte de Edwin (confirmar)
- La escena marcada `<!-- APORTE: confirmar -->` en `guion.md` resume una opinión o experiencia de Edwin como profe y consultor.
  Si no la reconoce, se cambia el texto y se regenera solo esa escena: `python scripts/tts_elevenlabs.py edwin-o vba-esta-muerto --escena NN`.

## Reglas de la serie aplicadas
- Ninguna cifra sin fuente; las respuestas de IA son reales (recreadas en pantalla con la etiqueta «respuesta real (recreada)»).
- Español neutro; nombres de funciones en la voz como se pronuncian.
- Shorts verticales nativos (guion, voz y escenas 9:16 propios); fotos e íconos de bibliotecas abiertas; efectos de sonido CC0.
