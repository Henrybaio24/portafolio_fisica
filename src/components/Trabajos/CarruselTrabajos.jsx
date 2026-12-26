import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, Star } from "lucide-react";

import { TIPOS } from "../../data/tipos";
import { formatearFecha } from "../../utils/fechas";
import { urlVer, urlVista } from "../../utils/archivos";

const SEGUNDOS = 5; // cada cuánto cambia solo

// Vista previa grande del trabajo, con el mismo documento borroso de fondo para rellenar los lados
function Vista({ trabajo, color, bloqueado }) {
  const [cargada, setCargada] = useState(false);
  const [fallo, setFallo] = useState(false);
  const { Icon } = TIPOS[trabajo.tipo] ?? TIPOS.pdf;
  const src = urlVista(trabajo.archivo, trabajo.vista, 800);

  return (
    <a
      href={urlVer(trabajo.archivo)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver ${trabajo.titulo}`}
      onClick={(e) => bloqueado.current && e.preventDefault()}
      draggable={false}
      className="relative block h-[min(40vh,360px)] w-full overflow-hidden border-b-2 border-ink"
      style={{ backgroundColor: color }}
    >
      <span className="absolute inset-0 flex items-center justify-center">
        <Icon size={64} strokeWidth={1.4} />
      </span>
      {src && !fallo && (
        <>
          <img
            src={src}
            alt=""
            aria-hidden="true"
            draggable={false}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl"
          />
          <img
            src={src}
            alt={`Vista previa de ${trabajo.titulo}`}
            draggable={false}
            referrerPolicy="no-referrer"
            onLoad={() => setCargada(true)}
            onError={() => setFallo(true)}
            className={`relative h-full w-full object-contain transition-opacity duration-300 ${cargada ? "opacity-100" : "opacity-0"}`}
          />
        </>
      )}
      {trabajo.destacado && (
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-lemon px-3 py-1 text-xs font-extrabold">
          <Star size={13} strokeWidth={2.4} fill="#2B2540" /> Destacado
        </span>
      )}
    </a>
  );
}

// slides: [{ trabajo, categoria }]. Cambia solo, con flechas, con los puntos o deslizando.
function CarruselTrabajos({ slides }) {
  const total = slides.length;
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [pausa, setPausa] = useState(false);
  const arrastrando = useRef(false);

  const actual = total ? i % total : 0;
  const siguiente = () => {
    setDir(1);
    setI((v) => (v + 1) % total);
  };
  const anterior = () => {
    setDir(-1);
    setI((v) => (v - 1 + total) % total);
  };
  const irA = (n) => {
    setDir(n > actual ? 1 : -1);
    setI(n);
  };

  // Cambio automático; se detiene si el mouse o el teclado están encima, o si se pidió menos movimiento
  useEffect(() => {
    if (reduce || pausa || total < 2) return;
    const id = setInterval(() => {
      setDir(1);
      setI((v) => (v + 1) % total);
    }, SEGUNDOS * 1000);
    return () => clearInterval(id);
  }, [reduce, pausa, total, i]);

  if (!total) return null;
  const { trabajo, categoria } = slides[actual];
  const Icono = categoria.Icon;

  return (
    <div
      className="sticker overflow-hidden bg-white"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onFocusCapture={() => setPausa(true)}
      onBlurCapture={() => setPausa(false)}
      aria-roledescription="carrusel"
      aria-label="Trabajos destacados"
    >
      <AnimatePresence initial={false} mode="wait" custom={dir}>
        <motion.div
          key={trabajo.id}
          custom={dir}
          initial={{ opacity: 0, x: reduce ? 0 : dir * 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reduce ? 0 : dir * -40 }}
          transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
          drag={total > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragStart={() => {
            arrastrando.current = true;
          }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) siguiente();
            else if (info.offset.x > 60) anterior();
            setTimeout(() => {
              arrastrando.current = false;
            }, 60);
          }}
          className="cursor-grab active:cursor-grabbing"
        >
          <Vista
            trabajo={trabajo}
            color={categoria.color}
            bloqueado={arrastrando}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-0.5 text-xs font-bold"
                style={{ backgroundColor: categoria.color }}
              >
                {Icono && <Icono size={13} strokeWidth={2.4} />}
                {categoria.label}
              </span>
              <h3 className="mt-2 line-clamp-2 text-lg font-extrabold leading-snug">
                {trabajo.titulo}
              </h3>
              <p className="text-xs font-bold text-muted">
                {formatearFecha(trabajo.fecha)}
              </p>
            </div>
            <a
              href={urlVer(trabajo.archivo)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-bubble px-5 py-2 text-sm font-extrabold transition-transform hover:-translate-y-0.5"
            >
              <Eye size={16} strokeWidth={2.4} /> Ver
            </a>
          </div>
        </motion.div>
      </AnimatePresence>

      {total > 1 && (
        <div className="flex items-center justify-between border-t-2 border-ink px-4 py-3">
          <button
            onClick={anterior}
            aria-label="Trabajo anterior"
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-white transition-colors hover:bg-lemon"
          >
            <ArrowLeft size={16} strokeWidth={2.6} />
          </button>

          <div
            className="flex items-center gap-2"
            role="group"
            aria-label="Elegir trabajo"
          >
            {slides.map((s, n) => (
              <button
                key={s.trabajo.id}
                onClick={() => irA(n)}
                aria-label={`Ir al trabajo ${n + 1}: ${s.trabajo.titulo}`}
                aria-current={n === actual ? "true" : undefined}
                className={`h-2.5 rounded-full border-2 border-ink transition-all ${n === actual ? "w-7 bg-ink" : "w-2.5 bg-white hover:bg-lemon"}`}
              />
            ))}
          </div>

          <button
            onClick={siguiente}
            aria-label="Trabajo siguiente"
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-white transition-colors hover:bg-lemon"
          >
            <ArrowRight size={16} strokeWidth={2.6} />
          </button>
        </div>
      )}
    </div>
  );
}

export default CarruselTrabajos;
