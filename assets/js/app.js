/* =====================================================
   LA FORTUNA S.A. - FUNCIONES GENERALES
   ===================================================== */

/* Guardar incidencias */
function guardarIncidencias(incidencias) {
    try {
        if (!Array.isArray(incidencias)) {
            console.error("Los datos deben ser un arreglo.");
            return false;
        }

        localStorage.setItem(
            "laFortunaIncidencias",
            JSON.stringify(incidencias)
        );

        return true;
    } catch (error) {
        console.error("Error al guardar incidencias:", error);
        return false;
    }
}

/* Generar código único para nuevas incidencias */
function generarCodigoIncidencia() {
    const incidencias = obtenerIncidencias();

    const numeros = incidencias.map(incidencia => {
        const coincidencia = incidencia.codigo?.match(/^INC-2026-(\d+)$/);
        return coincidencia ? Number(coincidencia[1]) : 0;
    });

    const siguiente = Math.max(0, ...numeros) + 1;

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
    try {
        localStorage.removeItem("laFortunaUsuario");
    } catch (error) {
        console.error("Error al cerrar sesión:", error);
    }

    window.location.href = "login.html";
}

/* Consultar usuario activo */
function obtenerUsuarioActivo() {
    try {
        const usuario = localStorage.getItem("laFortunaUsuario");
        return usuario ? JSON.parse(usuario) : null;
    } catch (error) {
        console.error("Error al recuperar usuario:", error);

        try {
            localStorage.removeItem("laFortunaUsuario");
        } catch (errorAlLimpiar) {
            console.error("Error al limpiar usuario:", errorAlLimpiar);
        }

        return null;
    }
}
