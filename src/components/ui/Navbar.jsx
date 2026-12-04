import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Mail } from "lucide-react";

import GithubIcon from "./GithubIcon";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { navSections } from "../../data/navigation";
import { profile } from "../../data/profile";

const ids = navSections.map((s) => s.id);
const PAUSA_MS = 250; // tiempo sin moverse para que el menú vuelva a aparecer

function Enlace({ href, label, children }) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="rounded-xl p-2 transition-colors hover:bg-lemon"
    >
      {children}
    </a>
  );
}

function Navbar() {
  const activo = useScrollSpy(ids);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const escala = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });
  const ir = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  // El menú se esconde mientras la página se mueve y vuelve a aparecer cuando se detiene
  const [moviendo, setMoviendo] = useState(false);
  const [encima, setEncima] = useState(false); // el mouse o el teclado están en el menú
  useEffect(() => {
    let id;
    const alMover = () => {
      setMoviendo(true);
      clearTimeout(id);
      id = setTimeout(() => setMoviendo(false), PAUSA_MS);
    };
    window.addEventListener("scroll", alMover, { passive: true });
    return () => {
      window.removeEventListener("scroll", alMover);
      clearTimeout(id);
    };
  }, []);

  const oculto = moviendo && !encima;
  const clic = oculto ? "pointer-events-none" : "pointer-events-auto";

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-1.5 origin-left bg-bubble"
        style={{ scaleX: escala }}
      />

      <motion.header
        animate={{ y: oculto ? -110 : 0, opacity: oculto ? 0 : 1 }}
        transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
        onMouseEnter={() => setEncima(true)}
        onMouseLeave={() => setEncima(false)}
        onFocusCapture={() => setEncima(true)}
        onBlurCapture={() => setEncima(false)}
        aria-hidden={oculto ? "true" : undefined}
        className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-3 lg:grid lg:grid-cols-[1fr_auto_1fr]"
      >
        <p
          className={`sticker hidden self-start justify-self-start bg-white px-4 py-2 font-display text-sm font-bold lg:block ${clic}`}
        >
          Física Aplicada
        </p>

        <nav
          aria-label="Secciones"
          className={`sticker flex max-w-full gap-1 overflow-x-auto bg-white p-1.5 ${clic}`}
        >
          {navSections.map((s) => (
            <button
              key={s.id}
              onClick={() => ir(s.id)}
              aria-current={activo === s.id ? "true" : undefined}
              className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-sm font-bold transition-colors sm:px-4 ${
                activo === s.id ? "bg-bubble" : "hover:bg-lemon"
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <div
          className={`sticker hidden self-start justify-self-end bg-white p-1.5 lg:flex ${clic}`}
        >
          {profile.github && (
            <Enlace href={profile.github} label="GitHub">
              <GithubIcon size={20} />
            </Enlace>
          )}
          {profile.correo && (
            <Enlace href={`mailto:${profile.correo}`} label="Correo">
              <Mail size={20} strokeWidth={2} />
            </Enlace>
          )}
        </div>
      </motion.header>
    </>
  );
}

export default Navbar;
