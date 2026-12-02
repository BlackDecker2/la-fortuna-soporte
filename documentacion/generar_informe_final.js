
const fs = require("fs");
const path = require("path");

const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  ImageRun,
  AlignmentType,
  HeadingLevel
} = require("docx");

// ======================================================
// CONFIGURACIÓN GENERAL
// ======================================================

const CARPETA_DOCUMENTACION = __dirname;
const CARPETA_EVIDENCIAS = path.join(
  CARPETA_DOCUMENTACION,
  "evidencias"
);

const ARCHIVO_SALIDA = path.join(
  CARPETA_DOCUMENTACION,
  "Informe_Final_La_Fortuna.docx"
);

const ESTUDIANTE = "Yoel Santiago Pantoja Estrada";
const UNIVERSIDAD = "Universidad Iberoamericana";
const PROGRAMA = "Ingeniería de Software";
const ASIGNATURA = "Electiva I - Diseño de aplicaciones web I";
const DOCENTE = "Diana Toquica";
const ANIO = "2026";

const REPOSITORIO =
  "https://github.com/BlackDecker2/la-fortuna-soporte";

const PUBLICACION =
  "https://blackdecker2.github.io/la-fortuna-soporte/";

// Reemplazar por el enlace real cuando el video esté publicado.
const ENLACE_VIDEO = "PENDIENTE DE AGREGAR EL ENLACE DEL VIDEO";

// ======================================================
// CONFIGURACIÓN DE FORMATO
// ======================================================

const FUENTE = "Arial";

function texto(contenido, opciones = {}) {
  return new Paragraph({
    alignment: opciones.alignment || AlignmentType.JUSTIFIED,
    spacing: {
      before: opciones.before ?? 0,
      after: opciones.after ?? 160,
      line: 360
    },
    indent: opciones.indent
      ? { firstLine: 720 }
      : undefined,
    children: [
      new TextRun({
        text: contenido,
        font: FUENTE,
        size: opciones.size || 22,
        bold: opciones.bold || false,
        italics: opciones.italics || false,
        color: opciones.color || "000000"
      })
    ]
  });
}

function tituloPortada(contenido, opciones = {}) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: {
      before: opciones.before ?? 200,
      after: opciones.after ?? 200
    },
    children: [
      new TextRun({
        text: contenido,
        font: FUENTE,
        size: opciones.size || 28,
        bold: opciones.bold ?? true,
        color: opciones.color || "000000"
      })
    ]
  });
}

function encabezado(contenido, nivel = 1) {
  const heading =
    nivel === 1
      ? HeadingLevel.HEADING_1
      : HeadingLevel.HEADING_2;

  return new Paragraph({
    heading,
    spacing: {
      before: nivel === 1 ? 300 : 200,
      after: 120
    },
    children: [
      new TextRun({
        text: contenido,
        font: FUENTE,
        size: nivel === 1 ? 26 : 23,
        bold: true,
        color: "1F4E79"
      })
    ]
  });
}

function elementoLista(contenido) {
  return new Paragraph({
    bullet: {
      level: 0
    },
    spacing: {
      after: 100,
      line: 320
    },
    children: [
      new TextRun({
        text: contenido,
        font: FUENTE,
        size: 22
      })
    ]
  });
}

function subtituloFigura(contenido) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: {
      before: 100,
      after: 100
    },
    children: [
      new TextRun({
        text: contenido,
        font: FUENTE,
        size: 20,
        bold: true
      })
    ]
  });
}

// ======================================================
// EVIDENCIAS DEL PROYECTO
// ======================================================

const EVIDENCIAS = [
  {
    numero: 1,
    titulo: "Inicio de sesión",
    descripcion:
      "Interfaz inicial del prototipo, destinada a representar el acceso de los usuarios al portal de soporte.",
    archivo: "01-login.png"
  },
  {
    numero: 2,
    titulo: "Panel principal",
    descripcion:
      "Vista general del dashboard, donde se presentan indicadores y elementos de consulta de la información.",
    archivo: "02-dashboard.png"
  },
  {
    numero: 3,
    titulo: "Listado de incidencias",
    descripcion:
      "Módulo destinado a consultar las incidencias registradas y revisar su información principal.",
    archivo: "03-incidencias.png"
  },
  {
    numero: 4,
    titulo: "Registro de una nueva incidencia",
    descripcion:
      "Formulario diseñado para representar el proceso de creación de una solicitud de soporte.",
    archivo: "04-nueva-incidencia.png"
  },
  {
    numero: 5,
    titulo: "Detalle de la incidencia",
    descripcion:
      "Vista que permite consultar la información particular de una incidencia seleccionada.",
    archivo: "05-detalle-incidencia.png"
  },
  {
    numero: 6,
    titulo: "Módulo de reportes",
    descripcion:
      "Interfaz de consulta de reportes e indicadores para apoyar el seguimiento de las incidencias.",
    archivo: "06-reportes.png"
  },
  {
    numero: 7,
    titulo: "Centro de ayuda",
    descripcion:
      "Sección que reúne información de orientación para facilitar el uso del portal.",
    archivo: "07-ayuda.png"
  },
  {
    numero: 8,
    titulo: "Repositorio del proyecto en GitHub",
    descripcion:
      "Evidencia de la publicación y organización del código fuente del proyecto.",
    archivo: "08-github.png"
  },
  {
    numero: 9,
    titulo: "Publicación mediante GitHub Pages",
    descripcion:
      "Evidencia de la configuración y publicación del prototipo web como sitio accesible.",
    archivo: "09-pages.png"
  },
  {
    numero: 10,
    titulo: "Flujo de trabajo con GitHub Actions",
    descripcion:
      "Evidencia del flujo de automatización utilizado para apoyar el proceso de publicación.",
    archivo: "10-actions.png"
  }
];

function agregarEvidencia(evidencia) {
  const rutaImagen = path.join(
    CARPETA_EVIDENCIAS,
    evidencia.archivo
  );

  const resultado = [];

  resultado.push(
    encabezado(
      `Evidencia ${evidencia.numero}. ${evidencia.titulo}`,
      2
    )
  );

  if (!fs.existsSync(rutaImagen)) {
    console.warn(
      `ADVERTENCIA: No se encontró ${evidencia.archivo}`
    );

    resultado.push(
      texto(
        `[Imagen pendiente: ${evidencia.archivo}]`,
        {
          italics: true,
          color: "CC0000"
        }
      )
    );

    return resultado;
  }

  const imagen = fs.readFileSync(rutaImagen);

  resultado.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: {
        before: 100,
        after: 100
      },
      children: [
        new ImageRun({
          data: imagen,
          type: "png",
          transformation: {
            width: 450,
            height: 253
          }
        })
      ]
    })
  );

  resultado.push(
    texto(evidencia.descripcion, {
      italics: true,
      size: 20
    })
  );

  return resultado;
}

// ======================================================
// CONTENIDO DEL INFORME
// ======================================================

const contenido = [];

// ------------------------------------------------------
// PORTADA
// ------------------------------------------------------

contenido.push(
  tituloPortada(UNIVERSIDAD, {
    size: 28,
    before: 500
  })
);

contenido.push(
  tituloPortada(PROGRAMA, {
    size: 24
  })
);

contenido.push(
  tituloPortada(
    "INFORME DEL PROYECTO DE APLICACIÓN WEB",
    {
      size: 30,
      before: 700,
      after: 300
    }
  )
);

contenido.push(
  tituloPortada(
    "Portal de Gestión de Incidencias y Soporte Operativo",
    {
      size: 26,
      bold: false
    }
  )
);

contenido.push(
  tituloPortada(
    "Caso de estudio: La Fortuna S.A.",
    {
      size: 24,
      before: 300
    }
  )
);

contenido.push(
  tituloPortada(ESTUDIANTE, {
    size: 23,
    before: 700
  })
);

contenido.push(
  tituloPortada(`Docente: ${DOCENTE}`, {
    size: 22,
    bold: false
  })
);

contenido.push(
  tituloPortada(ASIGNATURA, {
    size: 22,
    before: 300
  })
);

contenido.push(
  tituloPortada(ANIO, {
    size: 22,
    before: 500
  })
);

// ------------------------------------------------------
// TABLA DE CONTENIDO
// ------------------------------------------------------

contenido.push(encabezado("Tabla de contenido"));

const capitulos = [
  "1. Introducción",
  "2. Planteamiento del problema",
  "3. Justificación",
  "4. Objetivos",
  "5. Contexto del proyecto",
  "6. Análisis de requisitos",
  "7. Alcance y limitaciones",
  "8. Diseño y arquitectura de la solución",
  "9. Tecnologías utilizadas",
  "10. Descripción de los módulos",
  "11. Implementación del prototipo",
  "12. Pruebas y validación",
  "13. Despliegue y control de versiones",
  "14. Evidencias del proyecto",
  "15. Seguridad y consideraciones éticas",
  "16. Trabajo futuro",
  "17. Conclusiones",
  "18. Referencias"
];

capitulos.forEach(item => {
  contenido.push(texto(item, { alignment: AlignmentType.LEFT }));
});

// ------------------------------------------------------
// 1. INTRODUCCIÓN
// ------------------------------------------------------

contenido.push(encabezado("1. Introducción"));

contenido.push(
  texto(
    "Las aplicaciones web se han convertido en herramientas importantes para organizar procesos, centralizar información y facilitar la comunicación entre las diferentes áreas de una organización. En los entornos empresariales, la atención de solicitudes e incidencias relacionadas con los sistemas informáticos requiere mecanismos que permitan registrar los casos, consultar su estado y mantener información organizada para apoyar su seguimiento."
  , { indent: true })
);

contenido.push(
  texto(
    "El presente proyecto propone el diseño y desarrollo de un prototipo web denominado Portal de Gestión de Incidencias y Soporte Operativo, tomando como referencia un escenario académico basado en las necesidades de soporte tecnológico de La Fortuna S.A. La propuesta busca representar una solución que facilite la consulta y organización de las solicitudes de soporte, así como la visualización de información relacionada con su atención."
  , { indent: true })
);

contenido.push(
  texto(
    "El desarrollo se aborda desde una perspectiva de diseño de aplicaciones web. Por esta razón, el resultado corresponde a un prototipo frontend que permite explorar diferentes módulos y flujos de interacción. La información utilizada para las demostraciones es ficticia y no representa datos corporativos reales."
  , { indent: true })
);

contenido.push(
  texto(
    "El informe presenta el problema identificado, los objetivos, los requisitos, las decisiones de diseño, las tecnologías utilizadas, la descripción de los módulos, las evidencias del desarrollo y las posibilidades de evolución del prototipo hacia una solución empresarial completa."
  , { indent: true })
);

// ------------------------------------------------------
// 2. PLANTEAMIENTO DEL PROBLEMA
// ------------------------------------------------------

contenido.push(encabezado("2. Planteamiento del problema"));

contenido.push(
  texto(
    "En una organización que depende de herramientas tecnológicas para desarrollar sus actividades, los incidentes informáticos pueden afectar la continuidad de los procesos operativos. Entre las situaciones que pueden presentarse se encuentran fallas en equipos, inconvenientes con aplicaciones, dificultades de acceso, problemas en los puntos de venta y solicitudes de asistencia técnica."
  , { indent: true })
);

contenido.push(
  texto(
    "Cuando las solicitudes se reciben mediante diferentes canales y no existe un mecanismo centralizado para organizarlas, puede resultar más difícil consultar antecedentes, conocer el estado de cada caso, identificar prioridades y generar reportes de seguimiento."
  , { indent: true })
);

contenido.push(
  texto(
    "A partir de este escenario se plantea la siguiente pregunta orientadora: ¿cómo puede una aplicación web contribuir a organizar el registro, consulta y seguimiento de las incidencias de soporte tecnológico dentro de un entorno empresarial?"
  , { indent: true })
);

contenido.push(
  texto(
    "La propuesta consiste en desarrollar un prototipo que represente los principales procesos de un portal de soporte, mediante una interfaz organizada por módulos y orientada a facilitar la interacción de sus usuarios."
  , { indent: true })
);

// ------------------------------------------------------
// 3. JUSTIFICACIÓN
// ------------------------------------------------------

contenido.push(encabezado("3. Justificación"));

contenido.push(
  texto(
    "El proyecto se justifica por la necesidad de comprender cómo el desarrollo de aplicaciones web puede apoyar la organización de procesos de soporte tecnológico. Un portal de incidencias permite representar un flujo de trabajo en el que las solicitudes pueden registrarse, consultarse y analizarse desde una interfaz común."
  , { indent: true })
);

contenido.push(
  texto(
    "Desde el punto de vista académico, el desarrollo permite aplicar conocimientos relacionados con estructura de páginas web, diseño de interfaces, programación del lado del cliente, manejo de información, visualización de datos y publicación de proyectos."
  , { indent: true })
);

contenido.push(
  texto(
    "Desde la perspectiva organizacional, una solución de esta naturaleza podría facilitar la trazabilidad de las solicitudes y proporcionar información útil para la toma de decisiones. Sin embargo, para lograrlo en un entorno real sería necesario implementar servicios de servidor, almacenamiento persistente, controles de acceso y mecanismos de seguridad."
  , { indent: true })
);

// ------------------------------------------------------
// 4. OBJETIVOS
// ------------------------------------------------------

contenido.push(encabezado("4. Objetivos"));

contenido.push(encabezado("4.1. Objetivo general", 2));

contenido.push(
  texto(
    "Diseñar y desarrollar un prototipo de aplicación web para representar la gestión de incidencias y solicitudes de soporte operativo en un escenario empresarial basado en La Fortuna S.A., aplicando principios de organización, usabilidad y estructuración de interfaces web."
  , { indent: true })
);

contenido.push(encabezado("4.2. Objetivos específicos", 2));

[
  "Identificar las necesidades generales de información y seguimiento asociadas a un proceso de soporte tecnológico.",
  "Definir los módulos principales que conforman el portal de gestión de incidencias.",
  "Diseñar interfaces que faciliten el registro, consulta y visualización de solicitudes.",
  "Implementar la estructura frontend utilizando tecnologías web.",
  "Incorporar información de demostración para representar el comportamiento de los módulos.",
  "Publicar el prototipo mediante GitHub Pages y organizar el código fuente en un repositorio.",
  "Documentar el proceso de desarrollo mediante evidencias visuales."
].forEach(elemento => contenido.push(elementoLista(elemento)));

// ------------------------------------------------------
// 5. CONTEXTO
// ------------------------------------------------------

contenido.push(encabezado("5. Contexto del proyecto"));

contenido.push(
  texto(
    "La propuesta toma como referencia un escenario de soporte tecnológico en una empresa comercial. En este tipo de contexto pueden existir solicitudes relacionadas con equipos informáticos, aplicaciones internas, puntos de venta, accesos de usuarios y servicios tecnológicos."
  , { indent: true })
);

contenido.push(
  texto(
    "El portal se plantea como una herramienta de apoyo para representar la organización de estas solicitudes. Su propósito académico es mostrar cómo una interfaz web puede estructurar información relevante y ofrecer diferentes vistas para consultar los casos."
  , { indent: true })
);

contenido.push(
  texto(
    "Es importante aclarar que este trabajo no constituye un sistema oficial de La Fortuna S.A., no se conecta con sus servidores y no utiliza información interna de la compañía. Los datos, usuarios, incidencias y registros presentados en el prototipo son de carácter demostrativo."
  , { indent: true })
);

// ------------------------------------------------------
// 6. REQUISITOS
// ------------------------------------------------------

contenido.push(encabezado("6. Análisis de requisitos"));

contenido.push(
  texto(
    "Los requisitos se establecieron a partir del alcance académico del prototipo. Se dividen en requisitos funcionales, que describen las capacidades que representa la interfaz, y requisitos no funcionales, relacionados con sus características de diseño y uso."
  , { indent: true })
);

contenido.push(encabezado("6.1. Requisitos funcionales", 2));

[
  "RF-01. Presentar una interfaz inicial de acceso al portal.",
  "RF-02. Mostrar un panel principal con indicadores de demostración.",
  "RF-03. Permitir consultar un listado de incidencias.",
  "RF-04. Presentar un formulario para representar el registro de una incidencia.",
  "RF-05. Mostrar información detallada de una incidencia seleccionada.",
  "RF-06. Presentar una sección de reportes con información visual.",
  "RF-07. Incorporar una sección de ayuda para orientar al usuario.",
  "RF-08. Mantener información de demostración en el almacenamiento local del navegador cuando corresponda."
].forEach(elemento => contenido.push(elementoLista(elemento)));

contenido.push(encabezado("6.2. Requisitos no funcionales", 2));

[
  "RNF-01. La interfaz debe presentar una organización visual clara y consistente.",
  "RNF-02. El prototipo debe poder consultarse desde un navegador web moderno.",
  "RNF-03. La distribución debe facilitar la lectura y navegación entre módulos.",
  "RNF-04. El código debe organizarse en archivos y carpetas que faciliten su mantenimiento.",
  "RNF-05. La solución debe utilizar tecnologías web compatibles con el entorno de publicación seleccionado.",
  "RNF-06. La documentación debe identificar claramente las limitaciones del prototipo."
].forEach(elemento => contenido.push(elementoLista(elemento)));

contenido.push(encabezado("6.3. Usuarios considerados", 2));

contenido.push(
  texto(
    "Para el diseño conceptual se consideran usuarios con diferentes necesidades: personal que registra solicitudes, personal de soporte que consulta y hace seguimiento a los casos, y usuarios responsables de revisar información consolidada. Estos perfiles son roles propuestos para el escenario académico y no corresponden necesariamente a cargos oficiales de la organización."
  , { indent: true })
);

// ------------------------------------------------------
// 7. ALCANCE Y LIMITACIONES
// ------------------------------------------------------

contenido.push(encabezado("7. Alcance y limitaciones"));

contenido.push(encabezado("7.1. Alcance", 2));

[
  "Diseño de una interfaz web con navegación entre módulos.",
  "Representación visual de un proceso de gestión de incidencias.",
  "Presentación de datos ficticios para demostración.",
  "Uso de almacenamiento local del navegador para determinados datos del prototipo.",
  "Visualización de indicadores y reportes de demostración.",
  "Organización del código fuente y publicación del frontend."
].forEach(elemento => contenido.push(elementoLista(elemento)));

contenido.push(encabezado("7.2. Limitaciones", 2));

[
  "El proyecto no cuenta con un backend empresarial.",
  "No existe una base de datos centralizada.",
  "El almacenamiento local no reemplaza una base de datos y depende del navegador utilizado.",
  "La interfaz de acceso no equivale a un sistema de autenticación seguro.",
  "No se implementan permisos reales ni control de acceso por roles en un servidor.",
  "No existe integración con los sistemas, servicios o servidores de La Fortuna S.A.",
  "Los registros utilizados son datos de demostración y no información corporativa."
].forEach(elemento => contenido.push(elementoLista(elemento)));

contenido.push(
  texto(
    "Estas limitaciones son importantes para interpretar correctamente el resultado. El proyecto demuestra una propuesta de interfaz y navegación, pero no debe considerarse un sistema empresarial listo para operar con información real."
  , { indent: true })
);

// ------------------------------------------------------
// 8. DISEÑO Y ARQUITECTURA
// ------------------------------------------------------

contenido.push(encabezado("8. Diseño y arquitectura de la solución"));

contenido.push(
  texto(
    "La solución se estructura como una aplicación web frontend. El navegador interpreta los documentos HTML, aplica los estilos CSS y ejecuta la lógica JavaScript necesaria para la interacción de los módulos."
  , { indent: true })
);

contenido.push(
  texto(
    "La organización del proyecto separa las páginas, los estilos, los recursos gráficos y los archivos JavaScript. Esta distribución facilita localizar los componentes y realizar ajustes sin concentrar toda la implementación en un único archivo."
  , { indent: true })
);

contenido.push(encabezado("8.1. Estructura del proyecto", 2));

const estructura = [
  "la-fortuna-soporte/",
  "├── index.html",
  "├── README.md",
  "├── assets/",
  "│   ├── css/",
  "│   │   └── styles.css",
  "│   ├── img/",
  "│   └── js/",
  "│       ├── app.js",
  "│       └── data.js",
  "├── pages/",
  "│   ├── ayuda.html",
  "│   ├── dashboard.html",
  "│   ├── detalle-incidencia.html",
  "│   ├── incidencias.html",
  "│   ├── login.html",
  "│   ├── nueva-incidencia.html",
  "│   └── reportes.html",
  "└── documentacion/",
  "    ├── evidencias/",
  "    └── generar_informe_final.js"
];

estructura.forEach(linea => {
  contenido.push(
    texto(linea, {
      alignment: AlignmentType.LEFT,
      size: 19,
      after: 40
    })
  );
});

contenido.push(encabezado("8.2. Organización por capas", 2));

contenido.push(
  texto(
    "Aunque el prototipo no implementa una arquitectura cliente-servidor completa, es posible identificar una separación lógica de responsabilidades:"
  )
);

[
  "Presentación: páginas HTML que contienen la estructura de cada módulo.",
  "Estilos: hojas CSS que definen la apariencia, distribución y adaptación visual.",
  "Interacción: archivos JavaScript que gestionan eventos y comportamientos de la interfaz.",
  "Datos de demostración: información utilizada para representar las incidencias y los indicadores.",
  "Persistencia local: mecanismos del navegador, como LocalStorage, utilizados para conservar determinados datos de prueba."
].forEach(elemento => contenido.push(elementoLista(elemento)));

contenido.push(encabezado("8.3. Flujo general de interacción", 2));

contenido.push(
  texto(
    "El flujo conceptual inicia cuando el usuario accede al portal. Desde la interfaz principal puede navegar hacia los módulos disponibles, consultar información, revisar incidencias y acceder a los formularios de demostración. Las acciones que dependen del almacenamiento local se ejecutan en el navegador, sin comunicación con un servidor empresarial."
  , { indent: true })
);

// ------------------------------------------------------
// 9. TECNOLOGÍAS
// ------------------------------------------------------

contenido.push(encabezado("9. Tecnologías utilizadas"));

contenido.push(
  texto(
    "Para construir el prototipo se emplearon tecnologías de desarrollo web orientadas a la presentación y la interacción desde el navegador."
  , { indent: true })
);

contenido.push(encabezado("9.1. HTML5", 2));

contenido.push(
  texto(
    "HTML permite estructurar el contenido de las páginas, definir formularios, secciones, encabezados, tablas y elementos de navegación."
  , { indent: true })
);

contenido.push(encabezado("9.2. CSS3", 2));

contenido.push(
  texto(
    "CSS se utiliza para definir la presentación visual, los colores, las dimensiones, los espacios, la tipografía y la distribución de los componentes de la interfaz."
  , { indent: true })
);

contenido.push(encabezado("9.3. JavaScript", 2));

contenido.push(
  texto(
    "JavaScript proporciona la lógica de interacción del prototipo. Permite gestionar eventos, actualizar elementos de la interfaz y trabajar con información de demostración."
  , { indent: true })
);

contenido.push(encabezado("9.4. Bootstrap 5", 2));

contenido.push(
  texto(
    "Bootstrap se utiliza como apoyo para construir interfaces con componentes y clases de diseño reutilizables. Su sistema de cuadrícula facilita organizar el contenido en diferentes tamaños de pantalla."
  , { indent: true })
);

contenido.push(encabezado("9.5. Chart.js", 2));

contenido.push(
  texto(
    "Chart.js permite representar información mediante gráficos. En el proyecto se utiliza para mostrar indicadores visuales asociados a los datos de demostración."
  , { indent: true })
);

contenido.push(encabezado("9.6. LocalStorage", 2));

contenido.push(
  texto(
    "LocalStorage es una funcionalidad del navegador que permite almacenar información en el equipo del usuario. En este prototipo se utiliza para conservar determinados datos de prueba. No ofrece las características de una base de datos centralizada ni debe utilizarse como mecanismo de seguridad."
  , { indent: true })
);

contenido.push(encabezado("9.7. Git y GitHub", 2));

contenido.push(
  texto(
    "Git permite llevar un control de versiones del código fuente. GitHub proporciona un espacio remoto para alojar el repositorio, consultar los archivos y gestionar el proyecto."
  , { indent: true })
);

contenido.push(encabezado("9.8. GitHub Pages y GitHub Actions", 2));

contenido.push(
  texto(
    "GitHub Pages permite publicar sitios web estáticos desde un repositorio. GitHub Actions permite automatizar tareas mediante flujos de trabajo. En el proyecto estas herramientas apoyan la publicación y organización del prototipo."
  , { indent: true })
);

// ------------------------------------------------------
// 10. MÓDULOS
// ------------------------------------------------------

contenido.push(encabezado("10. Descripción de los módulos"));

contenido.push(encabezado("10.1. Inicio de sesión", 2));

contenido.push(
  texto(
    "El módulo de inicio de sesión representa la entrada al portal y establece una primera interacción con el usuario. Su diseño busca presentar una interfaz clara y coherente con el propósito de la aplicación. En el prototipo esta pantalla no debe interpretarse como un mecanismo de autenticación empresarial, dado que no existe validación segura de credenciales contra un servidor."
  , { indent: true })
);

contenido.push(encabezado("10.2. Dashboard", 2));

contenido.push(
  texto(
    "El dashboard concentra información general y presenta indicadores visuales que permiten obtener una visión rápida de los registros de demostración. Este módulo funciona como punto de entrada a las diferentes secciones del sistema."
  , { indent: true })
);

contenido.push(encabezado("10.3. Gestión de incidencias", 2));

contenido.push(
  texto(
    "El módulo de incidencias presenta un listado de registros que representa la información que podría manejar un equipo de soporte. La organización visual facilita identificar los datos principales de cada caso y acceder a su detalle."
  , { indent: true })
);

contenido.push(encabezado("10.4. Nueva incidencia", 2));

contenido.push(
  texto(
    "El formulario de nueva incidencia representa el proceso mediante el cual un usuario describe un inconveniente y proporciona información para su registro. Los campos de este formulario permiten ilustrar la información que sería necesaria en un sistema de gestión real."
  , { indent: true })
);

contenido.push(encabezado("10.5. Detalle de incidencia", 2));

contenido.push(
  texto(
    "Esta sección permite visualizar la información asociada a una incidencia particular. En una futura implementación podría incluir historial de cambios, responsable asignado, comentarios, evidencias y trazabilidad de la atención."
  , { indent: true })
);

contenido.push(encabezado("10.6. Reportes", 2));

contenido.push(
  texto(
    "El módulo de reportes presenta una representación visual de información consolidada. Los gráficos e indicadores permiten ilustrar cómo una herramienta de soporte podría facilitar el análisis de los registros y apoyar la toma de decisiones."
  , { indent: true })
);

contenido.push(encabezado("10.7. Ayuda", 2));

contenido.push(
  texto(
    "La sección de ayuda ofrece información de orientación para el usuario. Su inclusión busca mejorar la comprensión de los módulos y facilitar la navegación dentro del prototipo."
  , { indent: true })
);

// ------------------------------------------------------
// 11. IMPLEMENTACIÓN
// ------------------------------------------------------

contenido.push(encabezado("11. Implementación del prototipo"));

contenido.push(
  texto(
    "La implementación se realizó mediante una estructura de páginas HTML, recursos CSS y archivos JavaScript. Esta organización permite mantener separadas la presentación, los estilos y parte de la lógica de interacción."
  , { indent: true })
);

contenido.push(
  texto(
    "El uso de datos de demostración permite recorrer los módulos sin depender de un servicio externo. Para conservar determinados registros durante el uso del prototipo se utiliza LocalStorage del navegador, según las funcionalidades implementadas."
  , { indent: true })
);

contenido.push(
  texto(
    "La interfaz se complementa con Bootstrap para la distribución de componentes y con Chart.js para la representación gráfica de indicadores. La combinación de estas tecnologías permite construir una demostración funcional del frontend."
  , { indent: true })
);

contenido.push(
  texto(
    "El desarrollo se organizó en módulos para facilitar la revisión y el mantenimiento del código. Esta separación también permite identificar con mayor claridad qué componentes tendrían que conectarse posteriormente con una API y una base de datos."
  , { indent: true })
);

// ------------------------------------------------------
// 12. PRUEBAS Y VALIDACIÓN
// ------------------------------------------------------

contenido.push(encabezado("12. Pruebas y validación"));

contenido.push(
  texto(
    "La validación del prototipo debe centrarse en comprobar que las páginas se carguen correctamente, que la navegación entre módulos funcione y que los elementos de interacción presenten el comportamiento esperado."
  , { indent: true })
);

contenido.push(encabezado("12.1. Casos de prueba propuestos", 2));

const pruebas = [
  "CP-01. Abrir la página principal y verificar que se visualice correctamente.",
  "CP-02. Acceder a la pantalla de inicio de sesión.",
  "CP-03. Navegar hacia el dashboard.",
  "CP-04. Consultar el listado de incidencias.",
  "CP-05. Abrir el formulario de nueva incidencia.",
  "CP-06. Consultar el detalle de una incidencia.",
  "CP-07. Abrir el módulo de reportes y revisar la presentación de los gráficos.",
  "CP-08. Acceder a la sección de ayuda.",
  "CP-09. Comprobar el comportamiento de los datos almacenados localmente, cuando aplique.",
  "CP-10. Abrir la dirección publicada y comprobar la disponibilidad de las páginas."
];

pruebas.forEach(elemento => contenido.push(elementoLista(elemento)));

contenido.push(
  texto(
    "Los casos anteriores constituyen una guía de validación. Su inclusión en este documento no significa que todos hayan sido ejecutados satisfactoriamente. Los resultados deben contrastarse con las pruebas realizadas y con las evidencias disponibles."
  , { indent: true })
);

contenido.push(encabezado("12.2. Criterios de validación", 2));

[
  "Carga correcta de los archivos y recursos del proyecto.",
  "Navegación coherente entre las páginas.",
  "Presentación adecuada de formularios y componentes.",
  "Visualización de los datos de demostración.",
  "Funcionamiento de los gráficos implementados.",
  "Accesibilidad del sitio publicado."
].forEach(elemento => contenido.push(elementoLista(elemento)));

// ------------------------------------------------------
// 13. DESPLIEGUE Y CONTROL DE VERSIONES
// ------------------------------------------------------

contenido.push(encabezado("13. Despliegue y control de versiones"));

contenido.push(
  texto(
    "El código fuente del proyecto se encuentra organizado en un repositorio de GitHub. Este repositorio permite conservar los archivos del prototipo y realizar seguimiento a los cambios efectuados durante el desarrollo."
  , { indent: true })
);

contenido.push(
  texto(
    "La publicación del frontend se realiza mediante GitHub Pages, servicio apropiado para alojar sitios web estáticos. De esta manera, el prototipo puede consultarse desde un navegador mediante una dirección pública."
  , { indent: true })
);

contenido.push(
  texto(
    "GitHub Actions complementa este proceso mediante flujos de automatización. La evidencia correspondiente permite documentar la configuración y ejecución del flujo de trabajo utilizado en el proyecto."
  , { indent: true })
);

contenido.push(encabezado("13.1. Enlaces del proyecto", 2));

contenido.push(
  texto(`Repositorio: ${REPOSITORIO}`, {
    alignment: AlignmentType.LEFT
  })
);

contenido.push(
  texto(`Prototipo publicado: ${PUBLICACION}`, {
    alignment: AlignmentType.LEFT
  })
);

contenido.push(
  texto(`Video de presentación: ${ENLACE_VIDEO}`, {
    alignment: AlignmentType.LEFT
  })
);

// ------------------------------------------------------
// 14. EVIDENCIAS
// ------------------------------------------------------

contenido.push(encabezado("14. Evidencias del proyecto"));

contenido.push(
  texto(
    "En esta sección se presentan las evidencias visuales del desarrollo. Las capturas permiten documentar las interfaces principales, la organización del repositorio y los elementos relacionados con la publicación del prototipo."
  , { indent: true })
);

EVIDENCIAS.forEach(evidencia => {
  contenido.push(...agregarEvidencia(evidencia));
});

// ------------------------------------------------------
// 15. SEGURIDAD Y ÉTICA
// ------------------------------------------------------

contenido.push(encabezado("15. Seguridad y consideraciones éticas"));

contenido.push(
  texto(
    "El desarrollo de una aplicación de soporte implica considerar la confidencialidad de la información, la integridad de los registros y el control de acceso de los usuarios. Aunque el prototipo tiene un alcance académico y utiliza datos ficticios, estas consideraciones deben tenerse en cuenta al proyectar una solución real."
  , { indent: true })
);

contenido.push(
  texto(
    "Una implementación empresarial debería incorporar autenticación segura, autorización basada en roles, validación de datos en el servidor, protección de las comunicaciones, registro de auditoría y políticas de respaldo."
  , { indent: true })
);

contenido.push(
  texto(
    "También sería necesario establecer reglas para el tratamiento de datos personales y de información empresarial. En Colombia, la Ley 1581 de 2012 constituye una referencia normativa importante en materia de protección de datos personales."
  , { indent: true })
);

contenido.push(
  texto(
    "Por esta razón, el prototipo evita utilizar información real de empleados, clientes, credenciales o sistemas internos. Los datos de demostración se emplean únicamente para explicar la propuesta académica."
  , { indent: true })
);

// ------------------------------------------------------
// 16. TRABAJO FUTURO
// ------------------------------------------------------

contenido.push(encabezado("16. Trabajo futuro"));

contenido.push(
  texto(
    "El prototipo puede evolucionar hacia una aplicación web completa mediante la incorporación progresiva de componentes de servidor y persistencia de información."
  , { indent: true })
);

[
  "Desarrollar una API REST para gestionar las operaciones del portal.",
  "Implementar una base de datos relacional para almacenar usuarios e incidencias.",
  "Incorporar autenticación y autorización seguras.",
  "Definir roles y permisos para los diferentes perfiles de usuario.",
  "Agregar historial de seguimiento y trazabilidad de cada incidencia.",
  "Implementar notificaciones y asignación de responsables.",
  "Desarrollar reportes conectados a información persistente.",
  "Incorporar pruebas automatizadas y controles de calidad.",
  "Implementar mecanismos de respaldo, auditoría y monitoreo."
].forEach(elemento => contenido.push(elementoLista(elemento)));

contenido.push(
  texto(
    "Estas mejoras permitirían transformar la demostración frontend en una solución con capacidades de operación centralizada. Su implementación requeriría un análisis adicional de seguridad, infraestructura, disponibilidad y necesidades reales de la organización."
  , { indent: true })
);

// ------------------------------------------------------
// 17. CONCLUSIONES
// ------------------------------------------------------

contenido.push(encabezado("17. Conclusiones"));

contenido.push(
  texto(
    "El desarrollo del Portal de Gestión de Incidencias y Soporte Operativo permitió representar, mediante un prototipo web, una alternativa para organizar la información relacionada con las solicitudes de soporte tecnológico en un entorno empresarial."
  , { indent: true })
);

contenido.push(
  texto(
    "La separación de los módulos facilita comprender el flujo general de navegación y la función que podría cumplir cada sección dentro de una solución de gestión de incidencias. La incorporación de un dashboard, un listado de casos, formularios, detalles, reportes y ayuda permite presentar una propuesta estructurada."
  , { indent: true })
);

contenido.push(
  texto(
    "El uso de HTML, CSS y JavaScript, junto con Bootstrap y Chart.js, permitió construir la interfaz y representar interacciones desde el navegador. Asimismo, GitHub, GitHub Pages y GitHub Actions proporcionaron herramientas para organizar el código y documentar el proceso de publicación."
  , { indent: true })
);

contenido.push(
  texto(
    "Una conclusión importante es que el desarrollo de una interfaz no equivale a la implementación completa de un sistema empresarial. Para utilizar una solución de esta naturaleza en un entorno real se necesitarían servicios de backend, almacenamiento centralizado, autenticación segura, autorización, auditoría y controles de protección de datos."
  , { indent: true })
);

contenido.push(
  texto(
    "Finalmente, el proyecto constituye un ejercicio de aplicación de conocimientos de diseño y desarrollo web, y deja una base conceptual que puede ampliarse mediante nuevas funcionalidades y una arquitectura de software más completa."
  , { indent: true })
);

// ------------------------------------------------------
// 18. REFERENCIAS
// ------------------------------------------------------

contenido.push(encabezado("18. Referencias"));

const referencias = [
  "Bootstrap. (s. f.). Bootstrap documentation. https://getbootstrap.com/docs/5.3/getting-started/introduction/",

  "Chart.js. (s. f.). Chart.js documentation. https://www.chartjs.org/docs/latest/",

  "GitHub. (s. f.). GitHub Pages documentation. https://docs.github.com/en/pages",

  "GitHub. (s. f.). GitHub Actions documentation. https://docs.github.com/en/actions",

  "Mozilla Developer Network. (s. f.). HTML: HyperText Markup Language. MDN Web Docs. https://developer.mozilla.org/en-US/docs/Web/HTML",

  "Mozilla Developer Network. (s. f.). CSS: Cascading Style Sheets. MDN Web Docs. https://developer.mozilla.org/en-US/docs/Web/CSS",

  "Mozilla Developer Network. (s. f.). JavaScript. MDN Web Docs. https://developer.mozilla.org/en-US/docs/Web/JavaScript",

  "Mozilla Developer Network. (s. f.). Window: localStorage property. MDN Web Docs. https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",

  "Congreso de Colombia. (2012). Ley Estatutaria 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales. Diario Oficial No. 48.587. https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981",

  "World Wide Web Consortium. (s. f.). Web standards. https://www.w3.org/standards/"
];

referencias.forEach(referencia => {
  contenido.push(
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: {
        after: 180,
        line: 360
      },
      indent: {
        left: 720,
        hanging: 720
      },
      children: [
        new TextRun({
          text: referencia,
          font: FUENTE,
          size: 20
        })
      ]
    })
  );
});

// ======================================================
// GENERACIÓN DEL DOCUMENTO
// ======================================================

async function generarDocumento() {
  console.log("======================================");
  console.log("GENERADOR DE INFORME - LA FORTUNA S.A.");
  console.log("======================================");

  if (!fs.existsSync(CARPETA_EVIDENCIAS)) {
    fs.mkdirSync(CARPETA_EVIDENCIAS, {
      recursive: true
    });

    console.log(
      "Se creó la carpeta de evidencias porque no existía."
    );
  }

  const encontradas = EVIDENCIAS.filter(evidencia =>
    fs.existsSync(
      path.join(CARPETA_EVIDENCIAS, evidencia.archivo)
    )
  );

  console.log(
    `Evidencias encontradas: ${encontradas.length} de ${EVIDENCIAS.length}`
  );

  const faltantes = EVIDENCIAS.filter(evidencia =>
    !fs.existsSync(
      path.join(CARPETA_EVIDENCIAS, evidencia.archivo)
    )
  );

  if (faltantes.length > 0) {
    console.warn("Archivos de evidencia pendientes:");

    faltantes.forEach(evidencia => {
      console.warn(`- ${evidencia.archivo}`);
    });
  }

  const documento = new Document({
    creator: ESTUDIANTE,
    title: "Informe del proyecto - La Fortuna S.A.",
    subject: "Diseño de aplicación web",
    description:
      "Informe académico del prototipo de gestión de incidencias y soporte operativo.",

    styles: {
      default: {
        document: {
          run: {
            font: FUENTE,
            size: 22
          },
          paragraph: {
            spacing: {
              line: 360,
              after: 160
            }
          }
        }
      }
    },

    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440,
              right: 1440,
              bottom: 1440,
              left: 1800
            }
          }
        },
        children: contenido
      }
    ]
  });

  const buffer = await Packer.toBuffer(documento);

  fs.writeFileSync(ARCHIVO_SALIDA, buffer);

  console.log("--------------------------------------");
  console.log("DOCUMENTO GENERADO CORRECTAMENTE");
  console.log("--------------------------------------");
  console.log(`Archivo: ${ARCHIVO_SALIDA}`);
  console.log(`Imágenes insertadas: ${encontradas.length}`);
  console.log(`Total de evidencias: ${EVIDENCIAS.length}`);
  console.log("--------------------------------------");
}

generarDocumento().catch(error => {
  console.error("ERROR AL GENERAR EL DOCUMENTO:");
  console.error(error);
  process.exitCode = 1;
});
