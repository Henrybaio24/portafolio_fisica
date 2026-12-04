import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/ui/Navbar";
import Cargando from "./components/ui/Cargando";
import Hero from "./components/Hero/Hero";
import Portada from "./components/Portada/Portada";
import Sobre from "./components/Sobre/Sobre";
import Calculadoras from "./components/Calculadoras/Calculadoras";
import Silabo from "./components/Silabo/Silabo";
import Trabajos from "./components/Trabajos/Trabajos";
import Footer from "./components/Footer/Footer";
import { useFonts } from "./hooks/useFonts";
import { precargarContenido } from "./hooks/useContenido";
import { marcarBienvenida, yaVioBienvenida } from "./utils/bienvenida";

const CARGA_MINIMA_MS = 900; // la pantalla de carga se ve al menos este tiempo (evita parpadeos)
const CARGA_MAXIMA_MS = 7000; // si algo tarda más, se entra igual

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// Se vuelve true cuando ya están los datos del Sheet y las fuentes
function useListo() {
  const [listo, setListo] = useState(false);

  useEffect(() => {
    let vivo = true;
    const tareas = Promise.all([
      precargarContenido(),
      document.fonts ? document.fonts.ready : null,
      esperar(CARGA_MINIMA_MS),
    ]);
    Promise.race([tareas, esperar(CARGA_MAXIMA_MS)]).then(
      () => vivo && setListo(true),
    );
    return () => {
      vivo = false;
    };
  }, []);

  return listo;
}

function App() {
  useFonts();
  const listo = useListo();

  // La bienvenida se muestra la primera vez y de nuevo pasados unos días
  const [entered, setEntered] = useState(() => yaVioBienvenida());

  return (
    <div className="min-h-svh bg-paper text-ink">
      <AnimatePresence mode="wait">
        {!entered && (
          <motion.div
            key="bienvenida"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Hero
              onEnter={() => {
                marcarBienvenida();
                setEntered(true);
              }}
            />
          </motion.div>
        )}

        {entered && !listo && (
          <motion.div
            key="cargando"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Cargando />
          </motion.div>
        )}

        {entered && listo && (
          <motion.div
            key="sitio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Navbar />
            <main className="overflow-x-clip">
              <Portada />
              <Sobre />
              <Calculadoras />
              <Silabo />
              <Trabajos />
              <Footer />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
