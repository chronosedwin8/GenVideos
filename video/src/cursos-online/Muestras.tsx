// Fotogramas de muestra del estilo «tablero» para aprobar con Edwin antes de construir el episodio.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BarraMarca, CO, FondoTablero, FUENTE_TEXTO, FUENTE_TITULO, Nota, Plano, Renglon, Rotulo, Tex} from './tablero';

const f = (x: number) => 2 * x * x - 8 * x + 6;

const Subtitulo: React.FC<{palabras: string[]; activa: number; tam?: number}> = ({palabras, activa, tam = 40}) => (
  <div
    style={{
      background: 'rgba(10,20,15,0.72)',
      borderRadius: 14,
      padding: '12px 28px',
      fontFamily: FUENTE_TEXTO,
      fontWeight: 800,
      fontSize: tam,
      color: CO.tiza,
      display: 'inline-flex',
      gap: '0.32em',
      flexWrap: 'wrap',
      justifyContent: 'center',
    }}
  >
    {palabras.map((p, i) => (
      <span key={i} style={{color: i === activa ? CO.amarillo : CO.tiza}}>
        {p}
      </span>
    ))}
  </div>
);

/** Escena 12 del guion: paso 3 (calcular k) + la gráfica de la escena 15. */
export const MuestraTablero: React.FC = () => (
  <FondoTablero>
    <div style={{position: 'absolute', left: 70, top: 46, right: 70, display: 'flex', alignItems: 'baseline', gap: 28}}>
      <Rotulo texto="Paso 3 · Calcular $k$" tam={44} />
      <Tex tex="f(x) = 2x^2 - 8x + 6" tam={44} color={CO.tiza} style={{opacity: 0.8}} />
    </div>
    <div style={{position: 'absolute', left: 40, top: 150, width: 1190}}>
      <Renglon izq="k" der="= f(2) = 2(2)^2 - 8(2) + 6" anchoNota={380} nota="$k = f(h)$: sustituir $x = 2$" tam={46} colIzq={90} />
      <Renglon der="= 2 \cdot 4 - 16 + 6" anchoNota={380} nota="Primero la potencia: $(2)^2 = 4$" tam={46} colIzq={90} />
      <Renglon der="= 8 - 16 + 6" anchoNota={380} nota="Luego los productos" tam={46} colIzq={90} />
      <Renglon der="= -2" anchoNota={380} nota="Sumas y restas, de izquierda a derecha" tam={46} colIzq={90} />
      <div style={{marginTop: 26, marginLeft: 120, display: 'flex', alignItems: 'center', gap: 30}}>
        <div style={{border: `4px solid ${CO.amarillo}`, borderRadius: 10, padding: '6px 26px'}}>
          <Tex tex="V(2,\, -2)" tam={64} color={CO.amarillo} />
        </div>
        <Nota texto="$a = 2 > 0$ ⇒ mínimo de $f$: $-2$" tam={32} />
      </div>
    </div>
    <div style={{position: 'absolute', right: 70, top: 120}}>
      <Plano
        f={f}
        x0={-1}
        x1={5}
        y0={-3}
        y1={11}
        ancho={660}
        alto={760}
        trazo={[-0.5, 4.5]}
        ejeSimetria={2}
        pasoY={1}
        tamNum={22}
        puntos={[
          {x: 0, y: 6, tex: '(0,\\, 6)', color: CO.tiza, lado: 'der'},
          {x: 4, y: 6, tex: '(4,\\, 6)', color: CO.tiza, lado: 'der'},
          {x: 1, y: 0, tex: '(1,\\, 0)', color: CO.verde, en: [0.55, -1.25]},
          {x: 3, y: 0, tex: '(3,\\, 0)', color: CO.verde, en: [3.5, -1.25]},
          {x: 2, y: -2, tex: 'V(2,\\, -2)', color: CO.amarillo, en: [3.35, -2.5]},
        ]}
      />
      <div style={{position: 'absolute', left: 404, top: 20}}>
        <Tex tex="x = 2" tam={30} color={CO.celeste} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 112, display: 'flex', justifyContent: 'center'}}>
      <Subtitulo palabras={'Entonces k es igual a menos dos.'.split(' ')} activa={5} />
    </div>
    <div style={{position: 'absolute', left: 60, bottom: 44}}>
      <BarraMarca />
    </div>
  </FondoTablero>
);

/** Escenas 05–06 del guion: caja de teorema + inicio de la demostración. */
export const MuestraTeorema: React.FC = () => (
  <FondoTablero>
    <div style={{position: 'absolute', left: 90, top: 70, right: 90}}>
      <div style={{border: `3px solid ${CO.naranja}`, borderRadius: 16, padding: '26px 36px', background: 'rgba(0,0,0,0.12)'}}>
        <Rotulo texto="Teorema del vértice" />
        <div style={{marginTop: 10}}>
          <Tex tex="\text{Si } f(x) = ax^2 + bx + c \text{ con } a \neq 0, \text{ su vértice es } V(h,\,k), \text{ donde}" tam={44} />
        </div>
        <div style={{marginTop: 6, textAlign: 'center'}}>
          <Tex tex="h = -\dfrac{b}{2a} \qquad \text{y} \qquad k = f(h)" tam={60} color={CO.amarillo} bloque />
        </div>
      </div>
      <div style={{marginTop: 34}}>
        <Rotulo texto="Demostración: completar el cuadrado" color={CO.celeste} tam={32} />
      </div>
      <div style={{marginTop: 8}}>
        <Renglon izq="ax^2 + bx + c" der="= a\left(x^2 + \dfrac{b}{a}\,x\right) + c" nota="Factor común $a$ (posible porque $a \neq 0$)" tam={42} colIzq={300} />
        <Renglon der="= a\left(x^2 + \dfrac{b}{a}\,x + \dfrac{b^2}{4a^2} - \dfrac{b^2}{4a^2}\right) + c" nota="Sumar y restar $\left(\frac{b}{2a}\right)^2$" tam={42} colIzq={300} />
        <Renglon der="= a\left(x + \dfrac{b}{2a}\right)^2 + \dfrac{4ac - b^2}{4a}" nota="Trinomio cuadrado perfecto" tam={42} colIzq={300} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 60, bottom: 44}}>
      <BarraMarca />
    </div>
  </FondoTablero>
);

/** Short 1, escena 02 (1080×1920, contenido entre y = 250 y 1480, libres los 140 px de la derecha). */
export const MuestraVertical: React.FC = () => (
  <FondoTablero marco={false}>
    <AbsoluteFill style={{padding: '250px 140px 0 70px'}}>
      <div style={{fontFamily: FUENTE_TITULO, fontWeight: 700, fontSize: 64, color: CO.naranja, lineHeight: 1}}>El vértice en 40 s</div>
      <div style={{marginTop: 30}}>
        <Tex tex="y = x^2 - 6x + 5" tam={78} />
      </div>
      <div style={{marginTop: 26}}>
        <Tex tex="a = 1, \quad b = -6, \quad c = 5" tam={58} color={CO.celeste} />
      </div>
      <div style={{marginTop: 40}}>
        <Tex tex="h = -\dfrac{b}{2a} = -\dfrac{(-6)}{2 \cdot 1}" tam={66} />
      </div>
      <div style={{marginTop: 30, marginLeft: 120}}>
        <Tex tex="= \dfrac{6}{2} = 3" tam={66} />
      </div>
      <div style={{marginTop: 40}}>
        <Tex tex="k = (3)^2 - 6(3) + 5" tam={62} />
      </div>
      <div style={{marginTop: 12, marginLeft: 120}}>
        <Tex tex="= 9 - 18 + 5 = -4" tam={62} />
      </div>
      <div style={{marginTop: 46, display: 'flex', justifyContent: 'center'}}>
        <div style={{border: `5px solid ${CO.amarillo}`, borderRadius: 14, padding: '8px 40px'}}>
          <Tex tex="V(3,\, -4)" tam={96} color={CO.amarillo} />
        </div>
      </div>
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 60, right: 160, top: 1540, display: 'flex', justifyContent: 'center'}}>
      <Subtitulo palabras={'El vértice es el punto tres, menos cuatro.'.split(' ')} activa={5} tam={50} />
    </div>
    <div style={{position: 'absolute', left: 70, top: 120}}>
      <BarraMarca tam={30} />
    </div>
  </FondoTablero>
);
