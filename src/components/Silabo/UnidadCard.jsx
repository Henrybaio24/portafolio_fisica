import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Eye } from "lucide-react";

import { urlVer } from "../../utils/archivos";

function UnidadCard({ unidad, color, abierta, onToggle }) {
  return (
    <li className="sticker overflow-hidden" style={{ backgroundColor: color }}>
      <button
        onClick={onToggle}
        aria-expanded={abierta}
        className="flex w-full items-center gap-4 p-4 text-left"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-white font-display font-bold">
          {unidad.numero}
        </span>
        <span className="flex-1">
          <span className="block text-xs font-bold text-ink/70">
            Unidad {unidad.numero}
          </span>
          <span className="block text-lg font-extrabold leading-snug">
            {unidad.titulo}
          </span>
        </span>
        <motion.span animate={{ rotate: abierta ? 180 : 0 }}>
          <ChevronDown />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {abierta && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="border-t-2 border-ink bg-white/60 p-4">
              <p className="font-semibold leading-relaxed">
                {unidad.descripcion}
              </p>
              {unidad.archivo && (
                <a
                  href={urlVer(unidad.archivo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-sm font-bold"
                >
                  <Eye size={15} /> Ver PDF de la unidad
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default UnidadCard;
