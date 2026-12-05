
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