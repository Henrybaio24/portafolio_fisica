export function formatearFecha(fecha) {
    return new Date(`${fecha}T00:00:00`).toLocaleDateString("es-EC", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}