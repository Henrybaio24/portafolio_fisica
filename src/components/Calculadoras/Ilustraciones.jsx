import { motion } from "framer-motion";

const INK = "#2B2540";
const ACENTO = "#C38FFF";

// Triángulo para la punta de una flecha que va de (x1, y1) a (x2, y2)
function punta(x1, y1, x2, y2, tam = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d) =>
    `${(x2 - tam * Math.cos(a + d)).toFixed(1)},${(y2 - tam * Math.sin(a + d)).toFixed(1)}`;
  return `${x2},${y2} ${p(0.45)} ${p(-0.45)}`;
}

// La línea se "dibuja" sola cuando aparece en pantalla
function Trazo({ d, color = INK, ancho = 3, retraso = 0, punteado }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={ancho}
      strokeLinecap="round"
      strokeDasharray={punteado}
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: retraso, ease: "easeOut" }}
    />
  );
}

function Lienzo({ children }) {
  return (
    <svg viewBox="0 0 160 100" className="h-full w-full" aria-hidden="true">
      {children}
    </svg>
  );
}

/* Vector en el plano con sus componentes y su ángulo */
export function Vectores2D() {
  return (
    <Lienzo>
      <polygon points="24,84 112,84 112,32" fill="#FFF1A8" opacity="0.8" />
      <line x1="14" y1="84" x2="150" y2="84" stroke={INK} strokeWidth="2" />
      <line x1="24" y1="92" x2="24" y2="10" stroke={INK} strokeWidth="2" />
      <Trazo d="M112 84 L112 32" ancho={2} punteado="4 4" />
      <path
        d="M56 84 A32 32 0 0 0 51.5 67.7"
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <Trazo d="M24 84 L108 36" ancho={4} retraso={0.2} />
      <polygon
        points={punta(24, 84, 112, 32, 13)}
        fill={ACENTO}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Lienzo>
  );
}

/* Método del polígono: tres vectores uno tras otro y la resultante */
export function SumaVectores() {
  return (
    <Lienzo>
      <line
        x1="10"
        y1="88"
        x2="150"
        y2="88"
        stroke={INK}
        strokeOpacity="0.25"
        strokeWidth="2"
      />
      <Trazo d="M22 78 L60 50" />
      <Trazo d="M60 50 L100 62" retraso={0.15} />
      <Trazo d="M100 62 L132 26" retraso={0.3} />
      {[
        [22, 78, 60, 50],
        [60, 50, 100, 62],
      ].map(([a, b, c, d], i) => (
        <polygon key={i} points={punta(a, b, c, d, 8)} fill={INK} />
      ))}
      <Trazo
        d="M22 78 L128 30"
        color={ACENTO}
        ancho={5}
        retraso={0.5}
        punteado="1 9"
      />
      <polygon
        points={punta(22, 78, 132, 26, 13)}
        fill={ACENTO}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Lienzo>
  );
}

/* Caja en R³ con un vector que va de una esquina a la opuesta */
export function EspacioR3() {
  return (
    <Lienzo>
      <polygon
        points="30,40 80,40 110,18 60,18"
        fill="#B9F0D3"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon
        points="80,40 110,18 110,68 80,90"
        fill="#D8CCFF"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="30"
        y="40"
        width="50"
        height="50"
        fill="#FFF1A8"
        stroke={INK}
        strokeWidth="2"
      />
      <Trazo d="M30 90 L104 23" ancho={4} retraso={0.2} />
      <polygon
        points={punta(30, 90, 110, 18, 13)}
        fill={ACENTO}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Lienzo>
  );
}

/* Movimiento rectilíneo uniforme: un carrito que avanza con velocidad constante */
export function MovimientoRectilineo() {
  return (
    <Lienzo>
      <line x1="8" y1="80" x2="152" y2="80" stroke={INK} strokeWidth="2.5" />
      {[20, 50, 80, 110, 140].map((x) => (
        <line
          key={x}
          x1={x}
          y1="80"
          x2={x}
          y2="86"
          stroke={INK}
          strokeWidth="2"
        />
      ))}
      {[16, 46, 76].map((x) => (
        <rect
          key={x}
          x={x}
          y="56"
          width="30"
          height="16"
          rx="3"
          fill="#FFF1A8"
          stroke={INK}
          strokeWidth="2"
          opacity="0.4"
        />
      ))}
      <rect
        x="104"
        y="54"
        width="32"
        height="18"
        rx="3"
        fill="#B9F0D3"
        stroke={INK}
        strokeWidth="2.5"
      />
      <circle
        cx="113"
        cy="74"
        r="5"
        fill="#fff"
        stroke={INK}
        strokeWidth="2.5"
      />
      <circle
        cx="128"
        cy="74"
        r="5"
        fill="#fff"
        stroke={INK}
        strokeWidth="2.5"
      />
      <Trazo d="M104 38 L142 38" ancho={4} retraso={0.2} />
      <polygon
        points={punta(104, 38, 148, 38, 11)}
        fill={ACENTO}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Lienzo>
  );
}

/* Movimiento acelerado: gráfica velocidad-tiempo; la pendiente es la aceleración y el área, el desplazamiento */
export function Aceleracion() {
  return (
    <Lienzo>
      <polygon
        points="24,84 24,74 140,22 140,84"
        fill="#FFF1A8"
        opacity="0.9"
      />
      <line x1="14" y1="84" x2="152" y2="84" stroke={INK} strokeWidth="2" />
      <line x1="24" y1="92" x2="24" y2="10" stroke={INK} strokeWidth="2" />
      <Trazo d="M140 22 L140 84" ancho={2} punteado="4 4" />
      <Trazo d="M24 74 L140 22" ancho={4} retraso={0.2} />
      <circle
        cx="140"
        cy="22"
        r="5"
        fill={ACENTO}
        stroke={INK}
        strokeWidth="2"
      />
    </Lienzo>
  );
}

/* Movimiento circular: posición, velocidad tangente y aceleración hacia el centro */
export function MovimientoCircular() {
  return (
    <Lienzo>
      <circle
        cx="80"
        cy="54"
        r="34"
        fill="#B9F0D3"
        opacity="0.6"
        stroke={INK}
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      <circle cx="80" cy="54" r="3" fill={INK} />
      <Trazo d="M106 32 L90 11" ancho={4} retraso={0.2} />
      <polygon
        points={punta(106, 32, 88, 9, 11)}
        fill={ACENTO}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <Trazo d="M106 32 L90 45" color="#2FBF8A" ancho={4} retraso={0.4} />
      <polygon
        points={punta(106, 32, 86, 48, 11)}
        fill="#2FBF8A"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle
        cx="106"
        cy="32"
        r="6"
        fill="#FFF1A8"
        stroke={INK}
        strokeWidth="2.5"
      />
    </Lienzo>
  );
}
