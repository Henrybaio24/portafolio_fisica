import { motion } from "framer-motion";
import {
  Landmark,
  GraduationCap,
  Layers,
  CalendarDays,
  Calculator,
  User,
} from "lucide-react";

import Vector3D from "./Vector3D";
import { profile } from "../../data/profile";

function Dato({ Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-white">
        <Icon size={15} strokeWidth={2.2} />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-bold text-ink/60">{label}</p>
        <p className="text-sm font-extrabold leading-snug">{value}</p>
      </div>
    </div>
  );
}

function Carnet() {
  const periodo = profile.periodo.replace(/^per[ií]odo\s*/i, "");
  const iniciales = profile.nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      className="sticker w-full overflow-hidden bg-white"
    >
      <div className="flex items-center gap-3 border-b-2 border-ink bg-bubble px-4 py-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-lemon font-display text-sm font-bold">
          {iniciales}
        </span>
        <div className="min-w-0">
          <p className="text-xs font-bold">Carnet de estudiante</p>
          <p className="font-extrabold leading-tight">{profile.nombre}</p>
        </div>
      </div>
      <div className="grid gap-x-5 gap-y-3 p-4 sm:grid-cols-2">
        <Dato Icon={Landmark} label="Facultad" value={profile.facultad} />
        <Dato Icon={GraduationCap} label="Carrera" value={profile.carrera} />
        <Dato Icon={Layers} label="Nivel" value={profile.curso} />
        <Dato Icon={CalendarDays} label="Período" value={periodo} />
      </div>
    </motion.div>
  );
}

function Portada() {
  const ir = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="portada"
      className="relative flex min-h-svh items-center overflow-hidden px-6 pb-8 pt-24"
      style={{
        backgroundImage:
          "linear-gradient(rgba(43,37,64,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(43,37,64,0.07) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="sticker inline-block bg-white px-4 py-1.5 text-sm font-bold">
            {profile.universidad}
          </p>

          <h1 className="font-display mt-4 leading-[1.05] tracking-tight">
            <span className="block text-lg font-semibold text-muted sm:text-xl">
              Portafolio de
            </span>
            <span className="mt-1 block text-[clamp(2.25rem,min(7vw,9vh),4.5rem)] font-bold">
              Física Aplicada
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-lg text-ink/80 [@media(max-height:720px)]:hidden">
            Mis trabajos, el sílabo y mis calculadoras de física.
          </p>

          <div className="mt-6">
            <Carnet />
          </div>

          <div className="mt-5 flex flex-wrap gap-4">
            <button
              onClick={() => ir("calculadoras")}
              className="sticker inline-flex items-center gap-2 bg-bubble px-6 py-2.5 font-extrabold transition-transform hover:-translate-y-0.5"
            >
              <Calculator size={18} /> Ir a calculadoras
            </button>
            <button
              onClick={() => ir("sobre")}
              className="sticker inline-flex items-center gap-2 bg-white px-6 py-2.5 font-extrabold transition-transform hover:-translate-y-0.5"
            >
              <User size={18} /> Conocerme
            </button>
          </div>
        </div>

        <Vector3D />
      </div>
    </section>
  );
}

export default Portada;
