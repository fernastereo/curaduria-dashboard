// =============================================
// js/components/tabla-recientes.js
// Componente: Tabla de licencias recientes
// =============================================
//
// Muestra las últimas 8 licencias del array
// en formato de tabla dentro del dashboard principal.

function renderizarTablaRecientes() {
    const contenedor = document.getElementById('tabla-recientes');

    // Tomamos las últimas 8 licencias del array
    // .slice(-8) toma los últimos 8 elementos
    // .reverse() los invierte para mostrar la más reciente primero
    const recientes = licencias.slice(-8).reverse();

    // Construimos la tabla
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Radicado</th>
                    <th>Fecha</th>
                    <th>Solicitante</th>
                    <th>Modalidad</th>
                    <th>Barrio</th>
                    <th class="text-right">Área (m²)</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 0; i < recientes.length; i++) {
        const lic = recientes[i];

        // Convertimos el estado a clase CSS (ej: "En Estudio" → "en-estudio")
        const claseEstado = lic.estado.toLowerCase().replace(' ', '-');

        // Formateamos el área con separador de miles
        const areaFormateada = Number(lic.area).toLocaleString('es-CO');

        html += `
            <tr>
                <td class="text-mono">${lic.radicado}</td>
                <td>${lic.fecha}</td>
                <td>${lic.solicitante}</td>
                <td><span class="badge-modalidad">${lic.modalidad}</span></td>
                <td>${lic.barrio}</td>
                <td class="text-right">${areaFormateada}</td>
                <td><span class="badge-estado ${claseEstado}">${lic.estado}</span></td>
            </tr>
        `;
    }

    html += `</tbody></table>`;
    contenedor.innerHTML = html;
}
