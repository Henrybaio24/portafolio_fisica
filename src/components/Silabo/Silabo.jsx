import { useState } from "react";

import UnidadCard from "./UnidadCard";
import ArchivoCard from "../ui/ArchivoCard";
import { useContenido } from "../../hooks/useContenido";
import { palette } from "../../data/palette";

function Silabo() {
  const { silabo } = useContenido();
  const { unidades } = silabo;
  const documento = silabo.archivo
    ? { archivo: silabo.archivo, vista: silabo.vista }
    : null;

  const [abierta, setAbierta] = useState(null);

  return (
    <section
      id="silabo"
      className="flex min-h-svh items-center px-6 pb-10 pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:gap-12">
        <div className="flex flex-col items-start">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Sílabo
          </h2>
          <p className="mt-4 max-w-md text-lg text-muted">
            {unidades.length
              ? `Contenidos de ${silabo.asignatura} organizados en ${unidades.length} unidades. Abre cada una para ver de qué trata.`
              : "Las unidades aún no se han agregado."}
          </p>

          <div className="mt-8 w-full">
            <ArchivoCard
              etiqueta="Documento"
              titulo={`Sílabo de ${silabo.asignatura}`}
              archivo={documento}
              vacio="El PDF aún no se ha agregado"
              color={palette.lilac}
            />
          </div>
        </div>

        <ul className="space-y-4 pb-2 pr-2 lg:max-h-[calc(100svh-9rem)] lg:overflow-y-auto">
          {unidades.map((u, i) => (
            <UnidadCard
              key={u.numero}
              unidad={u}
              color={palette.pasteles[i % palette.pasteles.length]}
              abierta={abierta === u.numero}
              onToggle={() =>
                setAbierta(abierta === u.numero ? null : u.numero)
              }
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Silabo;
