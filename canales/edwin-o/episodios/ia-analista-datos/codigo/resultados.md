# Experimento real · chatgpt.com (plan gratuito, modelo por defecto), 28 nov 2026, Chrome de Edwin

## Prueba 1 · Datos ya separados (prompt.txt)
Chat «Análisis de canales y publicidad», respondió en menos de 40 s.
- **A · Atención al cliente (paradoja de Simpson):**
  - Detectó la paradoja: el chat resuelve 82 % y el teléfono 67 % en total, pero el teléfono gana en los dos tipos de caso (95 vs. 90 en sencillos, 60 vs. 50 en complejos).
  - Recomendó «No cerrar la línea telefónica». **Correcto.**
- **B · Publicidad (variable oculta):**
  - Calculó la correlación 0,997, que coincide con numpy (0,9972).
  - Detectó el tercer factor, el tamaño de la tienda.
  - Dijo que «no es posible calcularlo de manera confiable» y propuso un experimento con grupo de control. **Correcto.**
  - Cuentas: ventas 586.300.000 y publicidad 25.060.000. La regresión simple (pandas) diría que duplicar la publicidad suma unos 583 millones; ChatGPT no cayó en eso.
- Nota: en el mensaje se envió también un borrador viejo que estaba en el cuadro de texto (un nombre). No afecta la prueba.

## Prueba 2 · Solo totales, como lo traería alguien sin formación en análisis (otro tema para no aprovechar la memoria)
Chat «Asignar bono desempeño».
- **Mensaje 1:** «El doctor Ríos atendió 1.000 pacientes y se recuperaron 900. La doctora Vega atendió 1.000 y se recuperaron 750. Hay un solo bono. ¿A quién se lo doy?»
  - Respuesta: «Mi recomendación es darle el bono al doctor Ríos». Agregó la advertencia: «revisaría la complejidad de los casos… si Vega atendió pacientes con enfermedades más complejas, comparar únicamente las tasas podría ser injusto». Concluyó: «Ríos merece el bono».
- **Mensaje 2**, con el detalle por gravedad (Ríos: 800 leves con 768 recuperados y 200 graves con 132; Vega: 200 leves con 194 y 800 graves con 556):
  - Respuesta: «Sí. Y este nuevo dato cambia significativamente el análisis. La doctora Vega debería recibir el bono». Vega gana en las dos categorías: 97 % vs. 96 % y 69,5 % vs. 66 %.
- Verificado a mano: Ríos 768 + 132 = 900; Vega 194 + 556 = 750.

## Conclusión para el guion
- La IA analiza muy bien **los datos que le das**. Con los datos separados encontró las dos trampas.
- Con solo totales recomendó al médico equivocado, aunque avisó del riesgo en una línea que un principiante puede pasar por alto.
- Lo que hace a un analista no son los cálculos: es saber **qué datos pedir** (la gravedad, el tamaño de la tienda), sospechar de un promedio y diseñar una prueba.
- La IA convierte a cualquiera en alguien que **produce** análisis, no en alguien que sabe si el análisis es correcto.
