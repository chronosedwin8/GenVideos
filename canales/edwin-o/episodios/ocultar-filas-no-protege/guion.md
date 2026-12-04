---
canal: edwin-o
tipo: experimento
tema: Ocultar filas en Excel NO protege tus datos (y cómo protegerlos de verdad)
slug: ocultar-filas-no-protege
serie: Excel sin filtros (12)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: BUSCARV tiene un problema (y BUSCARX lo resuelve)
voces: principal = Edwin · {noticiero} = JC (el caso Barclays) · {jefe} = Jaider
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt. Caso: Computerworld, Finextra, The Register (oct 2008). -->

## ESCENA 01 · Provocación
[VISUAL] Hoja de nómina con dos filas ocultas (números de fila 3 → 6). Candado roto. Título "¡TUS DATOS ESTÁN EXPUESTOS!".
[VOZ]
[curious] Tienes una hoja con los salarios de todo el equipo. Antes de enviarla, ocultas las filas de los gerentes, y listo, nadie las ve. ¿Seguro? Hoy te muestro cuatro formas en que cualquiera puede ver lo que creías oculto, y cómo proteger tus datos de verdad.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Oculto no es protegido".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque la hoja protegida con contraseña tampoco se salva.

## ESCENA 03 · El caso real
[VISUAL] Foto de Wall Street. Titular estilo noticiero: "Barclays · Lehman Brothers · 2008".
[VOZ]
Un caso real.
{noticiero}Octubre de dos mil ocho. Barclays pide a un tribunal de Nueva York excluir ciento setenta y nueve contratos que entraron por error en su compra de activos de Lehman Brothers.{/noticiero}
¿El origen? Una hoja de cálculo con filas ocultas.

## ESCENA 04 · Qué pasó
[VISUAL] Hoja con filas ocultas marcadas "N" (no incluir). Al ajustar el alto de todas las filas, aparecen sin la marca. PDF final con los 179 contratos.
[VOZ]
Según lo que se informó en el tribunal, la lista de contratos venía en una hoja de Excel con filas ocultas, marcadas para no incluirse. Esa noche, al reformatear la hoja para convertirla en PDF, se ajustó el alto de todas las filas. Las filas ocultas volvieron a aparecer, sin su marca. Y el PDF final incluyó contratos que nunca debieron estar ahí. La venta se cerró el veintidós de septiembre, y el error se descubrió el primero de octubre, cuando ya era tarde para corregirlo sin ir al tribunal. Ocultar no es lo mismo que quitar.

## ESCENA 05 · El escenario
[VISUAL] Hoja Nómina: Ana 2.800 · Luis 3.100 · Gerente 9.500 · Directora 12.000 · Pedro 2.900. Filas 4 y 5 ocultas.
[VOZ]
El experimento: una nómina con cinco personas. Antes de compartirla, oculto las filas del gerente y de la directora. En pantalla se ven Ana, Luis y Pedro. Y el jefe pregunta:
{jefe}Envíame la nómina del equipo, pero sin los salarios de dirección, por favor.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: 4 intentos de descubrir lo oculto, sin contraseñas ni programas especiales.
[VOZ]
Las reglas: voy a intentar ver los datos ocultos de cuatro formas distintas, sin descifrar contraseñas ni usar programas especiales. Solo con lo que cualquier persona tiene en su Excel.

## ESCENA 07 · Intento 1: la suma delata
[VISUAL] =SUMA(B2:B6) → 30.300 vs lo visible: 8.800. =SUBTOTALES(109;B2:B6) → 8.800.
[VOZ]
Intento uno: una simple suma. En pantalla se ven tres salarios que suman ocho mil ochocientos. Pero si alguien escribe suma de toda la columna, aparecen treinta mil trescientos. Con una resta, ya sabe que los ocultos ganan veintiún mil quinientos entre los dos.

## ESCENA 08 · Intento 2: copiar y pegar
[VISUAL] Seleccionar A1:B6 › Copiar › pegar en otra hoja: aparecen las 5 filas, incluidas Gerente 9.500 y Directora 12.000.
[VOZ]
Intento dos: copiar y pegar. Selecciono la tabla, la copio y la pego en otra hoja. Y aparecen las cinco filas, con el gerente y la directora incluidos. Por defecto, Excel copia también lo que está oculto. Si alguien pega tu tabla en otro archivo, tus filas ocultas viajan con ella.

## ESCENA 09 · La diferencia con el filtro
[VISUAL] Comparar: Filas ocultas a mano → copiar copia las 5 · Filas filtradas → copiar copia solo las visibles. Atajo Alt+, (solo celdas visibles en Excel en español; probado: Alt+; no hace nada con teclado latinoamericano).
[VOZ]
Y aquí hay un detalle curioso que probé. Si en lugar de ocultar las filas a mano usas un filtro, por ejemplo mostrar solo el área Equipo, al copiar y pegar Excel copia solo las filas visibles. Son dos comportamientos distintos para algo que en pantalla se ve igual. Si ocultaste a mano, selecciona y usa ir a especial, solo celdas visibles, o el atajo alt punto y coma, antes de copiar.

## ESCENA 10 · Intento 3: mostrar
[VISUAL] Seleccionar filas 3 a 6 › clic derecho › Mostrar. También: números de fila que saltan del 3 al 6.
[VOZ]
Intento tres, el más obvio. Los números de fila saltan del tres al seis, y eso ya delata que algo está oculto. Basta con seleccionar las filas de alrededor, clic derecho y mostrar. Dos clics. Lo mismo pasa con las columnas ocultas.

## ESCENA 11 · Bonus: la columna oculta
[VISUAL] Columna B (Salario) oculta. En otra hoja: =BUSCARX("Directora";Nomina!A:A;Nomina!B:B) → 12.000.
[FORMULA] =BUSCARX("Directora";Nomina!A:A;Nomina!B:B)
[VOZ]
Y un bonus: con las columnas pasa lo mismo. Oculté toda la columna de salarios y, desde otra hoja, escribí buscar equis con el nombre de la directora, la columna de nombres y la columna de salarios oculta. Resultado: doce mil. Para una fórmula, una columna oculta es exactamente igual que una visible. Cualquiera que sepa escribir una búsqueda puede leerla sin mostrarla.

## ESCENA 12 · Intento 4: hoja oculta y protegida
[VISUAL] Hoja Nómina oculta y protegida con contraseña. En otra hoja: =Nomina!B5 → 12.000 · =SUMA(Nomina!B:B) → 30.300.
[FORMULA] =Nomina!B5
[VOZ]
Intento cuatro, el que te prometí. Oculto la hoja completa y además la protejo con contraseña. Desde otra hoja escribo igual, nómina, B cinco. Resultado: doce mil, el salario de la directora. La hoja estaba oculta y protegida, y una fórmula la leyó sin problema. Proteger una hoja evita que la modifiquen, no que la lean.

## ESCENA 13 · Resultado
[VISUAL] Marcador: 4 intentos · 4 veces visto. Criterios: tiempo (segundos), precisión, errores, calidad.
[VOZ]
El resultado: cuatro intentos y cuatro veces vi los datos ocultos. Ninguno tomó más de unos segundos, y ninguno necesitó una contraseña. Ocultar filas, columnas u hojas sirve para ordenar la vista, no para proteger información. Piénsalo así: ocultar es como cerrar una cortina. Desde afuera parece que no hay nada, pero cualquiera que entre a la casa puede abrirla. Y cuando envías un archivo, estás dejando entrar a la casa a quien lo recibe.

## ESCENA 14 · Protección de verdad 1: no los envíes
[VISUAL] Crear una copia · eliminar filas sensibles (no ocultarlas) · pegar como valores.
[VOZ]
Entonces, ¿cómo se protege de verdad? La primera regla es la más simple: si alguien no debe ver un dato, no se lo envíes. Haz una copia del archivo, elimina las filas sensibles en lugar de ocultarlas, y si hay fórmulas que apuntan a otros datos, pega todo como valores.

## ESCENA 15 · Protección de verdad 2: inspeccionar
[VISUAL] Archivo › Información › Comprobar si hay problemas › Inspeccionar documento: "Filas y columnas ocultas", "Hojas ocultas".
[VOZ]
La segunda: antes de compartir, usa el inspector de documentos. En archivo, información, comprobar si hay problemas, inspeccionar documento. Excel revisa el libro y te avisa si hay filas, columnas u hojas ocultas, comentarios o datos personales. Y te deja quitarlos.

## ESCENA 16 · ¿Y proteger el libro?
[VISUAL] Revisar › Proteger libro (estructura): impide mostrar, ocultar o eliminar hojas. Píldora "No cifra el contenido".
[VOZ]
¿Y la opción proteger libro, en la pestaña revisar? Esa protege la estructura: impide que alguien muestre, oculte, mueva o elimine hojas. Es útil para que nadie desarme tu archivo por accidente. Pero no cifra el contenido, así que tampoco es una caja fuerte. Para eso está el cifrado con contraseña.

## ESCENA 17 · Protección de verdad 3: cifrar
[VISUAL] Archivo › Información › Proteger libro › Cifrar con contraseña.
[VOZ]
La tercera: si el archivo completo es confidencial, cífralo. En archivo, información, proteger libro, cifrar con contraseña. Así, nadie puede abrirlo sin la contraseña. Esa sí es una protección real, porque el contenido queda cifrado. Pero no la olvides, porque no hay forma sencilla de recuperarla.

## ESCENA 18 · La tabla de protecciones
[VISUAL] Tabla: Ocultar (solo vista) · Proteger hoja (evita cambios) · Cifrar libro (evita abrir) · Eliminar antes de enviar (el dato no viaja).
[VOZ]
Resumamos en una tabla. Ocultar: solo cambia lo que se ve. Proteger la hoja: evita que la modifiquen, pero no que la lean. Cifrar el libro: evita que lo abran sin contraseña. Y eliminar antes de enviar: el dato ni siquiera viaja. Cada una sirve para algo distinto.

## ESCENA 19 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Mi regla en cualquier empresa: si un archivo sale de tus manos, asume que todo lo que contiene, oculto o no, lo va a ver alguien. Envía solo lo que estás dispuesto a mostrar.

## ESCENA 20 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (ocultar para ordenar la vista, inspeccionar, cifrar) vs Deja de hacerlo (ocultar datos sensibles antes de enviar).
[VOZ]
El veredicto: ocultar filas sigue siendo útil para ordenar lo que ves en pantalla. Lo que sigue valiendo: inspeccionar el documento, cifrar lo confidencial y enviar copias limpias. Lo que deberías dejar de hacer: ocultar datos sensibles y creer que con eso están protegidos.

## ESCENA 21 · Tu reto
[VISUAL] Tarjeta "Tu reto": abre el último archivo que enviaste y pasa el inspector de documentos.
[VOZ]
Te dejo un reto rápido. Abre el último archivo de Excel que enviaste por correo y pásale el inspector de documentos. Mira si tenía filas, columnas u hojas ocultas, comentarios o datos personales. Muchas personas se llevan una sorpresa la primera vez que lo hacen.

## ESCENA 22 · Debate
[VISUAL] Píldora "💬 ¿Has recibido un archivo con datos ocultos?".
[VOZ]
Cuéntame en los comentarios: ¿alguna vez descubriste datos ocultos en un archivo que te enviaron? Sin nombres, por favor.

## ESCENA 23 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de protección de hojas y de libros que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 24 · Cierre
[VISUAL] Cierre con próximo video: "BUSCARV tiene un problema".
[VOZ]
En el próximo video te muestro el problema de buscar uve que casi nadie nota, y por qué buscar equis lo resuelve. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
