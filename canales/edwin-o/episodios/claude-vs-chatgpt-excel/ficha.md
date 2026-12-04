# Ficha · Claude vs. ChatGPT en Excel: las mismas pruebas (y el mes siguiente)

- **Canal:** edwin-o · **Tipo:** experimento · **Serie:** Excel sin filtros (32, último) · **Publicación:** jueves 17 jun 2027, 7:00 a. m.
- **Pedido de Edwin (30 nov 2026):** «En vez de Copilot usa Claude» (no hay licencia de Copilot para una prueba real).
- **Palabras clave:** claude vs chatgpt excel, claude para excel, ia para excel, power query con ia, macro vba con ia
- **Experimento y resultados reales:** `codigo/resultados_claude.md` (+ macro_claude.bas, m_claude_v1.pq, m_claude_v2.pq,
  resultados_macro_claude.txt, resultados_abril.md, resultados_mes_siguiente.txt y los scripts de prueba)

## Resumen
Claude (claude.ai, plan Pro, Opus 5.5, chat incógnito sin memoria) recibió, palabra por palabra, las preguntas que ChatGPT (plan gratuito)
respondió en analista-sin-ia, vba-esta-muerto y fin-cursos-excel. Todo se ejecutó en Excel para Microsoft 365 en español.

| Prueba | ChatGPT (gratuito) | Claude (Pro) |
|---|---|---|
| Atajos y fórmula (7) | 4 de 7 | 5 de 7 + 1 a medias (fecha Ctrl+Mayús+, ✗; visibles: la principal falla, la alternativa Alt+, sirve) |
| Macro: datos limpios | exacta | exacta (0,33 s) |
| Macro: «norte» en minúscula | zona aparte ✗ | la suma a Norte ✓ |
| Macro: «N/A» | 0 sin aviso | la salta sin aviso |
| Power Query, abril (1.ª respuesta) | no carga | 7 de 7 |
| Power Query, mayo (formatos nuevos) | v3 con avisos: 3 de 6, 3 avisos | v1: 2 de 6, 4 vacías SIN aviso · v2 (pidiendo avisos): 2 de 6, 4 avisos |

## Contexto verificado
- Claude para Excel: complemento oficial de Anthropic; vista previa desde oct 2025; disponible para los planes Pro, Max, Team y Enterprise
  (support.claude.com, «Use Claude for Excel»). **No se probó el complemento**, solo el chat.
- ChatGPT para Excel (OpenAI, 2026): ver fin-cursos-excel.
- Duelo anterior en el canal (12 ene 2027, https://youtu.be/J6WiQHiQq3Y): Claude 2 · ChatGPT 1 · 3 empates.

## Advertencias que el video dice
- No es una comparación pareja: plan de pago contra plan gratuito.
- Transparencia (escena 18, aporte aprobado por Edwin el 30 nov 2026): Edwin usa Claude como asistente en la producción del canal.
