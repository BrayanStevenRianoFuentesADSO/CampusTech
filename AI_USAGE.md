# AI_USAGE.md

## Registro de uso de inteligencia artificial — CampusTech

## 1. Información general

- **Proyecto:** CampusTech.
- **Institución:** Campuslands.
- **Periodo:** 30/11/2026 – 04/12/2026.
- **Modalidad:** Asistencia técnica, aprendizaje guiado, generación de código, diseño, depuración, documentación y revisión de funcionalidades.

### Herramientas y modelos utilizados

- ChatGPT — GPT-6.2.
- Codex — GPT-6.
- Claude Code — Claude Opus 5.5.
- Claude Fable 5.2.
- Conectores MCP de Figma y Penpot.

## 2. Integrantes y responsabilidades

| Integrante | Responsabilidad | Rama |
| --- | --- | --- |
| Juan David Perez Anaya | Backend de autenticación y usuarios | `feat/juandavid-auth` |
| Luis Alejandro Abreo Carrillo | Backend de talleres e inscripciones | `feat/luisabreo-workshops` |
| Cristian Ferney Solano Chaparro | Frontend de catálogo e inscripciones | `feat/cristian-frontend-user` |
| Brayan Steven Riaño Fuentes | Frontend de autenticación y administración | `brayan-frontend-admin` |

## 3. Juan David Perez Anaya

### Herramienta utilizada

ChatGPT — GPT-6.2.

### 30/11/2026 — Modelado y persistencia

**Asistencia solicitada:**

- Análisis de requerimientos y distribución de responsabilidades.
- Diseño de entidades, roles, DTOs y repositorios.
- Explicación de Spring Data JPA y validaciones.

**Resumen de prompts:**

- Analizar los requerimientos de CampusTech.
- Orientar la construcción de la entidad User.
- Explicar las validaciones necesarias para los DTOs.
- Revisar la implementación de UserRepository.
- Guiar el desarrollo mediante una metodología de aprendizaje.

**Archivos intervenidos:**

- `User.java`
- `Role.java`
- `UserRequest.java`
- `UserResponse.java`
- `LoginRequest.java`
- `TokenResponse.java`
- `UserRepository.java`
- `build.gradle`

**Validaciones:**

- Revisión de tipos de datos y restricciones.
- Separación entre entidades y DTOs.
- Comprobación de que las respuestas no exponen contraseñas.

### 01/12/2026 — Registro de usuarios y seguridad

**Asistencia solicitada:**

- Explicación de Beans, IoC e inyección de dependencias.
- Implementación guiada de UserService.
- Uso de BCrypt para el almacenamiento de contraseñas.
- Normalización de correos electrónicos.
- Manejo de excepciones y coordinación de ramas.

**Resumen de prompts:**

- Explicar PasswordEncoder y BCryptPasswordEncoder.
- Orientar la implementación de UserService.
- Explicar la normalización de correos y contraseñas.
- Revisar las excepciones personalizadas.

**Archivos intervenidos:**

- `SecurityConfig.java`
- `UserService.java`
- `BusinessRuleException.java`
- `UserRepository.java`

**Validaciones:**

- Revisión de transacciones e inyección de dependencias.
- Validación de correos duplicados.
- Comprobación del almacenamiento de hashes BCrypt.

### 01/12/2026 – 02/12/2026 — MySQL y administrador inicial

**Asistencia solicitada:**

- Configuración de MySQL mediante Docker.
- Configuración de variables de entorno.
- Creación automática del administrador inicial.
- Resolución de errores de permisos en MySQL.

**Resumen de prompts:**

- Configurar MySQL mediante Docker.
- Solucionar el error Access denied de MySQL.
- Explicar el funcionamiento de CommandLineRunner.
- Revisar la implementación de DataInitializer.
- Proteger las credenciales mediante variables de entorno.

**Archivos intervenidos:**

- `DataInitializer.java`
- `UserRepository.java`
- `application.properties`
- `.env.example`
- `.gitignore`
- `.env` (archivo privado).

**Validaciones:**

- Arranque correcto de Spring Boot.
- Conexión exitosa con MySQL.
- Creación automática de la tabla de usuarios.
- Creación del administrador inicial sin duplicaciones.
- Exclusión del archivo `.env` del repositorio.

**Evidencia de control de versiones:**

- Commit: `0324e7d`.

## 4. Luis Alejandro Abreo Carrillo

### Herramienta utilizada

ChatGPT — GPT-6.2.

### 03/12/2026 — Gestión de talleres

**Asistencia solicitada:**

- Diseño de entidades, DTOs, repositorios y servicios.
- Implementación de creación, consulta y actualización de talleres.
- Filtrado por estado y categoría.
- Validación de capacidad y disponibilidad de cupos.
- Configuración de permisos y manejo de excepciones.

**Resumen de prompts:**

- Explicar el cálculo dinámico de cupos disponibles.
- Implementar WorkshopRepository, WorkshopService y WorkshopController.
- Orientar la creación y actualización de talleres.
- Validar las restricciones de capacidad.
- Configurar los permisos correspondientes a ADMIN y USER.
- Guiar las pruebas mediante Postman.

**Archivos intervenidos:**

- `Workshop.java`
- `WorkshopStatus.java`
- `WorkshopRepository.java`
- `WorkshopRequest.java`
- `WorkshopResponse.java`
- `WorkshopUpdateRequest.java`
- `WorkshopStatusRequest.java`
- `WorkshopService.java`
- `WorkshopController.java`
- `GlobalExceptionHandler.java`
- `SecurityConfig.java`

**Validaciones:**

- Creación, consulta, filtrado y actualización de talleres.
- Cambio de estado operativo.
- Validación de capacidad máxima.
- Comprobación de respuestas HTTP 400, 401, 403, 404 y 409.
- Verificación de permisos mediante JWT.

Durante las pruebas se utilizaron temporalmente cuentas y cupos simulados mediante SQL. La causa exacta del error inicial de autenticación no quedó confirmada.

### 04/12/2026 — Integración del backend

**Asistencia solicitada:**

- Comparación e integración de ramas.
- Resolución de conflictos de Git.
- Unificación de la configuración de seguridad.
- Centralización del manejo de excepciones.
- Documentación de endpoints mediante Swagger.

**Resumen de prompts:**

- Identificar conflictos entre los módulos del backend.
- Resolver los conflictos de SecurityConfig.
- Unificar los manejadores de excepciones.
- Solucionar errores de autenticación en Swagger.
- Guiar las pruebas de regresión.

**Archivos intervenidos:**

- `SecurityConfig.java`
- `WorkshopService.java`
- `WorkshopController.java`
- `GlobalExceptionHandler.java` (eliminado por duplicidad).
- `.env` (configuración privada).
- `AI_USAGE.md`

**Validaciones:**

- Compilación exitosa mediante Gradle.
- Arranque del backend integrado.
- Autenticación mediante JWT.
- Acceso a Swagger UI.
- Pruebas de regresión de usuarios y talleres.

**Ramas involucradas:**

- `feat/juandavid-auth`
- `feat/luisabreo-workshops`
- `backup/luisabreo-workshops`
- `integration/auth-workshops`

### 04/12/2026 — Gestión de inscripciones y cupos

**Asistencia solicitada:**

- Diseño de la entidad Enrollment.
- Implementación de inscripciones y cancelaciones.
- Validación de duplicados y disponibilidad de cupos.
- Manejo de transacciones y concurrencia.
- Implementación de pruebas de integración.

**Resumen de prompts:**

- Diseñar las relaciones entre usuarios, talleres e inscripciones.
- Evitar inscripciones duplicadas y sobrecupos.
- Actualizar los cupos de forma atómica.
- Implementar la consulta de inscripciones y asistentes.
- Configurar pruebas de concurrencia y fallos de persistencia.

**Archivos intervenidos:**

- `Enrollment.java`
- `EnrollmentRepository.java`
- `EnrollmentResponse.java`
- `EnrollmentAttendeeResponse.java`
- `EnrollmentService.java`
- `EnrollmentController.java`
- `Workshop.java`
- `WorkshopRepository.java`
- `WorkshopService.java`
- `SecurityConfig.java`
- `EnrollmentServiceIntegrationTest.java`
- `application-test.properties`

**Validaciones:**

- Inscripción y cancelación de participantes.
- Rechazo de inscripciones duplicadas.
- Validación de cupos y estados permitidos.
- Verificación de permisos por rol.
- Pruebas guiadas de concurrencia.
- Prueba de integración ante un fallo controlado de persistencia.

La prueba automatizada se ejecutó sobre la base de datos independiente `campus_tech_test`.

**Resultado registrado:** BUILD SUCCESSFUL.

Se comprobó que un INSERT fallido no deja cambios persistidos en los cupos ni en las inscripciones. No se demostró la reversión de un UPDATE previamente enviado a MySQL.

Los resultados individuales de las pruebas de concurrencia no quedaron registrados.

## 5. Cristian Ferney Solano Chaparro

### Herramientas utilizadas

- Codex — GPT-6.
- Claude Code — Claude Opus 5.5.
- Claude Fable 5.2.
- Figma y Penpot mediante MCP.

### 02/12/2026 — Configuración de herramientas y frontend inicial

**Asistencia solicitada:**

- Creación de un paquete local de herramientas y skills para Claude Code.
- Desarrollo de la estructura inicial del frontend.
- Diseño de vistas y componentes reutilizables.
- Implementación de un modo demostrativo.
- Delimitación de las responsabilidades de la rama.

**Resumen de prompts:**

- Crear herramientas especializadas para desarrollar el frontend.
- Diseñar una interfaz minimalista, atractiva y accesible.
- Implementar el frontend utilizando JavaScript puro.
- Revisar las vistas en el navegador.
- Limitar el desarrollo a las responsabilidades asignadas.

**Archivos intervenidos:**

- `tools/claude-campustech-frontend/`
- `frontend/index.html`
- `frontend/app.html`
- `frontend/css/styles.css`
- `frontend/js/config.js`
- `frontend/js/api.js`
- `frontend/js/session.js`
- `frontend/js/ui.js`
- `frontend/js/app.js`
- `frontend/js/views/`
- `AI_USAGE.md`

**Validaciones:**

- Revisión estática del código.
- Comprobaciones de sintaxis mediante Node.js.
- Pruebas visuales con datos simulados.
- Revisión de navegación y diseño responsive.

El modo demostrativo y las funcionalidades ajenas a su responsabilidad quedaron fuera de la rama individual definitiva.

### 02/12/2026 – 03/12/2026 — Propuestas de diseño del login

**Asistencia solicitada:**

- Generación de diferentes propuestas visuales.
- Diseño de animaciones mediante CSS, Canvas y JavaScript.
- Creación de prototipos en Figma.
- Adaptación del diseño a dispositivos móviles.
- Incorporación de sugerencias del equipo.

**Resumen de prompts:**

- Generar un login animado y minimalista.
- Mejorar el diseño visual y reducir su apariencia genérica.
- Crear diferentes propuestas de interfaz.
- Conectar con Figma y trasladar el diseño al código.
- Mejorar la visibilidad de los campos y elementos gráficos.

**Archivos intervenidos:**

- `frontend/index.html`
- `frontend/css/login.css`
- `frontend/js/login.js`
- Módulos experimentales de animación del login.
- `frontend/prototipo-login.html`

**Validaciones:**

- Comprobaciones de sintaxis.
- Pruebas de animaciones y estados del formulario.
- Capturas en resoluciones de escritorio y móvil.
- Revisión de accesibilidad y movimiento reducido.

Las propuestas se desarrollaron en ramas independientes y no todas se conservaron en la versión integrada.

### 03/12/2026 – 04/12/2026 — Catálogo e inscripciones

**Asistencia solicitada:**

- Desarrollo y rediseño del catálogo.
- Implementación de filtros y detalles de talleres.
- Gestión de inscripciones y cancelaciones.
- Visualización de asistentes.
- Adaptación a los DTO reales del backend.
- Diseño de componentes y pantallas mediante Penpot.

**Resumen de prompts:**

- Aplicar la identidad visual del login al catálogo.
- Mejorar la experiencia de usuario.
- Adaptar las vistas a los DTO del backend.
- Preparar el frontend para su integración.
- Diseñar las pantallas en Penpot.

**Archivos intervenidos:**

- `frontend/css/styles.css`
- `frontend/js/api.js`
- `frontend/js/ui.js`
- `frontend/js/views/catalog.js`
- `frontend/js/views/workshop.js`
- `frontend/js/views/enrollments.js`

**Validaciones:**

- Revisión de los atributos de los DTO.
- Comprobaciones de sintaxis.
- Pruebas de inscripción y cancelación con API simulada.
- Revisión de errores de consola.
- Pruebas visuales en escritorio y móvil.

### 04/12/2026 — Integración y rediseño del frontend

**Asistencia solicitada:**

- Integración de las ramas del frontend.
- Adaptación de la identidad visual de Campuslands.
- Rediseño de la navegación y vistas administrativas.
- Desarrollo de una página de inicio según el rol.
- Rediseño final del login con estilo de carnet.

**Resumen de prompts:**

- Aplicar la identidad visual oficial de Campuslands.
- Integrar las ramas de frontend en una rama independiente.
- Mejorar el diseño y la experiencia de usuario.
- Proponer un login con mayor personalidad.
- Implementar la propuesta visual de carnet.

**Archivos intervenidos:**

- `frontend/index.html`
- `frontend/app.html`
- `frontend/assets/`
- `frontend/css/`
- `frontend/js/app.js`
- `frontend/js/login.js`
- `frontend/js/ui.js`
- `frontend/js/views/home.js`
- `frontend/js/views/admin-users.js`
- `frontend/js/views/admin-workshops.js`
- `frontend/js/views/workshop.js`

**Validaciones:**

- Comprobaciones mediante Node.js.
- Pruebas con Playwright y Edge.
- Navegación como ADMIN y USER.
- Pruebas responsive y de accesibilidad.
- Pruebas funcionales mediante una API simulada.

**Rama de integración:** `feat/frontend-integrado`.

La integración con el backend real no quedó verificada en este registro.

## 6. Brayan Steven Riaño Fuentes

### Herramienta utilizada

ChatGPT — GPT-6.2.

### 30/11/2026 – 02/12/2026 — Diseño y organización del frontend

**Asistencia solicitada:**

- Revisión de la estructura inicial del repositorio.
- Diseño de la interfaz de inicio de sesión.
- Generación de recursos gráficos.
- Organización de archivos y vistas.
- Identificación de responsabilidades individuales.

**Resumen de prompts:**

- Revisar la rama del frontend administrativo.
- Identificar las vistas necesarias según los requerimientos.
- Recomendar una estructura de archivos.
- Adaptar el diseño sugerido por otro integrante.
- Evitar interferir con las responsabilidades del equipo.

**Archivos intervenidos o revisados:**

- `frontend/index.html`
- `frontend/css/login.css`
- `frontend/css/styles.css`
- `frontend/app.html`
- `frontend/js/app.js`
- `frontend/js/views/`

**Validaciones:**

- Revisión de la estructura del repositorio.
- Comparación con los requerimientos originales.
- Revisión de las responsabilidades asignadas.

### 03/12/2026 — Administración de usuarios y talleres

**Asistencia solicitada:**

- Implementación del formulario de registro de usuarios.
- Creación y edición de talleres.
- Cambio de estados operativos.
- Validaciones de formularios.
- Integración de peticiones HTTP.
- Manejo de mensajes de éxito y error.

**Resumen de prompts:**

- Determinar si el registro de usuarios corresponde al frontend administrativo.
- Proporcionar los archivos, rutas y propuestas de código necesarias.
- Implementar las funcionalidades conservando la identidad visual.
- Explicar los cambios realizados.
- Proponer mensajes de commit descriptivos en español.
- Revisar el avance de la rama y determinar las tareas pendientes.

**Archivos intervenidos:**

- `frontend/js/views/admin-users.js`
- `frontend/js/views/admin-workshops.js`
- `frontend/css/admin-users.css`
- `frontend/css/admin-workshops.css`
- `frontend/app.html`
- `frontend/js/app.js`

**Validaciones:**

- Comparación de formularios con los requerimientos.
- Revisión de las peticiones POST, PUT y PATCH.
- Comprobación de campos obligatorios.
- Revisión de restricciones de acceso administrativo.
- Conservación de las vistas desarrolladas por otros integrantes.

### 03/12/2026 — Sesiones y adaptación al backend

**Asistencia solicitada:**

- Corrección de la navegación según los roles.
- Validación de expiración del JWT.
- Gestión del almacenamiento y cierre de sesión.
- Adaptación de formularios a los DTO del backend.
- Identificación de incompatibilidades entre frontend y backend.

**Resumen de prompts:**

- Revisar el funcionamiento de las sesiones.
- Corregir la navegación y las restricciones por rol.
- Adaptar las peticiones a los DTO del backend.
- Revisar las funcionalidades pendientes.

**Archivos intervenidos:**

- `frontend/js/app.js`
- `frontend/js/session.js`
- `frontend/js/views/admin-workshops.js`

**Validaciones:**

- Revisión estática del flujo de autenticación.
- Comprobación de la estructura de la sesión.
- Comparación con UserRequest, TokenResponse y los DTO de talleres.
- Corrección de los atributos mentorName y scheduledAt.
- Revisión de las restricciones de Bean Validation.

### 04/12/2026 — Revisión funcional y documentación

**Asistencia solicitada:**

- Evaluación del cumplimiento de los requerimientos.
- Identificación de funcionalidades y pruebas pendientes.
- Revisión del repositorio.
- Organización del registro de uso de inteligencia artificial.

**Resumen de prompts:**

- Revisar el repositorio y determinar si faltan funcionalidades.
- Evaluar únicamente las responsabilidades asignadas.
- Comparar la implementación con los requerimientos.
- Organizar y actualizar el archivo AI_USAGE.md.

**Archivos revisados:**

- `frontend/index.html`
- `frontend/app.html`
- `frontend/js/login.js`
- `frontend/js/session.js`
- `frontend/js/api.js`
- `frontend/js/app.js`
- `frontend/js/ui.js`
- `frontend/js/views/admin-users.js`
- `frontend/js/views/admin-workshops.js`
- `AI_USAGE.md`

**Validaciones:**

- Revisión estática del código disponible en GitHub.
- Comprobación de las funcionalidades asignadas.
- Revisión de rutas administrativas.
- Comparación de las peticiones HTTP con los DTO y controladores disponibles.

Las propuestas de código se proporcionaron mediante ChatGPT, sin modificaciones directas del agente sobre el repositorio.

## 7. Validaciones pendientes

- Comprobar la integración completa entre frontend y backend.
- Verificar el inicio de sesión con usuarios reales.
- Comprobar el registro interno de usuarios.
- Validar la creación, edición y cambio de estado de talleres desde el frontend.
- Comprobar las inscripciones y cancelaciones desde la interfaz.
- Verificar el comportamiento de sesiones expiradas.
- Realizar pruebas funcionales completas con la aplicación integrada.
- Registrar los commits pendientes de documentación.

## 8. Alcance y responsabilidad

La inteligencia artificial se utilizó como herramienta de apoyo para:

- Análisis de requerimientos.
- Aprendizaje de conceptos técnicos.
- Generación y revisión de código.
- Diseño de interfaces.
- Resolución de errores.
- Configuración del entorno de desarrollo.
- Integración de módulos.
- Preparación de pruebas.
- Elaboración de documentación.

Las herramientas de IA proporcionaron explicaciones, propuestas de código, comandos, diseños y estrategias de implementación.

Cada integrante es responsable de comprender, revisar, adaptar y validar el código incorporado al proyecto.

Las revisiones estáticas y las pruebas con datos simulados no sustituyen las pruebas funcionales contra el backend real.

## 9. Nota de trazabilidad

Los prompts incluidos en este documento fueron resumidos o reconstruidos a partir de las conversaciones originales, conservando su intención y contexto técnico.

Las actividades y validaciones corresponden a lo registrado durante el desarrollo. No se presentan como ejecutadas aquellas pruebas cuyos resultados no fueron confirmados.

Las credenciales privadas y los secretos de configuración se excluyen de esta documentación por motivos de seguridad.

---

**CampusTech — Campuslands 2026**