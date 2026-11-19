# Portal de Gestión de Incidencias y Soporte Operativo
## La Fortuna S.A.

### 1. Descripción del proyecto

El Portal de Gestión de Incidencias y Soporte Operativo es una aplicación web desarrollada como prototipo académico para representar un sistema interno de atención, registro, consulta y seguimiento de incidentes tecnológicos y operativos de una organización.

La solución permite centralizar las solicitudes de soporte, facilitar su clasificación y visualizar información relacionada con su estado, prioridad, categoría y sede.

### 2. Objetivo general

Diseñar e implementar una aplicación web que permita gestionar incidencias de soporte mediante una interfaz intuitiva, organizada y adaptable a diferentes dispositivos.

### 3. Funcionalidades

- Inicio de sesión de demostración.
- Panel principal con indicadores generales.
- Registro de nuevas incidencias.
- Consulta y búsqueda de solicitudes.
- Filtros por estado, prioridad y sede.
- Visualización del detalle de cada incidencia.
- Actualización del estado y responsable.
- Reportes estadísticos y gráficos dinámicos.
- Centro de ayuda con preguntas frecuentes.
- Almacenamiento de registros en el navegador.

### 4. Tecnologías utilizadas

- HTML5: estructura de las páginas.
- CSS3: estilos y diseño visual.
- JavaScript: lógica e interactividad.
- Bootstrap 5: componentes y adaptación responsive.
- Chart.js: visualización de estadísticas.
- LocalStorage: almacenamiento local de información.
- Google Fonts - Inter: tipografía de la interfaz.
- Visual Studio Code: entorno de desarrollo.
- Live Server: servidor local para pruebas.

### 5. Estructura del proyecto

```text
la-fortuna-soporte/
│
├── index.html
├── README.md
│
├── assets/
│   ├── css/
│   │   └── styles.css
│   │
│   ├── img/
│   │
│   └── js/
│       ├── app.js
│       └── data.js
│
└── pages/
    ├── login.html
    ├── dashboard.html
    ├── incidencias.html
    ├── nueva-incidencia.html
    ├── detalle-incidencia.html
    ├── reportes.html
    └── ayuda.html
```

### 6. Instalación y ejecución

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Instalar la extensión Live Server.
4. Abrir el archivo `index.html`.
5. Seleccionar la opción Open with Live Server.
6. El navegador abrirá la aplicación.

No se requiere instalar un servidor backend ni configurar una base de datos para ejecutar este prototipo.

### 7. Almacenamiento de información

El prototipo utiliza LocalStorage del navegador para conservar los registros de incidencias y los datos de la sesión de demostración.

La información almacenada es local al navegador y al dispositivo donde se ejecuta la aplicación. No existe sincronización entre usuarios ni almacenamiento centralizado.

### 8. Consideraciones de seguridad y alcance

Esta implementación tiene fines académicos y demostrativos.

El inicio de sesión no constituye un mecanismo de autenticación real. No se implementan roles con autorización en servidor, cifrado de datos, auditoría centralizada ni controles de acceso respaldados por un backend.

No se deben registrar contraseñas, datos bancarios, credenciales reales ni información confidencial.

Para un despliegue empresarial sería necesario implementar un backend, una base de datos, autenticación segura, autorización por roles, validaciones del lado del servidor y políticas de protección de datos.

### 9. Pruebas funcionales

Se realizaron pruebas manuales de los siguientes módulos:

- Acceso al sistema.
- Navegación entre páginas.
- Registro de incidencias.
- Consulta y filtrado de registros.
- Visualización del detalle.
- Actualización de estados y responsables.
- Consulta de reportes.
- Funcionamiento del centro de ayuda.

Los registros utilizados en las pruebas son datos de demostración y no representan información operativa real de La Fortuna S.A.

### 10. Publicación

El proyecto puede desplegarse en un servicio de alojamiento para sitios estáticos, como GitHub Pages o Netlify.

Al utilizar LocalStorage, los datos de demostración permanecerán en el navegador del usuario y no se compartirán automáticamente con otros dispositivos.

### 11. Autoría

Proyecto académico desarrollado para la Universidad Iberoamericana.

Autor: Yoel Santiago Pantoja Estrada.

Año: 2026.
