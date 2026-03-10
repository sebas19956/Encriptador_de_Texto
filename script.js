const STORAGE_KEY = 'registrosPersonal';
const form = document.getElementById('registro-form');
const tablaRegistros = document.getElementById('tabla-registros');
const limpiarBtn = document.getElementById('limpiar-registros');

function obtenerRegistros() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

function guardarRegistros(registros) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registros));
}

function formatearFecha(isoDate) {
    return new Date(isoDate).toLocaleString('es-ES');
}

function renderizarTabla() {
    const registros = obtenerRegistros();
    tablaRegistros.innerHTML = '';

    if (!registros.length) {
        tablaRegistros.innerHTML = '<tr><td colspan="5" class="empty">No hay movimientos registrados.</td></tr>';
        return;
    }

    registros
        .slice()
        .reverse()
        .forEach((registro) => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${formatearFecha(registro.fecha)}</td>
                <td>${registro.nombre}</td>
                <td>${registro.documento}</td>
                <td>${registro.area}</td>
                <td><span class="badge ${registro.tipo}">${registro.tipo.toUpperCase()}</span></td>
            `;
            tablaRegistros.appendChild(fila);
        });
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const nuevoRegistro = {
        nombre: formData.get('nombre').toString().trim(),
        documento: formData.get('documento').toString().trim(),
        area: formData.get('area').toString(),
        tipo: formData.get('tipo').toString(),
        fecha: new Date().toISOString()
    };

    if (!nuevoRegistro.nombre || !nuevoRegistro.documento || !nuevoRegistro.area) {
        alert('Completa todos los campos requeridos.');
        return;
    }

    const registros = obtenerRegistros();
    registros.push(nuevoRegistro);
    guardarRegistros(registros);
    renderizarTabla();
    form.reset();
    document.getElementById('tipo').value = 'entrada';
});

limpiarBtn.addEventListener('click', () => {
    if (!confirm('¿Seguro que deseas eliminar todos los registros?')) {
        return;
    }

    localStorage.removeItem(STORAGE_KEY);
    renderizarTabla();
});

renderizarTabla();
