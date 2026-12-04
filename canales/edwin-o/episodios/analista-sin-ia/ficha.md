# Ficha · El analista de datos que no usa IA podría quedarse atrás (prueba real con ChatGPT)

- **Canal:** edwin-o · **Serie:** Excel sin filtros (lote 3) · **Tipo:** experimento (ver `../../estructura-experimento.md`)
- **Publicación:** 2027-04-27 07:00 (UTC-5) · Shorts: 2027-04-28 12:00, 2027-05-01 12:00
- **Palabras clave:** analista de datos ia, power query chatgpt, limpiar datos power query, chatgpt codigo m, analisis de datos 2027
- **Experimento y resultados reales:** `codigo/` (__pycache__, datos.py, diag.pq, diag2.pq, diag2_resultado.txt, exportacion.csv, m_analista_v4.pq, m_chatgpt_v1.pq, m_chatgpt_v2.pq, m_chatgpt_v3.pq, m_manual_botones.pq, probar_m.py, prompt.txt, resultados.md, verdad.json)
- **Voces:** principal = Edwin (clonada) · personajes con voces sintéticas de ElevenLabs (ver `guion.md`, campo `voces`)

## Qué se probó
Limpié la misma exportación desordenada por tres caminos: sin IA, con los botones de Power Query; con ChatGPT (plan gratuito) copiando y pegando, y con ChatGPT revisando el resultado. Su primer código no cargó y leía «1.050» como 1,05; el segundo cargó, pero dejó una fecha vacía sin avisar, aunque había dicho que la convertiría; el tercero la marcó. Con un arreglo del analista, 7 de 7 filas correctas. Todo el código se ejecutó en Excel.

## Fuentes verificadas
- Foro Económico Mundial: Future of Jobs Report 2025 (ene 2025), habilidades de mayor crecimiento
- Prueba propia del 28 nov 2026 en chatgpt.com (plan gratuito); código M ejecutado en Power Query de Excel 365

## Aporte de Edwin (confirmar)
- La escena marcada `<!-- APORTE: confirmar -->` en `guion.md` resume una opinión o experiencia de Edwin como profe y consultor.
  Si no la reconoce, se cambia el texto y se regenera solo esa escena: `python scripts/tts_elevenlabs.py edwin-o analista-sin-ia --escena NN`.

## Reglas de la serie aplicadas
- Ninguna cifra sin fuente; las respuestas de IA son reales (recreadas en pantalla con la etiqueta «respuesta real (recreada)»).
- Español neutro; nombres de funciones en la voz como se pronuncian.
- Shorts verticales nativos (guion, voz y escenas 9:16 propios); fotos e íconos de bibliotecas abiertas; efectos de sonido CC0.
