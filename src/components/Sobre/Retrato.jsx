import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

import { palette } from "../../data/palette";

function Retrato({ imagen, video, chips = [], alt = "Retrato" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const resorte = { stiffness: 140, damping: 16 };
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), resorte);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), resorte);

  const mover = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const salir = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={mover}
      onMouseLeave={salir}
      className="relative mx-auto"
      style={{ perspective: 1100, height: "min(50vh, 520px)", aspectRatio: "900 / 1612" }}
    >
      {/* Sombra de color detrás de la foto */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-ink" style={{ backgroundColor: palette.lilac }} />

      <motion.div className="relative h-full w-full" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <motion.div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-3xl border-2 border-ink bg-white">
            {video ? (
              <video src={video} poster={imagen} autoPlay loop muted playsInline className="h-full w-full object-cover" />
            ) : (
              <img src={imagen} alt={alt} className="h-full w-full object-cover" />
            )}
          </div>

          {chips.map(({ label, Icon, pos, dur, delay }, i) => (
            <motion.div
              key={label}
              className={`absolute ${pos}`}
              style={{ z: 60 }}
              animate={reduce ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
            >
              <span
                className="sticker inline-flex items-center gap-2 px-3.5 py-2 text-xs font-extrabold"
                style={{ backgroundColor: palette.pasteles[(i * 2) % palette.pasteles.length], borderRadius: "999px" }}
              >
                <Icon size={14} strokeWidth={2.4} />
                {label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Retrato;
