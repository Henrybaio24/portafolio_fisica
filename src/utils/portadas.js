const limpiar = (s = "") =>
    String(s)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

const CLAVES = {
    individual: "individual",
    grupal: "grupal",
    mapas: "mapa",
    pruebas: "prueba",
    diapositivas: "diapositiva",
    laboratorios: "laboratorio",
    ensayos: "ensayo",
    centrofisica: "centro de fisica",
    rubricas: "rubrica",
    documentos: "documento",
};

export const esPortada = (t) => limpiar(t.titulo).startsWith("portada");

export function seccionDePortada(t) {
    const titulo = limpiar(t.titulo);
    if (/\bgeneral\b/.test(titulo)) return "general";
    return Object.keys(CLAVES).find((id) => titulo.includes(CLAVES[id])) ?? "general";
}