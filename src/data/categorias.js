import { Atom, ClipboardCheck, FlaskConical, FolderOpen, ListChecks, Network, PenLine, Presentation, User, Users } from "lucide-react";

// Cada categoría tiene un color pastel (fondo de tarjetas) y un ícono (tarjetas del mosaico).
// Para agregar una categoría nueva, añade una línea aquí con su id, nombre, color e ícono.
export const categorias = [
    { id: "individual", label: "Individual", color: "#FFF1A8", Icon: User },
    { id: "grupal", label: "Grupal", color: "#D8CCFF", Icon: Users },
    { id: "mapas", label: "Mapas mentales", color: "#B9F0D3", Icon: Network },
    { id: "pruebas", label: "Pruebas", color: "#FFC6DD", Icon: ClipboardCheck },
    { id: "diapositivas", label: "Diapositivas", color: "#FFD3B5", Icon: Presentation },
    { id: "laboratorios", label: "Laboratorios", color: "#CBF0A8", Icon: FlaskConical },
    { id: "ensayos", label: "Ensayos", color: "#F6C9F0", Icon: PenLine },
    { id: "centrofisica", label: "Centro de Física", color: "#FFB8A8", Icon: Atom },
    { id: "rubricas", label: "Rúbricas", color: "#B8E6DE", Icon: ListChecks },
    { id: "documentos", label: "Documentos", color: "#E4E0EE", Icon: FolderOpen },
];

export function conAlpha(hex, alpha) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}