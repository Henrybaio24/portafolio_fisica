import { motion } from "framer-motion";

import Retrato from "./Retrato";
import CvCard from "./CvCard";
import yo from "../../assets/yo.jpg";
import { chips } from "../../data/chips";
import { useContenido } from "../../hooks/useContenido";
import { profile } from "../../data/profile";

function Sobre() {
  const { cv } = useContenido();
  const texto =
    profile.sobreMi ??
    `Soy ${profile.nombre}, estudiante de ${profile.curso.toLowerCase()} de ${profile.carrera} en la ${profile.universidad}. Este portafolio reúne mis trabajos de Física Aplicada: laboratorios, ensayos, pruebas y proyectos del semestre.`;

  return (
    <section
      id="sobre"
      className="flex min-h-svh items-center overflow-x-clip border-y-2 border-ink bg-pink/60 px-6 pb-10 pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-2 px-6 sm:px-10 lg:order-1"
        >
          <Retrato
            imagen={yo}
            video={profile.video}
            chips={chips}
            alt={profile.nombre}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-1 flex flex-col items-start lg:order-2"
        >
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Sobre mí
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">{texto}</p>

          <div className="mt-8 w-full">
            <CvCard cv={cv} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Sobre;
