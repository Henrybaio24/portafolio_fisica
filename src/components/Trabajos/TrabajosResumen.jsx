import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { categorias } from "../../data/categorias";
import { useContenido } from "../../hooks/useContenido";
import { palette } from "../../data/palette";
import { esPortada } from "../../utils/portadas";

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
  const total = trabajos.length;
  const conteo = categorias.map((c) => ({
    ...c,
    count: trabajos.filter((t) => t.categoria === c.id).length,
  }));
  const maximo = Math.max(1, ...conteo.map((c) => c.count));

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
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRight size={18} strokeWidth={2.6} />
          </motion.span>
        </motion.button>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div
          className="sticker flex flex-col items-center justify-center p-6 text-center lg:col-span-4"
          style={{ backgroundColor: palette.mint }}
        >
          <p className="font-display text-7xl font-bold leading-none sm:text-8xl">
            <ContadorAnimado valor={total} />
          </p>
          <p className="mt-4 font-bold">trabajos subidos este semestre</p>
        </div>

        <div className="sticker bg-white p-5 lg:col-span-8">
          <ul className="flex flex-col gap-1">
            {conteo.map((c, i) => (
              <li key={c.id}>
                <button
                  onClick={() => onVerTodos(c.id)}
                  className="grid w-full grid-cols-[7.5rem_1fr_2rem] items-center gap-4 rounded-xl p-1 text-left transition-colors hover:bg-paper sm:grid-cols-[9.5rem_1fr_2rem]"
                  aria-label={`Ver trabajos de ${c.label}`}
                >
                  <span className="truncate text-sm font-bold">{c.label}</span>
                  <span className="h-4 overflow-hidden rounded-full border-2 border-ink bg-paper">
                    <motion.span
                      className="block h-full"
                      style={{ backgroundColor: c.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(c.count / maximo) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        delay: 0.1 + i * 0.07,
                        ease: "easeOut",
                      }}
                    />
                  </span>
                  <span className="text-right font-mono-formula font-bold">
                    {c.count}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TrabajosResumen;
