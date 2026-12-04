# Ficha · El truco que hace tus fórmulas de Excel más fáciles de entender (nombres y LET)

- **Canal:** edwin-o · **Serie:** Excel sin filtros (lote 4) · **Tipo:** experimento (ver `../../estructura-experimento.md`)
- **Publicación:** 2027-05-27 07:00 (UTC-5) · Shorts: 2027-05-28 12:00, 2027-05-31 12:00
- **Palabras clave:** funcion let excel, nombres definidos excel, administrador de nombres, formulas faciles excel, buscarx let
- **Experimento y resultados reales:** `codigo/` (resultados_com.txt)
- **Voces:** principal = Edwin (clonada) · personajes con voces sintéticas de ElevenLabs (ver `guion.md`, campo `voces`)

## Qué se probó
Escribí la misma fórmula de tres formas en 20.000 filas: la tradicional (181 caracteres, con BUSCARX repetido tres veces), con LET (112) y con LET y nombres (93). Las tres dieron los mismos resultados y la velocidad fue prácticamente igual. La diferencia de verdad: con un nombre, cambiar el IVA es tocar una celda en lugar de 60.000 números escondidos en las fórmulas.

## Fuentes verificadas
- Microsoft Tech Community: LET disponible para todos (16 nov 2020)
- Pruebas propias en Excel para Microsoft 365 en español (30 nov 2026); resultados en el archivo del episodio

## Aporte de Edwin (confirmar)
- La escena marcada `<!-- APORTE: confirmar -->` en `guion.md` resume una opinión o experiencia de Edwin como profe y consultor.
  Si no la reconoce, se cambia el texto y se regenera solo esa escena: `python scripts/tts_elevenlabs.py edwin-o nombres-y-let --escena NN`.

## Reglas de la serie aplicadas
- Ninguna cifra sin fuente; las respuestas de IA son reales (recreadas en pantalla con la etiqueta «respuesta real (recreada)»).
- Español neutro; nombres de funciones en la voz como se pronuncian.
- Shorts verticales nativos (guion, voz y escenas 9:16 propios); fotos e íconos de bibliotecas abiertas; efectos de sonido CC0.
