import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, ExternalLink } from "lucide-react";

import {
  Aceleracion,
  EspacioR3,
  MovimientoCircular,
  MovimientoRectilineo,
  SumaVectores,
  Vectores2D,
} from "./Ilustraciones";
import { calculadoras } from "../../data/calculadoras";
import { palette } from "../../data/palette";

const VISTAS = {
  vectores2d: Vectores2D,
  suma: SumaVectores,
  r3: EspacioR3,
  mru: MovimientoRectilineo,
  mrua: Aceleracion,
  circular: MovimientoCircular,
};

function Tarjeta({ calc, color, indice }) {
  const Vista = VISTAS[calc.vista];
  const externa = Boolean(calc.autor);

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: indice * 0.08 }}
      whileHover={{ y: -6 }}
      className="sticker flex flex-col overflow-hidden"
      style={{ backgroundColor: color }}
    >
      <a
        href={calc.enlace}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir ${calc.titulo}`}
        tabIndex={-1}
        className="flex h-28 items-center justify-center border-b-2 border-ink bg-white px-4 py-2 sm:h-32"
      >
        {Vista ? <Vista /> : <Calculator size={44} strokeWidth={1.6} />}
      </a>

      <div className="flex flex-1 flex-col p-5">
        {calc.etiquetas?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {calc.etiquetas.map((e) => (
              <span
                key={e}
                className="rounded-full border-2 border-ink bg-white px-2.5 py-0.5 text-xs font-bold"
              >
                {e}
              </span>
            ))}
          </div>
        )}
        <h3 className="mt-3 text-lg font-extrabold leading-snug">
          {calc.titulo}
        </h3>
        <p className="mt-1.5 flex-1 text-sm font-semibold leading-relaxed text-ink/80">
          {calc.descripcion}
        </p>
        {externa && (
          <p className="mt-2 text-xs font-bold text-ink/70">
            Creado por {calc.autor}
          </p>
        )}
        <a
          href={calc.enlace}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 self-start rounded-full border-2 border-ink bg-bubble px-5 py-2 text-sm font-extrabold transition-transform hover:-translate-y-0.5"
        >
          {externa ? "Abrir simulador" : "Abrir calculadora"}{" "}
          <ExternalLink size={14} strokeWidth={2.6} />
        </a>
      </div>
    </motion.li>
  );
}

function Calculadoras() {
  // Las que tienen "autor" las hizo otra persona: van aparte, con su crédito
  const propias = calculadoras.filter((c) => !c.autor);
  const externas = calculadoras.filter((c) => c.autor);
  const [pestana, setPestana] = useState(
    propias.length ? "propias" : "externas",
  );
  const hayDos = propias.length > 0 && externas.length > 0;
  const lista = pestana === "propias" ? propias : externas;

  const pestanas = [
    ["propias", "Mis calculadoras", propias.length],
    ["externas", "Simuladores de otros autores", externas.length],
  ];

  return (
    <section
      id="calculadoras"
      className="flex min-h-svh items-center border-y-2 border-ink bg-mint/60 px-6 pb-10 pt-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Calculadoras
            </h2>
            <p className="mt-4 max-w-md text-lg text-muted">
              {pestana === "propias"
                ? "Herramientas creadas para resolver problemas de física."
                : "Simuladores externos para resolver problemas de física."}{" "}
            </p>
          </div>

          {hayDos && (
            <div
              className="flex flex-wrap gap-3"
              role="tablist"
              aria-label="Tipo de herramienta"
            >
              {pestanas.map(([id, nombre, cantidad]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={pestana === id}
                  onClick={() => setPestana(id)}
                  className={`sticker px-5 py-2 text-sm font-extrabold transition-colors ${pestana === id ? "bg-ink text-white" : "bg-white"}`}
                >
                  {nombre}{" "}
                  <span className="font-mono-formula opacity-70">
                    {cantidad}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {lista.length === 0 ? (
          <div className="sticker mt-8 flex flex-col items-center bg-lemon px-6 py-12 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-white">
              <Calculator size={30} strokeWidth={2} />
            </span>
            <p className="mt-5 text-xl font-extrabold">Próximamente</p>
            <p className="mt-1 max-w-md font-semibold text-ink/80">
              Estoy preparando mis calculadoras. Pronto podrás abrirlas desde
              aquí.
            </p>
          </div>
        ) : (
          <ul
            key={pestana}
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {lista.map((c, i) => (
              <Tarjeta
                key={c.enlace}
                calc={c}
                indice={i}
                color={palette.pasteles[(i * 2 + 1) % palette.pasteles.length]}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Calculadoras;
