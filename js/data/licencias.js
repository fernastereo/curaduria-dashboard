// =============================================
// js/data/licencias.js
// Datos de licencias de construcción
// Curaduría Urbana 2 — Barranquilla, 2024
// =============================================
//
// Cada objeto en este array representa una licencia.
// Campos:
//   id         → número de identificación interno
//   radicado   → número de radicado oficial
//   fecha      → fecha de aprobación (formato: YYYY-MM-DD)
//   solicitante → nombre de la persona o empresa que solicitó la licencia
//   modalidad  → tipo de licencia (Obra Nueva, Ampliación, etc.)
//   uso        → uso del inmueble (Residencial, Comercial, etc.)
//   estrato    → estrato socioeconómico del predio (1 al 6)
//   area       → área construida aprobada en metros cuadrados (m²)
//   barrio     → barrio de Barranquilla donde se ubica el predio
//   ingreso    → valor cobrado por la licencia en pesos colombianos (COP)
//   estado     → estado actual ("Aprobada", "En Estudio", "Rechazada")

const licencias = [
    {
        id: 1,
        radicado: "CU2-2024-00001",
        fecha: "2024-01-08",
        solicitante: "Constructora Caribe S.A.S.",
        modalidad: "Obra Nueva",
        uso: "Residencial",
        estrato: 5,
        area: 2840.50,
        barrio: "Alto Prado",
        ingreso: 8520000,
        estado: "Aprobada"
    },
    {
        id: 2,
        radicado: "CU2-2024-00002",
        fecha: "2024-01-15",
        solicitante: "Inversiones del Norte Ltda.",
        modalidad: "Ampliación",
        uso: "Residencial",
        estrato: 3,
        area: 120.00,
        barrio: "Las Delicias",
        ingreso: 360000,
        estado: "Aprobada"
    },
    {
        id: 3,
        radicado: "CU2-2024-00003",
        fecha: "2024-01-22",
        solicitante: "Pedro Hernández Ramos",
        modalidad: "Cerramiento",
        uso: "Residencial",
        estrato: 2,
        area: 45.00,
        barrio: "El Bosque",
        ingreso: 90000,
        estado: "Aprobada"
    },
    {
        id: 4,
        radicado: "CU2-2024-00004",
        fecha: "2024-02-05",
        solicitante: "Grupo Empresarial Atlántico S.A.",
        modalidad: "Obra Nueva",
        uso: "Comercial",
        estrato: 6,
        area: 5200.00,
        barrio: "Buenavista",
        ingreso: 26000000,
        estado: "Aprobada"
    },
    {
        id: 5,
        radicado: "CU2-2024-00005",
        fecha: "2024-02-14",
        solicitante: "María González Pertuz",
        modalidad: "Adecuación",
        uso: "Comercial",
        estrato: 3,
        area: 85.00,
        barrio: "San José",
        ingreso: 340000,
        estado: "Aprobada"
    },
    {
        id: 6,
        radicado: "CU2-2024-00006",
        fecha: "2024-02-20",
        solicitante: "Constructora Horizonte Ltda.",
        modalidad: "Obra Nueva",
        uso: "Residencial",
        estrato: 4,
        area: 1650.00,
        barrio: "Villa Country",
        ingreso: 4950000,
        estado: "Aprobada"
    },
    {
        id: 7,
        radicado: "CU2-2024-00007",
        fecha: "2024-03-01",
        solicitante: "Carlos Melo Insignares",
        modalidad: "Modificación",
        uso: "Residencial",
        estrato: 4,
        area: 310.00,
        barrio: "El Prado",
        ingreso: 930000,
        estado: "En Estudio"
    },
    {
        id: 8,
        radicado: "CU2-2024-00008",
        fecha: "2024-03-10",
        solicitante: "Promotora Caribe Real S.A.S.",
        modalidad: "Obra Nueva",
        uso: "Residencial",
        estrato: 5,
        area: 3800.00,
        barrio: "Riomar",
        ingreso: 11400000,
        estado: "Aprobada"
    },
    {
        id: 9,
        radicado: "CU2-2024-00009",
        fecha: "2024-03-18",
        solicitante: "Andrea Patiño Buelvas",
        modalidad: "Ampliación",
        uso: "Residencial",
        estrato: 1,
        area: 36.00,
        barrio: "Los Andes",
        ingreso: 72000,
        estado: "Aprobada"
    },
    {
        id: 10,
        radicado: "CU2-2024-00010",
        fecha: "2024-04-02",
        solicitante: "Clínica del Caribe S.A.",
        modalidad: "Obra Nueva",
        uso: "Institucional",
        estrato: 5,
        area: 4100.00,
        barrio: "Alto Prado",
        ingreso: 20500000,
        estado: "Aprobada"
    },
    {
        id: 11,
        radicado: "CU2-2024-00011",
        fecha: "2024-04-15",
        solicitante: "Jorge Barrios Cassiani",
        modalidad: "Cerramiento",
        uso: "Residencial",
        estrato: 2,
        area: 52.00,
        barrio: "La Concepción",
        ingreso: 104000,
        estado: "Aprobada"
    },
    {
        id: 12,
        radicado: "CU2-2024-00012",
        fecha: "2024-05-03",
        solicitante: "Industrias del Norte S.A.",
        modalidad: "Obra Nueva",
        uso: "Industrial",
        estrato: 3,
        area: 7500.00,
        barrio: "Las Flores",
        ingreso: 37500000,
        estado: "Aprobada"
    },
    {
        id: 13,
        radicado: "CU2-2024-00013",
        fecha: "2024-05-20",
        solicitante: "Luisa Fernanda Díaz",
        modalidad: "Modificación",
        uso: "Residencial",
        estrato: 3,
        area: 190.00,
        barrio: "Ciudad Jardín",
        ingreso: 570000,
        estado: "Rechazada"
    },
    {
        id: 14,
        radicado: "CU2-2024-00014",
        fecha: "2024-06-08",
        solicitante: "Constructora Kalamary S.A.S.",
        modalidad: "Obra Nueva",
        uso: "Residencial",
        estrato: 6,
        area: 4900.00,
        barrio: "La Castellana",
        ingreso: 24500000,
        estado: "Aprobada"
    },
    {
        id: 15,
        radicado: "CU2-2024-00015",
        fecha: "2024-06-25",
        solicitante: "Roberto Acosta Peña",
        modalidad: "Ampliación",
        uso: "Comercial",
        estrato: 4,
        area: 230.00,
        barrio: "El Recreo",
        ingreso: 920000,
        estado: "Aprobada"
    },
    {
        id: 16,
        radicado: "CU2-2024-00016",
        fecha: "2024-07-11",
        solicitante: "Centro Comercial Viva Barranquilla",
        modalidad: "Adecuación",
        uso: "Comercial",
        estrato: 5,
        area: 1200.00,
        barrio: "Buenavista",
        ingreso: 6000000,
        estado: "Aprobada"
    },
    {
        id: 17,
        radicado: "CU2-2024-00017",
        fecha: "2024-08-05",
        solicitante: "Patricia Salas Romero",
        modalidad: "Obra Nueva",
        uso: "Residencial",
        estrato: 3,
        area: 280.00,
        barrio: "San José",
        ingreso: 840000,
        estado: "En Estudio"
    },
    {
        id: 18,
        radicado: "CU2-2024-00018",
        fecha: "2024-09-14",
        solicitante: "Inmobiliaria del Atlántico Ltda.",
        modalidad: "Obra Nueva",
        uso: "Residencial",
        estrato: 5,
        area: 3200.00,
        barrio: "Granadillo",
        ingreso: 9600000,
        estado: "Aprobada"
    },
    {
        id: 19,
        radicado: "CU2-2024-00019",
        fecha: "2024-10-02",
        solicitante: "Felipe Martínez Cure",
        modalidad: "Reforzamiento Estructural",
        uso: "Residencial",
        estrato: 2,
        area: 95.00,
        barrio: "El Bosque",
        ingreso: 285000,
        estado: "Aprobada"
    },
    {
        id: 20,
        radicado: "CU2-2024-00020",
        fecha: "2024-11-18",
        solicitante: "Constructora Barranquilla 2030 S.A.",
        modalidad: "Obra Nueva",
        uso: "Residencial",
        estrato: 6,
        area: 6100.00,
        barrio: "Puerto Colombia",
        ingreso: 30500000,
        estado: "Aprobada"
    }
];
