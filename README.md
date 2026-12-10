# CampusTech

> Plataforma web para la gestión de talleres prácticos, mentorías técnicas e inscripciones en un entorno académico.

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2.0-6DB33F?logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![Gradle](https://img.shields.io/badge/Gradle-02303A?logo=gradle&logoColor=white)

## Descripción del proyecto

CampusTech es una plataforma web desarrollada como proyecto académico en Campuslands, orientada a la administración, publicación e inscripción de talleres prácticos y mentorías técnicas.

El sistema permite gestionar usuarios, administrar talleres, consultar la disponibilidad de cupos y controlar las inscripciones mediante un sistema de autenticación y autorización basado en roles.

La aplicación utiliza una arquitectura Full Stack desacoplada, compuesta por una API REST desarrollada con Spring Boot y un cliente web desarrollado con HTML, CSS y JavaScript puro.

## Objetivos

- Centralizar la gestión de talleres y mentorías técnicas.
- Facilitar la inscripción de los participantes.
- Administrar la disponibilidad de cupos.
- Implementar un sistema seguro de autenticación y autorización.
- Garantizar el cumplimiento de las reglas de negocio.
- Aplicar buenas prácticas de desarrollo de software.
- Implementar mecanismos de control de concurrencia.
- Promover el trabajo colaborativo mediante Git y GitHub.

## Funcionalidades

### Administrador (ADMIN)

- Inicio y cierre de sesión.
- Registro de nuevos usuarios y administradores.
- Creación de talleres y mentorías.
- Edición de talleres existentes.
- Actualización del estado de los talleres.
- Consulta y filtrado de talleres.
- Visualización de los participantes inscritos.
- Consulta de indicadores administrativos.
- Acceso a un panel de inicio administrativo.

### Usuario (USER)

- Inicio y cierre de sesión.
- Consulta del catálogo de talleres.
- Búsqueda y filtrado de talleres.
- Visualización del detalle de cada taller.
- Consulta de cupos disponibles.
- Inscripción a talleres.
- Consulta de inscripciones personales.
- Cancelación de inscripciones.
- Acceso a un panel de inicio personalizado.

## Tecnologías utilizadas

### Backend

| Tecnología | Propósito |
| --- | --- |
| Java 21 | Lenguaje de programación. |
| Spring Boot 4.2.0 | Framework principal del backend. |
| Spring Web MVC | Desarrollo de la API REST. |
| Spring Data JPA | Persistencia y acceso a datos. |
| Hibernate | Mapeo objeto-relacional. |
| Spring Security | Autenticación y autorización. |
| JWT | Gestión de tokens de autenticación. |
| BCrypt | Hash de contraseñas. |
| Jakarta Bean Validation | Validación de datos. |
| Lombok | Reducción de código repetitivo. |
| SpringDoc OpenAPI 3.2.1 | Documentación de la API. |
| Gradle | Gestión de dependencias y compilación. |
| JUnit | Pruebas automatizadas. |

### Frontend

- HTML5.
- CSS3.
- JavaScript ES6+.
- Fetch API.
- LocalStorage.
- Diseño responsive.
- Navegación mediante rutas hash.

### Base de datos

- MySQL 8.0.

### Herramientas de desarrollo

- Docker.
- Git.
- GitHub.
- Postman.
- Swagger UI.

## Arquitectura del sistema

CampusTech utiliza una arquitectura cliente-servidor desacoplada, en la cual el frontend se comunica con el backend mediante solicitudes HTTP a una API REST.

```mermaid
flowchart TD
    A[Usuario] --> B[Frontend]
    B <-->|HTTP / JSON / JWT| C[API REST - Spring Boot]
    C --> D[Controller]
    D --> E[Service]
    E --> F[Repository]
    F <--> G[(MySQL)]
```

### Arquitectura del backend

| Capa | Responsabilidad |
| --- | --- |
| Controller | Recibir solicitudes HTTP y retornar respuestas. |
| Service | Implementar la lógica y las reglas de negocio. |
| Repository | Gestionar el acceso a la base de datos. |
| Entity | Representar las entidades del sistema. |
| DTO | Transferir y validar información entre el cliente y el servidor. |
| Security | Gestionar la autenticación mediante JWT. |
| Config | Configurar la seguridad, CORS, Swagger e inicialización. |
| Exception | Centralizar el manejo de errores y excepciones. |

## Estructura del proyecto

```text
CampusTech/
├── backend/
│   ├── .env.example
│   ├── build.gradle
│   ├── settings.gradle
│   ├── gradlew
│   ├── gradlew.bat
│   ├── gradle/
│   └── src/
│       ├── main/
│       │   ├── java/com/Campusland/campusTech_hub/
│       │   │   ├── config/
│       │   │   ├── controller/
│       │   │   ├── dto/
│       │   │   ├── entity/
│       │   │   ├── exception/
│       │   │   ├── repository/
│       │   │   ├── security/
│       │   │   ├── service/
│       │   │   └── CampusTechHubApplication.java
│       │   └── resources/
│       │       ├── application.properties
│       │       └── application-example.properties
│       └── test/
│           ├── java/
│           └── resources/
│               └── application-test.properties
│
├── frontend/
│   ├── index.html
│   ├── app.html
│   ├── prototipo-login.html
│   ├── assets/
│   │   ├── campuslands-casco.svg
│   │   └── favicon.svg
│   ├── css/
│   │   ├── styles.css
│   │   ├── login.css
│   │   ├── admin-users.css
│   │   └── admin-workshops.css
│   └── js/
│       ├── api.js
│       ├── app.js
│       ├── config.js
│       ├── login.js
│       ├── session.js
│       ├── ui.js
│       └── views/
│           ├── admin-users.js
│           ├── admin-workshops.js
│           ├── catalog.js
│           ├── enrollments.js
│           ├── home.js
│           └── workshop.js
│
├── .gitignore
├── .gitattributes
├── AI_USAGE.md
└── README.md
```

## Modelo de datos

El sistema se encuentra organizado alrededor de tres entidades principales.

| Entidad | Descripción |
| --- | --- |
| User | Representa los usuarios registrados en la plataforma. |
| Workshop | Representa los talleres y mentorías disponibles. |
| Enrollment | Representa las inscripciones realizadas por los usuarios. |

### Relaciones entre entidades

```mermaid
erDiagram
    USER ||--o{ ENROLLMENT : realiza
    WORKSHOP ||--o{ ENROLLMENT : contiene
```

- Un usuario puede realizar múltiples inscripciones.
- Un taller puede contar con múltiples participantes.
- Cada inscripción pertenece a un único usuario y a un único taller.
- Existe una restricción de unicidad para impedir inscripciones duplicadas.

## Reglas de negocio

### Usuarios y autenticación

- No se permite el registro público de usuarios.
- Solamente un administrador puede registrar nuevas cuentas.
- El administrador inicial se crea automáticamente si no existe ningún usuario con rol ADMIN.
- No se permiten correos electrónicos duplicados.
- Las contraseñas se almacenan mediante hashes BCrypt.
- Las operaciones protegidas requieren un token JWT válido.
- Cada usuario solamente puede acceder a las funcionalidades correspondientes a su rol.

### Talleres

- Los talleres se crean inicialmente con estado PROGRAMADO.
- Los talleres se crean con cero cupos ocupados.
- La capacidad máxima debe ser mayor que cero.
- La capacidad máxima no puede reducirse por debajo del número de cupos ocupados.
- Los cupos disponibles se calculan dinámicamente.
- Solamente el administrador puede crear, editar y cambiar el estado de los talleres.
- El cambio de estado se realiza mediante una operación independiente de la edición general.

### Inscripciones

- Solamente los usuarios con rol USER pueden inscribirse.
- Las inscripciones únicamente se permiten en talleres PROGRAMADOS.
- El taller debe contar con cupos disponibles.
- No se permiten inscripciones duplicadas.
- Cada usuario solamente puede consultar y cancelar sus propias inscripciones.
- Las cancelaciones únicamente se permiten en talleres PROGRAMADOS.
- La cancelación elimina la inscripción y libera el cupo correspondiente.
- Solamente el administrador puede consultar los asistentes de un taller.
- Las operaciones de inscripción y actualización de cupos se ejecutan dentro de una misma transacción.
- Se utiliza bloqueo pesimista para controlar operaciones concurrentes.
- Se utiliza el nivel de aislamiento READ_COMMITTED en las operaciones de inscripción y cancelación.

### Estados de los talleres

| Estado | Descripción |
| --- | --- |
| PROGRAMADO | Taller planificado que admite inscripciones si dispone de cupos. |
| EN_CURSO | Taller que se encuentra en desarrollo. |
| FINALIZADO | Taller que ha concluido. |
| CANCELADO | Taller cuya realización ha sido cancelada. |

## Seguridad

La aplicación implementa un sistema de seguridad basado en Spring Security y JSON Web Token (JWT).

Sus principales características son:

- Autenticación mediante correo electrónico y contraseña.
- Autorización basada en roles ADMIN y USER.
- Protección de endpoints.
- Hash de contraseñas mediante BCrypt.
- Tokens JWT firmados mediante HS256.
- Validación de firma, emisor, audiencia y expiración del token.
- Configuración de políticas CORS.
- Sesiones sin estado en el backend.
- Manejo de errores de autenticación y autorización.
- Gestión del token desde el frontend.
- Eliminación de los datos de sesión al cerrar sesión.

Las restricciones visuales del frontend complementan la seguridad, pero la autorización definitiva se realiza en el backend.

## Instalación y ejecución

### 1. Requisitos previos

Antes de ejecutar el proyecto, es necesario contar con:

- Java JDK 21.
- Git.
- MySQL 8.0 o Docker.
- Un editor de código o IDE.
- Python o la extensión Live Server de Visual Studio Code.
- Conexión a Internet para descargar las dependencias iniciales.

No es necesario instalar Gradle manualmente, debido a que el proyecto incluye Gradle Wrapper.

### 2. Clonar el repositorio

```bash
git clone https://github.com/BrayanStevenRianoFuentesADSO/CampusTech.git
cd CampusTech
git switch main
```

La rama `main` está destinada a contener la versión definitiva de entrega.

Durante el desarrollo, la versión integrada del proyecto se encuentra en la rama `develop`.

Repositorio oficial:

https://github.com/BrayanStevenRianoFuentesADSO/CampusTech

### 3. Configurar la base de datos

La aplicación utiliza MySQL 8.0 como sistema de gestión de bases de datos.

Se puede utilizar una instalación local de MySQL o ejecutar una instancia mediante Docker.

#### Puertos disponibles

| Configuración | Puerto local | Puerto del contenedor |
| --- | --- | --- |
| Predeterminada | 3306 | 3306 |
| Alternativa | 3307 | 3306 |

Si el puerto 3306 se encuentra ocupado, puede utilizarse el puerto 3307.

#### Opción A: MySQL mediante Docker

Ejecutar el siguiente comando para crear un contenedor de desarrollo:

```bash
docker run -d --name campustech-mysql -p 127.0.0.1:3306:3306 -e MYSQL_ROOT_PASSWORD=RootDevExample2026 -e MYSQL_DATABASE=CampusTech_db -e MYSQL_USER=campus -e MYSQL_PASSWORD=CampusDev2026 -v campustech_mysql_data:/var/lib/mysql mysql:8.0
```

Si el puerto 3306 está ocupado, utilizar el siguiente comando en su lugar:

```bash
docker run -d --name campustech-mysql -p 127.0.0.1:3307:3306 -e MYSQL_ROOT_PASSWORD=RootDevExample2026 -e MYSQL_DATABASE=CampusTech_db -e MYSQL_USER=campus -e MYSQL_PASSWORD=CampusDev2026 -v campustech_mysql_data:/var/lib/mysql mysql:8.0
```

Ejecutar solamente uno de los dos comandos anteriores.

Las credenciales utilizadas corresponden a valores de ejemplo para pruebas locales.

Verificar que el contenedor se encuentre en ejecución:

```bash
docker ps
```

Consultar los registros del contenedor:

```bash
docker logs campustech-mysql
```

Si el contenedor ya existe y se encuentra detenido:

```bash
docker start campustech-mysql
```

No es necesario crear un nuevo contenedor si ya existe una instancia MySQL correctamente configurada.

#### Opción B: MySQL local

Acceder a MySQL mediante una cuenta administrativa y ejecutar:

```sql
CREATE DATABASE IF NOT EXISTS CampusTech_db;

CREATE USER IF NOT EXISTS 'campus'@'localhost'
IDENTIFIED BY 'CampusDev2026';

GRANT ALL PRIVILEGES ON CampusTech_db.*
TO 'campus'@'localhost';
```

Si el usuario ya existe, utilizar su contraseña correspondiente.

### 4. Configurar las variables de entorno

Desde la raíz del proyecto, ingresar al directorio del backend:

```bash
cd backend
```

Crear una copia del archivo `.env.example`.

En Git Bash o Linux:

```bash
cp .env.example .env
```

En PowerShell:

```powershell
Copy-Item .env.example .env
```

El archivo debe encontrarse en la siguiente ruta:

```text
backend/.env
```

Configurar el archivo con los siguientes valores de desarrollo:

```env
DB_URL=jdbc:mysql://localhost:3306/CampusTech_db
DB_USER=campus
DB_PASSWORD=CampusDev2026

ADMIN_NAME=Administrador
ADMIN_EMAIL=admin@campustech.com
ADMIN_PASSWORD=AdminCampus2026!

JWT_SECRET_BASE64=Q2FtcHVzVGVjaERldmVsb3BtZW50S2V5MjAyNi1Mb2NhbFRlc3Rz
JWT_ISSUER=campustech
JWT_AUDIENCE=campustech
JWT_TTL_SECONDS=3600

CORS_ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500,http://localhost:3000
```

Los valores anteriores constituyen una configuración de ejemplo para ejecución local. No corresponden a credenciales privadas del equipo.

La clave JWT publicada es exclusivamente demostrativa. Antes de utilizar la aplicación fuera de un entorno local de pruebas, debe reemplazarse por un secreto aleatorio privado.

Para generar un secreto seguro codificado en Base64:

```bash
python -c "import secrets, base64; print(base64.b64encode(secrets.token_bytes(64)).decode())"
```

El backend requiere una clave JWT que contenga al menos 32 bytes después de decodificar Base64.

Si se utiliza el puerto alternativo de MySQL, modificar la variable DB_URL:

```env
DB_URL=jdbc:mysql://localhost:3307/CampusTech_db
```

### Descripción de las variables de entorno

| Variable | Descripción |
| --- | --- |
| DB_URL | URL JDBC de conexión a MySQL. |
| DB_USER | Usuario de la base de datos. |
| DB_PASSWORD | Contraseña de la base de datos. |
| ADMIN_NAME | Nombre del administrador inicial. |
| ADMIN_EMAIL | Correo del administrador inicial. |
| ADMIN_PASSWORD | Contraseña del administrador inicial. |
| JWT_SECRET_BASE64 | Secreto utilizado para firmar los tokens JWT. |
| JWT_ISSUER | Emisor del token. |
| JWT_AUDIENCE | Audiencia del token. |
| JWT_TTL_SECONDS | Tiempo de validez del token en segundos. |
| CORS_ALLOWED_ORIGINS | Orígenes autorizados para acceder a la API. |

Spring Boot carga automáticamente el archivo `.env` mediante la siguiente configuración de `application.properties`:

```properties
spring.config.import=optional:file:./.env[.properties]
```

Por lo tanto, no es necesario exportar manualmente las variables cuando se ejecuta la aplicación desde el directorio `backend`.

El archivo `.env` debe mantenerse fuera del repositorio remoto.

### 5. Ejecutar el backend

Desde el directorio `backend`, ejecutar el Gradle Wrapper.

En Windows PowerShell:

```powershell
.\gradlew.bat bootRun
```

En Git Bash:

```bash
./gradlew.bat bootRun
```

En Linux:

```bash
chmod +x gradlew
./gradlew bootRun
```

Durante el inicio de la aplicación, Hibernate crea o actualiza las tablas correspondientes al modelo de datos.

Si no existe ningún administrador registrado, el sistema crea automáticamente el administrador inicial.

La API estará disponible en:

http://localhost:8080

Mantener abierta la terminal del backend mientras se utiliza la aplicación.

### 6. Ejecutar el frontend

Abrir una nueva terminal desde la raíz del proyecto:

```bash
cd frontend
```

Iniciar un servidor estático mediante Python:

```bash
python -m http.server 5500
```

En Linux, también puede utilizarse:

```bash
python3 -m http.server 5500
```

Acceder a la aplicación desde:

http://localhost:5500

También es posible ejecutar `frontend/index.html` mediante la extensión Live Server de Visual Studio Code.

El frontend utiliza la siguiente configuración en `frontend/js/config.js`:

```javascript
export const API_BASE_URL = 'http://localhost:8080';
```

Si se modifica el puerto del backend, debe actualizarse esta configuración.

El origen del frontend debe encontrarse incluido en la variable `CORS_ALLOWED_ORIGINS`.

## Credenciales de acceso

Con una base de datos nueva y la configuración de ejemplo proporcionada anteriormente, el administrador inicial tendrá las siguientes credenciales:

| Campo | Valor |
| --- | --- |
| Nombre | Administrador |
| Correo electrónico | admin@campustech.com |
| Contraseña | AdminCampus2026! |
| Rol | ADMIN |

Estas credenciales son exclusivamente para pruebas locales.

Desde el panel administrativo es posible registrar nuevas cuentas con los roles ADMIN y USER.

Si ya existe un administrador en la base de datos, modificar las variables de entorno no actualizará automáticamente sus credenciales.

## Documentación de la API

La API REST cuenta con documentación interactiva mediante SpringDoc OpenAPI y Swagger UI.

Una vez iniciado el backend, acceder a:

- Swagger UI: http://localhost:8080/swagger-ui.html
- OpenAPI JSON: http://localhost:8080/v3/api-docs

Swagger permite consultar los endpoints, parámetros, estructuras de solicitud, respuestas y requisitos de autenticación.

### Autenticación mediante Swagger

1. Ejecutar el endpoint `POST /api/auth/login`.
2. Introducir las credenciales del usuario.
3. Copiar el valor de `accessToken` de la respuesta.
4. Seleccionar el botón Authorize de Swagger.
5. Introducir el token en el esquema bearerAuth.
6. Ejecutar los endpoints permitidos según el rol.

## Endpoints de la API

### Autenticación y usuarios

| Método | Endpoint | Descripción | Rol | Respuesta exitosa |
| --- | --- | --- | --- | --- |
| POST | `/api/auth/login` | Iniciar sesión. | Público | 200 |
| POST | `/api/users` | Registrar un usuario. | ADMIN | 201 |

### Talleres

| Método | Endpoint | Descripción | Rol | Respuesta exitosa |
| --- | --- | --- | --- | --- |
| GET | `/api/workshops` | Consultar y filtrar talleres. | ADMIN / USER | 200 |
| GET | `/api/workshops/{id}` | Consultar un taller. | ADMIN / USER | 200 |
| POST | `/api/workshops` | Crear un taller. | ADMIN | 201 |
| PUT | `/api/workshops/{id}` | Actualizar un taller. | ADMIN | 200 |
| PATCH | `/api/workshops/{id}/status` | Cambiar el estado de un taller. | ADMIN | 200 |

El endpoint de consulta admite los parámetros opcionales `status` y `category`.

Ejemplo:

```http
GET /api/workshops?status=PROGRAMADO&category=Frontend
```

### Inscripciones

| Método | Endpoint | Descripción | Rol | Respuesta exitosa |
| --- | --- | --- | --- | --- |
| POST | `/api/workshops/{workshopId}/enroll` | Inscribirse en un taller. | USER | 201 |
| GET | `/api/enrollments/my` | Consultar las inscripciones propias. | USER | 200 |
| DELETE | `/api/workshops/{workshopId}/enroll` | Cancelar una inscripción. | USER | 204 |
| GET | `/api/workshops/{workshopId}/enrollments` | Consultar los participantes inscritos. | ADMIN | 200 |

### Autenticación de peticiones

Las solicitudes a endpoints protegidos deben incluir el token JWT obtenido durante el inicio de sesión.

```http
Authorization: Bearer <token>
Content-Type: application/json
```

## Manejo de errores

La aplicación centraliza el manejo de excepciones mediante `ApiExceptionHandler.java`.

Los errores de autenticación y autorización también son gestionados mediante Spring Security.

| Código | Descripción |
| --- | --- |
| 200 | Operación realizada correctamente. |
| 201 | Recurso creado correctamente. |
| 204 | Operación realizada sin contenido de respuesta. |
| 400 | Solicitud inválida. |
| 401 | Usuario no autenticado. |
| 403 | Permisos insuficientes. |
| 404 | Recurso no encontrado. |
| 409 | Conflicto con una regla de negocio. |
| 500 | Error interno del servidor. |

Las respuestas de error utilizan una estructura que incluye:

- timestamp.
- status.
- error.
- message.
- path.

## Pruebas del sistema

### Pruebas funcionales

Para comprobar el funcionamiento de la aplicación integrada, se recomienda ejecutar los siguientes casos:

#### Autenticación y usuarios

- Iniciar sesión con el administrador inicial.
- Intentar iniciar sesión con credenciales incorrectas.
- Registrar un usuario con rol USER.
- Intentar registrar un correo electrónico duplicado.
- Comprobar las restricciones de acceso por rol.
- Verificar el cierre de sesión.
- Comprobar el comportamiento de un token expirado.

#### Talleres

- Crear un taller.
- Editar la información de un taller.
- Cambiar su estado operativo.
- Consultar y filtrar el catálogo.
- Intentar registrar una capacidad inválida.
- Intentar reducir la capacidad por debajo de los cupos ocupados.
- Verificar las restricciones de administración.

#### Inscripciones

- Inscribirse en un taller programado.
- Verificar la actualización de los cupos disponibles.
- Intentar realizar una inscripción duplicada.
- Intentar inscribirse en un taller sin cupos.
- Intentar inscribirse en un taller no programado.
- Consultar las inscripciones personales.
- Cancelar una inscripción.
- Verificar la liberación del cupo.
- Consultar los participantes desde una cuenta ADMIN.
- Comprobar el comportamiento ante solicitudes concurrentes.

## Pruebas automatizadas

El backend incluye pruebas automatizadas mediante JUnit y Spring Boot Test.

### Clases de pruebas

| Clase | Propósito |
| --- | --- |
| CampusTechHubApplicationTests | Verificar la carga del contexto de Spring Boot. |
| EnrollmentServiceIntegrationTest | Verificar el contexto de pruebas y el comportamiento del servicio de inscripciones ante un fallo de persistencia. |

### Base de datos independiente

Las pruebas de integración de inscripciones utilizan una base de datos independiente llamada:

```text
campus_tech_test
```

Esta base de datos evita que las pruebas de inscripciones afecten los datos de desarrollo.

### Requisitos

- MySQL 8.0 en ejecución.
- Base de datos `campus_tech_test`.
- Archivo `backend/.env` configurado.
- Usuario MySQL con permisos sobre la base de datos de pruebas.
- Permisos para crear y eliminar triggers.
- Permisos para crear y actualizar tablas.
- Perfil de Spring Boot `test`.

### Crear la base de datos de pruebas

Si se utiliza el contenedor Docker creado anteriormente, acceder a MySQL:

```bash
docker exec -it campustech-mysql mysql -u root -p
```

Introducir la contraseña de administración configurada durante la creación del contenedor.

Ejecutar:

```sql
CREATE DATABASE IF NOT EXISTS campus_tech_test;

GRANT ALL PRIVILEGES ON campus_tech_test.*
TO 'campus'@'%';
```

Si se utiliza la instalación local de MySQL y el usuario creado anteriormente:

```sql
CREATE DATABASE IF NOT EXISTS campus_tech_test;

GRANT ALL PRIVILEGES ON campus_tech_test.*
TO 'campus'@'localhost';
```

Los permisos se limitan exclusivamente a la base de datos de pruebas.

### Configuración del perfil de pruebas

El archivo de configuración se encuentra en:

```text
backend/src/test/resources/application-test.properties
```

Su contenido es:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/campus_tech_test
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

La clase `EnrollmentServiceIntegrationTest` utiliza adicionalmente:

```java
@SpringBootTest(properties = {
    "spring.datasource.url=jdbc:mysql://localhost:3306/campus_tech_test",
    "spring.jpa.hibernate.ddl-auto=update"
})
@ActiveProfiles("test")
```

Las propiedades declaradas directamente en la clase tienen prioridad sobre las del archivo `application-test.properties`.

Por lo tanto, esta prueba de integración utiliza `ddl-auto=update`.

### Configuración de pruebas con el puerto 3307

Si MySQL utiliza el puerto 3307, actualizar la URL JDBC en los siguientes archivos:

```text
backend/src/test/resources/application-test.properties
```

```text
backend/src/test/java/com/Campusland/campusTech_hub/service/EnrollmentServiceIntegrationTest.java
```

La URL debe quedar de la siguiente manera:

```text
jdbc:mysql://localhost:3307/campus_tech_test
```

Es necesario actualizar ambos archivos porque la clase de integración define explícitamente la URL de conexión.

### Ejecutar la prueba de integración

Desde el directorio `backend`, ejecutar:

En Windows PowerShell:

```powershell
.\gradlew.bat test --tests "*EnrollmentServiceIntegrationTest" --info
```

En Git Bash:

```bash
./gradlew.bat test --tests "*EnrollmentServiceIntegrationTest" --info
```

En Linux:

```bash
./gradlew test --tests "*EnrollmentServiceIntegrationTest" --info
```

### Ejecutar todas las pruebas

La clase `CampusTechHubApplicationTests` no declara explícitamente el perfil de pruebas, por lo que utiliza la configuración general de la aplicación.

Para evitar que la ejecución completa utilice la base de datos de desarrollo, se recomienda establecer temporalmente DB_URL con la base de datos de pruebas.

En PowerShell:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/campus_tech_test"
.\gradlew.bat test
Remove-Item Env:DB_URL
```

En Git Bash:

```bash
DB_URL=jdbc:mysql://localhost:3306/campus_tech_test ./gradlew.bat test
```

En Linux:

```bash
DB_URL=jdbc:mysql://localhost:3306/campus_tech_test ./gradlew test
```

Si MySQL utiliza el puerto 3307, utilizar dicho puerto y aplicar previamente los cambios indicados en la configuración de las pruebas.

### Prueba de fallo controlado de persistencia

La clase `EnrollmentServiceIntegrationTest` contiene las siguientes pruebas:

- `shouldLoadTestContext()`.
- `shouldRollbackWhenEnrollmentFails()`.

La prueba de fallo controlado realiza el siguiente procedimiento:

1. Verifica la conexión a la base de datos `campus_tech_test`.
2. Crea un usuario y un taller temporales.
3. Instala un trigger temporal llamado `test_fail_enrollment`.
4. Ejecuta el servicio real de inscripción.
5. Provoca intencionalmente un error de persistencia.
6. Comprueba que la inscripción no haya sido almacenada.
7. Verifica que el taller conserve cero cupos ocupados y cinco disponibles.
8. Elimina el trigger y los registros temporales mediante un bloque finally.

El error SQLSTATE 45000 generado durante esta prueba es intencional.

El resultado registrado durante el desarrollo fue:

```text
BUILD SUCCESSFUL
```

La prueba demuestra que un INSERT fallido no deja cambios persistidos en las inscripciones ni en los cupos.

No demuestra la reversión de un UPDATE previamente ejecutado en MySQL.

Se recomienda ejecutar estas pruebas sobre una instancia aislada y evitar ejecuciones concurrentes sobre el mismo esquema mientras se utiliza el trigger temporal.

### Reporte de pruebas

Gradle genera un reporte HTML después de ejecutar las pruebas.

El reporte se encuentra en:

```text
backend/build/reports/tests/test/index.html
```

## Control de versiones

El desarrollo del proyecto se realizó mediante Git y GitHub, utilizando ramas individuales para distribuir las responsabilidades entre los integrantes.

### Ramas principales

| Rama | Propósito |
| --- | --- |
| `main` | Rama destinada a la entrega definitiva. |
| `develop` | Integración del frontend y backend. |

### Ramas individuales

| Integrante | Rama |
| --- | --- |
| Juan David Perez Anaya | `feat/juandavid-auth` |
| Brayan Steven Riaño Fuentes | `brayan-frontend-admin` |
| Cristian Ferney Solano Chaparro | `feat/cristian-frontend` |
| Luis Alejandro Abreo Carrillo | `feat/luisabreo-workshops` |

### Rama de integración del frontend

```text
feat/frontend-integrado
```

Esta rama se utilizó para integrar las funcionalidades del frontend administrativo y del frontend de usuarios antes de su incorporación a `develop`.

## Integrantes del equipo

| Integrante | Área de desarrollo | Responsabilidades |
| --- | --- | --- |
| Juan David Perez Anaya | Backend | Autenticación, seguridad JWT, gestión de usuarios y creación del administrador inicial. |
| Brayan Steven Riaño Fuentes | Frontend | Inicio de sesión, gestión de sesiones, navegación por roles, registro de usuarios y administración de talleres. |
| Cristian Ferney Solano Chaparro | Frontend | Catálogo, filtros, detalle de talleres, inscripciones, visualización de asistentes e integración visual. |
| Luis Alejandro Abreo Carrillo | Backend | Gestión de talleres, inscripciones, validación de cupos, concurrencia y pruebas de integración. |

## Uso de inteligencia artificial

Durante el desarrollo del proyecto se utilizaron herramientas de inteligencia artificial como apoyo para:

- Análisis de requerimientos.
- Aprendizaje de conceptos técnicos.
- Generación y revisión de código.
- Diseño de interfaces.
- Resolución de errores.
- Configuración del entorno de desarrollo.
- Integración de módulos.
- Preparación de pruebas.
- Elaboración de documentación.

El registro de estas actividades se encuentra disponible en:

[AI_USAGE.md](AI_USAGE.md)

Cada integrante es responsable de comprender, revisar, adaptar y validar el código incorporado al proyecto.

Las revisiones estáticas y las pruebas con datos simulados no sustituyen las pruebas funcionales contra el backend real.

## Institución

**Campuslands**

Proyecto académico de Desarrollo de Software.

Año 2026.

---

<p align="center">
    <strong>CampusTech</strong><br>
    Conectando el aprendizaje con la tecnología.
</p>


## Examen 

Calificación Rápida de Talleres Finalizados

Alcance: 1 entidad simple, 1 POST con Bean Validation y 1 consulta derivada.


Requerimientos Técnicos

1.  Entidad (WorkshopRating): Crear una entidad con id, score (Integer), comment (String, máximo 200 caracteres) y relación @ManyToOne con Workshop y User.


2. DTO (record): Crear RatingRequest(@NotNull @Min(1) @Max(5) Integer score, @Size(max = 200) String comment).


3. Endpoint (POST /api/workshops/{workshopId}/ratings — Solo USER):


    Verificar que el taller exista (404) y que su estado sea FINALIZADO; de lo contrario, responder 409 Conflict.


    Verificar mediante consulta derivada en el repositorio (existsByUserIdAndWorkshopId) que el usuario haya estado inscrito en ese taller (409 Conflict si no estuvo inscrito).


    Guardar la calificación y retornar 201 Created.