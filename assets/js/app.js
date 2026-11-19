
/* =====================================================
   LA FORTUNA S.A. - FUNCIONES GENERALES
   ===================================================== */

/* Guardar incidencias */
function guardarIncidencias(incidencias) {
    localStorage.setItem(
        "laFortunaIncidencias",
        JSON.stringify(incidencias)
    );
}

/* Generar código para nuevas incidencias */
function generarCodigoIncidencia() {
    const incidencias = obtenerIncidencias();
    const siguiente = incidencias.length + 1;

    return `INC-2026-${String(siguiente).padStart(3, "0")}`;
}

/* Obtener clase visual del estado */
function obtenerClaseEstado(estado) {
    const estados = {
        "Resuelta": "status-resolved",
        "En proceso": "status-progress",
        "Pendiente": "status-pending",
        "Crítica": "status-critical"
    };

    return estados[estado] || "status-inactive";
}

/* Cerrar sesión */
function cerrarSesion() {
    localStorage.removeItem("laFortunaUsuario");
    window.location.href = "login.html";
}

/* Consultar usuario activo */
function obtenerUsuarioActivo() {
    const usuario = localStorage.getItem("laFortunaUsuario");

    return usuario ? JSON.parse(usuario) : null;
}
