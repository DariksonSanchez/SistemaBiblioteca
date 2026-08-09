const API_URL = "https://localhost:44385/api/Libro";

// Convierte el número de estado a texto
function estadoTexto(estado) {
    switch(estado) {
        case 0: return { texto: "En Sala", clase: "badge-ensala" };
        case 1: return { texto: "Prestado", clase: "badge-prestado" };
        case 2: return { texto: "Salida Irregular", clase: "badge-irregular" };
        default: return { texto: "Desconocido", clase: "" };
    }
}

// Muestra un mensaje de resultado
function mostrarResultado(elementoId, mensaje, tipo) {
    const el = document.getElementById(elementoId);
    el.textContent = mensaje;
    el.className = `resultado ${tipo}`;
}

// Formatea una fecha para mostrar
function formatearFecha(fecha) {
    if (!fecha) return "—";
    return new Date(fecha).toLocaleDateString('es-DO', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });
}