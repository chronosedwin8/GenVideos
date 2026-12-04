# Ficha · BUSCARV tiene un problema: por qué BUSCARX es mejor en muchos casos

- **Canal:** edwin-o · **Serie:** Excel sin filtros (lote 2) · **Tipo:** experimento (ver `../../estructura-experimento.md`)
- **Publicación:** 2027-04-13 07:00 (UTC-5) · Shorts: 2027-04-14 12:00, 2027-04-17 12:00
- **Palabras clave:** buscarv vs buscarx, buscarx excel, buscarv error, xlookup excel, buscarv columna insertada
- **Experimento y resultados reales:** `codigo/` (resultados_com.txt)
- **Voces:** principal = Edwin (clonada) · personajes con voces sintéticas de ElevenLabs (ver `guion.md`, campo `voces`)

## Qué se probó
Alguien insertó una columna en la tabla y BUSCARV empezó a devolver «Motor» donde debía decir 450, sin ningún error. Sin el último argumento, devolvió un dato equivocado. BUSCARX resolvió los dos casos y además busca a la izquierda, devuelve varias columnas, trae la última coincidencia y, desde 2024, acepta expresiones regulares. Y te digo cuándo BUSCARV sigue siendo la opción correcta.

## Fuentes verificadas
- Microsoft Support: BUSCARX (Microsoft 365 desde 2019–2020; Excel 2021 y posteriores)
- Microsoft: expresiones regulares en BUSCARX y COINCIDIRX (ago 2024)
- Pruebas propias en Excel para Microsoft 365 en español (28 nov 2026); resultados en el archivo del episodio

## Aporte de Edwin (confirmar)
- La escena marcada `<!-- APORTE: confirmar -->` en `guion.md` resume una opinión o experiencia de Edwin como profe y consultor.
  Si no la reconoce, se cambia el texto y se regenera solo esa escena: `python scripts/tts_elevenlabs.py edwin-o buscarv-vs-buscarx --escena NN`.

## Reglas de la serie aplicadas
- Ninguna cifra sin fuente; las respuestas de IA son reales (recreadas en pantalla con la etiqueta «respuesta real (recreada)»).
- Español neutro; nombres de funciones en la voz como se pronuncian.
- Shorts verticales nativos (guion, voz y escenas 9:16 propios); fotos e íconos de bibliotecas abiertas; efectos de sonido CC0.
