import { useState } from "react";
import { Download, Eye, FileText } from "lucide-react";

import { urlDescargar, urlVer, urlVista } from "../../utils/archivos";

function ArchivoCard({ etiqueta, titulo, archivo, vacio = "Aún no se ha agregado", color = "#FFFFFF" }) {
  const [fallo, setFallo] = useState(false);

  const vista = archivo ? urlVista(archivo.archivo, archivo.vista, 240) : null;
  const ver = archivo ? urlVer(archivo.archivo) : null;
  const descargar = archivo ? urlDescargar(archivo.archivo) : null;

  return (
    <div className="sticker flex max-w-md items-center gap-4 p-4" style={{ backgroundColor: color }}>
      <a
        href={ver ?? undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver ${titulo}`}
        className="relative block w-24 shrink-0 overflow-hidden rounded-lg border-2 border-ink bg-white"
        style={{ aspectRatio: "3 / 4", pointerEvents: ver ? "auto" : "none" }}
      >
        {vista && !fallo ? (
          <img
            src={vista}
            alt=""
            className="h-full w-full object-cover object-top"
            referrerPolicy="no-referrer"
            onError={() => setFallo(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-lemon">
            <FileText size={32} strokeWidth={1.6} />
          </div>
        )}
      </a>

      <div className="min-w-0">
        <p className="text-xs font-bold text-ink/70">{etiqueta}</p>
        <h3 className="mt-0.5 text-lg font-extrabold leading-snug">{titulo}</h3>
        <p className="mt-1 text-xs font-semibold text-ink/70">{archivo ? "Se abre en una pestaña nueva" : vacio}</p>

        {archivo && (
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={ver}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-bubble px-4 py-1.5 text-sm font-bold"
            >
              <Eye size={15} strokeWidth={2.4} /> Ver
            </a>
            <a
              href={descargar}
              download
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-sm font-bold"
            >
              <Download size={15} strokeWidth={2.4} /> Descargar
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default ArchivoCard;
