import { motion } from "framer-motion";

export default function Cargando() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-end gap-4 bg-paper pb-[38svh]">
      <motion.div
        className="h-12 w-12 rounded-full border-2 border-ink bg-bubble"
        animate={{ y: [0, -110, 0] }}
        transition={{
          duration: 0.9,
          repeat: Infinity,
          ease: ["easeOut", "easeIn"],
        }}
      />
      <div className="h-1.5 w-28 rounded-full bg-ink" />
      <p className="font-semibold text-muted">Preparando el portafolio…</p>
    </div>
  );
}
