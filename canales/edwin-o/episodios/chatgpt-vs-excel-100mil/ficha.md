# Ficha · ChatGPT vs Excel: ¿quién comete menos errores con 100.000 filas?

- **Canal:** edwin-o · **Serie:** Excel sin filtros (lote 2) · **Tipo:** experimento (ver `../../estructura-experimento.md`)
- **Publicación:** 2027-03-30 07:00 (UTC-5) · Shorts: 2027-03-31 12:00, 2027-04-03 12:00
- **Palabras clave:** chatgpt vs excel, chatgpt analizar datos, valores atipicos excel, csv numeros como texto, chatgpt errores
- **Experimento y resultados reales:** `codigo/` (generar.py, probar_excel.py, prompt.txt, resultados.md, resultados_excel.txt, ventas_100mil.csv, ventas_100mil.txt, verdad.py)
- **Voces:** principal = Edwin (clonada) · personajes con voces sintéticas de ElevenLabs (ver `guion.md`, campo `voces`)

## Qué se probó
Le di a ChatGPT (plan gratuito) y a Excel el mismo archivo de 100.500 ventas con cinco trampas escondidas; una de ellas, un precio cien veces más alto. ChatGPT respondió rápido y seguro… y con ese dato dentro, la tienda T10 quedó segunda en lugar de octava. Cuando le pregunté por valores atípicos, lo encontró. Excel tuvo su propio problema: el CSV trajo los precios como texto. Te muestro qué falla en cada uno y cómo revisar en segundos.

## Fuentes verificadas
- OpenAI: ChatGPT para Excel (beta 5 mar 2026; disponible en todos los planes desde el 5 may 2026)
- Prueba propia del 28 nov 2026 en chatgpt.com (plan gratuito, archivo adjunto)
- Pruebas propias en Excel para Microsoft 365 en español (28 nov 2026); resultados en el archivo del episodio

## Aporte de Edwin (confirmar)
- La escena marcada `<!-- APORTE: confirmar -->` en `guion.md` resume una opinión o experiencia de Edwin como profe y consultor.
  Si no la reconoce, se cambia el texto y se regenera solo esa escena: `python scripts/tts_elevenlabs.py edwin-o chatgpt-vs-excel-100mil --escena NN`.

## Reglas de la serie aplicadas
- Ninguna cifra sin fuente; las respuestas de IA son reales (recreadas en pantalla con la etiqueta «respuesta real (recreada)»).
- Español neutro; nombres de funciones en la voz como se pronuncian.
- Shorts verticales nativos (guion, voz y escenas 9:16 propios); fotos e íconos de bibliotecas abiertas; efectos de sonido CC0.
