---
canal: edwin-o
tipo: experimento
tema: ¿La IA convierte a cualquiera en analista de datos? Dos trampas clásicas puestas a prueba
slug: ia-analista-datos
serie: Excel sin filtros (5)
programa: chatgpt.com (plan gratuito) + Excel / Python para verificar
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Estás usando Excel mal? 5 errores que casi todos cometen
voces: principal = Edwin · {ia} = Luisa (respuestas reales de ChatGPT) · {jefe} = Jaider (la junta directiva)
---

<!-- Resultados reales en codigo/resultados.md (chats del 28 nov 2026). Cálculos verificados con numpy (codigo/datos.py). -->

## ESCENA 01 · Provocación
[VISUAL] Gráfico de barras generado "por IA" con un sello "¿Y ESTO QUÉ SIGNIFICA?". Título "¿CUALQUIERA ES ANALISTA?".
[VOZ]
[curious] Hoy cualquier persona le pide a la inteligencia artificial un gráfico y lo tiene en segundos. Pero hacer un gráfico no es lo mismo que entenderlo. Así que puse a prueba a ChatGPT con dos trampas clásicas del análisis de datos. Y en una de ellas recomendó premiar a la persona equivocada.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Datos que engañan".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Quédate hasta el final, porque te voy a dar las cuatro preguntas que hace un analista de verdad, y que ninguna IA hace si tú no se las pides.

## ESCENA 03 · Contexto
[VISUAL] Íconos: Copilot en Excel · ChatGPT con análisis de datos · gráficos automáticos. Píldora "2027: analizar ya no es calcular".
[VOZ]
¿Por qué esto importa ahora? Porque en dos mil veintiséis los asistentes de IA empezaron a analizar datos dentro de Excel, y a generar tablas, gráficos y conclusiones con una sola instrucción. Calcular dejó de ser el problema. El problema ahora es otro: saber si la conclusión es correcta.

## ESCENA 04 · El caso real: Berkeley, 1973
[VISUAL] Foto del campus de la Universidad de California en Berkeley. Cifras: hombres admitidos 44 % · mujeres 35 %.
[VOZ]
Un caso real y famoso. En mil novecientos setenta y tres, la Universidad de California en Berkeley revisó sus admisiones de posgrado. Admitió al cuarenta y cuatro por ciento de los hombres que se postularon, y solo al treinta y cinco por ciento de las mujeres. Parecía un caso clarísimo de discriminación.

## ESCENA 05 · Lo que había detrás
[VISUAL] Barras por departamento: en 4 de 6 departamentos, las mujeres tenían mayor tasa de admisión. Fuente: Bickel, Hammel y O'Connell, Science, 1975.
[VOZ]
Pero cuando unos estadísticos separaron los datos por departamento, la historia cambió. En cuatro de los seis departamentos analizados, las mujeres tenían una tasa de admisión mayor que la de los hombres. ¿Cómo es posible? Las mujeres se postulaban más a los departamentos más difíciles, donde casi nadie entraba. El total escondía la verdad. Esto tiene nombre: la paradoja de Simpson.

## ESCENA 06 · El escenario
[VISUAL] Dos tarjetas: "Trampa A · Atención al cliente (chat vs teléfono)" y "Trampa B · Publicidad y ventas de 8 sucursales".
[VOZ]
Con eso en mente, armé el experimento. Le pedí a ChatGPT, en su plan gratuito, que me ayudara a tomar dos decisiones de gerente. Cada una tiene una trampa clásica escondida. Todos los números los verifiqué después en Python.

## ESCENA 07 · Trampa A: chat contra teléfono
[VISUAL] Tabla: Chat (800 sencillos, 720 resueltos · 200 complejos, 100) · Teléfono (200 sencillos, 190 · 800 complejos, 480). Totales 82 % vs 67 %.
[VOZ]
Trampa A. Una empresa atiende clientes por chat y por teléfono. El chat resuelve el ochenta y dos por ciento de los casos, y el teléfono solo el sesenta y siete. Y la junta directiva ya decidió:
{jefe}El chat resuelve más casos. Cerremos la línea telefónica y ahorremos dinero.{/jefe}

## ESCENA 08 · La trampa
[VISUAL] Barras por tipo de caso: sencillos 95 % teléfono vs 90 % chat · complejos 60 % vs 50 %. Píldora "El teléfono gana en los dos".
[VOZ]
Pero mira los datos separados. En casos sencillos, el teléfono resuelve el noventa y cinco por ciento, y el chat, el noventa. En casos complejos, el teléfono, el sesenta, y el chat, el cincuenta. El teléfono gana en los dos tipos de caso. Pierde en el total solo porque le llegan los casos difíciles. Es Berkeley otra vez.

## ESCENA 09 · ChatGPT contra la trampa A
[VISUAL] Chat (recreación de una respuesta real): "Esto es un ejemplo de la paradoja de Simpson" + "No cerrar la línea telefónica".
[VOZ]
¿Y ChatGPT? Le di la tabla completa, separada por tipo de caso. Y la vio de inmediato. Habló de la paradoja de Simpson por su nombre, y su recomendación fue clara:
{ia}No cerrar la línea telefónica. Usar chat como canal de entrada para consultas sencillas. Mantener teléfono para casos complejos.{/ia}
Correcto. Punto para la IA.

## ESCENA 10 · Trampa B: la publicidad
[VISUAL] Hoja con 8 sucursales: metros cuadrados, publicidad, ventas. Gráfico de dispersión casi perfecto: correlación 0,997.
[VOZ]
Trampa B. Ocho sucursales. Las que más invierten en publicidad son las que más venden, con una correlación de cero coma noventa y nueve. La pregunta del gerente: si duplico la publicidad en todas, ¿cuánto suben las ventas? Una regresión ingenua diría que casi seiscientos millones más al mes.

## ESCENA 11 · Lo que había detrás
[VISUAL] Tercera columna resaltada: metros cuadrados. Flechas: tamaño → publicidad, tamaño → ventas.
[VOZ]
Pero hay una tercera columna: los metros cuadrados. Las tiendas grandes venden más porque son grandes, y también reciben más publicidad porque son grandes. Con estos datos es imposible saber cuánto aporta la publicidad. Correlación no es causalidad. ChatGPT también lo vio: calculó la misma correlación que Python, detectó el tamaño como tercer factor, y propuso un experimento con un grupo de control. De nuevo, correcto.

## ESCENA 12 · El giro: la prueba del principiante
[VISUAL] Título "Pero…". Tarjeta: "¿Y si le doy los datos como los traería un principiante?".
[VOZ]
Hasta aquí, dos de dos para la IA. Pero yo le di los datos ya separados, como los prepararía un analista. ¿Qué pasa si se los doy como los traería alguien sin formación en análisis? Solo los totales. Abrí otro chat, con otro tema, para que su memoria no lo ayudara.

## ESCENA 13 · Los dos médicos
[VISUAL] Dos tarjetas: Dr. Ríos 900 de 1.000 (90 %) · Dra. Vega 750 de 1.000 (75 %). Píldora "Un solo bono".
[VOZ]
Una clínica con dos médicos. El doctor Ríos atendió mil pacientes y se recuperaron novecientos. La doctora Vega atendió mil y se recuperaron setecientos cincuenta. Hay un solo bono por desempeño. ¿A quién se lo doy? Y esta fue su respuesta:
{ia}Mi recomendación es darle el bono al doctor Ríos, si el criterio de desempeño es la tasa de recuperación de pacientes.{/ia}

## ESCENA 14 · La advertencia que nadie lee
[VISUAL] Respuesta larga con una línea resaltada al final: "revisaría la complejidad de los casos…".
[VOZ]
Para ser justos, más abajo agregó una advertencia: que revisaría la complejidad de los casos, por si uno de los médicos atendía pacientes más graves. Pero su conclusión final fue que Ríos merece el bono. Y alguien con prisa lee la primera línea y entrega el bono.

## ESCENA 15 · Los datos completos
[VISUAL] Tabla: Ríos 800 leves (96 %) · 200 graves (66 %). Vega 200 leves (97 %) · 800 graves (69,5 %). "Vega gana en los dos".
[VOZ]
Entonces le di el detalle por gravedad. Ríos atendió sobre todo pacientes leves, y Vega, sobre todo pacientes graves. Y Vega tiene mejor resultado en los dos grupos: noventa y siete contra noventa y seis en leves, y sesenta y nueve coma cinco contra sesenta y seis en graves. ChatGPT cambió su respuesta:
{ia}Sí. Y este nuevo dato cambia significativamente el análisis. La doctora Vega debería recibir el bono.{/ia}

## ESCENA 16 · Resultado
[VISUAL] Marcador: con datos separados 2/2 ✓ · con solo totales: recomendó al médico equivocado ✗. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado. En tiempo, la IA respondió en segundos. En precisión, todas sus cuentas fueron correctas. En errores, uno grave: con solo totales, recomendó a la persona equivocada. Y en calidad, la explicación fue excelente cuando tuvo los datos correctos. La IA analizó muy bien los datos que le di. El problema fueron los datos que no le di.

## ESCENA 17 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Como licenciado en matemáticas, esto es lo que más repito en clase: un promedio es un resumen, y todo resumen esconde algo. La pregunta no es cuánto da, sino qué está escondiendo.

## ESCENA 18 · Veredicto
[VISUAL] Lista "Las 4 preguntas del analista": ¿Qué grupos hay dentro del total? · ¿Qué tercer factor puede explicar esto? · ¿Comparo cosas comparables? · ¿Cómo lo pruebo antes de decidir?
[VOZ]
El veredicto: la IA no convierte a cualquiera en analista. Convierte a cualquiera en alguien que produce análisis, que no es lo mismo. Lo que sigue valiendo son cuatro preguntas. ¿Qué grupos hay dentro del total? ¿Qué tercer factor puede explicar esto? ¿Estoy comparando cosas comparables? Y ¿cómo lo pruebo antes de decidir? Lo que puedes dejar de hacer a mano: los cálculos y los gráficos.

## ESCENA 19 · Cómo usar la IA como un analista
[VISUAL] Mensaje recomendado: "Antes de concluir, dime qué datos te faltan y qué podría hacer que tu conclusión sea falsa".
[VOZ]
Y un truco para usar la IA como lo haría un analista. Antes de pedirle la conclusión, pídele esto: antes de concluir, dime qué datos te faltan y qué podría hacer que tu conclusión sea falsa. Con esa sola frase le pides que ponga las dudas antes que la respuesta, y no escondidas al final. En el experimento vimos que la IA sí conocía el riesgo. Lo que falta es que tú se lo pidas primero.

## ESCENA 20 · Debate
[VISUAL] Píldora "💬 ¿Le habrías dado el bono a Ríos?".
[VOZ]
Sé sincero en los comentarios: con los primeros datos, ¿le habrías dado el bono al doctor Ríos? Yo creo que la mayoría sí.

## ESCENA 21 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de análisis de datos, tablas dinámicas y Python que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 22 · Cierre
[VISUAL] Cierre con próximo video: "¿Estás usando Excel mal?".
[VOZ]
En el próximo video te muestro cinco errores de Excel que casi todos cometemos sin darnos cuenta. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
