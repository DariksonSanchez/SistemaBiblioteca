let libroActual = null;

function buscarLibroAutoservicio() {
    const codigo = document.getElementById("codigoAutoservicio").value.trim();
    if (!codigo) return;

    fetch(`${API_URL}/${codigo}`)
        .then(res => {
            if (!res.ok) throw new Error("Libro no encontrado");
            return res.json();
        })
        .then(libro => {
            libroActual = libro;
            mostrarLibro(libro);
            mostrarAcciones(libro);
            document.getElementById("panelAcciones").style.display = "block";
            document.getElementById("resultadoAutoservicio").className = "resultado";
        })
        .catch(err => {
            alert(`❌ ${err.message}`);
            document.getElementById("panelAcciones").style.display = "none";
        });
}

function mostrarLibro(libro) {
    const estado = estadoTexto(libro.estado);
    document.getElementById("infoLibroAutoservicio").innerHTML = `
    <div class="libro-info">
      <div class="libro-info-item"><span>Código</span><strong>${libro.codigoLibro}</strong></div>
      <div class="libro-info-item"><span>Título</span><strong>${libro.tituloLibro}</strong></div>
      <div class="libro-info-item"><span>Autor</span><strong>${libro.nombreAutor} ${libro.apellidoAutor}</strong></div>
      <div class="libro-info-item"><span>Estado</span><strong><span class="badge ${estado.clase}">${estado.texto}</span></strong></div>
      <div class="libro-info-item"><span>Fecha Préstamo</span><strong>${formatearFecha(libro.fechaPrestamo)}</strong></div>
      <div class="libro-info-item"><span>Fecha Devolución</span><strong>${formatearFecha(libro.fechaDevolucion)}</strong></div>
    </div>
  `;
}

function mostrarAcciones(libro) {
    const acciones = document.getElementById("accionesDisponibles");

    // Según el estado muestra las acciones disponibles
    if (libro.estado === 0) {
        // En sala - solo puede prestar
        acciones.innerHTML = `
      <button class="btn btn-primary" onclick="accionPrestar()">📖 Tomar Prestado</button>
    `;
    } else if (libro.estado === 1) {
        // Prestado - puede devolver o renovar
        acciones.innerHTML = `
      <button class="btn btn-success" onclick="accionDevolver()">✅ Devolver</button>
      <button class="btn btn-warning" onclick="accionRenovar()">🔄 Renovar</button>
    `;
    } else {
        acciones.innerHTML = `<p style="color:#e63946">Este libro tiene una salida irregular registrada.</p>`;
    }
}

function accionPrestar() {
    const fecha = new Date().toISOString();

    fetch(`${API_URL}/${libroActual.codigoLibro}/prestar`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fechaPrestamo: fecha })
    })
        .then(() => {
            mostrarResultado("resultadoAutoservicio", "✅ Préstamo registrado exitosamente", "success");
            buscarLibroAutoservicio();
        });
}

function accionDevolver() {
    fetch(`${API_URL}/${libroActual.codigoLibro}/Devolver`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" }
    })
        .then(() => {
            mostrarResultado("resultadoAutoservicio", "✅ Libro devuelto exitosamente", "success");
            buscarLibroAutoservicio();
        });
}

function accionRenovar() {
    document.getElementById("formRenovar").style.display = "block";
}

function confirmarRenovacion() {
    const fecha = document.getElementById("fechaDevolucion").value;
    if (!fecha) {
        alert("Selecciona una fecha de devolución");
        return;
    }

    fetch(`${API_URL}/${libroActual.codigoLibro}/Renovar`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fechaDevolucion: fecha })
    })
        .then(() => {
            mostrarResultado("resultadoAutoservicio", "✅ Renovación registrada exitosamente", "success");
            document.getElementById("formRenovar").style.display = "none";
            buscarLibroAutoservicio();
        });
}