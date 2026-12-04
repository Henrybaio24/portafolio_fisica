import { ArrowUp, Mail } from "lucide-react";

import GithubIcon from "../ui/GithubIcon";
import { profile } from "../../data/profile";

function EnlaceContacto({ href, Icon, texto, externo = false }) {
  return (
    <a
      href={href}
      target={externo ? "_blank" : undefined}
      rel={externo ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-2 text-sm font-bold hover:underline"
    >
      <Icon size={16} strokeWidth={2.2} />
      {texto}
    </a>
  );
}

function Footer() {
  const anio = new Date().getFullYear();
  const subir = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t-2 border-ink bg-lemon px-6 pb-8 pt-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-bold">{profile.nombre}</p>
            <p className="mt-1 text-sm font-semibold">Portafolio de Física Aplicada</p>
          </div>
          <button onClick={subir} className="sticker inline-flex items-center gap-2 self-start bg-white px-5 py-2.5 text-sm font-extrabold sm:self-auto">
            Volver arriba <ArrowUp size={15} strokeWidth={2.6} />
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t-2 border-ink pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold">
            © {anio} · {profile.universidad} · {profile.periodo}
          </p>
          <div className="flex items-center gap-6">
            {profile.correo && <EnlaceContacto href={`mailto:${profile.correo}`} Icon={Mail} texto="Correo" />}
            {profile.github && <EnlaceContacto href={profile.github} Icon={GithubIcon} texto="GitHub" externo />}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
