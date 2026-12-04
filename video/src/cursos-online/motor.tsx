// Motor de tablero de Cursos online: video 16:9, Shorts 9:16 nativos y miniatura a partir de un archivo de datos.
// Los bloques se apilan en columnas; cuando una columna se llena, el tablero se «borra» y sigue arriba.
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { progreso, visible } from "../comun/tiempo";
import type { Palabra } from "../comun/tipos";
import { imagenDe, rutaImagen } from "../comun/medios/Medio";
import {
  CO,
  FondoTablero,
  FUENTE_TEXTO,
  FUENTE_TITULO,
  Plano,
  Tex,
  TextoMixto,
} from "./tablero";
import { SimboloCO, Wordmark } from "./marca";
import type {
  ColorCO,
  EscenaCO,
  EspecEpisodioCO,
  EspecVerticalCO,
  MiniaturaCO as DatosMiniatura,
} from "./motor-tipos";
import { EPISODIOS_CO } from "./episodios/index";
import {
  altoTex,
  ANTICIPO,
  type Formato,
  GEO,
  planEscena,
  type Ubicado,
} from "./motor-plan";

export const colorCO = (c?: ColorCO) =>
  ({
    tiza: CO.tiza,
    amarillo: CO.amarillo,
    naranja: CO.naranja,
    celeste: CO.celeste,
    verde: CO.verde,
    rojo: CO.rojoTiza,
  })[c ?? "tiza"];

/* ───────────── Bloques ───────────── */

const duracionEscritura = (t: string) =>
  Math.min(1.6, Math.max(0.5, 0.35 + t.length * 0.017));

/** Revela de izquierda a derecha como si la tiza escribiera. */
const Revela: React.FC<{ p: number; children: React.ReactNode }> = ({
  p,
  children,
}) => (
  <div
    style={{ clipPath: `inset(-30% ${Math.max(0, 100 - p * 100)}% -30% -3%)` }}
  >
    {children}
  </div>
);

const NotaCO: React.FC<{
  texto: string;
  op: number;
  tam?: number;
  ancho?: number;
}> = ({ texto, op, tam = 29, ancho }) => (
  <div
    style={{
      opacity: op,
      width: ancho,
      flex: "none",
      paddingLeft: 22,
      borderLeft: `2px dashed ${CO.celeste}66`,
      fontFamily: FUENTE_TEXTO,
      fontWeight: 700,
      fontSize: tam,
      color: CO.celeste,
      lineHeight: 1.3,
    }}
  >
    <TextoMixto texto={texto} tam={tam} color={CO.celeste} />
  </div>
);

const VistaBloque: React.FC<{
  u: Ubicado;
  s: number;
  colIzq: number;
  formato: Formato;
  dividido?: boolean;
}> = ({ u, s, colIzq, formato, dividido }) => {
  const { b, de, tam, w, h } = u;
  const g = GEO[formato];
  const anchoNota = formato === "v" ? 0 : dividido ? 330 : g.nota;
  const notaAbajo = formato === "v";
  switch (b.tipo) {
    case "renglon": {
      const d = duracionEscritura(b.der);
      const p = progreso(s, de, d);
      const col = colorCO(b.color);
      const ci = b.colIzq ?? colIzq;
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            height: h,
            flexWrap: notaAbajo ? "wrap" : "nowrap",
          }}
        >
          {/* minWidth: si la estimación se queda corta, el renglón se corre, pero nunca se recorta la expresión. */}
          <div
            style={{
              width: ci,
              minWidth: "max-content",
              flex: "none",
              textAlign: "right",
            }}
          >
            {b.izq ? (
              <Revela p={progreso(s, de, 0.4)}>
                <Tex tex={b.izq} tam={tam} color={col} />
              </Revela>
            ) : null}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Revela p={p}>
              <Tex tex={b.der} tam={tam} color={col} />
            </Revela>
          </div>
          {b.nota && !notaAbajo ? (
            <NotaCO
              texto={b.nota}
              op={progreso(s, de + d * 0.8, 0.4)}
              ancho={anchoNota}
            />
          ) : null}
        </div>
      );
    }
    case "tex": {
      const d = duracionEscritura(b.tex);
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            height: h,
            justifyContent: b.centrado ? "center" : "flex-start",
          }}
        >
          <div style={{ flex: b.centrado ? "none" : 1, minWidth: 0 }}>
            <Revela p={progreso(s, de, d)}>
              <Tex tex={b.tex} tam={tam} color={colorCO(b.color)} />
            </Revela>
          </div>
          {b.nota && !notaAbajo ? (
            <NotaCO
              texto={b.nota}
              op={progreso(s, de + d * 0.8, 0.4)}
              ancho={anchoNota}
            />
          ) : null}
        </div>
      );
    }
    case "texto":
      return (
        <div
          style={{
            opacity: progreso(s, de, 0.35),
            fontFamily: b.titulo ? FUENTE_TITULO : FUENTE_TEXTO,
            fontWeight: b.titulo ? 700 : 800,
            fontSize: tam,
            color: colorCO(b.color),
            lineHeight: 1.3,
            textAlign: b.centrado ? "center" : "left",
          }}
        >
          <TextoMixto texto={b.texto} tam={tam} color={colorCO(b.color)} />
        </div>
      );
    case "caja": {
      const borde = colorCO(b.color ?? "naranja");
      const ap = b.aparecen as unknown as number[] | undefined;
      return (
        <div
          style={{
            opacity: progreso(s, de, 0.35),
            border: `3px solid ${borde}`,
            borderRadius: 16,
            padding: "14px 30px 16px",
            background: "rgba(0,0,0,0.13)",
          }}
        >
          <div
            style={{
              fontFamily: FUENTE_TITULO,
              fontWeight: 700,
              fontSize: 36,
              color: borde,
            }}
          >
            <TextoMixto texto={b.rotulo} tam={36} color={borde} />
          </div>
          {b.lineas.map((l, i) => {
            const t0 =
              ap?.[i] !== undefined
                ? Math.max(0, ap[i] - ANTICIPO)
                : de + i * 0.4;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: b.centrado ? "center" : "flex-start",
                  minHeight: altoTex(l, tam),
                }}
              >
                <Revela p={progreso(s, t0, duracionEscritura(l))}>
                  <Tex
                    tex={l}
                    tam={tam}
                    color={i === 0 || !b.centrado ? CO.tiza : CO.amarillo}
                  />
                </Revela>
              </div>
            );
          })}
        </div>
      );
    }
    case "lista": {
      const ap = b.aparecen as unknown as number[] | undefined;
      return (
        <div
          style={{ display: "flex", flexDirection: "column", gap: tam * 0.35 }}
        >
          {b.items.map((it, i) => {
            const t0 =
              ap?.[i] !== undefined ? Math.max(0, ap[i] - ANTICIPO) : de;
            const op = progreso(s, t0, 0.35);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  opacity: op,
                  transform: `translateX(${(1 - op) * -20}px)`,
                }}
              >
                <div
                  style={{
                    width: tam * 1.15,
                    height: tam * 1.15,
                    flex: "none",
                    borderRadius: "50%",
                    background: CO.naranja,
                    color: CO.tablero2,
                    fontFamily: FUENTE_TITULO,
                    fontWeight: 700,
                    fontSize: tam * 0.7,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {b.numerada === false ? "•" : i + 1}
                </div>
                <div
                  style={{
                    fontFamily: FUENTE_TEXTO,
                    fontWeight: 800,
                    fontSize: tam * 0.82,
                    color: colorCO(b.color),
                  }}
                >
                  <TextoMixto
                    texto={it}
                    tam={tam * 0.82}
                    color={colorCO(b.color)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      );
    }
    case "resultado": {
      const p = progreso(s, de, 0.6);
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 26,
            height: h,
            flexWrap: "wrap",
            justifyContent: formato === "v" ? "center" : "flex-start",
            paddingLeft: formato === "v" ? 0 : 30,
          }}
        >
          <div
            style={{
              border: `4px solid ${CO.amarillo}`,
              borderRadius: 12,
              padding: "4px 26px",
              opacity: p,
              transform: `scale(${0.9 + 0.1 * p})`,
              boxShadow: `0 0 ${30 * p}px ${CO.amarillo}33`,
            }}
          >
            <Tex tex={b.tex} tam={tam * 1.15} color={CO.amarillo} />
          </div>
          {b.nota ? (
            <div
              style={{
                opacity: progreso(s, de + 0.5, 0.4),
                fontFamily: FUENTE_TEXTO,
                fontWeight: 700,
                fontSize: 30,
                color: CO.celeste,
              }}
            >
              <TextoMixto texto={b.nota} tam={30} color={CO.celeste} />
            </div>
          ) : null}
        </div>
      );
    }
    case "error": {
      const tachar = b.tachar as unknown as number;
      const corregir = b.corregir as unknown as number;
      const pt = progreso(s, tachar, 0.45);
      return (
        <div style={{ opacity: progreso(s, de, 0.3) }}>
          <div
            style={{
              fontFamily: FUENTE_TITULO,
              fontWeight: 700,
              fontSize: tam * 0.72,
              color: CO.rojoTiza,
            }}
          >
            <TextoMixto
              texto={b.etiqueta}
              tam={tam * 0.72}
              color={CO.rojoTiza}
            />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              minHeight: altoTex(b.mal, tam),
            }}
          >
            <div style={{ position: "relative", display: "inline-block" }}>
              <Tex tex={b.mal} tam={tam} color={CO.rojoTiza} />
              <div
                style={{
                  position: "absolute",
                  left: -8,
                  top: "52%",
                  height: 6,
                  width: `calc(${pt * 100}% + 16px)`,
                  background: CO.rojo,
                  borderRadius: 3,
                  transform: "rotate(-3deg)",
                }}
              />
            </div>
            <div
              style={{
                opacity: pt,
                fontFamily: FUENTE_TITULO,
                fontWeight: 700,
                fontSize: tam * 0.9,
                color: CO.rojo,
              }}
            >
              ✗
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              minHeight: altoTex(b.bien, tam),
            }}
          >
            <Revela p={progreso(s, corregir, duracionEscritura(b.bien))}>
              <Tex tex={b.bien} tam={tam} color={CO.verde} />
            </Revela>
            {b.nota ? (
              <NotaCO
                texto={b.nota}
                op={progreso(s, corregir + 0.6, 0.4)}
                tam={27}
              />
            ) : null}
          </div>
        </div>
      );
    }
    case "grafica": {
      const desde = b.trazo.desde as unknown as number;
      const p = progreso(s, desde, b.trazo.dur ?? 2.5);
      const altoTitulo = b.titulo ? 70 : 0;
      const anchoG = Math.min(w, b.ancho ?? w);
      return (
        <div
          style={{
            opacity: progreso(s, de, 0.4),
            width: anchoG,
            margin: "0 auto",
          }}
        >
          {b.titulo ? (
            <div
              style={{
                height: altoTitulo,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Tex tex={b.titulo} tam={38} />
            </div>
          ) : null}
          <Plano
            f={b.f}
            param={b.param}
            igualEscala={b.igualEscala}
            numeros={b.numeros}
            segmentos={(b.segmentos ?? []).map((g) => {
              const en = g.en as unknown as number;
              const hasta = g.hasta as unknown as number | undefined;
              const op = Math.min(
                progreso(s, en - ANTICIPO, 0.45),
                hasta === undefined ? 1 : 1 - progreso(s, hasta, 0.4),
              );
              return { de: g.de, a: g.a, color: colorCO(g.color), op, discontinua: g.discontinua, grosor: g.grosor, tex: g.tex, texEn: g.texEn };
            })}
            movil={
              b.movil && b.param
                ? (() => {
                    const desde = b.movil.desde as unknown as number;
                    const hasta = b.movil.hasta as unknown as number | undefined;
                    const avance = Math.max(0, s - desde) / b.movil.dur;
                    const vuelta = b.param.t1 - b.param.t0;
                    return {
                      t: b.param.t0 + vuelta * (avance % 1),
                      focos: b.movil.focos,
                      tex: b.movil.tex,
                      texEn: b.movil.texEn,
                      op: Math.min(
                        progreso(s, desde - ANTICIPO, 0.4),
                        hasta === undefined ? 1 : 1 - progreso(s, hasta, 0.4),
                      ),
                    };
                  })()
                : undefined
            }
            x0={b.ventana.x0}
            x1={b.ventana.x1}
            y0={b.ventana.y0}
            y1={b.ventana.y1}
            pasoY={b.ventana.pasoY ?? 1}
            ancho={anchoG}
            alto={h - altoTitulo}
            trazo={b.trazo.rango}
            p={p}
            rotX={b.rotX}
            rotY={b.rotY}
            tamNum={b.tamNum ?? 22}
            ejeSimetria={b.eje?.x}
            ejeTex={b.eje?.tex}
            opEje={
              b.eje
                ? progreso(s, (b.eje.en as unknown as number) - ANTICIPO, 0.5)
                : 0
            }
            rango={
              b.rango
                ? {
                    y: b.rango.y,
                    tex: b.rango.tex,
                    lado: b.rango.lado,
                    op: progreso(
                      s,
                      (b.rango.en as unknown as number) - ANTICIPO,
                      0.5,
                    ),
                  }
                : undefined
            }
            puntos={(b.puntos ?? []).map((q) => ({
              x: q.x,
              y: q.y,
              tex: q.tex,
              color: colorCO(q.color),
              lado: q.lado,
              en: q.etiqueta,
              op: progreso(s, (q.en as unknown as number) - ANTICIPO, 0.45),
            }))}
          />
        </div>
      );
    }
    case "foto": {
      const img = imagenDe(b.src);
      const e = b.encuadre ?? { x: 50, y: 50, zoom: 1 };
      const zoom = e.zoom * (1 + 0.05 * progreso(s, de, 12));
      return (
        <div style={{ opacity: progreso(s, de, 0.5) }}>
          <div
            style={{
              position: "relative",
              width: w,
              height: h - (b.titulo ? 50 : 0),
              borderRadius: 18,
              overflow: "hidden",
              border: `6px solid ${CO.madera}`,
              boxShadow: "0 12px 30px rgba(0,0,0,0.45)",
            }}
          >
            <Img
              src={rutaImagen(b.src)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${zoom})`,
                transformOrigin: `${e.x}% ${e.y}%`,
              }}
            />
            {img ? (
              <div
                style={{
                  position: "absolute",
                  right: 10,
                  bottom: 10,
                  maxWidth: w - 20,
                  background: "rgba(0,0,0,0.62)",
                  color: "white",
                  fontFamily: FUENTE_TEXTO,
                  fontWeight: 700,
                  fontSize: 17,
                  padding: "3px 10px",
                  borderRadius: 8,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {img.credito}
              </div>
            ) : null}
          </div>
          {b.titulo ? (
            <div
              style={{
                marginTop: 10,
                fontFamily: FUENTE_TEXTO,
                fontWeight: 700,
                fontSize: 26,
                color: CO.celeste,
                textAlign: "center",
              }}
            >
              <TextoMixto texto={b.titulo} tam={26} color={CO.celeste} />
            </div>
          ) : null}
        </div>
      );
    }
    case "logo": {
      const p = progreso(s, de, 0.6);
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 50,
            justifyContent: "center",
            flexDirection: formato === "v" ? "column" : "row",
            opacity: p,
            transform: `scale(${0.92 + 0.08 * p})`,
          }}
        >
          <SimboloCO tam={formato === "v" ? 300 : 340} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              alignItems: formato === "v" ? "center" : "flex-start",
            }}
          >
            <Wordmark tam={formato === "v" ? 110 : 120} handle={false} />
            <div
              style={{
                fontFamily: FUENTE_TITULO,
                fontWeight: 700,
                fontSize: 60,
                color: CO.amarillo,
                opacity: progreso(s, de + 0.5, 0.5),
              }}
            >
              <TextoMixto texto={b.titulo} tam={60} color={CO.amarillo} />
            </div>
            {b.subtitulo ? (
              <div
                style={{
                  fontFamily: FUENTE_TEXTO,
                  fontWeight: 800,
                  fontSize: 34,
                  color: CO.tiza,
                  opacity: progreso(s, de + 0.9, 0.5),
                }}
              >
                <TextoMixto texto={b.subtitulo} tam={34} color={CO.tiza} />
              </div>
            ) : null}
          </div>
        </div>
      );
    }
    case "temporizador": {
      const pasado = Math.max(0, s - de);
      const resta = Math.max(0, Math.ceil(b.segundos - pasado));
      const frac = Math.min(1, pasado / b.segundos);
      const R = 110;
      const C = 2 * Math.PI * R;
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            opacity: progreso(s, de, 0.3),
          }}
        >
          <svg
            width={2 * R + 40}
            height={2 * R + 40}
            viewBox={`${-R - 20} ${-R - 20} ${2 * R + 40} ${2 * R + 40}`}
          >
            <circle
              r={R}
              fill="none"
              stroke={CO.tiza}
              strokeOpacity={0.2}
              strokeWidth={14}
            />
            <circle
              r={R}
              fill="none"
              stroke={CO.naranja}
              strokeWidth={14}
              strokeDasharray={`${C * (1 - frac)} ${C}`}
              transform="rotate(-90)"
              strokeLinecap="round"
            />
            <text
              y={34}
              textAnchor="middle"
              fontFamily={FUENTE_TITULO}
              fontWeight={700}
              fontSize={110}
              fill={CO.amarillo}
            >
              {resta}
            </text>
          </svg>
        </div>
      );
    }
    case "siguiente": {
      const sus = b.suscribir as unknown as number | undefined;
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            opacity: progreso(s, de, 0.5),
          }}
        >
          <div
            style={{
              border: `3px solid ${CO.naranja}`,
              borderRadius: 18,
              padding: "18px 36px",
              background: "rgba(0,0,0,0.18)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FUENTE_TITULO,
                fontWeight: 700,
                fontSize: 34,
                color: CO.naranja,
              }}
            >
              Próximo ejercicio
            </div>
            <div
              style={{
                fontFamily: FUENTE_TEXTO,
                fontWeight: 800,
                fontSize: 46,
                color: CO.tiza,
                marginTop: 6,
              }}
            >
              <TextoMixto texto={b.titulo} tam={46} color={CO.tiza} />
            </div>
            {b.tex ? (
              <div style={{ marginTop: 8 }}>
                <Tex tex={b.tex} tam={42} color={CO.amarillo} />
              </div>
            ) : null}
          </div>
          {sus !== undefined ? (
            <div
              style={{
                opacity: progreso(s, sus - ANTICIPO, 0.4),
                transform: `scale(${0.9 + 0.1 * progreso(s, sus - ANTICIPO, 0.4)})`,
                background: CO.rojo,
                color: "white",
                fontFamily: FUENTE_TEXTO,
                fontWeight: 800,
                fontSize: 40,
                borderRadius: 40,
                padding: "10px 40px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
              }}
            >
              Suscríbete · @solucionarioclick
            </div>
          ) : null}
        </div>
      );
    }
  }
};

/* ───────────── Subtítulos ───────────── */

const grupos = (palabras: Palabra[], max = 7, maxDur = 3) => {
  const out: Palabra[][] = [];
  let actual: Palabra[] = [];
  for (const p of palabras) {
    if (
      actual.length &&
      (actual.length >= max || p.fin - actual[0].inicio > maxDur)
    ) {
      out.push(actual);
      actual = [];
    }
    actual.push(p);
    if (/[.?!:]$/.test(p.texto)) {
      out.push(actual);
      actual = [];
    }
  }
  if (actual.length) out.push(actual);
  return out;
};

const SubtitulosCO: React.FC<{
  palabras: Palabra[];
  s: number;
  formato: Formato;
}> = ({ palabras, s, formato }) => {
  const gs = React.useMemo(
    () => grupos(palabras.filter((p) => p.texto.trim())),
    [palabras],
  );
  const g = gs.find(
    (x, i) =>
      s >= x[0].inicio - 0.05 &&
      s < (gs[i + 1]?.[0].inicio ?? x[x.length - 1].fin + 0.6),
  );
  if (!g) return null;
  const tam = formato === "v" ? 50 : 38;
  return (
    <div
      style={{
        position: "absolute",
        left: formato === "v" ? 50 : 0,
        right: formato === "v" ? 150 : 0,
        top: formato === "v" ? 1535 : undefined,
        bottom: formato === "v" ? undefined : 34,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: formato === "v" ? 880 : 1400,
          background: "rgba(8,18,13,0.78)",
          borderRadius: 14,
          padding: "8px 26px",
          fontFamily: FUENTE_TEXTO,
          fontWeight: 800,
          fontSize: tam,
          color: CO.tiza,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: "0.3em",
          lineHeight: 1.25,
        }}
      >
        {g.map((p, i) => (
          <span
            key={i}
            style={{
              color: s >= p.inicio && s < p.fin + 0.08 ? CO.amarillo : CO.tiza,
            }}
          >
            {p.texto}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ───────────── Escena ───────────── */

const Cabecera: React.FC<{ esc: EscenaCO; formato: Formato }> = ({
  esc,
  formato,
}) => {
  if (!esc.rotulo && !esc.encabezado) return null;
  const v = formato === "v";
  return (
    <div
      style={{
        position: "absolute",
        left: v ? 60 : 70,
        right: v ? 150 : 70,
        top: v ? 170 : 40,
        display: "flex",
        flexDirection: v ? "column" : "row",
        alignItems: v ? "flex-start" : "baseline",
        gap: v ? 6 : 30,
      }}
    >
      {esc.rotulo ? (
        <div
          style={{
            fontFamily: FUENTE_TITULO,
            fontWeight: 700,
            fontSize: v ? 52 : 44,
            color: CO.naranja,
            whiteSpace: "nowrap",
          }}
        >
          <TextoMixto texto={esc.rotulo} tam={v ? 52 : 44} color={CO.naranja} />
        </div>
      ) : null}
      {esc.encabezado ? (
        <Tex
          tex={esc.encabezado}
          tam={v ? 44 : 40}
          color={CO.tiza}
          style={{ opacity: 0.82 }}
        />
      ) : null}
    </div>
  );
};

const EscenaVista: React.FC<{
  esc: EscenaCO;
  palabras: Palabra[];
  duracion: number;
  formato: Formato;
}> = ({ esc, palabras, duracion, formato }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;
  const plan = React.useMemo(
    () => planEscena(esc, palabras, duracion, formato),
    [esc, palabras, duracion, formato],
  );
  const entrada = progreso(s, 0, 0.35);
  return (
    <AbsoluteFill style={{ opacity: entrada }}>
      <Cabecera esc={esc} formato={formato} />
      {plan.bloques.map((u, i) => {
        const op = visible(s, u.de - 0.05, u.a, 0.35);
        if (op <= 0.001 && s < u.de) return null;
        if (s > u.a + 0.4) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: u.x,
              top: u.y,
              width: u.w,
              height: u.h,
              opacity: s < u.de ? 0 : s > u.a - 0.35 ? op : 1,
            }}
          >
            <VistaBloque
              u={u}
              s={s}
              colIzq={plan.colIzq}
              formato={formato}
              dividido={plan.dividido}
            />
          </div>
        );
      })}
      {!esc.sinSubtitulos ? (
        <SubtitulosCO palabras={palabras} s={s} formato={formato} />
      ) : null}
    </AbsoluteFill>
  );
};

/** Escenas de un manifest con su audio, sobre un solo tablero continuo. */
const Escenas: React.FC<{
  manifest: EspecEpisodioCO["manifest"];
  base: string;
  escenas: Record<string, EscenaCO>;
  formato: Formato;
}> = ({ manifest, base, escenas, formato }) => {
  const { fps } = useVideoConfig();
  const pausa = manifest.pausa_entre_escenas ?? 0.4;
  return (
    <>
      {manifest.escenas.map((e, i) => {
        const desde = Math.round(e.inicio * fps);
        const sig = manifest.escenas[i + 1];
        const hasta = sig
          ? Math.round(sig.inicio * fps)
          : Math.ceil((e.inicio + e.duracion + pausa + 1) * fps);
        const esc = escenas[e.num];
        return (
          <Sequence
            key={e.num}
            from={desde}
            durationInFrames={Math.max(1, hasta - desde)}
            name={`${e.num} · ${e.titulo}`}
          >
            {esc ? (
              <EscenaVista
                esc={esc}
                palabras={e.palabras}
                duracion={e.duracion}
                formato={formato}
              />
            ) : (
              <AbsoluteFill
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: 60,
                }}
              >
                Escena pendiente: {e.num}
              </AbsoluteFill>
            )}
            <Audio src={staticFile(`${base}/${e.audio}`)} />
          </Sequence>
        );
      })}
    </>
  );
};

const MarcaEsquina: React.FC<{ formato: Formato }> = ({ formato }) =>
  formato === "h" ? (
    <div style={{ position: "absolute", right: 40, bottom: 30, opacity: 0.85 }}>
      <SimboloCO tam={74} sombra={false} />
    </div>
  ) : (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 70,
        display: "flex",
        alignItems: "center",
        gap: 16,
        opacity: 0.9,
      }}
    >
      <SimboloCO tam={78} sombra={false} />
      <Wordmark tam={50} />
    </div>
  );

// Las composiciones reciben solo el id: Remotion serializa las props y las funciones de las gráficas se perderían.
const buscarCO = (id: string): EspecEpisodioCO => {
  const e = EPISODIOS_CO.find((x) => x.id === id);
  if (!e) throw new Error(`No existe el episodio ${id}`);
  return e;
};

export const EpisodioCO: React.FC<{ id: string }> = ({ id }) => {
  const esp = buscarCO(id);
  return (
    <FondoTablero>
      <Escenas
        manifest={esp.manifest}
        base={esp.base}
        escenas={esp.escenas}
        formato="h"
      />
      <MarcaEsquina formato="h" />
    </FondoTablero>
  );
};

export const VerticalCO: React.FC<{ id: string; n: number }> = ({ id, n }) => {
  const v: EspecVerticalCO = buscarCO(id).verticales[n];
  return (
    <FondoTablero marco={false}>
      <Escenas
        manifest={v.manifest}
        base={v.base}
        escenas={v.escenas}
        formato="v"
      />
      <MarcaEsquina formato="v" />
    </FondoTablero>
  );
};

/* ───────────── Miniatura ───────────── */

export const MiniaturaCO: React.FC<{ id: string }> = ({ id }) => (
  <MiniaturaVista m={buscarCO(id).miniatura} />
);

const MiniaturaVista: React.FC<{ m: DatosMiniatura }> = ({ m }) => (
  <FondoTablero>
    <div style={{ position: "absolute", left: 64, top: 60, width: 680 }}>
      <div
        style={{
          fontFamily: FUENTE_TITULO,
          fontWeight: 700,
          fontSize: 104,
          lineHeight: 1,
          color: CO.amarillo,
          textShadow: "0 6px 18px rgba(0,0,0,0.5)",
        }}
      >
        <TextoMixto texto={m.pregunta} tam={104} color={CO.amarillo} />
      </div>
      <div style={{ marginTop: 34 }}>
        <Tex tex={m.ecuacion} tam={m.tamEcuacion ?? 62} />
      </div>
      <div
        style={{
          marginTop: 34,
          display: "inline-block",
          background: CO.naranja,
          color: CO.tablero2,
          fontFamily: FUENTE_TEXTO,
          fontWeight: 900,
          fontSize: 40,
          borderRadius: 40,
          padding: "8px 30px",
        }}
      >
        {m.pildora}
      </div>
    </div>
    <div style={{ position: "absolute", right: 50, top: 40 }}>
      <Plano
        f={m.f}
        param={m.param}
        igualEscala={m.igualEscala}
        x0={m.ventana.x0}
        x1={m.ventana.x1}
        y0={m.ventana.y0}
        y1={m.ventana.y1}
        ancho={470}
        alto={600}
        numeros={false}
        tamNum={34}
        trazo={m.param ? undefined : [m.ventana.x0 + 0.5, m.ventana.x1 - 0.5]}
        puntos={
          m.puntos
            ? m.puntos.map((q) => ({ ...q, color: colorCO(q.color) }))
            : m.vertice
              ? [{ x: m.vertice[0], y: m.vertice[1], tex: "V", color: CO.amarillo, lado: "der" as const }]
              : []
        }
        ejeSimetria={m.eje ?? m.vertice?.[0]}
        rotX="x"
        rotY="y"
      />
    </div>
    <div
      style={{
        position: "absolute",
        left: 60,
        bottom: 46,
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <SimboloCO tam={86} />
      <Wordmark tam={44} />
    </div>
  </FondoTablero>
);
