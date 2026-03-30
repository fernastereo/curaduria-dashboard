// =============================================
// js/charts/resumen-charts.js
// Gráficas de la página de resumen
// =============================================
//
// Usa la librería Chart.js para crear dos gráficas:
//   1. Barras: licencias otorgadas por mes
//   2. Dona: distribución por modalidad de construcción

// --- Gráfica 1: Licencias por mes ---

function contarLicenciasPorMes() {
    // Creamos un array de 12 posiciones, una por mes, todas en 0
    const conteo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    for (let i = 0; i < licencias.length; i++) {
        // La fecha tiene el formato "YYYY-MM-DD"
        // .split('-') la convierte en ["YYYY", "MM", "DD"]
        // El mes está en la posición [1], y restamos 1 porque
        // los arrays empiezan en 0 (enero = posición 0)
        const partesFecha = licencias[i].fecha.split('-');
        const mes = parseInt(partesFecha[1]) - 1;
        conteo[mes] = conteo[mes] + 1;
    }

    return conteo;
}

function crearGraficaLicenciasPorMes() {
    const datos = contarLicenciasPorMes();
    const ctx = document.getElementById('chartLicenciasMes').getContext('2d');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
                     'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
            datasets: [{
                label: 'Licencias otorgadas',
                data: datos,
                backgroundColor: 'rgba(37, 99, 235, 0.85)',
                borderColor: 'rgba(37, 99, 235, 1)',
                borderWidth: 1,
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1,
                        color: '#64748b',
                        font: { size: 11 }
                    },
                    grid: { color: 'rgba(0, 0, 0, 0.04)' }
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        color: '#64748b',
                        font: { size: 11 }
                    }
                }
            }
        }
    });
}

// --- Gráfica 2: Distribución por modalidad ---

function contarLicenciasPorModalidad() {
    // Usamos un objeto para contar: { "Obra Nueva": 10, "Ampliación": 3, ... }
    const conteo = {};

    for (let i = 0; i < licencias.length; i++) {
        const modalidad = licencias[i].modalidad;

        // Si la modalidad no existe aún en el objeto, la inicializamos en 0
        if (conteo[modalidad] === undefined) {
            conteo[modalidad] = 0;
        }

        conteo[modalidad] = conteo[modalidad] + 1;
    }

    return conteo;
}

function crearGraficaModalidades() {
    const datos = contarLicenciasPorModalidad();
    const ctx = document.getElementById('chartModalidades').getContext('2d');

    const colores = [
        'rgba(37, 99, 235, 0.85)',
        'rgba(22, 163, 74, 0.85)',
        'rgba(217, 119, 6, 0.85)',
        'rgba(124, 58, 237, 0.85)',
        'rgba(220, 38, 38, 0.85)',
        'rgba(6, 182, 212, 0.85)'
    ];

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(datos),
            datasets: [{
                data: Object.values(datos),
                backgroundColor: colores,
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 14,
                        font: { size: 11 },
                        color: '#64748b'
                    }
                }
            }
        }
    });
}
