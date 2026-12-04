import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';

/**
 * Efectos de sonido de apoyo (pedido de Edwin del 28 nov 2026, todos los canales).
 * Los archivos salen de bibliotecas abiertas (CC0 / CC BY) con `python scripts/medios.py sonido …`
 * y viven en public/medios/sonidos/<nombre>.mp3; el crédito va solo a la descripción.
 *
 * Cada bloque puede llevar `sfx: 'sfx:ding'` (uno concreto) o `sfx: false` (silencio).
 * Si no lo dice, algunos tipos suenan solos (AUTO). Volumen bajo: la voz siempre manda.
 */
export const AUTO: Record<string, string> = {
  cortinilla: 'whoosh',
  titulo: 'whoosh',
  gancho: 'whoosh',
  cifra: 'ding',
  pildora: 'pop',
  tienda: 'caja',
};

const VOLUMEN = 0.28;
/** Distancia mínima entre dos efectos automáticos (para que no se amontonen). */
const SEPARACION = 0.9;

type ConSonido = {tipo: string; de: number; sfx?: string | false};

export const Efectos: React.FC<{plan: ConSonido[]}> = ({plan}) => {
  const {fps} = useVideoConfig();
  const lista: {de: number; nombre: string}[] = [];
  let ultimo = -10;
  for (const b of [...plan].sort((x, y) => x.de - y.de)) {
    const pedido = b.sfx;
    if (pedido === false) continue;
    const nombre = (pedido ?? AUTO[b.tipo])?.replace(/^sfx:/, '');
    if (!nombre) continue;
    if (pedido === undefined && b.de - ultimo < SEPARACION) continue;
    ultimo = b.de;
    lista.push({de: b.de, nombre});
  }
  return (
    <>
      {lista.map((e, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(e.de * fps))} durationInFrames={Math.round(3 * fps)} layout="none">
          <Audio src={staticFile(`medios/sonidos/${e.nombre}.mp3`)} volume={VOLUMEN} />
        </Sequence>
      ))}
    </>
  );
};
