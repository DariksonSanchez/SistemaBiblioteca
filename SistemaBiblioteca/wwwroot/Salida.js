window.onload = () => cargarIrregulares();

function registrarSalida() {
    const codigo = document.getElementById("codigoSalida").value.trim();
    if (!codigo) {
        mostrarResultado("resultadoSalida", "Ingresa el código del libro", "error");
        return;
    }

    // Verifica que el libro existe y está en sala
    fetch(`${API_URL}/${codigo}`)
        .then(res => {
            if (!res.ok) throw new Error("Libro no encontrado");
            return res.json();
        })
        .then(libro => {
            if (libro.estado !== 0) {
                const estado = estadoTexto(libro.estado);
                throw new Error(`El libro está en estado: ${estado.texto}. Solo se registra salida irregular de libros "En Sala".`);
            }

            return fetch(`${API_URL}/${codigo}/Salido`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" }
            });
        })
        .then(() => {
            mostrarResultado("resultadoSalida", `⚠️ Salida irregular registrada para el libro ${codigo}`, "success");
            document.getElementById("codigoSalida").value = "";
            cargarIrregulares();
        })
        .catch(err => {
            mostrarResultado("resultadoSalida", `❌ ${err.message}`, "error");
        });
}

function cargarIrregulares() {
    fetch(API_URL)
        .then(res => res.json())
        .then(libros => {
            const irregulares = libros.filter(l => l.estado === 2);
            const tbody = document.getElementById("tablaIrregulares");

            if (!irregulares.length) {
                tbody.innerHTML = '<tr><td colspan="4" class="text-center">No hay libros con salida irregular</td></tr>';
                return;
            }

            tbody.innerHTML = irregulares.map(libro => `
        <tr>
          <td>${libro.codigoLibro}</td>
          <td>${libro.tituloLibro}</td>
          <td>${libro.nombreAutor} ${libro.apellidoAutor}</td>
          <td>${libro.tramoAsignado}</td>
        </tr>
      `).join('');
        });
}