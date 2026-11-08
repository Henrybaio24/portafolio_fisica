import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, Search, ChevronDown, ChevronUp } from "lucide-react";

import TrabajoCard from "./TrabajoCard";
import { categorias, conAlpha } from "../../data/categorias";
import { useContenido } from "../../hooks/useContenido";
import { palette } from "../../data/palette";
import { tipografia } from "../../data/tipografia";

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
      className="font-body inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-semibold transition-colors"
      style={{
        fontSize: "0.75rem",
        color: activo ? color : palette.muted,
        backgroundColor: activo ? conAlpha(color, 0.14) : "transparent",
        border: `1px solid ${activo ? conAlpha(color, 0.6) : "rgba(255,255,255,0.1)"}`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      {label}
      <span style={{ opacity: 0.6 }}>{count}</span>
    </button>
  );
}

function Orden({ label, activo, onClick }) {
  return (
    <button
      onClick={onClick}
      className="font-body px-3 py-2 font-semibold transition-colors whitespace-nowrap"
      style={{
        fontSize: "0.72rem",
        color: activo ? palette.accent : palette.muted,
        backgroundColor: activo
          ? `rgba(${palette.accentRgb},0.14)`
          : "transparent",
      }}
    >
      {label}
    </button>
  );
}

function BotonVer({ onClick, children, Icon }) {
  return (
    <button
      onClick={onClick}
      className="font-body inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold transition-colors hover:bg-white/5"
      style={{
        fontSize: "0.8rem",
        color: palette.accent,
        border: `1px solid rgba(${palette.accentRgb},0.5)`,
      }}
    >
      {children}
      <Icon size={16} strokeWidth={2} />
    </button>
  );
}

function TrabajosTodos({ onVolver }) {
  const { trabajos } = useContenido();
  const [filtro, setFiltro] = useState("todos");
  const [busqueda, setBusqueda] = useState("");
  const [orden, setOrden] = useState("nuevos"); // "nuevos" | "viejos"
  const [verTodos, setVerTodos] = useState(false);
  const listaRef = useRef(null);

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

  const reiniciar = () => {
    setVerTodos(false);
    listaRef.current?.scrollTo({ top: 0 });
  };

  const elegir = (id) => {
    setFiltro(id);
    reiniciar();
  };

  const buscar = (valor) => {
    setBusqueda(valor);
    reiniciar();
  };

  const ordenar = (valor) => {
    setOrden(valor);
    reiniciar();
  };

  const mostrarMenos = () => {
    setVerTodos(false);
    listaRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Encabezado */}
      <header
        className="shrink-0 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sticky top-0 z-10 -mx-6 sm:-mx-10 px-6 sm:px-10 py-3 lg:static lg:mx-0 lg:px-0 lg:py-0"
        style={{ backgroundColor: palette.bg }}
      >
        <h2
          className="font-display font-bold"
          style={{
            color: palette.text,
            ...tipografia.titulo,
          }}
        >
          Todos los trabajos
        </h2>

        <div className="flex flex-wrap items-center justify-end gap-3">
          {/* Buscador */}
          <div
            className="flex items-center gap-2 rounded-full px-3.5 py-2 w-44 sm:w-56"
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <Search
              size={15}
              strokeWidth={2}
              className="shrink-0"
              style={{ color: palette.muted }}
            />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => buscar(e.target.value)}
              placeholder="Buscar..."
              aria-label="Buscar trabajos"
              className="font-body w-full min-w-0 bg-transparent outline-none placeholder:text-white/30"
              style={{ color: palette.text, fontSize: "0.78rem" }}
            />
            {busqueda && (
              <button
                onClick={() => buscar("")}
                aria-label="Limpiar búsqueda"
                className="shrink-0 hover:opacity-80"
                style={{ color: palette.muted }}
              >
                <X size={14} strokeWidth={2} />
              </button>
            )}
          </div>

          {/* Orden por fecha */}
          <div
            className="inline-flex rounded-full overflow-hidden"
            style={{ border: "1px solid rgba(255,255,255,0.12)" }}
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

          {/* Contador */}
          <p
            className="font-body whitespace-nowrap"
            style={{ color: palette.muted, fontSize: "0.8rem" }}
          >
            <span style={{ color: palette.text }}>{visibles.length}</span> de{" "}
            {trabajos.length}
          </p>

          <button
            onClick={onVolver}
            aria-label="Cerrar"
            title="Cerrar (Esc)"
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
            style={{
              color: palette.text,
              border: "1px solid rgba(255,255,255,0.14)",
            }}
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* Filtros */}
      <div className="shrink-0 flex flex-wrap gap-2 mt-4">
        <Filtro
          label="Todos"
          count={buscados.length}
          color={palette.accent}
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

      {/* Tarjetas: solo esta zona se desplaza (en pantallas grandes) */}
      <div
        ref={listaRef}
        className="mt-4 lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:pr-2 lg:pb-8 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.18)_transparent]"
      >
        <motion.div
          key={`${filtro}-${orden}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        >
          {mostrados.map((t) => (
            <TrabajoCard
              key={t.id}
              trabajo={t}
              categoria={porId[t.categoria] ?? categorias[0]}
            />
          ))}
        </motion.div>

        {/* Botón para cargar todos / mostrar menos */}
        {visibles.length > INICIAL && (
          <div className="flex justify-center mt-6">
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
          <p
            className="font-body text-center mt-16"
            style={{ color: palette.muted, fontSize: "0.85rem" }}
          >
            {busqueda
              ? "No se encontraron trabajos con esa búsqueda."
              : "Aún no hay trabajos en esta categoría."}
          </p>
        )}
      </div>
    </div>
  );
}

export default TrabajosTodos;
