# Serie «Excel sin filtros» · mitos, errores y verdades que nadie te cuenta (edwin-o, mar–jun 2027)

Pedido de Edwin del 28 nov 2026, con libertad para ajustar la lista. La serie arranca justo después de «Funciones esenciales»,
cuyo último Short sale el lunes 1 mar 2027.

**Estado (1 dic 2026):** ✅ los 32 videos y 64 Shorts están programados en YouTube (2 mar–21 jun 2027). Tienen miniaturas, la playlist
y madeForKids = false verificado. Subtítulos: 11 de 32 subidos; el resto después de la renovación de la cuota. Falta activar la
monetización en Studio. El mapa de IDs está en `registros/mapa-excel-sin-filtros.json`.

**Identidad editorial:**
- Cada video plantea un **problema, desafío o experimento** que se resuelve en pantalla, no un tema de capacitación.
- La polémica se **demuestra**: se ve el caso donde una opción gana, y también donde pierde.
- **Ninguna cifra inventada.** Los títulos tipo «el 90 %» solo se usan si hay un dato con fuente. Si no, se genera curiosidad sin estadística.
- Público amplio: estudiantes, personal administrativo, emprendedores y quienes usan Excel de vez en cuando, además de los expertos.

**Cada video:**
- Dura de 8 a 10 minutos y sigue `estructura-experimento.md`.
- Tiene 2 Shorts verticales nativos, con guion, voz y escenas propias en 9:16.
- Lleva fotos e íconos de las bibliotecas abiertas, un caso actual verificado y un aporte de Edwin marcado «confirmar».
- Invita a la web, a la tienda y a los videos del canal.
- Usa español neutro y escribe los nombres de las funciones como se pronuncian.
- Tiene un fondo y una miniatura distintos, con el texto de miniatura que propuso Edwin.
- Se activa la monetización en Studio.

**Calendario:**
- Videos martes y jueves a las 7:00; Shorts a las 12:00. El video del martes saca Shorts el miércoles y el sábado; el del jueves, el viernes y el lunes.
- Playlist: «Excel sin filtros».

**Pruebas con IA** (según [[produccion-edwin-o]]):
- Se hacen en el Chrome de Edwin, con sus cuentas, en chats nuevos y con el mismo mensaje.
- Se declara el plan usado.
- Todo lo que responda la IA se comprueba en el Excel real (COM) o en Python.
- Si una prueba no se puede hacer de verdad (por ejemplo, Copilot sin licencia), el video no dice «hice la prueba»: se apoya en la documentación oficial y lo aclara.

## Cómo se unió la lista (40 propuestas → 32 videos)
| Video final | Propuestas que reúne |
|---|---|
| ¿ChatGPT puede reemplazar a Excel? | B6 · lista 2 n.º 1 (el ángulo «Excel está muriendo» ya tiene video el 10 dic 2026) |
| ChatGPT vs. Excel con 100 000 filas | B7 · lista 2 n.º 5 |
| ¿Ya no necesitas aprender fórmulas? | B8 · lista 2 n.º 4 |
| Copilot en Excel: ¿vale la pena o es marketing? | B9 · lista 2 n.º 9 |
| ¿Excel, Python o Power BI? Qué aprender primero | B10 · lista 2 n.º 6 |
| ¿Vale la pena aprender Python si la IA programa? | lista 2 n.º 2 · n.º 8 |
| ¿Basta con Excel básico en 2027? | F26 · F30 |
| Excel no es una base de datos: cuándo dar el salto | A5 · F29 |
| ¿Estás usando Excel mal? | A1, con 5 errores **distintos** de los del video del 24 dic 2026 (ese ya trató texto-número, referencias, BUSCARV sin FALSO, formato y celdas combinadas) |

## Lotes
### Lote 1 · 2–25 mar 2027 (producido el 28 nov 2026)
| # | Fecha | Video | Slug | Miniatura | Tipo de experimento |
|---|---|---|---|---|---|
| 1 | mar 2 mar | ¿ChatGPT puede reemplazar a Excel? Hice la prueba con datos reales | chatgpt-reemplaza-excel | ¿EXCEL ESTÁ ACABADO? | IA real vs. Excel |
| 2 | jue 4 mar | Tu archivo de Excel puede estar mal aunque todo parezca correcto | excel-resultados-falsos | ¿RESULTADOS FALSOS? | archivo trampa |
| 3 | mar 9 mar | ¿Ya no necesitas aprender fórmulas gracias a ChatGPT? | adios-formulas-chatgpt | ¿ADIÓS A LAS FÓRMULAS? | 5 problemas a la IA real |
| 4 | jue 11 mar | ¿Por qué Excel cambia tus fechas y destruye tus datos? | excel-cambia-fechas | ¡FECHAS INCORRECTAS! | importar y escribir datos |
| 5 | mar 16 mar | ¿La IA convierte a cualquiera en analista de datos? | ia-analista-datos | ¿CUALQUIERA ES ANALISTA? | datos engañosos a la IA real |
| 6 | jue 18 mar | ¿Estás usando Excel mal? 5 errores que casi todos cometen | usas-mal-excel | ¿USAS MAL EXCEL? | antes y después |
| 7 | mar 23 mar | ¿Excel, Python o Power BI? La herramienta que deberías aprender primero | excel-python-powerbi | ¿CUÁL PRIMERO? | el mismo reto en las tres |
| 8 | jue 25 mar | El error de Excel que puede hacerte perder mucho dinero | error-excel-dinero | ¡MILLONES PERDIDOS! | casos reales + réplica |

### Lote 2 · 30 mar–22 abr 2027 (producido el 28 nov 2026: 8 videos + 16 Shorts renderizados, miniaturas y publicación listas)
Copilot pasa al lote 4: falta confirmar si Edwin tiene licencia para hacer la prueba real. «Tablas dinámicas» sube del lote 3.
| # | Fecha | Video | Slug | Experimento (resultados en codigo/) | Caso verificado |
|---|---|---|---|---|---|
| 9 | mar 30 mar | ChatGPT vs. Excel con 100 000 filas | chatgpt-vs-excel-100mil | ✅ ChatGPT no vio el precio ×100 (T10 2.º y agosto falsos); con la pregunta correcta sí. Excel: MAX lo halla; CSV en español lee «9.12» como texto | ChatGPT para Excel (2026) |
| 10 | jue 1 abr | Nunca combines celdas | no-combines-celdas | ✅ SUMAR.SI 300 vs 900, no ordena, el filtro muestra 1 fila; Centrar en la selección | Microsoft, guía de accesibilidad |
| 11 | mar 6 abr | ¿Siguen siendo necesarias las tablas dinámicas? | tablas-dinamicas-2027 | ✅ No se actualiza sola (Norte 270 hasta «Actualizar»); AGRUPARPOR/PIVOTARPOR sí | AGRUPARPOR/PIVOTARPOR (sep 2024) |
| 12 | jue 8 abr | Ocultar filas NO protege tus datos | ocultar-filas-no-protege | ✅ Copiar/pegar revela filas ocultas; fórmulas leen hojas ocultas y protegidas | Barclays/Lehman 2008 (179 contratos) |
| 13 | mar 13 abr | BUSCARV tiene un problema | buscarv-vs-buscarx | ✅ Al insertar columna, BUSCARV da «Motor» en vez de 450; aproximada da 1; no busca a la izquierda | BUSCARX con regex (ago 2024) |
| 14 | jue 15 abr | Los duplicados que arruinan informes | duplicados-excel | ✅ Quitar duplicados deja «Ana Ruiz␣»; SUMA 1.100 vs 600; UNICOS 4 vs 3 | 100 000 filas: 500 duplicados = 14.937 |
| 15 | mar 20 abr | ¿Python si la IA programa por ti? | python-con-ia | ✅ Script de ChatGPT falla por ~$; la versión 2 omite en silencio la venta «N/A» (234) | «Vibe coding», palabra del año Collins 2025 |
| 16 | jue 22 abr | Deja de hacer esto en Excel (Relleno rápido) | deja-de-hacer-esto-excel | ✅ En Excel en español el atajo es Ctrl+Shift+E (Ctrl+E selecciona todo; probado con pulsaciones reales). Acierta casi todo pero «Sofía Torres Vega» → «Sofía Torres» | Relleno rápido (Excel 2013, Microsoft Research) |

### Lote 3 · 27 abr–20 may 2027 (producido el 28–30 nov 2026: 8 videos + 16 Shorts renderizados, miniaturas y publicación listas)
«Tablas dinámicas» se adelantó al lote 2; «Deja de usar el mouse» sube del lote 4 para completar 8.
| # | Fecha | Video | Slug | Experimento (resultados en codigo/) | Caso verificado |
|---|---|---|---|---|---|
| 17 | mar 27 abr | El analista que no usa IA | analista-sin-ia | ✅ ChatGPT (gratis) escribió el código M: v1 no carga y lee «1.050» como 1,05; v2 deja una fecha vacía sin avisar; v3 la marca; arreglo del analista («abr.» con punto) → 7/7 | Foro Económico Mundial, Futuro del empleo 2025 |
| 18 | jue 29 abr | 3 funciones que reemplazan decenas de fórmulas | filtrar-unicos-ordenar | ✅ 7 fórmulas antiguas → 1 UNICOS; #¡DESBORDAMIENTO!, #¡CALC!, mayúsculas, rango fijo vs Tabla | Matrices dinámicas (2020, Excel 2021) |
| 19 | mar 4 may | Power Query vs fórmulas | power-query-vs-formulas | ✅ APILARV con marzo en otro orden: total 1.970 bien, Café 500 (real 770); Power Query 770; abril entra al Actualizar (9→11 filas) | Power Query: complemento 2010, integrado 2016 |
| 20 | jue 6 may | ¿Puedes confiar en los colores? | formato-condicional-peligro | ✅ «500» como texto se pinta como >1000; 4 rojas vs CONTAR.SI 2; sin $ pinta media fila; orden de reglas; escala de 2 colores con atípico | MedlinePlus: 1 de 12 hombres (rojo-verde) |
| 21 | mar 11 may | Cómo impedir datos incorrectos | controla-los-datos | ✅ Escribir: bloqueado; Ctrl+V: entra y borra la regla; pegar valores y hoja protegida: entra; datos previos sin aviso; Rodear con un círculo: 2 | Samsung Securities, abril de 2018 |
| 22 | jue 13 may | Excel vs Google Sheets | excel-vs-google-sheets | ✅ 17 fórmulas: 7 iguales, 4 solo Excel, 4 solo Sheets; ORDENAR(…;-1): Excel 450, Sheets 150 | Sheets: función AI (2025) y 20 M de celdas (sep 2026) |
| 23 | mar 18 may | ¿Por qué tus archivos son un desastre? | archivos-desastre | ✅ INDIRECTO: 4.438 ms vs 6 ms por edición; bloque con formato 535→6.950 KB; Ctrl+Fin a la fila 1.048.000; 25 nombres rotos | Panko: 88 % de 113 hojas auditadas (1995–2007) |
| 24 | jue 20 may | Deja de usar el mouse | olvidate-del-mouse | ✅ 13 tareas con pulsaciones reales: 8 atajos iguales, 5 distintos en español (Ctrl+Mayús+E, Alt+,, Ctrl+,, Ctrl+J, Ctrl+N) | Página oficial de Microsoft (teclado de España; Ctrl+D mal) |

### Lote 4 · 25 may–17 jun 2027 (producido el 30 nov 2026: 8 videos + 16 Shorts renderizados, miniaturas y publicación listas)
«Deja de usar el mouse» subió al lote 3. El 17 jun: Edwin pidió (30 nov 2026) usar Claude en lugar de Copilot (sin licencia de Copilot).
| # | Fecha | Video | Slug | Experimento (resultados en codigo/) | Caso verificado |
|---|---|---|---|---|---|
| 25 | mar 25 may | ¿VBA está muerto? | vba-esta-muerto | ✅ VBA corre en Excel 365 (30 nov 2026); celda por celda 2,50 s vs matriz 0,061 s (×41); macro de ChatGPT: exacta con datos limpios, pero «norte» crea otra zona y «N/A» = 0 sin aviso | Microsoft bloquea por defecto macros de internet (2022) |
| 26 | jue 27 may | Nombres y LET | nombres-y-let | ✅ 181 → 93 caracteres, mismos resultados en 20.000 filas; tiempo igual (centésimas); IVA en 1 celda con nombre | LET disponible para todos (nov 2020) |
| 27 | mar 1 jun | ¿Basta con Excel básico? | excel-basico-empleo | ✅ O*NET/Lightcast 2025: Excel 3.211.598 de 46.885.153 avisos (2.º); ×3,9 Python, ×9 Power BI | O*NET OnLine (EE. UU.) |
| 28 | jue 3 jun | Dashboards: ¿útiles o bonitos? | dashboards-utiles | ✅ Gráficos reales: eje desde 970 (2 % se ve ×3,5), torta 3D (25 parece > 30), rango fijo sin julio vs Tabla | «Truncating the Y-Axis: Threat or Menace?» (CHI) |
| 29 | mar 8 jun | Excel no es una base de datos | excel-no-es-base-datos | ✅ CSV de 1,1 M: 51.425 filas fuera; .xls: 4.465 de 70.000 perdidas; SQLite 1,1 M en 6 s y rechaza duplicados | Public Health England, oct 2020 (15.841 casos) |
| 30 | jue 10 jun | Procesos que deberían estar automatizados | procesos-automatizados | ✅ 12 archivos: 96 acciones vs 1 clic (3,7 s, total exacto); archivo 13 en 2,4 s | McKinsey Global Institute (2017) |
| 31 | mar 15 jun | ¿El fin de los cursos de Excel? | fin-cursos-excel | ✅ ChatGPT: 4 de 7 (3 atajos en inglés que no funcionan en Excel en español) | ChatGPT para Excel (2026) |
| 32 | jue 17 jun | Claude vs. ChatGPT en Excel: las mismas pruebas | claude-vs-chatgpt-excel | ✅ Claude (Pro): atajos 5 de 7 +½ · macro une «norte» · Power Query 7 de 7 a la primera; mes siguiente 2 de 6 con 4 vacías sin aviso | Claude para Excel (planes de pago) · duelo ene 2027 |
