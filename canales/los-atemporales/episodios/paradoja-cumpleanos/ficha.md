# Ficha · ¿Por qué 23 personas bastan para tener más del 50 % de probabilidad de compartir cumpleaños?

- **Canal:** los-atemporales · **Tipo:** ciencia · **Temporada:** 9 · Matemáticas
- **Publicación:** mié 21 abr 2027, 4:00 p. m. · **Para niños:** no (bachillerato, 9.º a 11.º) · **Estilo:** normal
- **Objetivo:** descubrir la paradoja del cumpleaños, calcular probabilidades y entender cómo crece la posibilidad de coincidencias con el número de parejas.
- **Palabras clave:** paradoja del cumpleaños, problema del cumpleaños, probabilidad de compartir cumpleaños, 23 personas 50 %

## Supuestos (observación técnica de Edwin, obligatoria en el guion)
- Año de 365 días (sin 29 de febrero), cumpleaños distribuidos de manera uniforme e independiente (sin gemelos).
- Se distingue «que **dos cualesquiera** compartan» de «que alguien comparta **mi** cumpleaños».

## Cuentas verificadas (Python, 30 nov 2026)
- P(al menos una coincidencia): 10 → 11,7 % · 23 → **50,7 %** · 26 → 59,8 % · 30 → 70,6 % · 50 → 97,0 % · 70 → 99,9 %.
- Parejas = n(n − 1)/2: 23 → **253** parejas.
- Con 23 personas, que alguna de las otras 22 cumpla el mismo día que **tú**: 1 − (364/365)^22 ≈ **5,9 %**. Con 30 personas: ≈ 7,6 %.
- Simulación (20.000 grupos de 23): 51,1 %.
- **Mundial 2026** (48 selecciones de 26 jugadores): con supuestos uniformes, P ≈ 59,8 % por selección; se esperan ≈ 29 selecciones con al menos una coincidencia.
- Principio del palomar: con 366 personas (en un año de 365 días), la coincidencia es segura.

## Hechos verificados (fuentes)
1. Problema del cumpleaños: Fuentes: https://ecroot.math.gatech.edu/ (material citado por Edwin) · https://www.britannica.com/science/probability/The-birthday-problem
2. Historia: se atribuye a Harold Davenport (~1927, sin publicar). Richard von Mises publicó un análisis en 1939.
   Fuente: https://mathworld.wolfram.com/BirthdayProblem.html
3. Aplicación: el «ataque de cumpleaños» en criptografía (colisiones de funciones hash). Fuente: https://www.britannica.com/topic/birthday-attack (verificar)
4. Las listas de cada selección del Mundial 2026 tienen 26 jugadores. Fuente: https://inside.fifa.com/ (reglamento del Mundial 26)
5. En la realidad, los nacimientos no son uniformes (hay meses con más), y eso **aumenta** un poco la probabilidad de coincidencia.
   Fuente: https://mathworld.wolfram.com/BirthdayProblem.html

## Errores comunes
1. «Se necesitan 183 personas, la mitad de 365».
2. Confundir «dos cualesquiera» con «alguien igual a mí».
3. Sumar probabilidades en vez de usar el complemento.

## Aporte de Edwin (confirmado por Edwin, 30 nov 2026)
- Lo hace cada año en un salón de 30 estudiantes: cada uno dice su fecha de cumpleaños en voz alta. Casi siempre aparece una pareja,
  y el salón estalla. Una vez no hubo coincidencia, y eso también sirvió para explicar que 70 % no es 100 %.

## Invitado histórico
- Richard von Mises (matemático austriaco, 1939) con una pizarra de probabilidades.

## Fotos
- Un salón de clase lleno de estudiantes.
- Un calendario de pared con fechas marcadas.
- Una selección de fútbol en la foto oficial (ilustración genérica, sin marcas).

## Shorts (2)
1. «23 personas y dos cumplen el mismo día 🎂 #shorts»
2. «¿Hay dos jugadores que cumplen el mismo día en tu selección? #shorts»

## SEO
- Título: **¿Por qué 23 personas bastan para tener más del 50 % de probabilidad de compartir cumpleaños?** (91 caracteres)
- Playlist: Matemáticas curiosas
