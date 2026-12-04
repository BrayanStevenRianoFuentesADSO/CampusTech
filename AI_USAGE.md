# Registro de uso de inteligencia artificial

## Información general

- **Proyecto:** CampusTech
- **Desarrollador:** Brayan Steven Riaño Fuentes
- **Rama:** `brayan-frontend-admin`
- **Herramienta:** ChatGPT
- **Modelo:** GPT-6.2
- **Responsabilidad:** Frontend de autenticación y administración.

## 30/11/2026 — Diseño inicial del login

### Resumen de las consultas realizadas

- Revisión del repositorio CampusTech y de la estructura de mi rama.
- Evaluación del avance inicial del frontend.

### Uso de la inteligencia artificial

- Revisión de la estructura inicial del frontend.
- Recomendaciones sobre la identidad visual del proyecto.
- Orientación sobre la organización de los archivos HTML y CSS.
- Asistencia en el diseño de la interfaz de inicio de sesión.
- Generación de recursos gráficos para el diseño inicial.

### Archivos y recursos trabajados

- `frontend/index.html`
- `frontend/css/login.css`
- Recursos gráficos del diseño inicial del login.

### Validaciones realizadas

- Revisión de la estructura del repositorio.
- Consulta de los requerimientos del proyecto.
- Revisión del código HTML y CSS compartido.

## 02/12/2026 — Organización del frontend y responsabilidades

### Resumen de las consultas realizadas

- Orientación sobre las vistas y los campos necesarios según los requerimientos.
- Consulta sobre la ubicación y organización de los archivos.
- Análisis de la alternativa de diseño del login sugerida por un compañero.

### Uso de la inteligencia artificial

- Identificación de las funcionalidades correspondientes al frontend administrativo.
- Orientación sobre la organización de las vistas.
- Análisis de la estructura del frontend compartida por otro integrante del equipo.
- Identificación de las responsabilidades individuales para evitar modificaciones innecesarias en el trabajo de los demás integrantes.

### Archivos revisados

- `frontend/index.html`
- `frontend/app.html`
- `frontend/css/styles.css`
- `frontend/js/app.js`
- `frontend/js/views/`

### Validaciones realizadas

- Comparación de las funcionalidades propuestas con los requerimientos originales.
- Revisión de la distribución de responsabilidades.
- Identificación de las vistas que debían conservarse sin modificar.

## 03/12/2026 — Administración de usuarios

### Resumen de las consultas realizadas

- Aclaración de las responsabilidades relacionadas con el registro de usuarios.
- Revisión de los archivos compartidos para evitar interferir con el trabajo del equipo.
- Solicitud de orientación sobre los archivos, sus rutas y propuestas de código completo para integrar la vista.

### Uso de la inteligencia artificial

- Revisión de la estructura y el estado de la rama.
- Asistencia en la implementación de la vista administrativa de registro de usuarios.
- Implementación del formulario con nombre, correo electrónico, contraseña y rol.
- Integración de la petición HTTP para registrar usuarios.
- Implementación de validaciones y mensajes de error.
- Integración de la vista con la navegación exclusiva del administrador.
- Conservación de la identidad visual existente.

### Archivos intervenidos

- `frontend/js/views/admin-users.js`
- `frontend/css/admin-users.css`
- `frontend/app.html`
- `frontend/js/app.js`

### Validaciones realizadas

- Revisión del DTO `UserRequest` del backend.
- Comparación de los campos del formulario con los atributos del DTO.
- Revisión de los límites de caracteres.
- Comprobación estática de los roles `ADMIN` y `USER`.
- Revisión de las restricciones de acceso a la vista administrativa.
- Conservación de las rutas y vistas existentes.

## 03/12/2026 — Creación de talleres

### Resumen de las consultas realizadas

- Orientación sobre los siguientes pasos, la estructura de archivos y las propuestas completas de implementación.
- Explicación de las funcionalidades y cambios realizados, junto con recomendaciones para redactar el commit en español.

### Uso de la inteligencia artificial

- Asistencia en la implementación del formulario de creación de talleres.
- Organización de los campos solicitados en los requerimientos.
- Implementación de validaciones de campos obligatorios, fecha y capacidad máxima.
- Integración de la petición `POST /api/workshops`.
- Implementación de mensajes de éxito y error.
- Diseño de la vista administrativa de talleres.
- Orientación sobre la creación de commits descriptivos.

### Archivos intervenidos

- `frontend/js/views/admin-workshops.js`
- `frontend/css/admin-workshops.css`
- `frontend/app.html`
- `frontend/js/app.js`

### Validaciones realizadas

- Comparación del formulario con los requerimientos funcionales.
- Revisión de los estilos existentes.
- Reutilización de las funciones disponibles en `ui.js`.
- Revisión de la integración con el cliente HTTP centralizado.
- Conservación de las vistas desarrolladas por otros integrantes.

## 03/12/2026 — Edición de talleres

### Resumen de las consultas realizadas

- Revisión del avance de la rama y orientación sobre la siguiente funcionalidad.
- Continuación de la metodología de asistencia técnica y propuestas de código.

### Uso de la inteligencia artificial

- Asistencia en la implementación de la edición de talleres existentes.
- Incorporación de un selector de talleres.
- Reutilización del formulario de creación para editar información.
- Implementación de peticiones para consultar el listado y los detalles de los talleres.
- Integración de la petición `PUT /api/workshops/{id}`.
- Implementación de controles de carga y cancelación de la edición.

### Archivos intervenidos

- `frontend/js/views/admin-workshops.js`
- `frontend/css/admin-workshops.css`

### Validaciones realizadas

- Revisión estática de las peticiones HTTP.
- Revisión de la reutilización del formulario.
- Comprobación de la correspondencia con los requerimientos.
- Revisión de los controles para evitar operaciones simultáneas.

## 03/12/2026 — Cambio de estado de talleres

### Resumen de las consultas realizadas

- Continuación de la asistencia técnica para implementar el cambio de estado de talleres.

### Uso de la inteligencia artificial

- Incorporación de los estados `PROGRAMADO`, `EN_CURSO`, `FINALIZADO` y `CANCELADO`.
- Integración de la petición `PATCH /api/workshops/{id}/status`.
- Implementación de confirmaciones antes de finalizar o cancelar talleres.
- Actualización del indicador visual del estado.
- Separación del cambio de estado respecto a la edición de información general.

### Archivos intervenidos

- `frontend/js/views/admin-workshops.js`
- `frontend/css/admin-workshops.css`

### Validaciones realizadas

- Comparación de los estados con los requerimientos.
- Revisión de las funciones reutilizadas de `ui.js`.
- Revisión estática de la actualización del estado.
- Comprobación de que la operación no requiere modificar los demás campos del taller.

## 03/12/2026 — Corrección de sesiones y navegación

### Resumen de las consultas realizadas

- Continuación de la revisión y asistencia técnica sobre sesiones y navegación.

### Uso de la inteligencia artificial

- Identificación de un posible error en el orden de inicialización de `app.js`.
- Corrección de la navegación según los roles.
- Implementación de la validación de expiración del JWT.
- Validación de la estructura de la sesión almacenada.
- Centralización del cierre de sesión.
- Incorporación de la detección de cambios de sesión entre pestañas.
- Revisión de los accesos a las rutas administrativas.

### Archivos intervenidos

- `frontend/js/app.js`
- `frontend/js/session.js`

### Validaciones realizadas

- Revisión estática del flujo de autenticación.
- Revisión del almacenamiento de la sesión en `localStorage`.
- Comprobación de los roles permitidos.
- Revisión de la estructura del JWT.
- Identificación de la responsabilidad del backend en la verificación de la firma del token y la autorización real de las peticiones.

## 03/12/2026 — Adaptación a los DTO del backend

### Resumen de las consultas realizadas

- Continuación de la asistencia técnica para adaptar el frontend a los DTO del backend.

### Uso de la inteligencia artificial

- Comparación de las peticiones del frontend con los DTO desarrollados por los integrantes del backend.
- Revisión de `TokenResponse`, `UserRequest`, `WorkshopRequest` y `WorkshopResponse`.
- Identificación de incompatibilidades en los atributos de los talleres.
- Sustitución del atributo `mentor` por `mentorName`.
- Sustitución del atributo `dateTime` por `scheduledAt`.
- Eliminación del atributo `status` del cuerpo de creación de talleres.
- Incorporación de límites de caracteres compatibles con el backend.
- Adaptación de la validación de fecha a las restricciones del DTO.

### Archivo intervenido

- `frontend/js/views/admin-workshops.js`

### Validaciones realizadas

- Comparación de los atributos enviados con los DTO disponibles.
- Revisión de las anotaciones de Bean Validation.
- Confirmación de la existencia del atributo de expiración en los JWT generados por el backend.
- Identificación de endpoints pendientes de implementación.
- Revisión de incompatibilidades que debían comunicarse a los integrantes responsables de otras vistas.

## 04/12/2026 — Revisión del cumplimiento funcional

### Resumen de las consultas realizadas

- Revisión del cumplimiento de los requerimientos correspondientes a mis responsabilidades.
- Evaluación de las funcionalidades implementadas y de las tareas pendientes.

### Uso de la inteligencia artificial

- Revisión del estado actual de la rama `brayan-frontend-admin`.
- Comparación de las funcionalidades implementadas con los requerimientos originales.
- Revisión de los avances disponibles en las ramas del backend.
- Identificación de las pruebas pendientes.
- Verificación de que no se agregaran funcionalidades innecesarias ni correspondientes a otros integrantes.

### Archivos revisados

- `frontend/index.html`
- `frontend/app.html`
- `frontend/js/login.js`
- `frontend/js/session.js`
- `frontend/js/api.js`
- `frontend/js/app.js`
- `frontend/js/ui.js`
- `frontend/js/views/admin-users.js`
- `frontend/js/views/admin-workshops.js`

### Validaciones realizadas

- Revisión del código disponible en GitHub.
- Comprobación de la existencia de las funcionalidades asignadas.
- Revisión de las rutas administrativas.
- Comparación de las peticiones HTTP con los controladores y DTO disponibles.
- Identificación de dependencias pendientes del backend.

## 04/12/2026 — Actualización de la documentación de IA

### Resumen de las consultas realizadas

- Orientación para organizar y actualizar el registro de uso de inteligencia artificial.

### Uso de la inteligencia artificial

- Organización cronológica de las consultas realizadas durante el desarrollo.
- Consolidación de los archivos intervenidos.
- Documentación de las validaciones realizadas y pendientes.
- Diferenciación entre la implementación del código y su funcionamiento verificado.

### Archivo intervenido

- `AI_USAGE.md`

## Validaciones técnicas pendientes

- Ejecutar la aplicación y comprobar el funcionamiento del inicio de sesión.
- Verificar el registro de usuarios mediante una cuenta ADMIN.
- Comprobar la creación, edición y cambio de estado de talleres.
- Confirmar los endpoints definitivos del backend.
- Verificar el comportamiento de las respuestas HTTP 400, 401, 403 y 409.
- Comprobar el comportamiento de las sesiones expiradas.
- Realizar pruebas visuales en diferentes tamaños de pantalla.
- Realizar pruebas de integración entre el frontend y el backend.
- Revisar el código antes de su integración en la rama `develop`.

## Alcance del uso de inteligencia artificial

La inteligencia artificial se utilizó como herramienta de apoyo para el análisis de requerimientos, la revisión del repositorio, la generación de propuestas de código, la identificación de errores, la explicación de conceptos técnicos y la elaboración de documentación.

Las propuestas de código fueron proporcionadas mediante conversaciones con ChatGPT. La inteligencia artificial consultó el contenido disponible en GitHub, sin realizar modificaciones directas, commits, eliminaciones de archivos ni integraciones de ramas.

Las revisiones realizadas corresponden principalmente al análisis estático del código. No se consideran pruebas de ejecución ni certifican el funcionamiento completo de la aplicación.

La incorporación, comprensión, revisión, adaptación y validación final del código quedan bajo la responsabilidad del desarrollador.

Las funcionalidades trabajadas se limitaron al frontend de autenticación y administración, respetando las responsabilidades asignadas a los demás integrantes del equipo.