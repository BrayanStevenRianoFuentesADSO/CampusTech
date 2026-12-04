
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