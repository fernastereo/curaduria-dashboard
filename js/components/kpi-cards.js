// =============================================
// js/components/kpi-cards.js
// Componente: Tarjetas de indicadores (KPIs)
// =============================================
//
// Este archivo lee el array `licencias` y calcula
// los 4 indicadores principales del dashboard,
// luego los muestra en pantalla como tarjetas.

// --- PASO 1: Calcular los indicadores ---

function calcularKPIs() {

    // Total de licencias: es simplemente el tamaño del array
    const totalLicencias = licencias.length;

    // Área total: sumamos el campo "area" de cada licencia
    let totalArea = 0;
    for (let i = 0; i < licencias.length; i++) {
        totalArea = totalArea + licencias[i].area;
    }

    // Ingresos totales: sumamos el campo "ingreso" de cada licencia
    let totalIngresos = 0;
    for (let i = 0; i < licencias.length; i++) {
        totalIngresos = totalIngresos + licencias[i].ingreso;
    }

    // Promedio de ingreso por licencia
    const promedioPorLicencia = Math.round(totalIngresos / totalLicencias);

    // Devolvemos un objeto con los cuatro valores calculados
    return {
        totalLicencias: totalLicencias,
        totalArea: totalArea.toFixed(2),
        totalIngresos: totalIngresos,
        promedioPorLicencia: promedioPorLicencia
    };
}

// --- PASO 2: Función para formatear números como pesos colombianos ---

function formatearPesos(valor) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(valor);
}

// --- PASO 3: Crear el HTML de las tarjetas y pegarlo en el DOM ---

function renderizarKPIs() {
    const kpis = calcularKPIs();
    const contenedor = document.getElementById('kpi-grid');

    // Definimos las 4 tarjetas con sus datos
    const tarjetas = [
        {
            etiqueta: 'Total Licencias',
            valor: kpis.totalLicencias,
            pie: 'Registros en el sistema',
            icono: '📋',
            color: 'azul'
        },
        {
            etiqueta: 'Área Total Aprobada',
            valor: Number(kpis.totalArea).toLocaleString('es-CO') + ' m²',
            pie: 'Metros cuadrados aprobados',
            icono: '📐',
            color: 'verde'
        },
        {
            etiqueta: 'Ingresos Totales',
            valor: formatearPesos(kpis.totalIngresos),
            pie: 'Recaudo por licencias',
            icono: '💰',
            color: 'naranja'
        },
        {
            etiqueta: 'Promedio por Licencia',
            valor: formatearPesos(kpis.promedioPorLicencia),
            pie: 'Ingreso promedio',
            icono: '📊',
            color: 'morado'
        }
    ];

    // Construimos el HTML de todas las tarjetas
    let html = '';

    for (let i = 0; i < tarjetas.length; i++) {
        const t = tarjetas[i];
        html += `
            <div class="kpi-card">
                <div class="kpi-card-header">
                    <span class="kpi-label">${t.etiqueta}</span>
                    <div class="kpi-icon ${t.color}">${t.icono}</div>
                </div>
                <div class="kpi-valor">${t.valor}</div>
                <div class="kpi-footer">${t.pie}</div>
            </div>
        `;
    }

    // Insertamos el HTML dentro del contenedor
    contenedor.innerHTML = html;
}
