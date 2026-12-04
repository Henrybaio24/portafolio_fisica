// Cada categoría tiene un color pastel (se usa como fondo de tarjetas y barras).
export const categorias = [
    { id: "individual", label: "Individual", color: "#FFF1A8" },
    { id: "grupal", label: "Grupal", color: "#D8CCFF" },
    { id: "mapas", label: "Mapas mentales", color: "#B9F0D3" },
    { id: "pruebas", label: "Pruebas", color: "#FFC6DD" },
    { id: "diapositivas", label: "Diapositivas", color: "#FFD3B5" },
    { id: "laboratorios", label: "Laboratorios", color: "#CBF0A8" },
    { id: "ensayos", label: "Ensayos", color: "#F6C9F0" },
    { id: "centrofisica", label: "Centro de Física", color: "#FFB8A8" },
    { id: "rubricas", label: "Rúbricas", color: "#B8E6DE" },
    { id: "documentos", label: "Documentos", color: "#E4E0EE" },
];

export function conAlpha(hex, alpha) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}