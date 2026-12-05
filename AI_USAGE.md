

# AI_USAGE.md

## Registro de uso de inteligencia artificial — CampusTech

### Información general

- Herramienta: ChatGPT.
- Modelo: GPT-6.2 (sesiones actuales).
- Responsable: Juan David Pérez.
- Modalidad: asistencia técnica, aprendizaje guiado, revisión de código y depuración.

El uso de inteligencia artificial se realiza como herramienta de apoyo al desarrollo y aprendizaje. Las implementaciones son revisadas por el desarrollador, quien es responsable de comprender, adaptar y validar el código incorporado al proyecto.

## 30 de noviembre de 2026 — Modelado y persistencia

### Asistencia solicitada

- Análisis de los requerimientos del proyecto.
- Distribución de responsabilidades del equipo.
- Diseño de la entidad User y el enum Role.
- Definición de DTOs y restricciones de validación.
- Implementación de consultas derivadas mediante Spring Data JPA.

### Archivos intervenidos

- User.java
- Role.java
- UserRequest.java
- UserResponse.java
- LoginRequest.java
- TokenResponse.java
- UserRepository.java
- build.gradle

### Validaciones

- Revisión de tipos de datos y restricciones.
- Comprobación de la separación entre entidades y DTOs.
- Verificación de que las respuestas no exponen la contraseña.
- Revisión del repositorio remoto.

### Prompts reconstruidos a partir de los temas trabajados

- Analiza el enunciado del proyecto final de Spring Boot CampusTech y ayúdame a organizar las responsabilidades del equipo.

- Ayúdame a planificar las entidades, DTOs y repositorios correspondientes al módulo de usuarios y autenticación.

- Explícame cómo construir la entidad User utilizando buenas prácticas.

- ¿Qué validaciones necesitamos para los DTOs de usuarios y autenticación?

- Revisa mi implementación de UserRepository.

- Enséñame paso a paso, utilizando el modo profesor senior y estudiante junior, sin proporcionarme directamente todo el código.

- Ayúdame a documentar el uso de inteligencia artificial mediante AI_USAGE.md.

## 1 de diciembre de 2026 — Registro de usuarios y seguridad inicial

### Asistencia solicitada

- Explicación de Beans, IoC e inyección de dependencias.
- Comprensión de PasswordEncoder y BCryptPasswordEncoder.
- Implementación guiada de UserService.
- Normalización de nombres y correos electrónicos.
- Validación de la longitud de contraseñas en bytes.
- Creación de excepciones personalizadas.
- Revisión del aporte de seguridad JWT del integrante Luis.
- Coordinación de ramas mediante Git.

### Archivos intervenidos

- SecurityConfig.java
- UserService.java
- BusinessRuleException.java
- UserRepository.java

### Validaciones

- Revisión de la inyección mediante constructor.
- Comprobación del uso de BCrypt.
- Revisión de las transacciones.
- Comprobación de la validación de correos duplicados.
- Verificación de que se almacena el hash y no la contraseña original.
- Revisión del código publicado en GitHub.

### Prompts reconstruidos a partir de los temas trabajados

- Explícame qué es PasswordEncoder y cuál es su relación con BCryptPasswordEncoder.

- Explícame cómo funciona un Bean y cómo se utiliza mediante inyección de dependencias.

- Ayúdame a construir UserService paso a paso, utilizando Tienda Anime como referencia.

- ¿Por qué debemos utilizar Locale.ROOT para normalizar el correo?

- ¿Por qué debemos comprobar la longitud de la contraseña en bytes?

- Explícame cómo funcionan las excepciones personalizadas y por qué debemos extender RuntimeException.

- Revisa mi implementación de UserService y BusinessRuleException.

## 1 y 2 de diciembre de 2026 — Inicialización y conexión a MySQL

### Asistencia solicitada

- Explicación de CommandLineRunner.
- Uso de expresiones lambda.
- Inyección de propiedades mediante @Value.
- Creación automática del administrador inicial.
- Reutilización de UserService para evitar duplicación de lógica.
- Configuración de MySQL mediante Docker.
- Configuración de JDBC, Hibernate y variables de entorno.
- Diagnóstico de errores de permisos de MySQL.

### Error identificado

Access denied for user 'campus'@'%' to database 'CampusTech_db'.

### Solución aplicada

Se verificaron las bases de datos disponibles y los permisos del usuario mediante SHOW DATABASES y SHOW GRANTS.

Posteriormente, se otorgaron permisos sobre CampusTech_db al usuario correspondiente, sin modificar los permisos de las demás bases de datos.

### Archivos intervenidos

- DataInitializer.java
- UserRepository.java
- application.properties
- .env.example
- .gitignore
- .env (archivo privado, excluido del repositorio).

### Validaciones técnicas realizadas

- Arranque correcto de Spring Boot.
- Conexión exitosa con MySQL 8.0 mediante Docker.
- Creación automática de la tabla users mediante Hibernate.
- Creación automática del administrador inicial.
- Comprobación del formato del hash BCrypt.
- Reinicio de la aplicación sin duplicación del administrador.
- Verificación del commit remoto en GitHub.
- Comprobación de que el archivo .env no aparece en la rama publicada.

### prompts utilizados
- oks sigamos con el proyecto

- decidi usar el mysql de docker para que tambien mis compañeros que depronto tengan ese puerto ocupado puedan usar docker para activarlo

- me aparece este errror Caused by: java.sql.SQLSyntaxErrorException: Access denied for user 'campus'@'%' to database 'CampusTech_db'

- estoy en el docker compouse de los contenedores en vscode y ejecute el comando y me aparece esto

- se ejecuto correctamente y solo se creo la tabla user

- listo todo salio como lo esperado

- puedes revisar si se subio correctamente y ademas me puedes decir que se encargara las clases de hoy miercoles
- ¿Lo de la cuenta admin está en el properties, pero debemos
  ponerlo en el .env para protegerlo también?

- ¿El administrador se genera automáticamente con los datos
  colocados en el properties?

- ¿En qué parte se genera el hash de la contraseña
  del administrador inicial?

- Me perdí para la creación del administrador.
  Revisa mi implementación de DataInitializer.

### Evidencia de control de versiones

Rama: feat/juandavid-auth.

Commit: 0324e7d.

Mensaje: feat: inicializar administrador y configurar conexion MySQL.

## Consideraciones sobre el uso de IA

La inteligencia artificial se utilizó principalmente como tutor técnico y herramienta de revisión. También proporcionó ejemplos de código, fragmentos de corrección, comandos de Git, instrucciones SQL y propuestas de configuración.

El desarrollador realizó los ejercicios, adaptó las recomendaciones, ejecutó la aplicación localmente y comprobó los resultados.

Las sugerencias generadas mediante IA no sustituyen las pruebas técnicas ni la responsabilidad del equipo sobre el producto final.

## Nota de trazabilidad

Algunos prompts fueron reconstruidos o resumidos a partir
de las conversaciones mantenidas durante el desarrollo.

Las validaciones técnicas fueron realizadas localmente
por el desarrollador.

Las credenciales privadas se excluyen de esta documentación
por motivos de seguridad.

## 3 de diciembre de 2026 — Gestión de talleres (Requerimiento 2.2)

### Asistencia solicitada

- Diseño de la entidad Workshop y el enum WorkshopStatus.
- Implementación de restricciones y reglas de negocio relacionadas con la capacidad de los talleres.
- Comprensión de las anotaciones de JPA, Hibernate y Lombok.
- Implementación de consultas derivadas mediante Spring Data JPA.
- Implementación de validaciones mediante Jakarta Validation.
- Desarrollo guiado de WorkshopService y WorkshopController.
- Implementación de filtros por estado y categoría.
- Comprensión del cálculo dinámico de los cupos disponibles mediante @Transient.
- Comprensión de @Transactional y del mecanismo Dirty Checking de Hibernate.
- Implementación de excepciones personalizadas y manejo global de errores.
- Configuración de permisos de acceso mediante Spring Security y JWT.
- Ejecución guiada de pruebas funcionales y de seguridad mediante Postman.
- Preparación de las reglas de negocio necesarias para el futuro módulo de inscripciones.

### Archivos intervenidos

- Workshop.java
- WorkshopStatus.java
- WorkshopRepository.java
- WorkshopRequest.java
- WorkshopResponse.java
- WorkshopUpdateRequest.java
- WorkshopStatusRequest.java
- WorkshopService.java
- WorkshopController.java
- GlobalExceptionHandler.java
- SecurityConfig.java

### Archivos revisados y reutilizados

- BusinessRuleException.java
- AuthService.java
- DataInitializer.java
- JwtAuthenticationFilter.java
- application.properties
- .env (archivo privado, excluido del repositorio).

### Reglas de negocio implementadas

- La capacidad máxima de un taller debe ser mayor que cero.
- Los talleres se crean inicialmente con estado PROGRAMADO y cero cupos ocupados.
- Los cupos disponibles se calculan dinámicamente mediante la diferencia entre la capacidad máxima y los cupos ocupados.
- La capacidad máxima no puede reducirse por debajo del número de cupos ocupados.
- La actualización de información conserva el identificador, el estado y los cupos ocupados del taller.
- El cambio de estado operativo se realiza mediante un endpoint independiente.
- Los estados permitidos son PROGRAMADO, EN_CURSO, FINALIZADO y CANCELADO.
- Los talleres CANCELADOS, FINALIZADOS o sin cupos disponibles no deben admitir nuevas inscripciones.
- Únicamente el ADMIN puede crear, actualizar y cambiar el estado de los talleres.
- Los usuarios autenticados con roles ADMIN y USER pueden consultar y filtrar talleres.

La validación que determina si un taller puede admitir inscripciones quedó preparada en la entidad Workshop mediante el método canAcceptEnrollments(). Su integración efectiva con el proceso de inscripción se realizará durante el desarrollo del requerimiento 2.3.

### Errores identificados

- Respuesta 401 Unauthorized al intentar iniciar sesión con la cuenta de administrador inicial.
- Respuesta 400 Bad Request al intentar crear un taller sin configurar correctamente el cuerpo JSON de la petición en Postman.

### Soluciones aplicadas

Para el problema de autenticación, se revisó el funcionamiento de DataInitializer, AuthService y la configuración de las credenciales del administrador.

Se identificó que la modificación de las variables de entorno no actualiza automáticamente las credenciales de un administrador que ya existe en la base de datos. Sin embargo, no se confirmó que esta fuera la causa exacta del error de autenticación.

Como alternativa para continuar con las pruebas, se crearon cuentas de prueba con roles ADMIN y USER directamente en MySQL, utilizando contraseñas cifradas mediante BCrypt.

Posteriormente, se comprobó el inicio de sesión y la generación correcta de tokens JWT.

Para solucionar el error 400 Bad Request durante la creación de talleres, se configuró correctamente el cuerpo de la petición mediante la opción Body, raw y JSON de Postman, enviando los atributos requeridos por WorkshopRequest.

### Validaciones técnicas realizadas

- Arranque correcto de Spring Boot.
- Inicio de sesión exitoso con los roles ADMIN y USER.
- Generación y utilización de tokens JWT.
- Creación de talleres mediante POST con respuesta 201 Created.
- Consulta del listado completo de talleres mediante GET.
- Consulta individual de talleres mediante su identificador.
- Filtrado de talleres por estado y categoría.
- Actualización de la información de un taller mediante PUT con respuesta 200 OK.
- Cambio de estado operativo mediante PATCH.
- Comprobación del cálculo dinámico de los cupos disponibles.
- Rechazo de capacidades negativas mediante respuesta 400 Bad Request.
- Rechazo de solicitudes con campos obligatorios faltantes.
- Rechazo de estados inexistentes y valores nulos.
- Comprobación de la respuesta 404 Not Found al consultar la actualización de un taller inexistente.
- Simulación de cupos ocupados mediante consultas SQL en MySQL.
- Comprobación de la regla de negocio que impide reducir la capacidad máxima por debajo de los cupos ocupados, obteniendo una respuesta 409 Conflict.
- Verificación de los permisos de consulta para el rol USER.
- Rechazo de operaciones POST, PUT y PATCH realizadas por el rol USER mediante respuestas 403 Forbidden.
- Rechazo de consultas sin autenticación mediante respuesta 401 Unauthorized.

### Prompts reconstruidos a partir de los temas trabajados

- Explícame cómo calcular los cupos disponibles sin almacenar información redundante en la base de datos.

- Implementar WorkshopRepository y las consultas necesarias para filtrar talleres por estado y categoría.

- Explícame cómo construir los DTOs de solicitud y respuesta para el módulo de talleres.

- Implementar la creación de talleres mediante WorkshopService y WorkshopController.

- Continuemos analizando el requerimiento de consulta y filtrado de talleres mediante GET.

- Implementar la actualización de talleres mediante PUT y el cambio de estado mediante PATCH, manteniendo la misma metodología de aprendizaje.

- ¿Cómo podemos impedir que la capacidad máxima de un taller sea inferior a los cupos ocupados?

- ¿Cómo podemos preparar la entidad Workshop para impedir inscripciones cuando el taller esté CANCELADO o FINALIZADO?

- Explícame cómo manejar las excepciones de negocio y devolver los códigos HTTP correspondientes.

- Configurar SecurityConfig para que únicamente el ADMIN pueda crear y modificar talleres.

- Creamos una cuenta de prueba para probar los postman

- Realizar pruebas negativas para comprobar las validaciones de los DTOs.

- Comprobar la regla de negocio de capacidad simulando cupos ocupados directamente en MySQL.

- Verifiquemos que el rol USER pueda consultar talleres, pero no crearlos, modificarlos ni cambiar su estado.


### Resultados obtenidos

Se completó la implementación de los endpoints correspondientes a la creación, consulta, filtrado, actualización y cambio de estado de los talleres.

Las pruebas funcionales, las validaciones de datos, las reglas de negocio relacionadas con la capacidad y las restricciones de acceso mediante roles fueron ejecutadas localmente y confirmadas por el desarrollador.

Queda pendiente confirmar la verificación final de persistencia después de reiniciar la aplicación y la publicación del commit correspondiente.

### Evidencia de control de versiones

Rama: feat/luisabreo-workshops.

Commit: pendiente de registrar.

Mensaje de commit propuesto: feat(workshops): implement workshop management, filtering and status updates.

## 4 de diciembre de 2026 — Integración de autenticación y gestión de talleres

### Asistencia solicitada

- Comparación de las ramas feat/juandavid-auth y feat/luisabreo-workshops.
- Planificación de una estrategia de integración segura mediante Git Merge.
- Creación de una rama de respaldo y una rama temporal de integración.
- Resolución de conflictos en SecurityConfig.java.
- Unificación del manejo global de excepciones.
- Adaptación del módulo de talleres a la configuración de Swagger y OpenAPI.
- Diagnóstico de problemas de sincronización de dependencias en Visual Studio Code.
- Diagnóstico de problemas de conexión con MySQL.
- Ejecución guiada de pruebas de regresión.

### Archivos intervenidos

- SecurityConfig.java
- WorkshopService.java
- WorkshopController.java
- GlobalExceptionHandler.java (eliminado para evitar duplicidad).
- .env (configuración local excluida del repositorio).
- AI_USAGE.md

### Soluciones aplicadas

- Integración de la configuración de seguridad desarrollada por Juan, conservando los permisos del módulo de talleres y el manejo de DispatcherType.ERROR.
- Centralización del manejo de excepciones mediante ApiExceptionHandler.java.
- Sustitución de ResponseStatusException por ResourceNotFoundException en WorkshopService.
- Incorporación de la configuración CORS al entorno local.
- Incorporación de las anotaciones Tag, SecurityRequirement, Operation, ApiResponses y ApiResponse en WorkshopController.
- Corrección del envío del token JWT desde Swagger mediante el esquema bearerAuth.
- Documentación de los cinco endpoints del módulo de talleres.

### Validaciones técnicas realizadas

- Compilación exitosa mediante Gradle.
- Resolución de los conflictos registrados por Git.
- Arranque del proyecto integrado.
- Acceso a Swagger UI.
- Autenticación mediante JWT con los roles ADMIN y USER.
- Consulta, filtrado y actualización de talleres.
- Cambio de estado operativo de talleres.
- Verificación de las restricciones de acceso según el rol.
- Comprobación de las respuestas HTTP 404 y 409 mediante el nuevo manejador de excepciones.
- Verificación del funcionamiento del módulo de usuarios.
- Ejecución de pruebas de regresión de ambos módulos.

### Prompts reconstruidos a partir de los temas trabajados

- Integrar correctamente los cambios de la rama de mi compañero con los cambios de mi módulo
- Compara los proyectos actualizados e identifica posibles conflictos.
- Ayúdame a resolver los conflictos de SecurityConfig.java.
- ¿Cómo podemos unificar los manejadores de excepciones sin afectar el módulo de talleres?
- ¿Por qué Visual Studio Code muestra errores de Swagger si Gradle compila correctamente?
- Swagger devuelve 401 Unauthorized cuando no deberia, solucion optima
- Revisa el proyecto actualizado y ayúdame a documentar correctamente WorkshopController siguiendo el estilo de mi compañero.
- Guíame en las pruebas de regresión de ambos módulos.

### Resultados obtenidos

Se integraron los módulos de autenticación, usuarios y gestión de talleres en una rama temporal, conservando las funcionalidades desarrolladas por ambos integrantes.

Las pruebas de regresión fueron ejecutadas localmente y confirmadas por el desarrollador.

### Evidencia de control de versiones

- Rama de origen: feat/juandavid-auth.
- Rama de destino: feat/luisabreo-workshops.
- Rama de respaldo: backup/luisabreo-workshops.
- Rama de integración: integration/auth-workshops.
- Commit de integración: pendiente de registrar.
- Mensaje: merge: se une la parte de juan david con la de luis.

## 4 de diciembre de 2026 — Gestión de inscripciones y cupos (Requerimiento 2.3)

### Asistencia solicitada

- Entidad Enrollment y sus relaciones con User y Workshop.
- Implementación de restricciones de unicidad y consultas derivadas de Spring Data JPA.
- Diseño de DTOs para el historial de inscripciones y el listado de asistentes.
- Comprensión del bloqueo pesimista, el aislamiento READ_COMMITTED y las transacciones.
- Configuración de permisos mediante Spring Security y JWT.
- Preparación de pruebas funcionales, negativas, de concurrencia y de integración.
- Configuración de una base de datos aislada para pruebas con JUnit y MySQL.
- Implementación y revisión de una prueba de fallo controlado de persistencia.

### Archivos intervenidos

- Workshop.java
- WorkshopRepository.java
- WorkshopService.java
- Enrollment.java
- EnrollmentRepository.java
- EnrollmentResponse.java
- EnrollmentAttendeeResponse.java
- EnrollmentService.java
- EnrollmentController.java
- SecurityConfig.java
- src/test/java/com/Campusland/campusTech_hub/service/EnrollmentServiceIntegrationTest.java
- src/test/resources/application-test.properties
- AI_USAGE.md

### Archivos revisados y reutilizados

- User.java
- Role.java
- UserRepository.java
- WorkshopResponse.java
- BusinessRuleException.java
- ResourceNotFoundException.java
- ApiExceptionHandler.java
- OpenApiConfig.java
- application.properties
- build.gradle

### Reglas de negocio implementadas

- Solo se permiten nuevas inscripciones en talleres existentes con estado PROGRAMADO y cupos disponibles.
- Un usuario no puede inscribirse dos veces en el mismo taller. Se aplica una validación de negocio y una restricción única sobre user_id y workshop_id.
- Cada inscripción registra su fecha de creación.
- La inscripción y la actualización del contador de cupos se gestionan dentro de una misma transacción.
- Cada usuario consulta exclusivamente sus propias inscripciones y solo puede cancelar las suyas.
- La cancelación se permite únicamente cuando el taller está PROGRAMADO y libera un cupo.
- Se impide superar la capacidad máxima o reducir el contador por debajo de cero.
- El rol USER puede inscribirse, consultar sus inscripciones y cancelar su participación.
- El rol ADMIN puede consultar el listado de asistentes por taller, sin exponer contraseñas ni hashes.

### Endpoints implementados

| Método | Endpoint | Rol | Respuesta exitosa |
| --- | --- | --- | --- |
| POST | /api/workshops/{workshopId}/enroll | USER | 201 Created |
| GET | /api/enrollments/my | USER | 200 OK |
| DELETE | /api/workshops/{workshopId}/enroll | USER | 204 No Content |
| GET | /api/workshops/{workshopId}/enrollments | ADMIN | 200 OK |

### Decisiones técnicas y soluciones aplicadas

- Se incorporaron los métodos canAcceptEnrollments(), occupySlot() y releaseSlot() en Workshop para centralizar las reglas de disponibilidad.
- Se utilizó PESSIMISTIC_WRITE en findByIdForUpdate() para serializar operaciones que modifican los cupos de un mismo taller, incluyendo cambios administrativos de capacidad y estado.
- Se utilizó READ_COMMITTED en las operaciones de inscripción y cancelación para evitar lecturas de una instantánea anterior a la adquisición del bloqueo en MySQL.
- Se reutilizó el mecanismo Dirty Checking de Hibernate y el manejo global de excepciones existente.
- Se obtuvo la identidad del participante a partir de Authentication.getName(), sin aceptar un identificador de usuario proporcionado por el cliente.
- Se eligió la eliminación física de la inscripción al cancelar. El historial conserva las inscripciones existentes, incluso de talleres finalizados, pero no las canceladas por el participante. Si se requiere auditoría histórica de cancelaciones, deberá ampliarse el modelo.
- Se detectó una diferencia entre los cupos ocupados simulados durante las pruebas del punto 2.2 y las inscripciones reales. Se corrigió el contador del taller de prueba antes de continuar.

### Validaciones técnicas realizadas

Las pruebas manuales fueron guiadas mediante Postman y Swagger y su avance fue confirmado por el desarrollador. Los resultados individuales de todas las solicitudes no se conservaron en este registro.

- Inscripción exitosa, rechazo de duplicados y consulta de inscripciones propias.
- Cancelación y liberación de cupos, rechazo de cancelaciones inexistentes o de otros usuarios.
- Rechazo de inscripciones sin cupos y de inscripciones o cancelaciones en estados no permitidos.
- Consulta de asistentes por el administrador y verificación de permisos por rol.
- Casos de respuestas HTTP 401, 403, 404 y 409.
- Pruebas guiadas de concurrencia mediante solicitudes simultáneas en PowerShell: competencia por el último cupo, inscripciones duplicadas y cancelaciones simultáneas. No se adjuntaron los resultados individuales de estas ejecuciones.
- Consultas SQL de consistencia entre occupied_slots y el número de inscripciones almacenadas.

### Pruebas de integración y fallo controlado

Se creó EnrollmentServiceIntegrationTest.java con @SpringBootTest y @ActiveProfiles("test"), utilizando la base de datos independiente campus_tech_test. La clase fija explícitamente la URL de pruebas y ddl-auto=update para evitar utilizar la base de desarrollo y conservar el esquema de pruebas.

- shouldLoadTestContext(): verifica la inyección del servicio y el catálogo de la conexión JDBC.
- shouldRollbackWhenEnrollmentFails(): crea un usuario y un taller temporales, instala un trigger BEFORE INSERT sobre enrollments y ejecuta el servicio real de inscripción. El trigger genera intencionalmente SQLSTATE 45000 con el mensaje Fallo controlado de inscripcion.
- Se verifica que, después del fallo, el taller conserve cero cupos ocupados y cinco disponibles y no exista una inscripción para el usuario.
- Se elimina el trigger y los registros temporales mediante un bloque finally.

Comando ejecutado:

```powershell
.\gradlew.bat test --tests "*EnrollmentServiceIntegrationTest" --info
```

Resultado registrado el 4 de diciembre de 2026:

- Java 21 y perfil test activos.
- Conexión JDBC a campus_tech_test confirmada.
- Consulta de bloqueo del taller e intento de INSERT registrados por Hibernate.
- Error esperado de MySQL: código 1644, SQLSTATE 45000.
- BUILD SUCCESSFUL in 23s.
- Limpieza del trigger, usuario y taller temporales comprobada mediante consultas SQL y capturas de pantalla.

La prueba demuestra que un INSERT fallido no deja cambios persistidos en los cupos ni en las inscripciones. El registro no muestra un UPDATE del taller ejecutado antes del fallo, por lo que no demuestra la reversión de un UPDATE previamente enviado a MySQL.

Para reproducirla se requiere MySQL activo, la base campus_tech_test, las variables de entorno necesarias y permisos para crear y eliminar triggers. Se recomienda utilizar una instancia de pruebas aislada, sin ejecuciones concurrentes sobre el mismo esquema durante el uso del trigger. No se modificó la lógica de producción para introducir el fallo.

### Prompts reconstruidos a partir de los temas trabajados

- ¿Cómo podemos diseñar Enrollment y relacionar usuarios con talleres evitando inscripciones duplicadas?
- ¿Cómo podemos actualizar los cupos de forma atómica y evitar sobrecupos cuando dos usuarios se inscriben simultáneamente?
- Ayúdame a gestionar la inscripción, el historial personal, la cancelación y el listado de asistentes.
- Revisa los permisos de SecurityConfig y documenta los endpoints necesarios para su comprension
- Guíame en las pruebas funcionales y negativas mediante Postman y Swagger.
- ¿Cómo podemos probar solicitudes simultáneas y verificar la consistencia de los cupos?
- Ayúdame a configurar una base de datos independiente y una prueba de integración para comprobar el comportamiento ante un fallo de persistencia.

### Resultados obtenidos

Se implementaron los cuatro endpoints del requerimiento 2.3, reutilizando la autenticación, el manejo de excepciones y la configuración OpenAPI integrados anteriormente. La IA proporcionó explicaciones, propuestas de código, comandos y estrategias de prueba; el desarrollador incorporó los cambios, ejecutó las pruebas localmente y compartió los resultados de la prueba de integración para su revisión.

### Evidencia de control de versiones

- Rama: feat/luisabreo-workshops.
- Commit del requerimiento 2.3: pendiente de registrar.
- Mensaje de commit propuesto: feat(enrollments): implementar inscripciones, cupos y pruebas de integracion.

# Registro de uso de IA

Este archivo registra las asistencias de IA que intervienen en el proyecto, incluidos los paquetes de herramientas creados para su frontend.

## 2026-12-02 — Paquete local de Claude Code para el frontend

- Agente/modelo: Codex (GPT-6).
- Prompts utilizados:
  - «Quiero que me armes un paquete de herramientas y skills para Claude en el formato de tu preferencia para que desarrolle el frontend de este proyecto, que solo se use en el chat que yo elija y el directorio del proyecto, quiero que sea minimalista, que tenga animaciones limpias, y sobre todo que se vea impactante, innovador y revolucionario».
  - «Continúa con la creación del paquete de herramientas y skills para Claude Code que definimos en esta conversación. Debe quedar limitado al chat y directorio del proyecto que yo elija. Usa el documento de requisitos adjunto como referencia».
  - «C:\Users\solan\Documents\proyectos\springboot\proyecto springboot\CampusTech este es el proyecto».
- Referencia funcional: documento de requisitos del proyecto adjunto, especialmente la especificación del frontend y el entregable AI_USAGE.md.
- Archivos intervenidos:
  - tools/claude-campustech-frontend/.claude-plugin/plugin.json
  - tools/claude-campustech-frontend/README.md
  - tools/claude-campustech-frontend/Start-CampusTechClaude.ps1
  - tools/claude-campustech-frontend/skills/frontend-workflow/SKILL.md
  - tools/claude-campustech-frontend/skills/visual-design/SKILL.md
  - tools/claude-campustech-frontend/skills/api-jwt/SKILL.md
  - tools/claude-campustech-frontend/skills/motion-accessibility/SKILL.md
  - tools/claude-campustech-frontend/skills/frontend-review/SKILL.md
  - AI_USAGE.md
- Validaciones aplicadas: inspección del estado inicial del repositorio y de su estructura; revisión de la documentación oficial de Claude Code para el formato de plugin, skills de invocación manual, carga por sesión y modo restringido; revisión estática de los archivos del paquete. No se ejecutaron pruebas, compilación, servidor local ni «claude plugin validate».
- Alcance: no se editaron clases Java, configuración Spring, Gradle ni base de datos. El paquete reserva el código de interfaz para frontend/ y carga sus skills solo desde el lanzador de sesión.

## 2026-12-02 — Corrección del selector de Claude Code

- Agente/modelo: Codex (GPT-6).
- Prompt utilizado: captura enviada por el usuario mostrando el error al ejecutar Start-CampusTechClaude.ps1.
- Causa: Get-Command devolvía dos ejecutables llamados claude; el lanzador tomaba Source como arreglo y PowerShell intentaba ejecutarlo como una sola ruta.
- Archivos intervenidos: tools/claude-campustech-frontend/Start-CampusTechClaude.ps1 y AI_USAGE.md.
- Validaciones aplicadas: se confirmó que PowerShell descubre dos rutas y que la ruta de WinGet responde con Claude Code 2.1.317, compatible con el mínimo configurado. No se inició otra sesión de Claude ni se ejecutaron pruebas o compilaciones.

## 2026-12-02 — Primera versión del frontend estático

- Agente/modelo: Claude Code (Claude Opus 5.5), app de escritorio, siguiendo el README y las skills de tools/claude-campustech-frontend.
- Prompts utilizados (resumen fiel):
  - Seguir el README y la skill frontend-workflow; trabajar solo en frontend/ y AI_USAGE.md; no tocar backend ni Gradle; revisar la estructura y pedir aprobación antes de editar o ejecutar comandos.
  - Crear el frontend en frontend/ guiado por el README, las skills y el documento de requisitos (pegado en el chat); entrevistar con una pregunta por mensaje; presentar un plan y esperar aprobación; implementar por etapas.
  - Decisiones de la entrevista: index.html (login) + app.html con secciones por hash; papel claro con barra de tinta; catálogo como lista editorial por fecha; detalle en vista propia; navegación inferior fija en móvil; inscribirse directo y cancelar con confirmación; Usuarios solo con formulario de creación; JSON en inglés, interfaz en español y estados PROGRAMADO/EN_CURSO/FINALIZADO/CANCELADO.
  - «Aprobado, empieza».
- Archivos intervenidos:
  - frontend/index.html, frontend/app.html, frontend/css/styles.css
  - frontend/js/config.js, frontend/js/api.js, frontend/js/session.js, frontend/js/ui.js, frontend/js/login.js, frontend/js/app.js
  - frontend/js/views/catalog.js, frontend/js/views/workshop.js, frontend/js/views/workshop-form.js, frontend/js/views/enrollments.js, frontend/js/views/users.js
  - AI_USAGE.md
- Supuestos de contrato (el backend aún no tiene controladores ni DTOs): API en http://localhost:8080; login {email, password} → {token, type, email, name, role}; taller con id, title, description, mentor, category, dateTime, maxCapacity, occupiedSeats/availableSeats, status; inscripciones con workshopId o workshop.id y enrolledAt; creación de usuarios en POST /api/users (configurable en js/config.js).
- Validaciones aplicadas: revisión estática del código contra la checklist de la skill frontend-review (alcance, sin dependencias, datos del servidor insertados como texto, reglas de inscripción, foco y reduced motion). No se ejecutó el frontend, ni un servidor local, ni pruebas, ni se probó contra la API, que todavía no existe.
- Alcance: no se modificaron archivos del backend, Gradle, configuración ni el paquete tools/.

## 2026-12-02 — Revisión del frontend en navegador

- Agente/modelo: Claude Code (Claude Opus 5.5).
- Prompt utilizado: «Sí, revísalo» (aprobación para abrir frontend/ en el navegador integrado y revisar el diseño).
- Método: servidor estático local temporal (python -m http.server 5500 sobre frontend/) y navegador integrado de la app. Como el backend aún no tiene endpoints, las vistas autenticadas se probaron sustituyendo fetch en la consola del navegador con datos simulados; esa simulación no se guardó en el código.
- Comprobado: login con error de red/CORS; catálogo, filtros y estado vacío; detalle USER con inscribirse, cancelar con diálogo (foco inicial en «Volver») y avisos; Mis inscripciones; ADMIN con cambio de estado (PATCH con cabecera Bearer), crear y editar taller, inscritos, creación de usuario con éxito y con error 409; bloqueo visual de rutas por rol; vista móvil 375 px sin scroll horizontal y con barra inferior.
- Correcciones:
  - frontend/app.html, frontend/js/ui.js, frontend/js/views/workshop.js: id duplicado «status» entre el selector de estado y la zona de avisos (los avisos se escribían dentro del selector); las zonas pasan a toast-status/toast-alert y el selector a w-status.
  - frontend/js/views/workshop.js: la lista de inscritos sale de la columna principal para que en móvil el panel de acciones aparezca antes.
- No verificado: integración con la API real, CORS real, lectores de pantalla y dispositivos físicos.

## 2026-12-02 — Modo demo del frontend

- Agente/modelo: Claude Code (Claude Opus 5.5).
- Prompts utilizados: «dame las credenciales de prueba para poder acceder» (no existen: el ADMIN inicial se define en el .env del backend y aún no hay endpoint de login) y «Sí, modo demo».
- Cambio: modo demo explícito y señalado, activado solo con los botones «Demo como USER» / «Demo como ADMIN» del login. Simula la API en sessionStorage con las reglas del documento (inscripción solo en PROGRAMADO con cupo y sin duplicado, cancelación solo en PROGRAMADO, permisos por rol, 400/403/404/409). Muestra un aviso permanente de datos simulados y se borra al cerrar sesión. Con una sesión real el cliente sigue usando solo la API.
- Archivos intervenidos: frontend/js/demo.js (nuevo), frontend/js/api.js, frontend/js/login.js, frontend/js/app.js, frontend/index.html, frontend/app.html, frontend/css/styles.css, AI_USAGE.md.
- Validaciones aplicadas: script de comprobación con Node (fuera del repositorio) sobre las reglas de demo.js, que pasó; node --check de los módulos modificados; el servidor local sirve demo.js. La interfaz se abrió en Brave para revisión manual del usuario; no se inspeccionó desde este agente.

## 2026-12-02 — Recorte al alcance de la rama feat/cristian-frontend-user

- Agente/modelo: Claude Code (Claude Opus 5.5).
- Prompts utilizados: el usuario indicó su tarea («Frontend: Catálogo e inscripciones — Rama: feat/cristian-frontend-user — Listado y filtros de talleres, detalle, cupos disponibles, inscripción, cancelación, mis inscripciones y visualización de asistentes para ADMIN») y preguntó si el trabajo se había salido de ese marco; respuesta «Sí, recorta».
- Cambio: rama nueva desde main solo con el alcance asignado. Se dejaron fuera el login (index.html, login.js; lo desarrolla otra rama), la gestión ADMIN de talleres (crear, editar y cambiar estado), la creación de usuarios y el modo demo. Ese trabajo sigue en la rama feat/cristian-front y en un git stash local; no forma parte de esta rama, así que las entradas anteriores de este registro que lo mencionan describen trabajo de esa otra rama.
- Archivos de esta rama: frontend/app.html, frontend/css/styles.css, frontend/js/config.js, frontend/js/api.js, frontend/js/session.js, frontend/js/ui.js, frontend/js/app.js, frontend/js/views/catalog.js, frontend/js/views/workshop.js, frontend/js/views/enrollments.js, AI_USAGE.md.
- Integración pendiente: app.html espera que el login guarde la sesión con saveSession() de js/session.js (clave localStorage «campustech.session», con token, name, email y role) y redirija a app.html.
- Validaciones aplicadas: node --check de todos los módulos y búsqueda de referencias al código retirado. Las vistas conservadas no cambiaron su lógica respecto a la revisión en navegador anterior; esta versión recortada no se ejecutó en un navegador.

## 2026-12-02 — Propuesta de login animado (rama local feat/cristian-login-propuesta)

- Agente/modelo: Claude Code (Claude Opus 5.5).
- Prompt utilizado (resumen fiel): generar el login como propuesta usando las skills de tools/claude-campustech-frontend y también GSAP y three.js, siempre que siga los lineamientos del proyecto; impactante, animado, minimalista y con la paleta de colores.
- Decisiones del usuario: sin librerías (GSAP y three.js contradicen las skills del paquete y el «JS puro» del documento, así que el efecto se hizo con Canvas 2D, CSS y Web Animations API); la propuesta va en una rama local propia porque el login es tarea de otro integrante.
- Cambio: frontend/index.html, frontend/css/login.css, frontend/js/login.js y frontend/js/login-scene.js. Plano de puntos en perspectiva que ondula y sigue al ratón, con algunos puntos lima pulsando; titular revelado por líneas, formulario con entrada suave, error animado y salida breve antes de redirigir. Con movimiento reducido no hay animaciones y la escena se dibuja fija. Mantiene el contrato de sesión de js/session.js y POST /api/auth/login.
- Validaciones aplicadas: node --check de los módulos; script con Node (fuera del repositorio) que ejecuta la escena sobre un canvas simulado en 810×900 y 375×420 y comprueba que los puntos quedan dentro del lienzo y bajo el titular, y que el bucle de animación continúa. La página se abrió en Brave para revisión del usuario; el agente no la vio renderizada.

## 2026-12-02 — Rediseño de la propuesta de login

- Agente/modelo: Claude Code (Claude Opus 5.5), con los criterios de la skill design-taste-frontend contra el diseño genérico (sin su pipeline de fotos y verificaciones en Chrome, pensado para webs de empresa).
- Prompt utilizado: «No me gusta, luce muy IA, hazla más atractiva e impactante».
- Cambio: el plano de puntos (js/login-scene.js, eliminado) se sustituye por un letrero de paletas tipo tablero de estación (js/login-board.js): las celdas giran por letras al azar hasta formar «CAMPUSTECH» y, en lima, categorías de ejemplo del documento (Spring Boot, Bases de Datos, Frontend, Mentorías), con reloj local real y botón para pausar. Formulario sobre papel con campos de línea inferior y botón con flecha. Con movimiento reducido el letrero aparece fijo y el botón de pausa se oculta. Archivos: frontend/index.html, frontend/css/login.css, frontend/js/login.js, frontend/js/login-board.js.
- Validaciones aplicadas: node --check; script con Node (fuera del repositorio) sobre un DOM simulado que comprueba que las filas llegan a su texto, que la fila de categorías rota, que la pausa la detiene y que con movimiento reducido el texto aparece de inmediato. La página se abrió en Brave para revisión del usuario; el agente no la vio renderizada.

## 2026-12-02 — Login tipográfico editorial

- Agente/modelo: Claude Code (Claude Opus 5.5) como coordinador; el rediseño lo escribió un subagente con Claude Fable 5.2, a petición del usuario («Hazlo con Fable 5.2»).
- Prompts utilizados: «Otro rumbo»; ante cuatro direcciones propuestas, el usuario eligió la tipográfica editorial: «Haz la primera pero no descartes las otras».
- Cambio: página mayormente en papel, con «Campus / Tech» enorme y recortado por el borde izquierdo, una línea en serif que describe la plataforma y el formulario en columna con una regla de tinta. Única animación decorativa: el nombre sube detrás de su máscara al cargar (380 ms); con movimiento reducido es estático. El h1 accesible es «CampusTech: talleres y mentorías técnicas del campus». Se retiró el letrero de paletas (js/login-board.js), que sigue en el historial de la rama. Archivos: frontend/index.html, frontend/css/login.css, frontend/js/login.js.
- Validaciones aplicadas: node --check de login.js, búsqueda de referencias al letrero retirado y revisión del código por el coordinador. Las medidas se calcularon a partir de las métricas de las fuentes; ningún agente vio la página renderizada. Se abrió en Brave para revisión del usuario.

## 2026-12-02 — Login con agenda de la semana

- Agente/modelo: Claude Code (Claude Opus 5.5) como coordinador; el diseño lo escribió un subagente con Claude Fable 5.2.
- Prompt utilizado: «No me gusta, cambia a otra propuesta» (sobre la versión editorial); se tomó la siguiente dirección ya propuesta, la agenda de la semana.
- Cambio: panel de tinta con la semana actual como horario (lunes a viernes con fechas reales, hoy marcado, franjas de 08:00 a 18:00) y bloques decorativos de talleres y mentorías que se encienden en lima en aproximadamente 1 s al cargar; después solo se mueve una línea con la hora real. El formulario va sobre papel. Los bloques son decorativos y solo usan las categorías de ejemplo del documento; no se muestran talleres, mentores ni cupos inventados. Con movimiento reducido todo aparece fijo. Archivos: frontend/index.html, frontend/css/login.css, frontend/js/login.js, frontend/js/login-agenda.js (nuevo).
- Validaciones aplicadas: node --check de login.js y login-agenda.js; comprobación con Node (fuera del repositorio) de la lógica de fechas sobre el módulo real: semana de lunes a viernes, día actual, fines de semana, horas límite y cambio de año. Ningún agente vio la página renderizada; se abrió en Brave para revisión del usuario.

## 2026-12-02 — Login oscuro centrado

- Agente/modelo: Claude Code (Claude Opus 5.5) como coordinador; el diseño lo escribió un subagente con Claude Fable 5.2.
- Prompt utilizado: «Otra propuesta» (sobre la agenda de la semana); se tomó la siguiente dirección ya propuesta, oscuro centrado.
- Cambio: pantalla completa en tinta con el formulario centrado y poco texto. Única animación de entrada: una línea lima de 1px que dibuja el contorno del formulario (SVG con pathLength="1" y stroke-dashoffset, 720 ms) y se ajusta sola al tamaño del formulario. Foco en lima, error en #FF8A7A y autocompletado oscuro. Con movimiento reducido el contorno aparece ya dibujado. Se retiró js/login-agenda.js, que sigue en el historial. Archivos: frontend/index.html, frontend/css/login.css, frontend/js/login.js.
- Validaciones aplicadas: node --check de login.js y búsqueda de referencias al módulo retirado. Los contrastes son estimaciones del subagente, no mediciones. Ningún agente vio la página renderizada; se abrió en Brave para revisión del usuario.

## 2026-12-02 — Prototipo de login con agenda semanal (alta fidelidad)

- Agente/modelo: Claude Code (Claude Opus 5.5) como coordinador; el prototipo lo escribió un subagente con Claude Fable 5.2.
- Prompt utilizado: brief del usuario para un prototipo interactivo de alta fidelidad: paleta carbón, lima y marfil; logo «CampusTech»; en escritorio, agenda semanal (Spring Boot, Frontend, Bases de Datos) junto al formulario; en móvil, una columna con prioridad para el formulario y la agenda compacta; animación sutil con bloques escalonados, línea de tiempo y hoy en lima; estados vacío, foco, error y procesando; respeto al movimiento reducido. La imagen de referencia que mencionaba el brief no llegó.
- Cambio: el login vuelve a la agenda semanal con el formulario controlado por data-state (idle, loading o error), aria-invalid y aria-describedby en error, y foco devuelto a la contraseña. Nueva página de muestra frontend/prototipo-login.html con escritorio (1440×900) y móvil (390×844) en iframes escalados y los cuatro estados en copias estáticas; a petición del usuario («deja la vista del demo completa, quita la explicacion») se retiró el texto explicativo. Archivos: frontend/index.html, frontend/css/login.css, frontend/js/login.js, frontend/js/login-agenda.js, frontend/prototipo-login.html.
- Validaciones aplicadas: node --check de login.js y login-agenda.js; un script de Node fuera del repositorio comprueba weekState y los estados de login.js; búsqueda de URLs externas e innerHTML, sin resultados; el servidor local devuelve 200 en ambas páginas. Ningún agente vio la página renderizada; se abrió en Brave para revisión del usuario.

## 2026-12-02 — Ajustes al prototipo de login por comentarios del equipo

- Agente/modelo: Claude Code (Claude Opus 5.5).
- Prompt utilizado: comentario de un compañero que el usuario trajo: los campos de correo y contraseña se confunden con el fondo del formulario, y el rango «30 nov – 4 dic» debería cambiarse o quitarse. Luego, «hazlo».
- Cambio: los campos tienen fondo blanco en reposo (antes era transparente); el foco sigue marcado con el borde de 2 px en tinta. Se quitó de la cabecera el rango de fechas de la semana, porque la agenda ya muestra cada día con su número. Archivos: frontend/css/login.css, frontend/index.html, frontend/js/login.js, frontend/js/login-agenda.js. También se actualizó la copia publicada en GitHub Pages (repositorio propio del usuario, crisolano/campustech-login-prototipo).
- Validaciones aplicadas: node --check de ambos módulos, búsqueda de referencias al rango retirado y el script de comprobación de weekState y de los estados de login.js. No se vio renderizado; se abrió en Brave para revisión del usuario.

## 2026-12-02 — Campos del login sin borde negro

- Agente/modelo: Claude Code (Claude Opus 5.5).
- Prompt utilizado: «quita el borde negro de los cuadros para ingresar credenciales».
- Cambio: el borde de los campos en reposo pasa a la línea clara del papel (#D9D4C7) y al pasar el cursor a gris claro; el foco ya no usa tinta, sino un borde gris (#59616B) de 2 px, para que siga viéndose qué campo está activo. El estado de error mantiene el rojo. Archivo: frontend/css/login.css. Se actualizó también la copia en GitHub Pages.
- Validaciones aplicadas: revisión del CSS. No se vio renderizado; se abrió en Brave para revisión del usuario.

## 2026-12-03 — Rediseño del login en Figma y paso a código

- Agente/modelo: Claude Code (Claude Opus 5.5) con el conector de Figma (MCP).
- Prompts utilizados: «Conéctate a Figma y mejora el diseño del login»; después, prototipo interactivo con animaciones («Añade las animaciones del 1 al 4 y también las últimas que dijiste que no recomiendas, pero siempre y cuando no te salgas del marco»); por último, «pásalo al código del login y súbelo a mi rama para que mi compañero pueda trabajar y hacer la de él a partir de la mía».
- Cambio en Figma: archivo «CampusTech · Login» en la cuenta del usuario, con variables de color del proyecto, componentes (campo, botón, bloque de agenda, marca de la hora) y prototipo de escritorio y móvil.
- Cambio en código: titular en dos líneas; agenda con columna de hoy teñida, bloques con horario, mentorías con nombre y borde discontinuo, horas cada dos y tipografía del sistema en lugar de monoespaciada; formulario sin el rótulo «Acceso», con subtítulo, ejemplo de correo, campos blancos de radio 8 px y botón carbón con texto lima; en móvil, panel «Esta semana» con horas bajo las filas. Animaciones: entrada del titular y del formulario, temblor único de 4 px al fallar, marca de la hora que late despacio, hover sutil en los bloques; todo se desactiva con movimiento reducido. Archivos: frontend/css/login.css, frontend/index.html, frontend/js/login.js, frontend/js/login-agenda.js, frontend/prototipo-login.html.
- Validaciones aplicadas: node --check de ambos módulos, script de comprobación de weekState y de los estados de login.js, y capturas con Edge sin interfaz a 1440×900 y a 390 px (vía la página de prototipo) comparadas con el diseño de Figma.

## 2026-12-03 — Bloques de hoy translúcidos para que se vea la línea de la hora

- Agente/modelo: Claude Code (Claude Opus 5.5).
- Prompt utilizado: «puedes cambiar un poco el color de las tareas para hoy, se vuelve invisible la línea de la hora».
- Cambio: los bloques del día actual pasan de relleno lima sólido a lima translúcido (16 %) con borde y nombre en lima, y horario en gris claro; así la línea lima de «ahora» se distingue al cruzarlos. Archivo: frontend/css/login.css. También se actualizó la copia en GitHub Pages.
- Validaciones aplicadas: captura con Edge sin interfaz a 1440×900. Se abrió en Brave para revisión del usuario.

## 2026-12-03 — Diseño del login aplicado al catálogo e inscripciones

- Agente/modelo: Claude Code (Claude Opus 5.5).
- Prompt utilizado: «termina mi trabajo siguiendo el diseño ya planteado, usando figma»; al agotarse el límite del plan gratuito de Figma, «sigue en código».
- Cambio: catálogo, detalle del taller, mis inscripciones y tabla de inscritos (ADMIN) con el mismo sistema que el login: tipografía del sistema, tarjetas blancas de radio 8 px, fecha como en la agenda (día de la semana, número grande, mes y hora), estados en píldora con punto, selects blancos con flecha, pestañas con indicador lima y titulares grandes sin rótulo superior. Además, login.js acepta la respuesta real del backend (accessToken y tokenType). Archivos: frontend/css/styles.css, frontend/js/ui.js, frontend/js/login.js, frontend/js/views/catalog.js, enrollments.js y workshop.js.
- Validaciones aplicadas: node --check de los módulos, script de comprobación del login y capturas con Edge sin interfaz contra una API simulada fuera del repositorio (catálogo en escritorio y 390 px, detalle como USER y como ADMIN, mis inscripciones). El backend aún no tiene endpoints de talleres ni de inscripciones.

## 2026-12-03 — Pantallas del catálogo e inscripciones en Penpot

- Agente/modelo: Claude Code (Claude Opus 5.5) con el conector de Penpot (MCP local, plugin abierto en Brave sobre el archivo «Nuevo Archivo 1»).
- Prompt utilizado: «Usa el conector de Penpot […] Pasa a Penpot las pantallas de mi parte del frontend de CampusTech (rama feat/cristian-frontend), siguiendo el mismo sistema de diseño del login. Trabaja solo en Penpot: no toques el código, el backend ni Gradle.» con la lista de archivos de referencia, componentes, pantallas a 1440 y 390 px y datos de ejemplo.
- Cambio en Penpot: biblioteca con los 13 colores de styles.css y 15 estilos de texto (Inter en lugar de Segoe UI Variable Display, que Penpot no incluye); componentes con variantes: píldora de estado (Programado, En curso, Finalizado, Cancelado), botón (primario, secundario, peligro, deshabilitado y sus versiones sobre tinta, en tamaño normal y pequeño), select con flecha, etiqueta «✓ Inscrito», barra de cupos (papel y tinta, con y sin cupos), tarjeta de taller (escritorio y móvil × Inscribirme, deshabilitado, Inscrito, Cancelar, sin acción), barra superior (escritorio con pestañas e indicador lima, móvil) y pestañas fijas abajo para móvil. Pantallas a 1440 y 390 px: catálogo (USER) con filtros y 5 talleres, detalle del taller (USER con Inscribirme y con Cancelar inscripción), detalle (ADMIN) con la tabla «Inscritos (3)» y mis inscripciones. En código no se cambió nada.
- Validaciones aplicadas: exportación PNG de cada pantalla y comparación con las medidas, colores y textos de frontend/css/styles.css, ui.js y las vistas (la API simulada de la sesión anterior ya no existía). Diferencias conocidas: la tipografía (Inter) y que en el detalle ninguna pestaña queda activa, como en app.js.

## 2026-12-04 — Catálogo e inscripciones conectados a los DTO reales y rediseño de UX

- Agente/modelo: Claude Code (Claude Opus 5.5 como coordinador; el desarrollo y diseño, con un subagente Claude Fable 5.2).
- Prompt utilizado: «termina de desarrollar mi parte del proyecto, quiero que el diseño sea amigable con el del login, que sea intuitivo y tenga una excelente UX, déjalo listo para vincular con el resto de las partes, mejora y desarrolla el diseño usando fable 5,2».
- Cambio: el frontend usa los nombres reales de los DTO de feat/luisabreo-workshops (mentorName, scheduledAt, availableSlots, occupiedSlots; la inscripción trae el taller embebido; inscritos con name, email y enrolledAt). Catálogo agrupado por semana con fecha estilo agenda, búsqueda por título o mentor, filtros con «Limpiar filtros», cupos en tres estados, inscripción sin recargar la vista; detalle con panel de acción y motivo cuando no se puede inscribir; «Mis inscripciones» en próximas y anteriores; tabla de inscritos apilada en móvil; esqueleto de carga y estados vacíos y de error con salida. Archivos: frontend/css/styles.css, frontend/js/api.js, ui.js y views/catalog.js, enrollments.js y workshop.js. No se tocaron el login, app.js ni session.js (para fusionar sin conflictos con brayan-frontend-admin).
- Validaciones aplicadas: node --check de los módulos y pruebas con Edge sin interfaz contra una API simulada fuera del repositorio (inscribir y cancelar en las tres vistas, 1440 y 390 px, casos extremos de datos, sin errores de consola ni desborde). No se probó contra el backend real.

## 2026-12-04 — Branding de Campuslands en el login y la app

- Agente/modelo: Claude Code (Claude Opus 5.5) con Claude in Chrome para leer la paleta pública de campuslands.com.
- Prompt utilizado: «usa mi sesión de camper campus abierta y los logos que te envié, cambia el branding de la página y usa la paleta de campuslands oficial».
- Cambio: paleta oficial tomada de las variables CSS de campuslands.com (tinta #111, azul de marca #0076b7/#006ba7, celeste #56b4ff, morado #5e39da) y tipografía Poppins; el acento lima pasa a celeste (token --accent, con alias --lime para las hojas admin de brayan-frontend-admin), el botón principal a azul de marca y «En curso» a morado. Logo oficial de Campuslands (SVG de campuslands.com, el mismo de los logos enviados) en el login y la barra superior, con «CampusTech» como nombre del producto, y favicon con el casco en azul. Archivos: frontend/css/styles.css, frontend/css/login.css, frontend/index.html, frontend/app.html y frontend/assets/.
- Validaciones aplicadas: capturas con Edge sin interfaz a 1440 y 390 px (login, catálogo, detalle como USER y ADMIN) contra la API simulada, sin errores de consola; contraste del azul sobre blanco 5.8:1 y del celeste solo sobre tinta.

## 2026-12-04 — Frontend integrado (rama feat/frontend-integrado) con diseño tipo portal de campers

- Agente/modelo: Claude Code (Claude Opus 5.5 como coordinador, unió las ramas); el rediseño y la revisión de la API, con un subagente Claude Fable 5.2 usando las skills make-interfaces-feel-better, emil-design-eng, break-ui y web-design-guidelines.
- Prompt utilizado: «revisa la rama de brayan, quiero que conectes todo el frontend en una rama aparte y deja listo todo completo para conectar con el back, haz que Fable 5.2 mejore el diseño usando las skills y mantente al margen con la paleta, también quiero que cambies las vistas user y admin para que se parezcan más a la página principal de campus».
- Cambio: unión de feat/cristian-frontend con brayan-frontend-admin (se conservan app.js y session.js de Brayan como base). Armazón oscuro tipo portal: menú lateral con íconos y píldora morada activa (barra inferior en móvil), barra superior con avatar de iniciales, ruta Inicio por rol con saludo y tarjetas (USER: próximas inscripciones, talleres abiertos, próxima sesión; ADMIN: talleres por estado, cupos ocupados, sin cupo y accesos rápidos), listado «Administrar talleres» con edición por fila, rutas desconocidas con mensaje propio. Solo colores oficiales de Campuslands. Correcciones frente a los DTO: la edición ya no exige fecha futura (WorkshopUpdateRequest no tiene @Future), aviso en cliente de capacidad menor que los ocupados y uso del WorkshopResponse del PATCH de estado. Archivos: frontend/app.html, css/styles.css, css/admin-*.css, js/app.js, js/ui.js, js/views/home.js (nuevo), admin-users.js, admin-workshops.js y workshop.js.
- Validaciones aplicadas: node --check de los módulos y recorrido con Playwright en Edge contra una API simulada fuera del repositorio, entrando por el login como USER y ADMIN (inscribir, cancelar, crear usuario con error de validación, crear y editar taller, cambiar estado, inscritos), a 1440 y 390 px, sin errores de consola ni desborde. No se probó contra el backend real.

## 2026-12-04 — Login rediseñado: «la semana en órbita»

- Agente/modelo: Claude Code (Claude Opus 5.5 como coordinador); el rediseño, con un subagente Claude Fable 5.2 usando las skills frontend-design, emil-design-eng, make-interfaces-feel-better, break-ui y web-design-guidelines.
- Prompt utilizado: «el login aún se ve muy vibe coding, dale más personalidad» (se pidió Fable 5.3; se usó Fable 5.2, la versión disponible).
- Cambio: login completo sobre tinta, como la app. La agenda de ejemplo se reemplaza por una órbita semanal en SVG: los siete días sobre el arco de un disco, el tramo recorrido en celeste, el casco de Campuslands en la hora real y «Semana N» en el centro, todo con fechas reales (sin talleres inventados). Campos oscuros con foco celeste, botón morado, indicador de carga en órbita dentro del botón; una sola animación de entrada y sin animaciones con movimiento reducido. Contrato del formulario y lógica de login.js sin cambios. Archivos: frontend/index.html, frontend/css/login.css, frontend/js/login-agenda.js y frontend/js/login.js (solo el import).
- Validaciones aplicadas: node --check, asserts de la lógica de semanas (cambio de año, semana 1), capturas con Edge a 320–1920 px y zoom 200 % sin desborde, estados de foco, carga, error (incluido un mensaje largo) y movimiento reducido, e inicio de sesión contra la API simulada hasta app.html#/inicio. Solo probado en Chromium.

## 2026-12-04 — Login «Carnet de camper» (rama feat/frontend-integrado)

- Agente/modelo: Claude Code (Claude Opus 5.5); la propuesta visual se generó con Fable 5.2 entre cuatro alternativas.
- Prompts utilizados: «el login aun se ve muy vibe coding, dale mas personalidad»; «no me gusta, dame mas propuestas para el login»; «me quedo con el carnet».
- Archivos intervenidos: frontend/index.html, frontend/css/login.css, frontend/js/login.js, frontend/js/login-agenda.js (eliminado), AI_USAGE.md.
- Cambios: el formulario pasa a ser un carnet que cuelga de una cinta (cabecera con el casco y CampusTech, cuerpo con los campos, talón con la nota de que no hay registro público). Se retira la órbita de la semana. Se mantiene el contrato de login.js (estados idle, loading y error; POST /api/auth/login; TokenResponse).
- Validaciones aplicadas: node --check de login.js; Playwright con Edge contra la API simulada a 1440 y 390 px: sin desbordamiento horizontal, error 401 mostrado en el carnet y login correcto que llega a app.html#/inicio. No se probó contra el backend real.

---

# Registro de la rama brayan-frontend-admin (administración)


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

