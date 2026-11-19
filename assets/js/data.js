
/* =====================================================
   LA FORTUNA S.A. - DATOS DE PRUEBA
   Información ficticia para el prototipo académico
   ===================================================== */

const incidenciasIniciales = [
    {
        id: 1,
        codigo: "INC-2026-001",
        asunto: "Falla en terminal POS",
        categoria: "Hardware",
        sede: "Norte",
        solicitante: "Carlos Ramírez",
        responsable: "Mesa de soporte",
        prioridad: "Alta",
        estado: "En proceso",
        fecha: "2026-11-16",
        descripcion: "La terminal POS presenta inconvenientes al procesar ventas."
    },
    {
        id: 2,
        codigo: "INC-2026-002",
        asunto: "Error en aplicación de transacciones",
        categoria: "Software",
        sede: "Centro",
        solicitante: "Laura Gómez",
        responsable: "Soporte técnico",
        prioridad: "Crítica",
        estado: "Pendiente",
        fecha: "2026-11-17",
        descripcion: "La aplicación presenta errores al registrar transacciones."
    },
    {
        id: 3,
        codigo: "INC-2026-003",
        asunto: "Solicitud de creación de usuario",
        categoria: "Accesos",
        sede: "Sur",
        solicitante: "Andrés López",
        responsable: "Mesa de soporte",
        prioridad: "Media",
        estado: "Resuelta",
        fecha: "2026-11-15",
        descripcion: "Se requiere habilitar un nuevo usuario para el sistema."
    },
    {
        id: 4,
        codigo: "INC-2026-004",
        asunto: "Problemas de conectividad",
        categoria: "Redes",
        sede: "Norte",
        solicitante: "María Torres",
        responsable: "Soporte técnico",
        prioridad: "Alta",
        estado: "En proceso",
        fecha: "2026-11-18",
        descripcion: "Intermitencia en la conexión de red de la sede."
    },
    {
        id: 5,
        codigo: "INC-2026-005",
        asunto: "Validación de servicio PIN",
        categoria: "Aplicaciones",
        sede: "Centro",
        solicitante: "Juan Pérez",
        responsable: "Soporte técnico",
        prioridad: "Media",
        estado: "Pendiente",
        fecha: "2026-11-18",
        descripcion: "Se solicita revisar la validación del servicio PIN."
    },
    {
        id: 6,
        codigo: "INC-2026-006",
        asunto: "Actualización de equipo",
        categoria: "Hardware",
        sede: "Sur",
        solicitante: "Diana Castro",
        responsable: "Mesa de soporte",
        prioridad: "Baja",
        estado: "Resuelta",
        fecha: "2026-11-19",
        descripcion: "Solicitud de revisión y actualización de equipo."
    }
];

/* Obtener incidencias guardadas o cargar datos iniciales */
function obtenerIncidencias() {
    const datosGuardados = localStorage.getItem("laFortunaIncidencias");

    if (datosGuardados) {
        return JSON.parse(datosGuardados);
    }

    localStorage.setItem(
        "laFortunaIncidencias",
        JSON.stringify(incidenciasIniciales)
    );

    return incidenciasIniciales;
}
