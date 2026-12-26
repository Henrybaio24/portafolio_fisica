import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import TrabajosVitrina from "./TrabajosVitrina";
import TrabajosTodos from "./TrabajosTodos";

// La sección es una vitrina con los mejores trabajos. "Ver todos los trabajos"
// abre la galería completa (con buscador y filtros) a pantalla completa, encima de todo.
function Trabajos() {
  const [galeria, setGaleria] = useState(null); // null = cerrada, o id de categoría / "todos"

  // Con la galería abierta: se bloquea el scroll de atrás y Esc la cierra
  useEffect(() => {
    if (galeria === null) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const alTeclear = (e) => e.key === "Escape" && setGaleria(null);
    window.addEventListener("keydown", alTeclear);
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", alTeclear);
    };
  }, [galeria]);

  return (
    <>
      <section
        id="trabajos"
        className="flex min-h-svh items-center border-t-2 border-ink bg-lilac/50 px-6 pb-10 pt-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          <TrabajosVitrina onVerTodos={setGaleria} />
        </div>
      </section>

      <AnimatePresence>
        {galeria !== null && (
          <motion.div
            className="fixed inset-0 z-[60] overflow-y-auto bg-paper"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <TrabajosTodos
              inicial={galeria}
              onVolver={() => setGaleria(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Trabajos;
