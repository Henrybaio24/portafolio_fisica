import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const INK = "#2B2540";
const COLOR = { x: "#FF6F9F", y: "#2FBF8A", z: "#8E78FF" };
const EJES = ["x", "y", "z"];
const LARGO = 5.5; // largo de cada semieje

function Deslizador({ eje, valor, onChange }) {
  return (
    <div>
      <label
        htmlFor={`vec-${eje}`}
        className="flex items-center justify-between text-sm font-extrabold"
      >
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-3 w-3 rounded-full border-2 border-ink"
            style={{ backgroundColor: COLOR[eje] }}
          />
          {eje.toUpperCase()}
        </span>
        <span className="font-mono-formula">{valor}</span>
      </label>
      <input
        id={`vec-${eje}`}
        type="range"
        min={-5}
        max={5}
        step={1}
        value={valor}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full accent-ink"
      />
    </div>
  );
}

function Vector3D() {
  const canvasRef = useRef(null);
  const vec = useRef([3, 4, 5]);
  const cam = useRef({ yaw: -0.7, pitch: 0.45 });
  const arrastre = useRef({ activo: false, x: 0, y: 0, ultimo: 0 });
  const reduce = useReducedMotion();
  const [v, setV] = useState([3, 4, 5]);

  useEffect(() => {
    vec.current = v;
  }, [v]);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d");
    let w = 0;
    let h = 0;
    let esc = 1;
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
      esc = Math.min(w, h * 1.25) / 15.5;
    };
    ajustar();
    window.addEventListener("resize", ajustar);

    // Punto 3D (x, y, z) -> punto en la pantalla. z es hacia arriba.
    const proy = ([x, y, z]) => {
      const { yaw, pitch } = cam.current;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const x1 = x * cy - y * sy;
      const y1 = x * sy + y * cy;
      const profundidad = y1 * cp - z * sp;
      const arriba = y1 * sp + z * cp;
      const f = 1 / (1 + profundidad * 0.035);
      return [w / 2 + x1 * esc * f, h / 2 - arriba * esc * f];
    };

    const linea = (a, b, color, ancho, punteada = false) => {
      const p = proy(a);
      const q = proy(b);
      ctx.beginPath();
      ctx.setLineDash(punteada ? [6, 6] : []);
      ctx.strokeStyle = color;
      ctx.lineWidth = ancho;
      ctx.moveTo(p[0], p[1]);
      ctx.lineTo(q[0], q[1]);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const punta = (a, b, relleno, borde, tam) => {
      const p = proy(a);
      const q = proy(b);
      const ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
      ctx.beginPath();
      ctx.moveTo(
        q[0] + Math.cos(ang) * tam * 0.4,
        q[1] + Math.sin(ang) * tam * 0.4,
      );
      ctx.lineTo(
        q[0] - tam * Math.cos(ang - 0.45),
        q[1] - tam * Math.sin(ang - 0.45),
      );
      ctx.lineTo(
        q[0] - tam * Math.cos(ang + 0.45),
        q[1] - tam * Math.sin(ang + 0.45),
      );
      ctx.closePath();
      ctx.fillStyle = relleno;
      ctx.fill();
      if (borde) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = borde;
        ctx.lineJoin = "round";
        ctx.stroke();
      }
    };

    const paso = (ahora) => {
      const dt = Math.min((ahora - ultimo) / 1000, 0.05);
      ultimo = ahora;
      const a = arrastre.current;
      if (!reduce && !a.activo && ahora - a.ultimo > 2000)
        cam.current.yaw += dt * 0.35;

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      const [vx, vy, vz] = vec.current;

      // Cuadrícula del plano XY
      for (let i = -5; i <= 5; i++) {
        linea([i, -5, 0], [i, 5, 0], "rgba(43,37,64,0.10)", 1);
        linea([-5, i, 0], [5, i, 0], "rgba(43,37,64,0.10)", 1);
      }

      // Ejes: la parte negativa va punteada y la positiva con flecha
      ctx.font = "700 15px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      EJES.forEach((eje, i) => {
        const dir = [0, 0, 0];
        dir[i] = 1;
        const neg = dir.map((n) => -n * LARGO);
        const pos = dir.map((n) => n * LARGO);
        linea(neg, [0, 0, 0], COLOR[eje], 2, true);
        linea([0, 0, 0], pos, COLOR[eje], 3);
        punta([0, 0, 0], pos, COLOR[eje], null, 11);
        const t = proy(dir.map((n) => n * (LARGO + 0.9)));
        ctx.fillStyle = COLOR[eje];
        ctx.fillText(eje.toUpperCase(), t[0], t[1]);
      });

      // Componentes del vector, una tras otra: x, luego y, luego z
      linea([0, 0, 0], [vx, vy, 0], "rgba(43,37,64,0.35)", 1.5, true);
      linea([0, 0, 0], [vx, 0, 0], COLOR.x, 5);
      linea([vx, 0, 0], [vx, vy, 0], COLOR.y, 5);
      linea([vx, vy, 0], [vx, vy, vz], COLOR.z, 5);

      // El vector
      linea([0, 0, 0], [vx, vy, vz], INK, 4);
      punta([0, 0, 0], [vx, vy, vz], "#C38FFF", INK, 15);

      id = requestAnimationFrame(paso);
    };
    id = requestAnimationFrame(paso);

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", ajustar);
    };
  }, [reduce]);

  const alPresionar = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    arrastre.current = {
      activo: true,
      x: e.clientX,
      y: e.clientY,
      ultimo: performance.now(),
    };
  };
  const alMover = (e) => {
    const a = arrastre.current;
    if (!a.activo) return;
    cam.current.yaw += (e.clientX - a.x) * 0.01;
    cam.current.pitch = Math.min(
      1.45,
      Math.max(0.05, cam.current.pitch + (e.clientY - a.y) * 0.01),
    );
    a.x = e.clientX;
    a.y = e.clientY;
    a.ultimo = performance.now();
  };
  const alSoltar = () => {
    arrastre.current.activo = false;
    arrastre.current.ultimo = performance.now();
  };

  const cambiar = (i) => (valor) =>
    setV((p) => p.map((n, j) => (j === i ? valor : n)));
  const magnitud = Math.sqrt(v[0] ** 2 + v[1] ** 2 + v[2] ** 2);

  return (
    <div className="sticker bg-white p-3">
      <div className="flex items-center justify-between px-1 pb-1">
        <p className="text-sm font-extrabold">Vector en 3D</p>
        <p className="text-xs font-semibold text-muted">
          Arrastra para girarlo
        </p>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={alPresionar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={alSoltar}
        className="h-[min(40vh,360px)] w-full cursor-grab touch-pan-y active:cursor-grabbing"
        role="img"
        aria-label={`Vector en tres dimensiones con componentes x ${v[0]}, y ${v[1]}, z ${v[2]}`}
      />

      <p className="mt-1 rounded-xl bg-lemon px-3 py-2 text-center font-mono-formula text-sm font-bold">
        |v| = √({v[0]}² + {v[1]}² + {v[2]}²) = {magnitud.toFixed(2)}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-4 px-1 pb-1">
        {EJES.map((eje, i) => (
          <Deslizador key={eje} eje={eje} valor={v[i]} onChange={cambiar(i)} />
        ))}
      </div>
    </div>
  );
}

export default Vector3D;
