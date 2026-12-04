// Cursos online · Focos, vértices y excentricidad de una elipse (ejercicio resuelto paso a paso).
// Cada expresión sale del guion aprobado (canales/cursos-online/episodios/elipse/guion.md)
// y está verificada con SymPy en codigo/verificar.py (60/60).
import type {Manifest} from '../../comun/tipos';
import type {EspecEpisodioCO} from '../motor-tipos';
import manifest from '../../../public/cursos-online/elipse/manifest.json';
import m1 from '../../../public/cursos-online/elipse/short-1/manifest.json';
import m2 from '../../../public/cursos-online/elipse/short-2/manifest.json';

const R3 = Math.sqrt(3);
const R6 = Math.sqrt(6);
const VUELTA = 2 * Math.PI;

const ECU = '3x^2 + y^2 - 24x + 39 = 0';
const CAN = '\\dfrac{(x - 4)^2}{3} + \\dfrac{y^2}{9} = 1';

/** Elipse del ejercicio: (x − 4)²/3 + y²/9 = 1, recorrida desde el vértice V₁(4, 3). */
const ELIPSE = {x: (t: number) => 4 + R3 * Math.cos(t), y: (t: number) => 3 * Math.sin(t), t0: Math.PI / 2, t1: Math.PI / 2 + VUELTA};
const VENTANA = {x0: -1, x1: 7, y0: -4, y1: 4};

/** Elipse de la teoría: x²/25 + y²/9 = 1 (a = 5, b = 3, c = 4). */
const TEORIA = {x: (t: number) => 5 * Math.cos(t), y: (t: number) => 3 * Math.sin(t), t0: 0, t1: VUELTA};
const VENTANA_T = {x0: -6, x1: 6, y0: -4, y1: 4};

/** Órbita exagerada para el diagrama (e = 0,6): el Sol en el foco derecho. */
const ORBITA = {x: (t: number) => 5 * Math.cos(t), y: (t: number) => 4 * Math.sin(t), t0: 0, t1: VUELTA};

/** Reto: (x − 3)²/4 + (y + 1)² = 1. */
const RETO = {x: (t: number) => 3 + 2 * Math.cos(t), y: (t: number) => -1 + Math.sin(t), t0: 0, t1: VUELTA};

/** Short 2: (x + 2)²/9 + y²/36 = 1. */
const S2 = {x: (t: number) => -2 + 3 * Math.cos(t), y: (t: number) => 6 * Math.sin(t), t0: Math.PI / 2, t1: Math.PI / 2 + VUELTA};

export const episodio: EspecEpisodioCO = {
  id: 'CursosOnline-Elipse',
  slug: 'elipse',
  titulo: 'Focos, vértices y excentricidad de una elipse',
  base: 'cursos-online/elipse',
  manifest: manifest as Manifest,
  miniatura: {
    pregunta: '¿Dónde están los focos?',
    ecuacion: ECU,
    param: ELIPSE,
    igualEscala: true,
    ventana: {x0: 0, x1: 8, y0: -4, y1: 4},
    eje: 4,
    puntos: [
      {x: 4, y: R6, tex: 'F_1', color: 'naranja', lado: 'der'},
      {x: 4, y: -R6, tex: 'F_2', color: 'naranja', lado: 'der'},
      {x: 4, y: 3, tex: 'V_1', color: 'amarillo', lado: 'arriba'},
      {x: 4, y: -3, tex: 'V_2', color: 'amarillo', lado: 'abajo'},
    ],
    pildora: 'Paso a paso + gráfica',
    tamEcuacion: 50,
  },
  escenas: {
    '01': {
      bloques: [
        {en: 0, tipo: 'texto', titulo: true, texto: 'Representa gráficamente y halla los focos, los vértices y la excentricidad:', tam: 50, color: 'naranja'},
        {en: 'ecuacion', tipo: 'tex', tex: ECU, tam: 76, margen: 10},
        {
          en: 'elipse',
          col: 'der',
          tipo: 'grafica',
          param: ELIPSE,
          igualEscala: true,
          ventana: VENTANA,
          trazo: {desde: 'elipse', dur: 2.2, rango: [ELIPSE.t0, ELIPSE.t1]},
          puntos: [
            {x: 4, y: R6, tex: 'F_1\\,(\\,?\\,)', color: 'naranja', en: 'focos', etiqueta: [6.4, 2.9]},
            {x: 4, y: -R6, tex: 'F_2\\,(\\,?\\,)', color: 'naranja', en: 'focos', etiqueta: [6.4, -2.9]},
          ],
          tamNum: 20,
        },
        {
          en: 'centro',
          tipo: 'lista',
          margen: 30,
          numerada: false,
          items: ['¿Dónde está su centro?', '¿Hacia dónde se alarga?', '¿Dónde están sus focos?'],
          aparecen: ['centro', 'alarga', 'focos'],
          tam: 48,
        },
        {en: 'tierra', tipo: 'texto', titulo: true, texto: 'Y al final: la Tierra y el Sol.', tam: 48, color: 'amarillo', margen: 20},
      ],
    },
    '02': {
      bloques: [
        {en: 0, tipo: 'logo', titulo: 'La elipse', subtitulo: 'Focos, vértices y excentricidad'},
        {en: 'herramientas', borrar: true, tipo: 'texto', titulo: true, texto: 'Para este video necesitas:', tam: 56, color: 'naranja'},
        {
          en: 'completar',
          tipo: 'lista',
          items: [
            'Completar el cuadrado: $x^2 - 8x + 16 = (x - 4)^2$',
            'Distancia entre dos puntos: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$',
            'El teorema de Pitágoras: $c_1^2 + c_2^2 = h^2$',
          ],
          aparecen: ['completar', 'distancia', 'pitagoras'],
          tam: 50,
        },
        {en: 'papel', tipo: 'texto', titulo: true, texto: 'Papel y lápiz a mano: resuelve conmigo.', tam: 52, color: 'amarillo', margen: 30},
      ],
    },
    '03': {
      rotulo: 'Definición de elipse',
      bloques: [
        {
          en: 'definicion',
          tipo: 'caja',
          rotulo: 'Definición',
          lineas: ['d(P, F_1) + d(P, F_2) = 2a', 'd(F_1, F_2) = 2c, \\qquad 2a > 2c > 0'],
          aparecen: ['suma', 'distancia#2'],
          tam: 46,
        },
        {en: 'cuerda', tipo: 'texto', texto: 'La cuerda mide $2a$: la suma de las dos partes nunca cambia.', tam: 40, color: 'celeste'},
        {
          en: 'medio',
          tipo: 'lista',
          numerada: false,
          items: ['Centro: punto medio de los focos', 'Vértices: extremos del eje mayor ($2a$)', 'Covértices: extremos del eje menor ($2b$)'],
          aparecen: ['medio', 'vertices', 'covertices'],
          tam: 40,
        },
        {
          en: 0,
          col: 'der',
          tipo: 'grafica',
          param: TEORIA,
          igualEscala: true,
          ventana: VENTANA_T,
          trazo: {desde: 'cuerda', dur: 2.4, rango: [TEORIA.t0, TEORIA.t1]},
          puntos: [
            {x: -4, y: 0, tex: 'F_1', color: 'naranja', en: 'focos', lado: 'abajo'},
            {x: 4, y: 0, tex: 'F_2', color: 'naranja', en: 'focos', lado: 'abajo'},
            {x: 0, y: 0, tex: 'C', color: 'tiza', en: 'centro', lado: 'abajo'},
            {x: -5, y: 0, tex: 'V_1', color: 'amarillo', en: 'vertices', lado: 'izq'},
            {x: 5, y: 0, tex: 'V_2', color: 'amarillo', en: 'vertices', lado: 'der'},
            {x: 0, y: 3, tex: 'B_1', color: 'tiza', en: 'covertices', lado: 'arriba'},
            {x: 0, y: -3, tex: 'B_2', color: 'tiza', en: 'covertices', lado: 'abajo'},
          ],
          movil: {desde: 'tensarla', dur: 8, focos: [[-4, 0], [4, 0]], tex: 'PF_1 + PF_2 = 2a', texEn: [0, -5.2], hasta: 'covertices'},
          numeros: false,
          tamNum: 22,
        },
      ],
    },
    '04': {
      rotulo: 'Teorema: $a^2 = b^2 + c^2$',
      bloques: [
        {en: 'covertice', tipo: 'tex', tex: 'd(B, F_1) = d(B, F_2)', nota: 'Simetría', tam: 46},
        {en: 'suman', tipo: 'tex', tex: 'd(B, F_1) + d(B, F_2) = 2a', nota: 'Definición de elipse', tam: 46},
        {en: 'entonces', tipo: 'tex', tex: '\\Rightarrow\\ d(B, F_1) = d(B, F_2) = a', color: 'amarillo', tam: 46},
        {en: 'pitagoras', tipo: 'resultado', tex: 'a^2 = b^2 + c^2', nota: 'Teorema de Pitágoras en el triángulo $OF_2B$', margen: 20},
        {en: 'corolario', tipo: 'caja', rotulo: 'Corolario', lineas: ['c < a \\quad \\text{y} \\quad b < a'], aparecen: ['mayor'], tam: 48, margen: 20},
        {
          en: 0,
          col: 'der',
          tipo: 'grafica',
          param: TEORIA,
          igualEscala: true,
          ventana: VENTANA_T,
          trazo: {desde: 0, dur: 0.01, rango: [TEORIA.t0, TEORIA.t1]},
          puntos: [
            {x: 0, y: 0, tex: 'O', color: 'tiza', en: 0, lado: 'abajo'},
            {x: -4, y: 0, tex: 'F_1', color: 'naranja', en: 0, lado: 'abajo'},
            {x: 4, y: 0, tex: 'F_2', color: 'naranja', en: 0, lado: 'abajo'},
            {x: 0, y: 3, tex: 'B', color: 'amarillo', en: 'covertice', lado: 'arriba'},
          ],
          segmentos: [
            {de: [0, 3], a: [-4, 0], color: 'naranja', en: 'distancia', tex: 'a', texEn: [-2.5, 1.9]},
            {de: [0, 3], a: [4, 0], color: 'naranja', en: 'distancia', tex: 'a', texEn: [2.5, 1.9]},
            {de: [0, 0], a: [4, 0], color: 'celeste', en: 'catetos', grosor: 6, tex: 'c', texEn: [2, -0.6]},
            {de: [0, 0], a: [0, 3], color: 'verde', en: 'catetos', grosor: 6, tex: 'b', texEn: [-0.5, 1.5]},
          ],
          numeros: false,
          tamNum: 22,
        },
      ],
    },
    '05': {
      rotulo: 'Teorema: la ecuación canónica',
      bloques: [
        {
          en: 'distancias',
          tipo: 'renglon',
          tam: 40,
          izq: '\\sqrt{(x + c)^2 + y^2} + \\sqrt{(x - c)^2 + y^2}',
          der: '= 2a',
          nota: 'Definición, con $F_1(-c,\\, 0)$ y $F_2(c,\\, 0)$',
        },
        {en: 'despejamos', tipo: 'renglon', tam: 40, izq: '\\sqrt{(x + c)^2 + y^2}', der: '= 2a - \\sqrt{(x - c)^2 + y^2}', nota: 'Despejar un radical; luego, elevar al cuadrado'},
        {en: 'elevamos', tipo: 'renglon', tam: 40, izq: '(x + c)^2 + y^2', der: '= 4a^2 - 4a\\sqrt{(x - c)^2 + y^2} + (x - c)^2 + y^2'},
        {en: 'queda', tipo: 'renglon', tam: 40, izq: 'a\\sqrt{(x - c)^2 + y^2}', der: '= a^2 - cx \\quad \\bigstar', nota: 'Simplificar y dividir entre $4$', color: 'amarillo'},
        {en: 'otra', tipo: 'renglon', tam: 40, izq: 'a^2\\left(x^2 - 2cx + c^2 + y^2\\right)', der: '= a^4 - 2a^2cx + c^2x^2', nota: 'Elevar al cuadrado otra vez'},
        {en: 'agrupamos', tipo: 'renglon', tam: 40, izq: '\\left(a^2 - c^2\\right)x^2 + a^2y^2', der: '= a^2\\left(a^2 - c^2\\right)', nota: 'Agrupar términos'},
        {en: 'sustituimos', tipo: 'renglon', tam: 40, izq: 'b^2x^2 + a^2y^2', der: '= a^2b^2', nota: '$b^2 = a^2 - c^2$'},
        {en: 'canonica', tipo: 'renglon', tam: 40, izq: '\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2}', der: '= 1', nota: 'Dividir entre $a^2b^2 \\neq 0$', color: 'verde'},
      ],
    },
    '06': {
      rotulo: 'Centro $C(h,\\, k)$, orientación y excentricidad',
      bloques: [
        {
          en: 'trasladar',
          tipo: 'caja',
          rotulo: 'Teorema',
          lineas: [
            '\\dfrac{(x - h)^2}{a^2} + \\dfrac{(y - k)^2}{b^2} = 1 \\quad \\text{(eje mayor horizontal)}',
            '\\dfrac{(x - h)^2}{b^2} + \\dfrac{(y - k)^2}{a^2} = 1 \\quad \\text{(eje mayor vertical)}',
          ],
          aparecen: ['horizontal', 'vertical'],
          tam: 40,
        },
        {en: 'mayor', tipo: 'texto', titulo: true, texto: '$a^2$ es el mayor denominador.', tam: 44, color: 'amarillo'},
        {en: 'vertices', tipo: 'tex', tex: '\\text{Vertical:}\\ \\ V(h,\\, k \\pm a), \\quad B(h \\pm b,\\, k), \\quad F(h,\\, k \\pm c)', tam: 36},
        {
          en: 'excentricidad',
          tipo: 'caja',
          rotulo: 'Definición',
          lineas: ['e = \\dfrac{c}{a}, \\qquad 0 < e < 1'],
          aparecen: ['define'],
          tam: 44,
        },
        {
          en: 'vertical#2',
          col: 'der',
          tipo: 'grafica',
          param: {x: (t) => 3 + 2 * Math.cos(t), y: (t) => 3 * Math.sin(t), t0: 0, t1: VUELTA},
          igualEscala: true,
          ventana: {x0: -0.5, x1: 6.5, y0: -4, y1: 4},
          trazo: {desde: 'vertical#2', dur: 1.6, rango: [0, VUELTA]},
          eje: {x: 3, en: 'vertical#2'},
          puntos: [
            {x: 3, y: 0, tex: 'C(h,\\, k)', color: 'tiza', en: 'vertical#2', etiqueta: [4.7, -0.5]},
            {x: 3, y: 3, tex: 'V(h,\\, k + a)', color: 'amarillo', en: 'vertices', etiqueta: [4.6, 3.6]},
            {x: 3, y: -3, tex: 'V(h,\\, k - a)', color: 'amarillo', en: 'vertices', etiqueta: [4.6, -3.6]},
            {x: 1, y: 0, tex: 'B', color: 'tiza', en: 'covertices', lado: 'izq'},
            {x: 5, y: 0, tex: 'B', color: 'tiza', en: 'covertices', lado: 'der'},
            {x: 3, y: Math.sqrt(5), tex: 'F', color: 'naranja', en: 'focos', lado: 'izq'},
            {x: 3, y: -Math.sqrt(5), tex: 'F', color: 'naranja', en: 'focos', lado: 'izq'},
          ],
          numeros: false,
          tamNum: 22,
          hasta: 'excentricidad',
        },
        {
          en: 'excentricidad',
          col: 'der',
          tipo: 'lista',
          numerada: false,
          items: ['$e$ cerca de $0$: casi una circunferencia', '$e$ cerca de $1$: muy alargada'],
          aparecen: ['circunferencia', 'alargada#2'],
          tam: 38,
          borrar: true,
        },
      ],
    },
    '07': {
      rotulo: 'El plan',
      encabezado: ECU,
      bloques: [
        {
          en: 'plan',
          tipo: 'lista',
          items: ['Agrupar y sacar factor común', 'Completar el cuadrado', 'Llegar a la forma canónica', 'Leer el centro, $a$ y $b$', 'Calcular $c$', 'Vértices, focos y excentricidad'],
          aparecen: ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis#2'],
          tam: 54,
        },
        {en: 'despues', tipo: 'texto', titulo: true, texto: 'Después: comprobar y graficar.', tam: 48, color: 'celeste', margen: 10},
      ],
    },
    '08': {
      rotulo: 'Paso 1 · Agrupar y factorizar',
      encabezado: ECU,
      bloques: [
        {en: 'agrupamos', tipo: 'renglon', izq: '3x^2 - 24x + y^2', der: '= -39', nota: 'Agrupar por variable; restar $39$ a ambos miembros', tam: 54},
        {en: 'sacamos', tipo: 'renglon', izq: '3\\left(x^2 - 8x\\right) + y^2', der: '= -39', nota: 'Factor común $3$ en los términos con $x$', tam: 54},
        {en: 'veinticuatro#2', tipo: 'tex', tex: '24 \\div 3 = 8', color: 'celeste', tam: 44},
        {en: 'completo', tipo: 'texto', texto: '$y^2$ ya está completo: no hay término lineal en $y$.', tam: 42, color: 'celeste'},
      ],
    },
    '09': {
      rotulo: 'Paso 2 · Completar el cuadrado',
      encabezado: '3\\left(x^2 - 8x\\right) + y^2 = -39',
      bloques: [
        {en: 'mitad', tipo: 'tex', tex: '\\left(\\dfrac{-8}{2}\\right)^2 = (-4)^2 = 16', nota: 'Mitad del coeficiente de $x$, al cuadrado', tam: 50},
        {
          en: 'cuidado',
          tipo: 'renglon',
          izq: '3\\left(x^2 - 8x + 16\\right) + y^2',
          der: '= -39 + 3 \\cdot 16',
          nota: 'Se suma $3 \\cdot 16 = 48$ a ambos miembros',
          tam: 50,
        },
        {en: 'nueve', tipo: 'renglon', izq: '3(x - 4)^2 + y^2', der: '= 9', nota: 'Trinomio cuadrado perfecto; $-39 + 48 = 9$', color: 'amarillo', tam: 50},
        {en: 'uniforme', tipo: 'texto', texto: 'Propiedad uniforme: lo que se suma a un miembro se suma al otro.', tam: 40, color: 'celeste', margen: 10},
      ],
    },
    '10': {
      rotulo: 'Paso 3 · Forma canónica',
      encabezado: '3(x - 4)^2 + y^2 = 9',
      bloques: [
        {en: 'dividimos', tipo: 'tex', tex: '\\dfrac{3(x - 4)^2}{9} + \\dfrac{y^2}{9} = \\dfrac{9}{9}', nota: 'Dividir ambos miembros entre $9$', tam: 54},
        {en: 'simplifica', tipo: 'tex', tex: '\\dfrac{3}{9} = \\dfrac{1}{3}', color: 'celeste', tam: 46},
        {en: 'llegamos', tipo: 'resultado', tex: CAN, nota: 'Forma canónica', margen: 10},
      ],
    },
    '11': {
      rotulo: 'Paso 4 · Centro, $a$ y $b$',
      encabezado: CAN,
      bloques: [
        {en: 'comparamos', tipo: 'tex', tex: '\\dfrac{(x - 4)^2}{3} + \\dfrac{(y - 0)^2}{9} = 1 \\ \\Rightarrow\\ C(4,\\, 0)', nota: 'Comparar con $(x - h)^2$ y $(y - k)^2$', tam: 48},
        {en: 'denominadores', tipo: 'tex', tex: 'a^2 = 9 > b^2 = 3 \\ \\Rightarrow\\ \\text{eje mayor vertical}', nota: 'El mayor denominador está bajo $y$', tam: 48, color: 'amarillo'},
        {en: 'raiz', tipo: 'tex', tex: 'a = 3, \\qquad b = \\sqrt{3} \\approx 1{,}73', nota: '$a, b > 0$: raíz principal', tam: 48},
      ],
    },
    '12': {
      rotulo: 'Paso 5 · Calcular $c$',
      encabezado: 'a^2 = 9, \\qquad b^2 = 3',
      bloques: [
        {en: 'teorema', tipo: 'renglon', izq: 'c^2', der: '= a^2 - b^2', nota: 'Teorema: $a^2 = b^2 + c^2$', tam: 56},
        {en: 'nueve', tipo: 'renglon', der: '= 9 - 3 = 6', tam: 56},
        {en: 'raiz', tipo: 'renglon', izq: 'c', der: '= \\sqrt{6} \\approx 2{,}45', nota: '$c > 0$', color: 'amarillo', tam: 56},
        {en: 'menor', tipo: 'tex', tex: '\\sqrt{6} < 3 \\ \\Rightarrow\\ c < a \\ \\ \\checkmark', nota: 'Corolario', color: 'verde', tam: 48},
        {
          en: 'teorema',
          col: 'der',
          tipo: 'grafica',
          alto: 560,
          param: ELIPSE,
          igualEscala: true,
          ventana: {x0: 1, x1: 7, y0: -4, y1: 4},
          trazo: {desde: 0, dur: 0.01, rango: [ELIPSE.t0, ELIPSE.t1]},
          puntos: [
            {x: 4, y: 0, tex: 'C', color: 'tiza', en: 'teorema', lado: 'izq'},
            {x: 4 + R3, y: 0, tex: 'B_2', color: 'tiza', en: 'teorema', lado: 'der'},
            {x: 4, y: R6, tex: 'F_1', color: 'naranja', en: 'raiz', lado: 'izq'},
          ],
          segmentos: [
            {de: [4, 0], a: [4 + R3, 0], color: 'verde', en: 'teorema', grosor: 6, tex: '\\sqrt{3}', texEn: [4.85, -0.55]},
            {de: [4, 0], a: [4, R6], color: 'celeste', en: 'raiz', grosor: 6, tex: '\\sqrt{6}', texEn: [3.35, 1.25]},
            {de: [4 + R3, 0], a: [4, R6], color: 'naranja', en: 'nueve', tex: '3', texEn: [5.25, 1.6]},
          ],
          numeros: false,
          tamNum: 22,
        },
      ],
    },
    '13': {
      rotulo: 'Paso 6 · Vértices, covértices y focos',
      encabezado: 'C(4,\\, 0), \\quad a = 3, \\quad b = \\sqrt{3}, \\quad c = \\sqrt{6}',
      bloques: [
        {en: 'cero', tipo: 'tex', tex: 'V_1(4,\\, 0 + 3) = V_1(4,\\, 3), \\qquad V_2(4,\\, 0 - 3) = V_2(4,\\, -3)', nota: '$V(h,\\, k \\pm a)$', color: 'amarillo', tam: 44},
        {en: 'lados', tipo: 'tex', tex: 'B_1\\left(4 - \\sqrt{3},\\, 0\\right), \\qquad B_2\\left(4 + \\sqrt{3},\\, 0\\right)', nota: '$B(h \\pm b,\\, k)$', tam: 44},
        {en: 'focos', tipo: 'tex', tex: 'F_1\\left(4,\\, \\sqrt{6}\\right), \\qquad F_2\\left(4,\\, -\\sqrt{6}\\right)', nota: '$F(h,\\, k \\pm c)$', color: 'naranja', tam: 44},
        {en: 'mide', tipo: 'tex', tex: '\\text{Eje mayor: } 2a = 6, \\qquad \\text{eje menor: } 2b = 2\\sqrt{3}', tam: 44, color: 'celeste'},
      ],
    },
    '14': {
      rotulo: 'Paso 6 · La excentricidad',
      encabezado: 'a = 3, \\qquad c = \\sqrt{6}',
      bloques: [
        {en: 'excentricidad', tipo: 'renglon', izq: 'e', der: '= \\dfrac{c}{a} = \\dfrac{\\sqrt{6}}{3}', nota: 'Definición de excentricidad', tam: 60},
        {en: 'aproximadamente', tipo: 'renglon', der: '\\approx 0{,}816', color: 'amarillo', tam: 60},
        {en: 'entre', tipo: 'tex', tex: '0 < 0{,}816 < 1 \\ \\ \\checkmark', nota: 'Corolario: toda elipse cumple $0 < e < 1$', color: 'verde', tam: 52},
        {en: 'alargada', tipo: 'texto', titulo: true, texto: 'Más cerca de $1$ que de $0$: bastante alargada.', tam: 46, color: 'celeste', margen: 10},
      ],
    },
    '15': {
      rotulo: 'Comprobación',
      encabezado: ECU,
      bloques: [
        {en: 'sustituimos', tipo: 'tex', tex: '3(4)^2 + (3)^2 - 24(4) + 39 = 48 + 9 - 96 + 39 = 0 \\ \\ \\checkmark', nota: '$V_1(4,\\, 3)$ en la ecuación original', color: 'verde', tam: 42},
        {
          en: 'segundo',
          tipo: 'tex',
          tex: 'd(V_1, F_1) + d(V_1, F_2) = \\left(3 - \\sqrt{6}\\right) + \\left(3 + \\sqrt{6}\\right) = 6 = 2a \\ \\ \\checkmark',
          nota: 'Definición de elipse',
          color: 'verde',
          tam: 40,
        },
        {
          en: 'tercero',
          tipo: 'tex',
          tex: 'd(B_2, F_1) = \\sqrt{\\left(\\sqrt{3}\\right)^2 + \\left(\\sqrt{6}\\right)^2} = \\sqrt{9} = 3 = a \\ \\ \\checkmark',
          nota: 'Distancia entre dos puntos',
          color: 'verde',
          tam: 42,
        },
        {en: 'coincide', tipo: 'texto', titulo: true, texto: 'Todo coincide.', tam: 52, color: 'amarillo', margen: 10},
      ],
    },
    '16': {
      rotulo: 'Puntos extra para graficar',
      encabezado: CAN,
      bloques: [
        {
          en: 'sustituimos',
          tipo: 'tex',
          tex: 'y = \\sqrt{6}:\\ \\ \\dfrac{(x - 4)^2}{3} + \\dfrac{6}{9} = 1 \\ \\Rightarrow\\ (x - 4)^2 = 1',
          nota: 'Sustituir en la forma canónica',
          tam: 42,
        },
        {en: 'tres#2', tipo: 'tex', tex: 'x - 4 = \\pm 1 \\ \\Rightarrow\\ x = 3 \\ \\text{ o } \\ x = 5', tam: 42},
        {en: 'simetria', tipo: 'tex', tex: '\\left(3,\\, \\pm\\sqrt{6}\\right), \\quad \\left(5,\\, \\pm\\sqrt{6}\\right)', nota: 'Simetría respecto a $y = 0$', color: 'amarillo', tam: 42},
        {en: 'ejes', tipo: 'tex', tex: 'y = 0:\\ \\ x = 4 \\pm \\sqrt{3} \\ \\ \\text{(covértices)}', nota: 'Corte con el eje $x$', tam: 42},
        {en: 'cero#3', tipo: 'tex', tex: 'x = 0:\\ \\ y^2 + 39 = 0 \\ \\ \\text{no tiene solución real}', nota: 'No corta el eje $y$', color: 'celeste', tam: 42},
      ],
    },
    '17': {
      rotulo: 'La gráfica',
      encabezado: CAN,
      bloques: [
        {
          en: 0,
          tipo: 'grafica',
          alto: 770,
          ancho: 1000,
          param: ELIPSE,
          igualEscala: true,
          ventana: VENTANA,
          trazo: {desde: 'unimos', dur: 3.2, rango: [ELIPSE.t0, ELIPSE.t1]},
          eje: {x: 4, en: 'pasan', tex: 'x = 4'},
          puntos: [
            {x: 4, y: 0, tex: 'C(4,\\, 0)', color: 'tiza', en: 'centro', etiqueta: [2.3, 0.55]},
            {x: 4, y: 3, tex: 'V_1(4,\\, 3)', color: 'amarillo', en: 'vertices', etiqueta: [5.9, 3.5]},
            {x: 4, y: -3, tex: 'V_2(4,\\, -3)', color: 'amarillo', en: 'vertices', etiqueta: [5.9, -3.5]},
            {x: 4 - R3, y: 0, tex: '4 - \\sqrt{3}', color: 'tiza', en: 'covertices', etiqueta: [1.2, -0.7]},
            {x: 4 + R3, y: 0, tex: '4 + \\sqrt{3}', color: 'tiza', en: 'covertices', etiqueta: [6.8, -0.7]},
            {x: 4, y: R6, tex: 'F_1(4,\\, \\sqrt{6})', color: 'naranja', en: 'focos', etiqueta: [6.6, 2.1]},
            {x: 4, y: -R6, tex: 'F_2(4,\\, -\\sqrt{6})', color: 'naranja', en: 'focos', etiqueta: [6.7, -2.1]},
            {x: 3, y: R6, tex: '', color: 'tiza', en: 'altura'},
            {x: 5, y: R6, tex: '', color: 'tiza', en: 'altura'},
            {x: 3, y: -R6, tex: '', color: 'tiza', en: 'altura'},
            {x: 5, y: -R6, tex: '', color: 'tiza', en: 'altura'},
          ],
          movil: {desde: 'observa', dur: 7, focos: [[4, R6], [4, -R6]], tex: 'PF_1 + PF_2 = 6', texEn: [0.6, 3.6]},
          tamNum: 22,
        },
        {
          en: 'centro',
          col: 'der',
          tipo: 'lista',
          numerada: false,
          items: ['Centro $C(4,\\, 0)$', 'Vértices $(4,\\, \\pm 3)$', 'Covértices $(4 \\pm \\sqrt{3},\\, 0)$', 'Focos $(4,\\, \\pm\\sqrt{6})$', 'Curva suave y cerrada'],
          aparecen: ['centro', 'vertices', 'covertices', 'focos', 'unimos'],
          tam: 38,
        },
        {en: 'pie', col: 'der', tipo: 'tex', tex: 'e = \\dfrac{\\sqrt{6}}{3} \\approx 0{,}816', tam: 44, color: 'amarillo', margen: 20},
      ],
    },
    '18': {
      rotulo: 'Problema aplicado: la órbita de la Tierra',
      bloques: [
        {en: 'kepler', tipo: 'texto', titulo: true, texto: 'Primera ley de Kepler (1609)', tam: 50, color: 'naranja'},
        {en: 'planetas', tipo: 'texto', texto: 'Los planetas giran en órbitas elípticas y el Sol ocupa uno de los focos.', tam: 42},
        {en: 'cercano', tipo: 'texto', texto: 'Perihelio: el punto más cercano · Afelio: el más lejano', tam: 38, color: 'celeste'},
        {en: 'proximo', tipo: 'texto', texto: 'Próximo perihelio: 3 de enero de 2027, 02:33 UTC (EarthSky, IMCCE)', tam: 34, color: 'celeste', margen: 10},
        {en: 'nasa', tipo: 'tex', tex: 'a \\approx 149{,}6 \\ \\text{millones de km}, \\qquad e \\approx 0{,}0167', tam: 46, color: 'amarillo', margen: 10},
        {en: 'nasa', tipo: 'texto', texto: 'NASA, Earth Fact Sheet', tam: 30, color: 'celeste'},
        {en: 'calcular', tipo: 'texto', titulo: true, texto: '¿A qué distancia del Sol estaremos en el perihelio?', tam: 46, color: 'naranja', margen: 10},
        {en: 'kepler', col: 'der', tipo: 'foto', src: 'img:kepler-grabado', encuadre: {x: 50, y: 30, zoom: 1.5}, titulo: 'Johannes Kepler (1571–1630)', hasta: 'sol'},
        {en: 'sol', col: 'der', borrar: true, tipo: 'foto', src: 'img:sol-sdo', titulo: 'El Sol (NASA SDO)', hasta: 'tierra'},
        {en: 'tierra', col: 'der', borrar: true, tipo: 'foto', src: 'img:tierra-blue-marble', titulo: 'La Tierra (NASA)', hasta: 'perihelio'},
        {
          en: 'perihelio',
          col: 'der',
          borrar: true,
          tipo: 'grafica',
          param: ORBITA,
          igualEscala: true,
          ventana: {x0: -6, x1: 6, y0: -5, y1: 5},
          trazo: {desde: 'perihelio', dur: 2, rango: [0, VUELTA]},
          puntos: [
            {x: 3, y: 0, tex: '\\text{Sol}', color: 'amarillo', en: 'perihelio', lado: 'arriba'},
            {x: 5, y: 0, tex: '\\text{perihelio}', color: 'verde', en: 'cercano', etiqueta: [4.4, -1.1]},
            {x: -5, y: 0, tex: '\\text{afelio}', color: 'celeste', en: 'lejano', etiqueta: [-4.3, -1.1]},
          ],
          numeros: false,
          tamNum: 22,
        },
        {en: 'nasa', col: 'der', tipo: 'texto', texto: 'Diagrama exagerado: la órbita real es casi circular.', tam: 28, color: 'celeste'},
      ],
    },
    '19': {
      rotulo: 'Resolver el problema',
      bloques: [
        {en: 'guardamos', tipo: 'texto', texto: 'De la demostración ($\\bigstar$): $a\\sqrt{(x - c)^2 + y^2} = a^2 - cx$', tam: 34, color: 'celeste'},
        {en: 'dividimos', tipo: 'tex', tex: 'd(P, F_2) = a - e\\,x', nota: 'Dividir entre $a$; $e = \\frac{c}{a}$', tam: 44, color: 'amarillo'},
        {en: 'va', tipo: 'tex', tex: '-a \\le x \\le a \\ \\Rightarrow\\ a - c \\le d(P, F_2) \\le a + c', tam: 40},
        {en: 'numeros', tipo: 'renglon', izq: 'c', der: '= a \\cdot e \\approx 149{,}6 \\cdot 0{,}0167 \\approx 2{,}50', tam: 44},
        {en: 'perihelio', tipo: 'tex', tex: '\\text{Perihelio: } a - c \\approx 147{,}1 \\qquad \\text{Afelio: } a + c \\approx 152{,}1', tam: 42, color: 'verde'},
        {en: 'coincide', tipo: 'texto', texto: 'En millones de km. NASA: $147{,}095$ y $152{,}100$ · Perihelio 2027: $147\\,104\\,598$ km', tam: 32, color: 'amarillo'},
        {en: 'dato', tipo: 'tex', tex: 'b = \\sqrt{a^2 - c^2} \\approx 149{,}58 \\ \\Rightarrow\\ \\dfrac{b}{a} \\approx 0{,}9999', tam: 40},
        {
          en: 0,
          col: 'der',
          tipo: 'grafica',
          param: ORBITA,
          igualEscala: true,
          ventana: {x0: -6, x1: 6, y0: -5, y1: 5},
          trazo: {desde: 0, dur: 0.01, rango: [0, VUELTA]},
          puntos: [
            {x: 3, y: 0, tex: 'F_2\\ (\\text{Sol})', color: 'amarillo', en: 0, lado: 'arriba'},
            {x: 0, y: 0, tex: 'C', color: 'tiza', en: 0, lado: 'abajo'},
            {x: 5, y: 0, tex: 'a - c', color: 'verde', en: 'minima', etiqueta: [4.4, -1.4]},
            {x: -5, y: 0, tex: 'a + c', color: 'celeste', en: 'maxima', etiqueta: [-3.2, -1.4]},
          ],
          segmentos: [
            {de: [3, 0], a: [5, 0], color: 'verde', en: 'minima', grosor: 7},
            {de: [3, 0], a: [-5, 0], color: 'celeste', en: 'maxima', grosor: 5, discontinua: true},
          ],
          numeros: false,
          tamNum: 22,
        },
      ],
    },
    '20': {
      rotulo: 'Errores comunes',
      bloques: [
        {
          en: 'primero',
          tipo: 'error',
          etiqueta: 'Error 1: olvidar el factor común al completar el cuadrado',
          mal: '3(x - 4)^2 + y^2 = -39 + 16 = -23',
          bien: '3(x - 4)^2 + y^2 = -39 + 3 \\cdot 16 = 9 \\ \\ \\checkmark',
          tachar: 'veintitres',
          corregir: 'desaparece',
          nota: 'Una suma de cuadrados no puede dar $-23$',
          tam: 42,
        },
        {
          en: 'segundo',
          tipo: 'error',
          etiqueta: 'Error 2: suponer que $a^2$ siempre va debajo de $x$',
          mal: 'a^2 = 3,\\ b^2 = 9 \\ \\Rightarrow\\ c^2 = 3 - 9 = -6',
          bien: 'a^2 = 9 \\ \\ (\\text{el mayor denominador}) \\ \\ \\checkmark',
          tachar: 'imposible',
          corregir: 'siempre#2',
          tam: 42,
        },
        {
          en: 'tercero',
          tipo: 'error',
          etiqueta: 'Error 3: usar la relación de la hipérbola',
          mal: 'c^2 = a^2 + b^2 = 12 \\ \\Rightarrow\\ e \\approx 1{,}15',
          bien: 'c^2 = a^2 - b^2 = 6 \\ \\ \\checkmark',
          tachar: 'hiperbola',
          corregir: 'uno',
          nota: 'En la elipse, $e < 1$',
          tam: 42,
        },
        {en: 'consejo', tipo: 'texto', titulo: true, texto: 'Consejo: revisa tu excentricidad. Si no está entre $0$ y $1$, hay un error.', tam: 42, color: 'amarillo', margen: 10},
      ],
    },
    '21': {
      rotulo: 'Reto',
      bloques: [
        {
          en: 'toca',
          tipo: 'caja',
          rotulo: 'Ahora tú',
          centrado: true,
          lineas: ['x^2 + 4y^2 - 6x + 8y + 9 = 0', '\\text{Halla el centro, los vértices, los focos y la excentricidad.}'],
          aparecen: ['halla'],
          tam: 52,
        },
        {en: 'pista', tipo: 'texto', titulo: true, texto: 'Pista: completa el cuadrado dos veces. ¿Acostada o de pie?', tam: 44, color: 'celeste', centrado: true, margen: 20},
        {en: 'pausa', tipo: 'temporizador', segundos: 5, margen: 20},
      ],
    },
    '22': {
      rotulo: 'Resumen para copiar',
      bloques: [
        {
          en: 'resumen',
          tipo: 'caja',
          rotulo: 'La elipse',
          lineas: [
            'd(P, F_1) + d(P, F_2) = 2a, \\qquad a^2 = b^2 + c^2, \\qquad e = \\dfrac{c}{a}, \\quad 0 < e < 1',
            '\\dfrac{(x - h)^2}{a^2} + \\dfrac{(y - k)^2}{b^2} = 1 \\ \\text{(horizontal)} \\qquad \\dfrac{(x - h)^2}{b^2} + \\dfrac{(y - k)^2}{a^2} = 1 \\ \\text{(vertical)}',
            '\\text{Vertical: } V(h,\\, k \\pm a), \\quad B(h \\pm b,\\, k), \\quad F(h,\\, k \\pm c)',
            '\\text{Ecuación general} \\ \\rightarrow\\ \\text{completar el cuadrado} \\ \\rightarrow\\ \\text{dividir para que quede } 1',
          ],
          aparecen: ['conjunto', 'canonica', 'vertical#2', 'general'],
          tam: 40,
        },
      ],
    },
    '23': {
      rotulo: 'Respuesta del reto',
      encabezado: 'x^2 + 4y^2 - 6x + 8y + 9 = 0',
      bloques: [
        {en: 'agrupamos', tipo: 'tex', tex: '(x^2 - 6x + 9) + 4(y^2 + 2y + 1) = -9 + 9 + 4', tam: 42},
        {en: 'nueve', tipo: 'texto', texto: 'Se suma $9$ y $4 \\cdot 1$ a la derecha.', tam: 34, color: 'celeste'},
        {en: 'queda', tipo: 'tex', tex: '(x - 3)^2 + 4(y + 1)^2 = 4', tam: 42},
        {en: 'dividimos', tipo: 'tex', tex: '\\dfrac{(x - 3)^2}{4} + \\dfrac{(y + 1)^2}{1} = 1', nota: 'Dividir entre $4$', tam: 42},
        {en: 'centro', tipo: 'tex', tex: 'C(3,\\, -1), \\quad a = 2,\\ b = 1,\\ c = \\sqrt{3}', tam: 42},
        {en: 'vertices', tipo: 'resultado', tex: 'V(1,\\, -1),\\ \\ V(5,\\, -1)', tam: 38},
        {en: 'focos', tipo: 'resultado', tex: 'F\\left(3 \\pm \\sqrt{3},\\, -1\\right), \\quad e = \\dfrac{\\sqrt{3}}{2} \\approx 0{,}866', tam: 38},
        {
          en: 'centro',
          col: 'der',
          tipo: 'grafica',
          alto: 470,
          param: RETO,
          igualEscala: true,
          ventana: {x0: 0, x1: 6, y0: -3, y1: 1},
          trazo: {desde: 'centro', dur: 1.6, rango: [0, VUELTA]},
          puntos: [
            {x: 1, y: -1, tex: 'V', color: 'amarillo', en: 'vertices', lado: 'izq'},
            {x: 5, y: -1, tex: 'V', color: 'amarillo', en: 'vertices', lado: 'der'},
            {x: 3 - R3, y: -1, tex: 'F', color: 'naranja', en: 'focos', lado: 'abajo'},
            {x: 3 + R3, y: -1, tex: 'F', color: 'naranja', en: 'focos', lado: 'abajo'},
          ],
          tamNum: 18,
        },
        {en: 'felicitaciones', col: 'der', tipo: 'texto', titulo: true, texto: 'Si te dio eso, ¡felicitaciones!', tam: 40, color: 'verde', centrado: true},
        {
          en: 'entendiste',
          borrar: true,
          tipo: 'siguiente',
          titulo: 'Más cónicas, paso a paso',
          tex: '(x - h)^2 + (y - k)^2 = r^2 \\qquad \\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1',
          suscribir: 'suscribete',
        },
      ],
    },
  },
  verticales: [
    {
      id: 'short-1',
      base: 'cursos-online/elipse/short-1',
      manifest: m1 as Manifest,
      titulo: 'Los focos de una elipse en un minuto',
      escenas: {
        '01': {
          rotulo: 'Los focos en un minuto',
          bloques: [
            {en: 0, tipo: 'tex', tex: '\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1', tam: 84, centrado: true},
            {
              en: 0,
              tipo: 'grafica',
              alto: 640,
              param: TEORIA,
              igualEscala: true,
              ventana: {x0: -6, x1: 6, y0: -4, y1: 4},
              trazo: {desde: 0.3, dur: 1.8, rango: [0, VUELTA]},
              puntos: [
                {x: -4, y: 0, tex: '?', color: 'naranja', en: 'focos', lado: 'arriba'},
                {x: 4, y: 0, tex: '?', color: 'naranja', en: 'focos', lado: 'arriba'},
              ],
              tamNum: 22,
            },
            {en: 'formula', tipo: 'texto', titulo: true, texto: 'Una sola fórmula basta.', tam: 64, color: 'amarillo', centrado: true},
          ],
        },
        '02': {
          rotulo: '$c^2 = a^2 - b^2$',
          bloques: [
            {en: 0, tipo: 'tex', tex: '\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1', tam: 66},
            {en: 'mayor', tipo: 'tex', tex: 'a^2 = 25,\\ \\ b^2 = 9 \\ \\Rightarrow\\ a = 5,\\ \\ b = 3', color: 'celeste', tam: 46},
            {en: 'focos', tipo: 'renglon', izq: 'c^2', der: '= a^2 - b^2', tam: 60},
            {en: 'veinticinco#2', tipo: 'renglon', der: '= 25 - 9 = 16', tam: 60},
            {en: 'cuatro', tipo: 'renglon', izq: 'c', der: '= 4', tam: 60},
            {en: 'estan', tipo: 'resultado', tex: 'F_1(-4,\\, 0), \\quad F_2(4,\\, 0)', tam: 58},
            {en: 'excentricidad', tipo: 'tex', tex: 'e = \\dfrac{c}{a} = \\dfrac{4}{5} = 0{,}8', tam: 60, color: 'amarillo', centrado: true},
          ],
        },
        '03': {
          rotulo: 'La prueba',
          bloques: [
            {
              en: 0,
              tipo: 'grafica',
              alto: 620,
              param: TEORIA,
              igualEscala: true,
              ventana: {x0: -6, x1: 6, y0: -4, y1: 4},
              trazo: {desde: 0, dur: 0.01, rango: [0, VUELTA]},
              puntos: [
                {x: -4, y: 0, tex: 'F_1', color: 'naranja', en: 0, lado: 'abajo'},
                {x: 4, y: 0, tex: 'F_2', color: 'naranja', en: 0, lado: 'abajo'},
                {x: 0, y: 3, tex: 'B(0,\\, 3)', color: 'amarillo', en: 'covertice', lado: 'arriba'},
              ],
              segmentos: [
                {de: [0, 3], a: [-4, 0], color: 'naranja', en: 'cinco', tex: '5', texEn: [-2.5, 1.9]},
                {de: [0, 3], a: [4, 0], color: 'celeste', en: 'cinco', tex: '5', texEn: [2.5, 1.9]},
                {de: [0, 0], a: [4, 0], color: 'verde', en: 'triangulo', grosor: 6, tex: '4', texEn: [2, -0.7]},
                {de: [0, 0], a: [0, 3], color: 'verde', en: 'triangulo', grosor: 6, tex: '3', texEn: [-0.5, 1.5]},
              ],
              tamNum: 22,
            },
            {en: 'triangulo', tipo: 'tex', tex: '\\sqrt{4^2 + 3^2} = 5', tam: 66, centrado: true},
            {en: 'diez', tipo: 'tex', tex: '5 + 5 = 10 = 2a \\ \\ \\checkmark', tam: 66, color: 'verde', centrado: true},
            {en: 'completo', tipo: 'texto', titulo: true, texto: 'Demostración y gráfica en el video completo · Sígueme', tam: 50, color: 'naranja', centrado: true},
          ],
        },
      },
    },
    {
      id: 'short-2',
      base: 'cursos-online/elipse/short-2',
      manifest: m2 as Manifest,
      titulo: 'El error al completar el cuadrado en la elipse',
      escenas: {
        '01': {
          rotulo: 'El error más común',
          bloques: [
            {en: 0, tipo: 'tex', tex: '4x^2 + y^2 + 16x - 20 = 0', tam: 66, centrado: true},
            {en: 'error', tipo: 'texto', titulo: true, texto: 'al pasar una elipse a su forma canónica', tam: 64, color: 'rojo', centrado: true},
          ],
        },
        '02': {
          rotulo: 'Completar el cuadrado',
          encabezado: '4x^2 + y^2 + 16x - 20 = 0',
          bloques: [
            {en: 'sacamos', tipo: 'tex', tex: '4\\left(x^2 + 4x\\right) + y^2 = 20', tam: 58},
            {
              en: 'error',
              tipo: 'error',
              etiqueta: 'Sumar solo $4$ al otro lado',
              mal: '4\\left(x^2 + 4x + 4\\right) + y^2 = 20 + 4',
              bien: '4\\left(x^2 + 4x + 4\\right) + y^2 = 20 + 4 \\cdot 4',
              tachar: 'multiplicado',
              corregir: 'dieciseis',
              tam: 46,
            },
            {en: 'treinta', tipo: 'tex', tex: '4(x + 2)^2 + y^2 = 36', tam: 60, color: 'amarillo'},
            {en: 'dividimos', tipo: 'resultado', tex: '\\dfrac{(x + 2)^2}{9} + \\dfrac{y^2}{36} = 1', tam: 58},
          ],
        },
        '03': {
          rotulo: 'La prueba',
          encabezado: '\\dfrac{(x + 2)^2}{9} + \\dfrac{y^2}{36} = 1',
          bloques: [
            {
              en: 0,
              tipo: 'grafica',
              alto: 700,
              param: S2,
              igualEscala: true,
              ventana: {x0: -6, x1: 2, y0: -7, y1: 7},
              trazo: {desde: 0.2, dur: 1.6, rango: [S2.t0, S2.t1]},
              puntos: [
                {x: -2, y: 0, tex: 'C(-2,\\, 0)', color: 'tiza', en: 'centro', etiqueta: [-3.4, -1.1]},
                {x: -2, y: 6, tex: 'V(-2,\\, 6)', color: 'amarillo', en: 'vertice', etiqueta: [-2, 4.9]},
              ],
              numeros: false,
              tamNum: 26,
            },
            {en: 'sustituyelo', tipo: 'tex', tex: '4(-2)^2 + 6^2 + 16(-2) - 20', tam: 52, centrado: true},
            {en: 'treinta', tipo: 'tex', tex: '= 16 + 36 - 32 - 20 = 0 \\ \\ \\checkmark', tam: 52, color: 'verde', centrado: true},
            {en: 'completo', tipo: 'texto', titulo: true, texto: 'Ejercicio completo en el canal · Sígueme', tam: 50, color: 'naranja', centrado: true},
          ],
        },
      },
    },
  ],
};
