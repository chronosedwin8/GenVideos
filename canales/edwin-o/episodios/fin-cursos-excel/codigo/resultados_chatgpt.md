# ¿El fin de los cursos de Excel? · prueba real

ChatGPT (plan gratuito, chatgpt.com, cuenta de Edwin), 30 nov 2026, chat nuevo.
Pregunta: «Estoy aprendiendo Excel. Uso Excel 365 en español con teclado latinoamericano. ¿Cuál es el atajo de teclado para: 1) relleno rápido,
2) seleccionar solo las celdas visibles, 3) insertar la fecha de hoy, 4) rellenar hacia abajo, 5) poner negrita, 6) activar el filtro?
Y 7) dame la fórmula para contar cuántas ventas de la zona Norte hay en B2:B100. Responde en una lista corta.»

| # | Tarea | ChatGPT respondió | Probado con pulsaciones reales (olvidate-del-mouse/codigo/atajos_com.txt) | ¿Correcto? |
|---|---|---|---|---|
| 1 | Relleno rápido | Ctrl + E | Ctrl+E selecciona todo; el relleno rápido es Ctrl+Mayús+E | ✗ |
| 2 | Solo celdas visibles | Alt + ; | Alt+; no hizo nada; funciona Alt+, | ✗ |
| 3 | Fecha de hoy | Ctrl + ; | Ctrl+; no hizo nada; funciona Ctrl+, | ✗ |
| 4 | Rellenar hacia abajo | Ctrl + J | Ctrl+J | ✓ |
| 5 | Negrita | Ctrl + N | Ctrl+N | ✓ |
| 6 | Filtro | Ctrl + Mayús + L | Ctrl+Mayús+L | ✓ |
| 7 | Contar Norte | =CONTAR.SI(B2:B100;"Norte") | Fórmula válida en Excel en español | ✓ |

Resultado: 4 de 7. Los tres errores se dieron con la misma seguridad que los aciertos y sin advertencia (solo el pie genérico «ChatGPT can make mistakes»).
