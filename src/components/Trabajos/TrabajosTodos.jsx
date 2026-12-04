import { useState } from "react";
import { motion } from "framer-motion";
import { X, Search, ChevronDown, ChevronUp } from "lucide-react";

import TrabajoCard from "./TrabajoCard";
import { categorias } from "../../data/categorias";
import { useContenido } from "../../hooks/useContenido";
import { palette } from "../../data/palette";

const porId = Object.fromEntries(categorias.map((c) => [c.id, c]));

// Cantidad que se muestra al inicio
const INICIAL = 10;

// Quita tildes y mayúsculas para que "fisica" encuentre "Física"
const normalizar = (s = "") =>
  String(s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const tiempo = (t) => {
  const n = new Date(t.fecha).getTime();
  return Number.isNaN(n) ? 0 : n;
};

function Filtro({ label, count, color, activo, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={activo}
      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-ink px-3 py-1 text-[0.8rem] font-bold transition-transform hover:-translate-y-0.5"
      style={{
        backgroundColor: activo ? color : "#FFFFFF",
        boxShadow: activo ? "3px 3px 0 0 #2B2540" : "none",
      }}
    >
      {label}
      <span className="font-mono-formula text-[0.68rem] opacity-70">
        {count}
      </span>
    </button>
  );
}

function Orden({ label, activo, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={activo}
      className={`whitespace-nowrap px-3 py-2 text-xs font-bold ${activo ? "bg-ink text-white" : "bg-white"}`}
    >
      {label}
    </button>
  );
}

function BotonVer({ onClick, children, Icon }) {
  return (
    <button
      onClick={onClick}
      className="sticker inline-flex items-center gap-2 bg-white px-6 py-2.5 text-sm font-extrabold"
    >
      {children}
      <Icon size={16} strokeWidth={2.4} />
    </button>
  );
}

function TrabajosTodos({ onVolver, inicial = "todos" }) {
  const { trabajos } = useContenido();
  const [filtro, setFiltro] = useState(inicial);
  const [busqueda, setBusqueda] = useState("");
  const [orden, setOrden] = useState("nuevos"); // "nuevos" | "viejos"
  const [verTodos, setVerTodos] = useState(false);

  // 1) Búsqueda (título, descripción y nombre de categoría)
  const q = normalizar(busqueda.trim());
  const buscados = q
    ? trabajos.filter((t) =>
        normalizar(
          `${t.titulo} ${t.descripcion} ${porId[t.categoria]?.label ?? ""}`,
        ).includes(q),
      )
    : trabajos;

  // 2) Categoría
  const porCategoria =
    filtro === "todos"
      ? buscados
      : buscados.filter((t) => t.categoria === filtro);

  // 3) Orden por fecha (copia, para no mutar el original)
  const visibles = [...porCategoria].sort((a, b) =>
    orden === "nuevos" ? tiempo(b) - tiempo(a) : tiempo(a) - tiempo(b),
  );

  // 4) Cantidad mostrada: 10 al inicio, todos si el usuario lo pide
  const mostrados = verTodos ? visibles : visibles.slice(0, INICIAL);
  const restantes = visibles.length - INICIAL;
  const contar = (id) => buscados.filter((t) => t.categoria === id).length;

  const elegir = (id) => {
    setFiltro(id);
    setVerTodos(false);
  };
  const buscar = (valor) => {
    setBusqueda(valor);
    setVerTodos(false);
  };
  const ordenar = (valor) => {
    setOrden(valor);
    setVerTodos(false);
  };
  const mostrarMenos = () => {
    setVerTodos(false);
    document
      .getElementById("galeria-inicio")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="mx-auto w-full max-w-[1500px] px-6 pb-16 sm:px-10">
      <header
        id="galeria-inicio"
        className="sticky top-0 z-10 -mx-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b-2 border-ink bg-paper px-6 py-4 sm:-mx-10 sm:px-10"
      >
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Todos los trabajos
        </h2>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <div
            className="sticker flex w-44 items-center gap-2 bg-white px-3.5 py-2 transition-colors focus-within:bg-lemon sm:w-60"
            style={{ borderRadius: "999px" }}
          >
            <Search size={15} strokeWidth={2.4} className="shrink-0" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => buscar(e.target.value)}
              placeholder="Buscar..."
              aria-label="Buscar trabajos"
              style={{ outline: "none" }}
              className="w-full min-w-0 bg-transparent text-sm font-semibold placeholder:text-muted"
            />
            {busqueda && (
              <button
                onClick={() => buscar("")}
                aria-label="Limpiar búsqueda"
                className="shrink-0"
              >
                <X size={14} strokeWidth={2.4} />
              </button>
            )}
          </div>

          <div
            className="inline-flex overflow-hidden rounded-full border-2 border-ink"
            role="group"
            aria-label="Ordenar por fecha"
          >
            <Orden
              label="Más nuevos"
              activo={orden === "nuevos"}
              onClick={() => ordenar("nuevos")}
            />
            <Orden
              label="Más viejos"
              activo={orden === "viejos"}
              onClick={() => ordenar("viejos")}
            />
          </div>

          <p className="whitespace-nowrap text-sm font-semibold text-muted">
            <span className="font-extrabold text-ink">{visibles.length}</span>{" "}
            de {trabajos.length}
          </p>

          <button
            onClick={onVolver}
            aria-label="Cerrar"
            title="Cerrar (Esc)"
            className="sticker flex h-10 w-10 items-center justify-center bg-bubble"
            style={{ borderRadius: "999px" }}
          >
            <X size={18} strokeWidth={2.6} />
          </button>
        </div>
      </header>

      <div className="mt-5 flex flex-nowrap gap-1.5 overflow-x-auto pb-2 pr-1 pt-1 [scrollbar-width:thin]">
        <Filtro
          label="Todos"
          count={buscados.length}
          color={palette.lemon}
          activo={filtro === "todos"}
          onClick={() => elegir("todos")}
        />
        {categorias.map((c) => (
          <Filtro
            key={c.id}
            label={c.label}
            count={contar(c.id)}
            color={c.color}
            activo={filtro === c.id}
            onClick={() => elegir(c.id)}
          />
        ))}
      </div>

      <motion.div
        key={`${filtro}-${orden}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      >
        {mostrados.map((t) => (
          <TrabajoCard
            key={t.id}
            trabajo={t}
            categoria={porId[t.categoria] ?? categorias[0]}
          />
        ))}
      </motion.div>

      {visibles.length > INICIAL && (
        <div className="mt-10 flex justify-center">
          {verTodos ? (
            <BotonVer onClick={mostrarMenos} Icon={ChevronUp}>
              Mostrar menos
            </BotonVer>
          ) : (
            <BotonVer onClick={() => setVerTodos(true)} Icon={ChevronDown}>
              Cargar todos ({restantes} más)
            </BotonVer>
          )}
        </div>
      )}

      {visibles.length === 0 && (
        <p className="sticker mx-auto mt-16 max-w-md bg-lemon p-6 text-center font-bold">
          {busqueda
            ? "No se encontraron trabajos con esa búsqueda."
            : "Aún no hay trabajos en esta categoría."}
        </p>
      )}
    </div>
  );
}

export default TrabajosTodos;
