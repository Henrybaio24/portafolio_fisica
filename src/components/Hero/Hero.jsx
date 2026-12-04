import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { palette } from "../../data/palette";

const MUNDOS = [
  ["Tierra", 9.8],
  ["Luna", 1.6],
  ["Júpiter", 24.8],
];
const MAX_BOLAS = 45;

export default function Hero({ onEnter }) {
  const canvasRef = useRef(null);
  const bolas = useRef([]);
  const gRef = useRef(9.8);
  const soltar = useRef(() => {});
  const [mundo, setMundo] = useState(0);

  useEffect(() => {
    gRef.current = MUNDOS[mundo][1];
  }, [mundo]);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d");
    let w = 0;
    let h = 0;
    let id;
    let ultimo = performance.now();

    const ajustar = () => {
      const r = c.getBoundingClientRect();
      const d = window.devicePixelRatio || 1;
      w = r.width;
      h = r.height;
      c.width = w * d;
      c.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    ajustar();
    window.addEventListener("resize", ajustar);

    const nueva = (x, y) => ({
      x,
      y,
      vx: (Math.random() - 0.5) * 320,
      vy: 0,
      r: 14 + Math.random() * 16,
      color: palette.pasteles[Math.floor(Math.random() * palette.pasteles.length)],
    });
    soltar.current = (x, y) => {
      bolas.current.push(nueva(x, y));
      if (bolas.current.length > MAX_BOLAS) bolas.current.shift();
    };
    bolas.current = Array.from({ length: 6 }, () => nueva(w * (0.1 + Math.random() * 0.8), -Math.random() * 240));

    const paso = (ahora) => {
      const dt = Math.min((ahora - ultimo) / 1000, 0.033);
      ultimo = ahora;
      ctx.clearRect(0, 0, w, h);
      for (const b of bolas.current) {
        b.vy += gRef.current * 70 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y + b.r > h) {
          b.y = h - b.r;
          b.vy *= -0.78;
          b.vx *= 0.98;
          if (Math.abs(b.vy) < 40) b.vy = 0;
        }
        if (b.x - b.r < 0 || b.x + b.r > w) {
          b.x = b.x < w / 2 ? b.r : w - b.r;
          b.vx *= -0.9;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = palette.text;
        ctx.stroke();
      }
      id = requestAnimationFrame(paso);
    };
    id = requestAnimationFrame(paso);

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", ajustar);
    };
  }, []);

  const alTocar = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    soltar.current(e.clientX - r.left, e.clientY - r.top);
  };

  return (
    <section id="inicio" className="font-body relative min-h-svh w-full overflow-hidden bg-paper text-ink">
      <canvas ref={canvasRef} onPointerDown={alTocar} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-lg font-semibold text-muted sm:text-xl">
          Bienvenido a mi portafolio de
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 14 }}
          className="font-display flex flex-col items-center gap-3 text-5xl font-bold leading-none tracking-tight sm:text-7xl lg:text-8xl"
        >
          <span className="sticker -rotate-2 bg-pink px-5 py-3">Física</span>
          <span className="sticker rotate-1 bg-mint px-5 py-3">Aplicada</span>
        </motion.h1>

        <p className="max-w-sm text-sm font-semibold text-muted sm:text-base">
          Toca cualquier parte de la pantalla para soltar pelotas y cambia de mundo para ver cómo cae cada una.
        </p>

        <div className="pointer-events-auto flex gap-2" role="group" aria-label="Elegir mundo">
          {MUNDOS.map(([nombre, g], i) => (
            <button
              key={nombre}
              onClick={() => setMundo(i)}
              aria-pressed={mundo === i}
              className={`rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold transition-colors ${
                mundo === i ? "bg-ink text-white" : "bg-white hover:bg-lemon"
              }`}
            >
              {nombre} <span className="font-mono-formula text-xs opacity-70">{g} m/s²</span>
            </button>
          ))}
        </div>

        <motion.button
          onClick={onEnter}
          whileHover={{ y: -3 }}
          whileTap={{ y: 2, boxShadow: "0px 0px 0 0 #2B2540" }}
          className="sticker pointer-events-auto mt-2 bg-bubble px-10 py-3.5 text-base font-extrabold"
        >
          Ingresar
        </motion.button>
      </div>
    </section>
  );
}
