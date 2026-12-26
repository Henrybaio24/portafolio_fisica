import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import CarruselTrabajos from "./CarruselTrabajos";
import { categorias } from "../../data/categorias";
import { useContenido } from "../../hooks/useContenido";
import { esPortada } from "../../utils/portadas";
import { formatearFecha } from "../../utils/fechas";

const porId = Object.fromEntries(categorias.map((c) => [c.id, c]));
const MAX_SLIDES = 6;

/* Número que sube de 0 hasta su valor */
function ContadorAnimado({ valor }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const control = animate(0, valor, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => control.stop();
  }, [valor]);
  return <>{n}</>;
}

function Dato({ valor, etiqueta, color }) {
  return (
    <div className="sticker px-4 py-2.5" style={{ backgroundColor: color }}>
      <p className="font-display text-2xl font-bold leading-none">{valor}</p>
      <p className="mt-1 text-xs font-bold">{etiqueta}</p>
    </div>
  );
}

// Vitrina: un trabajo grande a la vez (los destacados; si no hay, los más recientes).
// El archivo completo, con buscador y filtros, está en la galería ("Ver todos").
function TrabajosVitrina({ onVerTodos }) {
  const { trabajos: archivos } = useContenido();
  const trabajos = archivos.filter((t) => !esPortada(t)); // las portadas no cuentan como trabajos

  const destacados = trabajos.filter((t) => t.destacado);
  const hayDestacados = destacados.length > 0;
  const elegidos = (hayDestacados ? destacados : trabajos).slice(0, MAX_SLIDES);
  const slides = elegidos.map((t) => ({
    trabajo: t,
    categoria: porId[t.categoria] ?? categorias[0],
  }));

  const categoriasConTrabajos = new Set(
    trabajos.map((t) => t.categoria).filter(Boolean),
  ).size;
  const ultima = trabajos[0]?.fecha; // la lista ya viene del más nuevo al más viejo

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      <div className="flex flex-col items-start">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Trabajos
        </h2>
        <p className="mt-3 max-w-md text-lg text-muted">
          {hayDestacados
            ? "Una selección de mis mejores trabajos."
            : "Mis trabajos más recientes."}{" "}
          El archivo completo, con buscador y filtros, está en la galería.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Dato
            valor={<ContadorAnimado valor={trabajos.length} />}
            etiqueta="trabajos"
            color="#B9F0D3"
          />
          <Dato
            valor={categoriasConTrabajos}
            etiqueta="categorías"
            color="#FFF1A8"
          />
          {ultima && (
            <Dato
              valor={formatearFecha(ultima)}
              etiqueta="último trabajo"
              color="#FFD3B5"
            />
          )}
        </div>

        <motion.button
          onClick={() => onVerTodos("todos")}
          whileHover={{ y: -3 }}
          whileTap={{ y: 2 }}
          className="sticker mt-8 inline-flex items-center gap-2.5 bg-bubble px-7 py-3.5 font-extrabold"
        >
          Ver todos los trabajos
          <motion.span
            className="flex"
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRight size={18} strokeWidth={2.6} />
          </motion.span>
        </motion.button>
      </div>

      {slides.length > 0 ? (
        <CarruselTrabajos slides={slides} />
      ) : (
        <p className="sticker bg-lemon p-6 text-center font-bold">
          Aún no hay trabajos publicados.
        </p>
      )}
    </div>
  );
}

export default TrabajosVitrina;
