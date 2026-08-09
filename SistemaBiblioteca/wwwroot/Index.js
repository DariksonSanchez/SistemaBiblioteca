let modoEdicion = false;
let codigoEditando = null;

// Carga todos los libros al iniciar
window.onload = () => cargarLibros();

function cargarLibros() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => renderTabla(data))
        .catch(() => {
            document.getElementById("tablaLibros").innerHTML =
                '<tr><td colspan="7" class="text-center">Error al conectar con la API</td></tr>';
        });
}

function buscarLibro() {
    const codigo = document.getElementById("buscarCodigo").value.trim();
    if (!codigo) return cargarLibros();

    fetch(`${API_URL}/${codigo}`)
        .then(res => {
            if (!res.ok) throw new Error("No encontrado");
            return res.json();
        })
        .then(libro => renderTabla([libro]))
        .catch(() => {
            document.getElementById("tablaLibros").innerHTML =
                '<tr><td colspan="7" class="text-center">Libro no encontrado</td></tr>';
        });
}

function renderTabla(libros) {
    const tbody = document.getElementById("tablaLibros");
    if (!libros.length) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No hay libros registrados</td></tr>';
        return;
    }

    tbody.innerHTML = libros.map(libro => {
        const estado = estadoTexto(libro.estado);
        return `
      <tr>
        <td>${libro.codigoLibro}</td>
        <td>${libro.tituloLibro}</td>
        <td>${libro.nombreAutor} ${libro.apellidoAutor}</td>
        <td>${libro.areadeConocimiento}</td>
        <td>${libro.tramoAsignado}</td>
        <td><span class="badge ${estado.clase}">${estado.texto}</span></td>
        <td>
          <div class="table-actions">
            <button class="btn btn-secondary btn-sm" onclick="editarLibro('${libro.codigoLibro}')">Editar</button>
            <button class="btn btn-danger btn-sm" onclick="eliminarLibro('${libro.codigoLibro}')">Eliminar</button>
          </div>
        </td>
      </tr>
    `;
    }).join('');
}

function mostrarFormulario() {
    modoEdicion = false;
    codigoEditando = null;
    limpiarFormulario();
    document.getElementById("form-titulo").textContent = "Agregar Libro";
    document.getElementById("codigoLibro").disabled = false;
    document.getElementById("formulario").style.display = "block";
}

function cancelarFormulario() {
    document.getElementById("formulario").style.display = "none";
    limpiarFormulario();
}

function limpiarFormulario() {
    ["codigoLibro","tituloLibro","nombreAutor","apellidoAutor",
        "areadeConocimiento","publicador","tramoAsignado"].forEach(id => {
        document.getElementById(id).value = "";
    });
}

function guardarLibro() {
    const libro = {
        codigoLibro: document.getElementById("codigoLibro").value,
        tituloLibro: document.getElementById("tituloLibro").value,
        nombreAutor: document.getElementById("nombreAutor").value,
        apellidoAutor: document.getElementById("apellidoAutor").value,
        areadeConocimiento: document.getElementById("areadeConocimiento").value,
        publicador: document.getElementById("publicador").value,
        tramoAsignado: document.getElementById("tramoAsignado").value,
    };

    if (modoEdicion) {
        // PUT
        fetch(`${API_URL}/${codigoEditando}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(libro)
        })
            .then(() => {
                cancelarFormulario();
                cargarLibros();
            });
    } else {
        // POST
        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(libro)
        })
            .then(() => {
                cancelarFormulario();
                cargarLibros();
            });
    }
}

function editarLibro(codigo) {
    fetch(`${API_URL}/${codigo}`)
        .then(res => res.json())
        .then(libro => {
            modoEdicion = true;
            codigoEditando = codigo;
            document.getElementById("form-titulo").textContent = "Editar Libro";
            document.getElementById("codigoLibro").value = libro.codigoLibro;
            document.getElementById("codigoLibro").disabled = true;
            document.getElementById("tituloLibro").value = libro.tituloLibro;
            document.getElementById("nombreAutor").value = libro.nombreAutor;
            document.getElementById("apellidoAutor").value = libro.apellidoAutor;
            document.getElementById("areadeConocimiento").value = libro.areadeConocimiento;
            document.getElementById("publicador").value = libro.publicador;
            document.getElementById("tramoAsignado").value = libro.tramoAsignado;
            document.getElementById("formulario").style.display = "block";
        });
}

function eliminarLibro(codigo) {
    if (!confirm(`¿Seguro que deseas eliminar el libro ${codigo}?`)) return;

    fetch(`${API_URL}/${codigo}`, { method: "DELETE" })
        .then(() => cargarLibros());
}