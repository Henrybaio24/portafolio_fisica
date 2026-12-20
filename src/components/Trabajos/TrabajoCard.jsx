import { memo, useState } from "react";
import { motion } from "framer-motion";
import { Eye } from "lucide-react";

import { TIPOS } from "../../data/tipos";
import { formatearFecha } from "../../utils/fechas";
import { urlVer, urlVista } from "../../utils/archivos";

function TrabajoCard({ trabajo, categoria }) {
  const [cargada, setCargada] = useState(false);
  const [fallo, setFallo] = useState(false);

  const tipo = TIPOS[trabajo.tipo] ?? TIPOS.pdf;
  const { Icon } = tipo;
  const color = categoria.color;

  const vista = urlVista(trabajo.archivo, trabajo.vista, 400);
  const ver = urlVer(trabajo.archivo);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="sticker flex h-full flex-col overflow-hidden bg-white"
    >
      <a
        href={ver}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver ${trabajo.titulo}`}
        className="group relative block h-36 shrink-0 overflow-hidden border-b-2 border-ink"
        style={{ backgroundColor: color }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon size={42} strokeWidth={1.6} />
        </div>

        {vista && !fallo && (
          <img
            src={vista}
            alt=""
            width="400"
            height="288"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setCargada(true)}
            onError={() => setFallo(true)}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${cargada ? "opacity-100" : "opacity-0"}`}
          />
        )}

        <span className="font-mono-formula absolute left-3 top-3 rounded-md border-2 border-ink bg-white px-2 py-0.5 text-[0.65rem] font-bold">
          {tipo.label}
        </span>

        <span className="absolute inset-0 flex items-center justify-center bg-ink/30 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-bubble px-4 py-1.5 text-sm font-extrabold">
            <Eye size={15} strokeWidth={2.4} /> Ver
          </span>
        </span>
      </a>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span
          className="inline-flex items-center self-start rounded-full border-2 border-ink px-3 py-0.5 text-xs font-bold"
          style={{ backgroundColor: color }}
        >
          {categoria.label}
        </span>
        <h3 className="font-extrabold leading-snug">{trabajo.titulo}</h3>
        <p className="line-clamp-2 text-sm font-semibold text-muted">
          {trabajo.descripcion}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-xs font-bold text-muted">
            {formatearFecha(trabajo.fecha)}
          </span>
          <a
            href={ver}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold hover:underline"
          >
            <Eye size={14} strokeWidth={2.4} /> Ver
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default memo(TrabajoCard);
