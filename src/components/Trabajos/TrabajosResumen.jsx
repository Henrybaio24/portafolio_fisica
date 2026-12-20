import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

import TrabajoDestacado from "./TrabajoDestacado";
import { categorias } from "../../data/categorias";
import { useContenido } from "../../hooks/useContenido";
import { esPortada } from "../../utils/portadas";

const porId = Object.fromEntries(categorias.map((c) => [c.id, c]));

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

function TrabajosResumen({ onVerTodos }) {
  const { trabajos: archivos } = useContenido();
  const trabajos = archivos.filter((t) => !esPortada(t)); // las portadas no cuentan como trabajos
  const destacados = trabajos.filter((t) => t.destacado).slice(0, 4);
  const conteo = categorias.map((c) => ({
    ...c,
    count: trabajos.filter((t) => t.categoria === c.id).length,
  }));

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Trabajos
          </h2>
          <p className="mt-3 max-w-md text-lg text-muted">
            Toca una categoría para ver solo esos trabajos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="sticker flex items-center gap-3 bg-mint px-5 py-2.5">
            <span className="font-display text-3xl font-bold leading-none">
              <ContadorAnimado valor={trabajos.length} />
            </span>
            <span className="text-sm font-bold leading-tight">
              trabajos
              <br />
              este semestre
            </span>
          </div>

          <motion.button
            onClick={() => onVerTodos("todos")}
            whileHover={{ y: -3 }}
            whileTap={{ y: 2 }}
            className="sticker inline-flex items-center gap-2.5 bg-bubble px-7 py-3.5 font-extrabold"
          >
            Ver todos
            <motion.span
              className="flex"
              animate={{ x: [0, 4, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowRight size={18} strokeWidth={2.6} />
            </motion.span>
          </motion.button>
        </div>
      </header>

      {destacados.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-3 inline-flex items-center gap-2 text-sm font-extrabold">
            <Star size={16} strokeWidth={2.6} fill="#2B2540" /> Destacados
          </h3>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-4">
            {destacados.map((t) => (
              <TrabajoDestacado
                key={t.id}
                trabajo={t}
                categoria={porId[t.categoria] ?? categorias[0]}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mt-6">
        <h3 className="mb-3 text-sm font-extrabold">Por categoría</h3>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {conteo.map((c, i) => {
            const Icono = c.Icon;
            return (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <motion.button
                  onClick={() => onVerTodos(c.id)}
                  whileHover={{ y: -4 }}
                  whileTap={{ y: 1 }}
                  aria-label={`Ver trabajos de ${c.label}: ${c.count}`}
                  className="sticker group flex w-full flex-col gap-3 p-3 text-left"
                  style={{ backgroundColor: c.color }}
                >
                  <span className="flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-white transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110">
                      <Icono size={20} strokeWidth={2.2} />
                    </span>
                    <span className="font-display text-3xl font-bold leading-none">
                      {c.count}
                    </span>
                  </span>
                  <span className="text-sm font-extrabold leading-tight">
                    {c.label}
                  </span>
                </motion.button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default TrabajosResumen;
