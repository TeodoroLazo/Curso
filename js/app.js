const DEFAULT_COURSE = {
  "title": "Desarrollo Web Moderno con Bootstrap 5",
  "description": "Domina la creación de interfaces web responsivas, dinámicas y modernas utilizando únicamente HTML, CSS, Bootstrap y JavaScript.",
  "sessions": [
    {
      "id": "session_1",
      "number": 1,
      "title": "Maquetación Estructural con HTML5",
      "description": "Aprende a estructurar el contenido de tu web de manera semántica con las nuevas etiquetas de HTML5."
    },
    {
      "id": "session_2",
      "number": 2,
      "title": "Estilos y Diseño Responsivo con Bootstrap 5",
      "description": "Aprende a utilizar el sistema de rejilla (Grid) de Bootstrap y sus componentes listos para usar."
    },
    {
      "id": "session_3",
      "number": 3,
      "title": "Dinamismo con JavaScript y JSON",
      "description": "Descubre cómo leer datos desde archivos JSON dinámicamente y modificar la interfaz web con JavaScript."
    }
  ]
};

const DEFAULT_SESSIONS = {
  "session_1": {
    "id": "session_1",
    "number": 1,
    "title": "Maquetación Estructural con HTML5",
    "description": "Aprende a estructurar el contenido de tu web de manera semántica con las nuevas etiquetas de HTML5.",
    "content": [
      {
        "type": "heading",
        "text": "¿Qué es HTML5?"
      },
      {
        "type": "paragraph",
        "text": "HTML5 es la quinta revisión importante del lenguaje de marcado estándar de la World Wide Web. Esta especificación introduce una serie de etiquetas semánticas y APIs de JavaScript para facilitar el desarrollo de aplicaciones web complejas directamente en el navegador."
      },
      {
        "type": "alert",
        "style": "info",
        "text": "Nota: HTML5 no es un lenguaje de programación, sino un lenguaje de marcado que describe la estructura de una página web."
      },
      {
        "type": "heading",
        "text": "Estructura Básica de un Documento HTML5"
      },
      {
        "type": "paragraph",
        "text": "A continuación se muestra el código básico que todo archivo HTML5 debe contener:"
      },
      {
        "type": "code",
        "language": "html",
        "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Estructura Semántica</title>\n</head>\n<body>\n    <header>\n        <h1>Mi Sitio Web</h1>\n    </header>\n    <main>\n        <article>\n            <h2>Artículo Principal</h2>\n            <p>Contenido del artículo...</p>\n        </article>\n    </main>\n    <footer>\n        <p>&copy; 2026 Mi Sitio Web</p>\n    </footer>\n</body>\n</html>"
      },
      {
        "type": "heading",
        "text": "Principales Etiquetas Semánticas"
      },
      {
        "type": "paragraph",
        "text": "Las etiquetas semánticas le aportan un significado claro tanto al navegador como al desarrollador sobre el tipo de contenido que contienen:"
      },
      {
        "type": "list",
        "items": [
          "<strong>&lt;header&gt;</strong>: Define la cabecera de la página o de una sección.",
          "<strong>&lt;nav&gt;</strong>: Contenedor para enlaces de navegación.",
          "<strong>&lt;main&gt;</strong>: Define el contenido principal y único del documento.",
          "<strong>&lt;article&gt;</strong>: Representa una composición autónoma en un documento, página o sitio.",
          "<strong>&lt;section&gt;</strong>: Define una sección temática dentro del documento.",
          "<strong>&lt;aside&gt;</strong>: Define contenido relacionado tangencialmente (barras laterales).",
          "<strong>&lt;footer&gt;</strong>: Define el pie de página."
        ]
      }
    ]
  },
  "session_2": {
    "id": "session_2",
    "number": 2,
    "title": "Estilos y Diseño Responsivo con Bootstrap 5",
    "description": "Aprende a utilizar el sistema de rejilla (Grid) de Bootstrap y sus componentes listos para usar.",
    "content": [
      {
        "type": "heading",
        "text": "Introducción a Bootstrap 5"
      },
      {
        "type": "paragraph",
        "text": "Bootstrap es el framework CSS más popular del mundo para diseñar sitios web responsivos y adaptables a dispositivos móviles. Proporciona variables de CSS, un sistema de rejilla altamente flexible y una amplia variedad de componentes pre-diseñados."
      },
      {
        "type": "alert",
        "style": "success",
        "text": "Ventaja: Usar Bootstrap permite acelerar drásticamente el desarrollo frontend al no tener que escribir todas las reglas de CSS de manera manual."
      },
      {
        "type": "heading",
        "text": "El Sistema de Rejilla (Grid System)"
      },
      {
        "type": "paragraph",
        "text": "El sistema de rejilla utiliza contenedores, filas y columnas para maquetar y alinear el contenido. Está construido con flexbox y es totalmente responsivo."
      },
      {
        "type": "code",
        "language": "html",
        "code": "<div class=\"container\">\n    <div class=\"row\">\n        <div class=\"col-md-6 col-lg-4\">\n            Columna 1: Ocupa media pantalla en medianos y un tercio en grandes.\n        </div>\n        <div class=\"col-md-6 col-lg-4\">\n            Columna 2: Ocupa lo mismo que la anterior.\n        </div>\n        <div class=\"col-md-12 col-lg-4\">\n            Columna 3: Ocupa todo el ancho en medianos y un tercio en grandes.\n        </div>\n    </div>\n</div>"
      },
      {
        "type": "heading",
        "text": "Puntos de Ruptura (Breakpoints)"
      },
      {
        "type": "paragraph",
        "text": "Bootstrap cuenta con seis puntos de ruptura por defecto para adaptar tus diseños a diferentes resoluciones de pantalla:"
      },
      {
        "type": "list",
        "items": [
          "<strong>xs</strong>: Pantallas de menos de 576px (móviles en vertical). No lleva prefijo (ej: col-12).",
          "<strong>sm</strong>: Pantallas de 576px o más. Prefijo <code>-sm-</code> (ej: col-sm-6).",
          "<strong>md</strong>: Pantallas de 768px o más. Prefijo <code>-md-</code> (ej: col-md-4).",
          "<strong>lg</strong>: Pantallas de 992px o más. Prefijo <code>-lg-</code> (ej: col-lg-3).",
          "<strong>xl</strong>: Pantallas de 1200px o más. Prefijo <code>-xl-</code> (ej: col-xl-2).",
          "<strong>xxl</strong>: Pantallas de 1400px o más. Prefijo <code>-xxl-</code>."
        ]
      }
    ]
  },
  "session_3": {
    "id": "session_3",
    "number": 3,
    "title": "Dinamismo con JavaScript y JSON",
    "description": "Descubre cómo leer datos desde archivos JSON dinámicamente y modificar la interfaz web con JavaScript.",
    "content": [
      {
        "type": "heading",
        "text": "¿Qué es JSON?"
      },
      {
        "type": "paragraph",
        "text": "JSON (JavaScript Object Notation) es un formato de texto ligero para el intercambio de datos. Es muy fácil de leer y escribir para los humanos, y fácil de analizar y generar para las máquinas. Se basa en un subconjunto del lenguaje de programación JavaScript."
      },
      {
        "type": "heading",
        "text": "Consumo de JSON mediante Fetch API"
      },
      {
        "type": "paragraph",
        "text": "En JavaScript moderno, utilizamos la Fetch API para realizar peticiones HTTP asíncronas para descargar archivos JSON y procesar su información:"
      },
      {
        "type": "code",
        "language": "javascript",
        "code": "fetch('data/course.json')\n  .then(response => response.json())\n  .then(data => {\n      console.log('Nombre del curso:', data.title);\n  })\n  .catch(error => console.error('Error al cargar el curso:', error));"
      },
      {
        "type": "alert",
        "style": "warning",
        "text": "Recuerda: Debido a políticas de seguridad CORS, realizar fetch de archivos locales (file://) fallará en la mayoría de los navegadores. Debes correr la aplicación utilizando un servidor local (como Live Server o npx serve)."
      },
      {
        "type": "heading",
        "text": "Manipulación Dinámica del DOM"
      },
      {
        "type": "paragraph",
        "text": "Una vez obtenidos los datos, podemos actualizar la interfaz utilizando métodos nativos de JS para crear o modificar elementos:"
      },
      {
        "type": "list",
        "items": [
          "<code>document.getElementById('id')</code>: Obtiene una referencia a un elemento HTML.",
          "<code>element.innerHTML = '...'</code>: Asigna o recupera el HTML interno de un contenedor.",
          "<code>document.createElement('div')</code>: Crea un nuevo elemento en memoria.",
          "<code>element.appendChild(nuevoElemento)</code>: Inserta un elemento dentro de otro."
        ]
      }
    ]
  }
};

const STORAGE_KEYS = {
  COURSE: 'course_content_manager_course',
  SESSION_PREFIX: 'course_content_manager_session_'
};

function initializeStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.COURSE)) {
    localStorage.setItem(STORAGE_KEYS.COURSE, JSON.stringify(DEFAULT_COURSE));
    Object.keys(DEFAULT_SESSIONS).forEach(id => {
      localStorage.setItem(`${STORAGE_KEYS.SESSION_PREFIX}${id}`, JSON.stringify(DEFAULT_SESSIONS[id]));
    });
  }
}

async function getCourseData() {
  initializeStorage();
  const localData = localStorage.getItem(STORAGE_KEYS.COURSE);
  if (localData) {
    try {
      return JSON.parse(localData);
    } catch (e) {
      console.error(e);
    }
  }

  try {
    const response = await fetch('data/course.json');
    if (!response.ok) throw new Error();
    const data = await response.json();
    localStorage.setItem(STORAGE_KEYS.COURSE, JSON.stringify(data));
    return data;
  } catch (err) {
    localStorage.setItem(STORAGE_KEYS.COURSE, JSON.stringify(DEFAULT_COURSE));
    return DEFAULT_COURSE;
  }
}

async function getSessionData(sessionId) {
  initializeStorage();
  const localData = localStorage.getItem(`${STORAGE_KEYS.SESSION_PREFIX}${sessionId}`);
  if (localData) {
    try {
      return JSON.parse(localData);
    } catch (e) {
      console.error(e);
    }
  }

  try {
    const response = await fetch(`data/${sessionId}.json`);
    if (!response.ok) throw new Error();
    const data = await response.json();
    localStorage.setItem(`${STORAGE_KEYS.SESSION_PREFIX}${sessionId}`, JSON.stringify(data));
    return data;
  } catch (err) {
    if (DEFAULT_SESSIONS[sessionId]) {
      localStorage.setItem(`${STORAGE_KEYS.SESSION_PREFIX}${sessionId}`, JSON.stringify(DEFAULT_SESSIONS[sessionId]));
      return DEFAULT_SESSIONS[sessionId];
    }
    return null;
  }
}

function saveCourseData(courseData) {
  localStorage.setItem(STORAGE_KEYS.COURSE, JSON.stringify(courseData));
}

function saveSessionData(sessionId, sessionData) {
  localStorage.setItem(`${STORAGE_KEYS.SESSION_PREFIX}${sessionId}`, JSON.stringify(sessionData));
}

function deleteSessionData(sessionId) {
  localStorage.removeItem(`${STORAGE_KEYS.SESSION_PREFIX}${sessionId}`);
}

function resetToDefault() {
  localStorage.removeItem(STORAGE_KEYS.COURSE);
  Object.keys(DEFAULT_SESSIONS).forEach(id => {
    localStorage.removeItem(`${STORAGE_KEYS.SESSION_PREFIX}${id}`);
  });
  initializeStorage();
}
