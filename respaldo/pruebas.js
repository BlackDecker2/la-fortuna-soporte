const fs = require("fs");
const vm = require("vm");
const assert = require("assert");

const almacenamiento = new Map();

global.localStorage = {
    getItem(clave) {
        return almacenamiento.has(clave) ? almacenamiento.get(clave) : null;
    },
    setItem(clave, valor) {
        almacenamiento.set(clave, String(valor));
    },
    removeItem(clave) {
        almacenamiento.delete(clave);
    }
};

global.window = { location: { href: "" } };

vm.runInThisContext(fs.readFileSync("assets/js/data.js", "utf8"));
vm.runInThisContext(fs.readFileSync("assets/js/app.js", "utf8"));

let aprobadas = 0;
let fallidas = 0;

function probar(nombre, prueba) {
    try {
        prueba();
        console.log("APROBADA:", nombre);
        aprobadas++;
    } catch (error) {
        console.error("FALLIDA:", nombre, "-", error.message);
        fallidas++;
    }
}

probar("Carga seis incidencias iniciales", () => {
    almacenamiento.clear();
    assert.strictEqual(obtenerIncidencias().length, 6);
});

probar("Conserva incidencias personalizadas", () => {
    const datos = [{ codigo: "INC-2026-020" }];
    localStorage.setItem("laFortunaIncidencias", JSON.stringify(datos));
    assert.deepStrictEqual(obtenerIncidencias(), datos);
});

probar("Respalda datos JSON dañados", () => {
    almacenamiento.clear();
    localStorage.setItem("laFortunaIncidencias", "{dato incorrecto");
    assert.strictEqual(obtenerIncidencias().length, 6);

    const claves = [...almacenamiento.keys()].filter(
        clave => clave.startsWith("laFortunaIncidencias_respaldo_corrupto_")
    );

    assert.strictEqual(claves.length, 1);
    assert.strictEqual(localStorage.getItem(claves[0]), "{dato incorrecto");
});

probar("Rechaza guardar datos que no sean un arreglo", () => {
    assert.strictEqual(guardarIncidencias("incorrecto"), false);
});

probar("Guarda correctamente un arreglo", () => {
    const datos = [{ codigo: "INC-2026-010" }];
    assert.strictEqual(guardarIncidencias(datos), true);
    assert.deepStrictEqual(
        JSON.parse(localStorage.getItem("laFortunaIncidencias")),
        datos
    );
});

probar("Genera el siguiente código según el número mayor", () => {
    localStorage.setItem(
        "laFortunaIncidencias",
        JSON.stringify([
            { codigo: "INC-2026-001" },
            { codigo: "INC-2026-006" },
            { codigo: "INC-2026-003" }
        ])
    );
    assert.strictEqual(generarCodigoIncidencia(), "INC-2026-007");
});

probar("Devuelve las clases CSS de los estados", () => {
    assert.strictEqual(obtenerClaseEstado("Resuelta"), "status-resolved");
    assert.strictEqual(obtenerClaseEstado("En proceso"), "status-progress");
    assert.strictEqual(obtenerClaseEstado("Pendiente"), "status-pending");
    assert.strictEqual(obtenerClaseEstado("Crítica"), "status-critical");
});

probar("Recupera un usuario válido", () => {
    localStorage.setItem("laFortunaUsuario", JSON.stringify({ nombre: "Prueba" }));
    assert.strictEqual(obtenerUsuarioActivo().nombre, "Prueba");
});

probar("Controla un usuario con JSON inválido", () => {
    localStorage.setItem("laFortunaUsuario", "{incorrecto");
    assert.strictEqual(obtenerUsuarioActivo(), null);
    assert.strictEqual(localStorage.getItem("laFortunaUsuario"), null);
});

probar("Cierra sesión y redirige al login", () => {
    localStorage.setItem("laFortunaUsuario", JSON.stringify({ nombre: "Prueba" }));
    cerrarSesion();
    assert.strictEqual(localStorage.getItem("laFortunaUsuario"), null);
    assert.strictEqual(window.location.href, "login.html");
});

console.log("\n================================");
console.log("RESULTADO:", aprobadas, "aprobadas y", fallidas, "fallidas.");
console.log("================================");

if (fallidas > 0) process.exitCode = 1;
