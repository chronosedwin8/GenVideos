# Ficha · Excel no es una base de datos: cuándo dar el salto (prueba con 1,1 millones de filas)

- **Canal:** edwin-o · **Serie:** Excel sin filtros (lote 4) · **Tipo:** experimento (ver `../../estructura-experimento.md`)
- **Publicación:** 2027-06-08 07:00 (UTC-5) · Shorts: 2027-06-09 12:00, 2027-06-12 12:00
- **Palabras clave:** excel no es una base de datos, limite de filas excel, excel vs sql, excel a power bi, sqlite
- **Experimento y resultados reales:** `codigo/` (resultados_com.txt)
- **Voces:** principal = Edwin (clonada) · personajes con voces sintéticas de ElevenLabs (ver `guion.md`, campo `voces`)

## Qué se probó
Abrí en Excel un archivo de 1,1 millones de ventas: cargó hasta la fila 1.048.576 y dejó por fuera 51.425. Guardé 70.000 ventas en el formato antiguo .xls y se perdieron 4.465, el mismo tipo de límite que en 2020 dejó 15.841 casos de covid sin reportar en Inglaterra. La base de datos gratuita SQLite cargó todo en 6 segundos y rechazó un duplicado. Te doy 5 señales para saber cuándo dar el salto.

## Fuentes verificadas
- Public Health England, comunicado de oct 2020, y The Register (5 oct 2020): 15.841 casos no incluidos
- Microsoft Support: especificaciones y límites de Excel
- Pruebas propias en Excel para Microsoft 365 en español (30 nov 2026); resultados en el archivo del episodio

## Aporte de Edwin (confirmar)
- La escena marcada `<!-- APORTE: confirmar -->` en `guion.md` resume una opinión o experiencia de Edwin como profe y consultor.
  Si no la reconoce, se cambia el texto y se regenera solo esa escena: `python scripts/tts_elevenlabs.py edwin-o excel-no-es-base-datos --escena NN`.

## Reglas de la serie aplicadas
- Ninguna cifra sin fuente; las respuestas de IA son reales (recreadas en pantalla con la etiqueta «respuesta real (recreada)»).
- Español neutro; nombres de funciones en la voz como se pronuncian.
- Shorts verticales nativos (guion, voz y escenas 9:16 propios); fotos e íconos de bibliotecas abiertas; efectos de sonido CC0.
