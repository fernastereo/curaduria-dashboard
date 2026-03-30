// =============================================
// js/main.js
// Punto de entrada del dashboard
// =============================================
//
// Este archivo llama a todos los componentes
// para que se ejecuten cuando la página esté lista.
//
// El evento 'DOMContentLoaded' se dispara cuando
// el navegador ha terminado de leer el HTML.

document.addEventListener('DOMContentLoaded', function () {

    // 1. Renderizar las tarjetas de indicadores (KPIs)
    renderizarKPIs();

    // 2. Renderizar la tabla de licencias recientes
    renderizarTablaRecientes();

    // 3. Crear la gráfica de barras (licencias por mes)
    crearGraficaLicenciasPorMes();

    // 4. Crear la gráfica de dona (licencias por modalidad)
    crearGraficaModalidades();

    // Mensaje de confirmación en la consola del navegador
    console.log('✓ Dashboard cargado correctamente');
    console.log('✓ Licencias en el sistema:', licencias.length);

});
