import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

import { TIPOS } from "../../data/tipos";
import { urlVer, urlVista } from "../../utils/archivos";

function TrabajoDestacado({ trabajo, categoria }) {
  const [cargada, setCargada] = useState(false);
  const [fallo, setFallo] = useState(false);
  const { Icon } = TIPOS[trabajo.tipo] ?? TIPOS.pdf;
  const vista = urlVista(trabajo.archivo, trabajo.vista, 240);

  return (
    <motion.a
      href={urlVer(trabajo.archivo)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver ${trabajo.titulo}`}
      whileHover={{ y: -4 }}
      className="sticker relative flex items-center gap-3 bg-white p-2.5"
    >
      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink bg-lemon">
        <Star size={14} strokeWidth={2.4} fill="#2B2540" />
      </span>

      <span
        className="relative block w-16 shrink-0 overflow-hidden rounded-lg border-2 border-ink"
        style={{ aspectRatio: "3 / 4", backgroundColor: categoria.color }}
      >
        <span className="absolute inset-0 flex items-center justify-center">
          <Icon size={22} strokeWidth={1.8} />
        </span>
        {vista && !fallo && (
          <img
            src={vista}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setCargada(true)}
            onError={() => setFallo(true)}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${cargada ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </span>

      <span className="flex min-w-0 flex-col gap-1.5">
        <span
          className="inline-flex self-start rounded-full border-2 border-ink px-2.5 py-0.5 text-[0.68rem] font-bold"
          style={{ backgroundColor: categoria.color }}
        >
          {categoria.label}
        </span>
        <span className="line-clamp-2 text-sm font-extrabold leading-snug">
          {trabajo.titulo}
        </span>
      </span>
    </motion.a>
  );
}

export default TrabajoDestacado;
