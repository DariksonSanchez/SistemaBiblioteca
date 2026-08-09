function prestarLibro() {
    const codigo = document.getElementById("codigoPrestamo").value.trim();
    const fecha = document.getElementById("fechaPrestamo").value;

    if (!codigo || !fecha) {
        mostrarResultado("resultadoPrestamo", "Completa todos los campos", "error");
        return;
    }

    // Primero verifica que el libro existe y está en sala
    fetch(`${API_URL}/${codigo}`)
        .then(res => {
            if (!res.ok) throw new Error("Libro no encontrado");
            return res.json();
        })
        .then(libro => {
            if (libro.estado !== 0) {
                const estado = estadoTexto(libro.estado);
                throw new Error(`El libro está en estado: ${estado.texto}. Solo se pueden prestar libros "En Sala".`);
            }

            // Muestra info del libro
            mostrarInfoLibro(libro);

            // Registra el préstamo
            return fetch(`${API_URL}/${codigo}/prestar`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ fechaPrestamo: fecha })
            });
        })
        .then(() => {
            mostrarResultado("resultadoPrestamo", `✅ Libro ${codigo} prestado exitosamente`, "success");
            document.getElementById("codigoPrestamo").value = "";
            document.getElementById("fechaPrestamo").value = "";
        })
        .catch(err => {
            mostrarResultado("resultadoPrestamo", `❌ ${err.message}`, "error");
        });
}

function mostrarInfoLibro(libro) {
    const estado = estadoTexto(libro.estado);
    document.getElementById("detalleLibro").innerHTML = `
    <div class="libro-info">
      <div class="libro-info-item"><span>Código</span><strong>${libro.codigoLibro}</strong></div>
      <div class="libro-info-item"><span>Título</span><strong>${libro.tituloLibro}</strong></div>
      <div class="libro-info-item"><span>Autor</span><strong>${libro.nombreAutor} ${libro.apellidoAutor}</strong></div>
      <div class="libro-info-item"><span>Estado</span><strong><span class="badge ${estado.clase}">${estado.texto}</span></strong></div>
    </div>
  `;
    document.getElementById("infoLibro").style.display = "block";
}