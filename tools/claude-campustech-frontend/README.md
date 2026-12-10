# CampusTech Frontend Toolkit para Claude Code

Paquete local de skills para crear y mantener el frontend de CampusTech con HTML, CSS y JavaScript puro. El proyecto actual contiene un esqueleto Spring Boot; el paquete reserva el trabajo de interfaz para una carpeta raíz llamada frontend/ y deja intacto el backend.

## Alcance de la sesión

- El plugin se carga únicamente cuando se inicia Claude Code con el lanzador de este paquete. No se instala en el perfil del usuario, en un marketplace ni en otros proyectos.
- El lanzador inicia una sesión restringida en la raíz de CampusTech, bloquea la lectura y escritura con herramientas de archivo fuera de esa carpeta, niega cambios en el código/configuración del backend y desactiva MCP y la terminal de Claude.
- Las cinco skills solo corren si se invocan por su comando, por ejemplo /campustech-frontend:frontend-workflow.
- El paquete no crea CLAUDE.md ni archivos .claude/settings.json en el proyecto, y no modifica configuración global de Claude Code.
- Los cambios futuros de frontend deben quedar en frontend/**. AI_USAGE.md puede actualizarse para cumplir el registro de asistencia de IA del proyecto.

El modo restringido es intencional: en esta sesión Claude puede leer y editar archivos del proyecto, pero no ejecutar comandos de terminal, servidores, pruebas ni scripts. El documento oficial de Claude Code indica que el modo restringido confina sus herramientas de archivos al directorio de trabajo y desactiva herramientas de comandos. El lanzador también cierra la configuración MCP para esta sesión.

## Requisitos

- Claude Code CLI instalado e iniciado con una cuenta válida.
- Claude Code 2.1.314 o posterior para los bloqueos de archivos configurados por el lanzador.
- PowerShell en Windows.

## Instalar y arrancar una sesión dedicada

Si utilizas el ZIP, extráelo en la raíz de CampusTech y conserva la carpeta tools/claude-campustech-frontend. El paquete ya está colocado en esa ruta dentro de este repositorio.

Abre PowerShell en la raíz de CampusTech y ejecuta:

~~~powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\tools\claude-campustech-frontend\Start-CampusTechClaude.ps1
~~~

El script comprueba que se encuentre dentro del proyecto CampusTech y que la versión de Claude Code admita el límite de escritura. Luego inicia un chat nuevo con este plugin cargado y con el proyecto como única carpeta de trabajo. No reanuda ni instala extensiones en otras sesiones.

## Skills disponibles

| Comando | Uso |
| --- | --- |
| /campustech-frontend:frontend-workflow | Empezar una tarea frontend, inspeccionar el proyecto y construirla en partes pequeñas. |
| /campustech-frontend:visual-design | Diseñar o pulir la identidad visual y las pantallas. |
| /campustech-frontend:api-jwt | Conectar el cliente estático a la API Spring Boot y al flujo JWT por roles. |
| /campustech-frontend:motion-accessibility | Definir microinteracciones accesibles y movimiento reducido. |
| /campustech-frontend:frontend-review | Revisar una entrega frontend contra requisitos y límites del proyecto. |

## Contrato funcional tomado del documento de requisitos

El frontend se basa en HTML5, CSS3 y JavaScript ES6+ sin framework; consume la API con fetch; contempla acceso ADMIN y USER; usa login en POST /api/auth/login; catálogo/filtrado de talleres, detalle, inscripciones, cancelación, gestión de talleres, lista de asistentes y creación interna de usuarios. Las skills tratan las rutas enumeradas en los requisitos como contrato esperado, pero indican comprobar las clases DTO y controladores existentes antes de afirmar que ya están implementadas.

Las rutas clave descritas son:

- POST /api/auth/login
- GET /api/workshops y GET /api/workshops/{id}
- POST /api/workshops y PUT /api/workshops/{id}
- PATCH /api/workshops/{id}/status
- POST /api/workshops/{workshopId}/enroll y DELETE /api/workshops/{workshopId}/enroll
- GET /api/enrollments/my
- GET /api/workshops/{workshopId}/enrollments
- POST /api/users o POST /api/auth/register; la implementación exacta debe confirmarse en el backend.

## Fuentes oficiales

- [Crear plugins en Claude Code](https://code.claude.com/docs/en/plugins/create)
- [Referencia de skills](https://code.claude.com/docs/en/skills)
- [Permisos y modo restringido](https://code.claude.com/docs/en/cli-reference)
- [Permisos de archivos y directorios de trabajo](https://code.claude.com/docs/en/permissions)

