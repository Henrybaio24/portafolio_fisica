import { motion } from "framer-motion";
import { Calculator, ExternalLink } from "lucide-react";

import { EspacioR3, SumaVectores, Vectores2D } from "./Ilustraciones";
import { calculadoras } from "../../data/calculadoras";
import { palette } from "../../data/palette";

const VISTAS = { vectores2d: Vectores2D, suma: SumaVectores, r3: EspacioR3 };

function Tarjeta({ calc, color, indice }) {
  const Vista = VISTAS[calc.vista];

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: indice * 0.1 }}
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
        <a
          href={calc.enlace}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 self-start rounded-full border-2 border-ink bg-bubble px-5 py-2 text-sm font-extrabold transition-transform hover:-translate-y-0.5"
        >
          Abrir calculadora <ExternalLink size={14} strokeWidth={2.6} />
        </a>
      </div>
    </motion.li>
  );
}

function Calculadoras() {
  return (
    <section
      id="calculadoras"
      className="flex min-h-svh items-center border-y-2 border-ink bg-mint/60 px-6 pb-10 pt-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Calculadoras
        </h2>
        <p className="mt-3 max-w-xl text-lg font-semibold">
          Herramientas que diseñe y utilice para resolver problemas de física.
          Cada una se abre en una pestaña nueva.
        </p>

        {calculadoras.length === 0 ? (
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
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {calculadoras.map((c, i) => (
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
