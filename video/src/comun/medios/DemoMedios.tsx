import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Fondo} from '../Basicos';
import {Cuadricula} from '../Bloques';
import {FotoExplicada} from '../Bloques2';
import {temaEdwinO} from '../../edwin-o/tema';
import {FondoAtemporales} from '../../los-atemporales/motor';
import {FiguraVista} from '../../los-atemporales/dibujos';
import {FotoA, ListaA} from '../../los-atemporales/bloques';
import {Icono as IconoFundales} from '../../fundales/ui';

/* Muestras de los medios abiertos en cada motor (Studio → carpeta "Medios"). Sirven para revisar el estilo. */

export const DemoMediosEdwinO: React.FC<{modo: 'foto' | 'iconos'}> = ({modo}) => (
  <AbsoluteFill>
    <Fondo tema={temaEdwinO} variante="azul" />
    {modo === 'foto' ? (
      <FotoExplicada
        tema={temaEdwinO}
        src="img:eniac-moore"
        titulo="ENIAC, 1946"
        texto="Pesaba 27 toneladas y ocupaba un salón entero."
        desde={0}
      />
    ) : (
      <Cuadricula
        tema={temaEdwinO}
        titulo="Herramientas de IA"
        desde={0}
        items={[
          {icono: 'fluent-emoji:robot', texto: 'Asistentes', desde: 0},
          {icono: 'fluent-emoji:laptop', texto: 'Excel', desde: 0.1},
          {icono: 'fluent-emoji:light-bulb', texto: 'Ideas', desde: 0.2},
          {icono: 'logos:python', texto: 'Python', desde: 0.3},
          {icono: 'fluent-emoji:bar-chart', texto: 'Gráficos', desde: 0.4},
          {icono: '📊', texto: 'Emoji (como antes)', desde: 0.5},
        ]}
      />
    )}
  </AbsoluteFill>
);

export const DemoMediosAtemporales: React.FC<{modo: 'foto' | 'iconos'}> = ({modo}) => (
  <AbsoluteFill>
    <FondoAtemporales variante="aula" />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      {modo === 'foto' ? (
        <FotoA src="img:eniac-moore" titulo="¡El abuelo de tu computador!" pie="ENIAC · 1946" desde={0} W={1500} H={900} />
      ) : (
        <div style={{display: 'flex', gap: 60, alignItems: 'center'}}>
          <FiguraVista icono="fluent-emoji:robot" tam={260} />
          <FiguraVista icono="fluent-emoji:books" tam={260} />
          <FiguraVista icono="img:eniac-moore" tam={260} />
          <div style={{width: 700}}>
            <ListaA
              titulo="Íconos de línea"
              items={[
                {texto: 'Procesador', desde: 0, icono: 'tabler:cpu'},
                {texto: 'Memoria', desde: 0, icono: 'lucide:memory-stick'},
                {texto: 'Disco', desde: 0, icono: 'ph:hard-drives-bold'},
              ]}
              desde={0}
              W={700}
              H={600}
            />
          </div>
        </div>
      )}
    </AbsoluteFill>
  </AbsoluteFill>
);

export const DemoMediosFundales: React.FC = () => (
  <AbsoluteFill style={{background: '#f5f7f8', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 60}}>
    <IconoFundales n="timer" t={140} c="#0d7ff2" />
    <IconoFundales n="fluent-emoji:man-teacher" t={160} />
    <IconoFundales n="material-symbols:school-outline" t={140} c="#0d7ff2" />
  </AbsoluteFill>
);
