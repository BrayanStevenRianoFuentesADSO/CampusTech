# CampusTech

> Plataforma web para la gestión de talleres prácticos, mentorías técnicas e inscripciones en un entorno académico.

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

## Descripción del proyecto

CampusTech es una plataforma web desarrollada como proyecto académico en Campuslands, orientada a la administración, publicación e inscripción de talleres prácticos y mentorías técnicas.

El sistema permite gestionar usuarios, administrar talleres, consultar la disponibilidad de cupos y controlar las inscripciones mediante un sistema de autenticación y autorización basado en roles.

La aplicación utiliza una arquitectura Full Stack desacoplada, compuesta por una API REST desarrollada con Spring Boot y un cliente web desarrollado con HTML, CSS y JavaScript.

## Objetivos

- Centralizar la gestión de talleres y mentorías técnicas.
- Facilitar la inscripción de los participantes.
- Administrar la disponibilidad de cupos.
- Implementar un sistema seguro de autenticación y autorización.
- Garantizar el cumplimiento de las reglas de negocio.
- Aplicar buenas prácticas de desarrollo de software y trabajo colaborativo.

## Funcionalidades

### Administrador (ADMIN)

- Inicio y cierre de sesión.
- Registro de nuevos usuarios y administradores.
- Creación de talleres y mentorías.
- Edición de talleres existentes.
- Actualización del estado de los talleres.
- Consulta y filtrado de talleres.
- Visualización de los participantes inscritos.

### Usuario (USER)

- Inicio y cierre de sesión.
- Consulta del catálogo de talleres.
- Filtrado por categoría y estado.
- Visualización del detalle de cada taller.
- Consulta de cupos disponibles.
- Inscripción a talleres.
- Consulta de inscripciones personales.
- Cancelación de inscripciones.

## Tecnologías utilizadas

### Backend

- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- Spring Security
- Hibernate
- Jakarta Bean Validation
- JWT (JSON Web Token)
- BCrypt
- Gradle
- SpringDoc OpenAPI
- Swagger UI

### Frontend

- HTML5
- CSS3
- JavaScript ES6+
- Fetch API
- LocalStorage

### Base de datos

- MySQL

### Herramientas de desarrollo

- Docker
- Git
- GitHub
- Postman

## Arquitectura del sistema

CampusTech utiliza una arquitectura cliente-servidor desacoplada, en la cual el frontend se comunica con el backend mediante peticiones HTTP a una API REST.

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
| Controller | Recibir las solicitudes HTTP y retornar las respuestas de la API. |
| Service | Implementar la lógica y las reglas de negocio. |
| Repository | Gestionar el acceso a la base de datos. |
| Model | Representar las entidades del sistema. |
| DTO | Transferir información entre el cliente y el servidor. |
| Security | Gestionar la autenticación y autorización mediante JWT. |
| Config | Configurar e inicializar los componentes de la aplicación. |
| Exception | Centralizar el manejo de errores y excepciones. |

## Estructura general del proyecto

```text
CampusTech/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── build.gradle
│   └── gradlew.bat
│
├── frontend/
│   ├── index.html
│   ├── app.html
│   ├── css/
│   └── js/
│       └── views/
│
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

Un usuario puede realizar múltiples inscripciones y un taller puede contar con múltiples participantes.

## Reglas de negocio

- No se permite el registro público de usuarios.
- Solamente un administrador puede registrar nuevas cuentas.
- El administrador inicial se crea automáticamente al iniciar el backend.
- Los talleres se crean inicialmente con estado PROGRAMADO.
- La capacidad máxima de un taller debe ser mayor que cero.
- La capacidad máxima no puede ser inferior al número de cupos ocupados.
- Un usuario no puede inscribirse dos veces en el mismo taller.
- No se permiten inscripciones en talleres sin cupos disponibles.
- Las nuevas inscripciones solamente pueden realizarse en talleres programados.
- Las inscripciones y cancelaciones deben actualizar la disponibilidad de cupos.
- Las operaciones protegidas requieren un token JWT válido.
- Cada usuario únicamente puede acceder a las funcionalidades correspondientes a su rol.

### Estados de los talleres

| Estado | Descripción |
| --- | --- |
| PROGRAMADO | Taller planificado y disponible para inscripciones si cuenta con cupos. |
| EN_CURSO | Taller que se encuentra en desarrollo. |
| FINALIZADO | Taller que ha concluido. |
| CANCELADO | Taller cuya realización ha sido cancelada. |

## Seguridad

La aplicación implementa un sistema de seguridad basado en Spring Security y JSON Web Token (JWT).

Entre sus principales características se encuentran:

- Autenticación mediante correo electrónico y contraseña.
- Autorización basada en roles ADMIN y USER.
- Protección de endpoints.
- Almacenamiento seguro de contraseñas mediante BCrypt.
- Validación de tokens JWT.
- Configuración de políticas CORS.
- Manejo de errores de autenticación y autorización.
- Gestión del token desde el frontend.
- Eliminación de los datos de sesión al cerrar sesión.

## Instalación y ejecución

### 1. Requisitos previos

Antes de ejecutar el proyecto, es necesario contar con:

- Java JDK 21.
- Git.
- MySQL o Docker.
- Un editor de código o IDE.
- Live Server o Python para ejecutar el frontend.

### 2. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd CampusTech
git switch develop
```

### 3. Configurar la base de datos

Se puede utilizar una instancia local de MySQL o ejecutar una mediante Docker.

Ejemplo de creación de un contenedor MySQL:

```bash
docker run -d --name campustech-mysql -p 127.0.0.1:3306:3306 -e MYSQL_ROOT_PASSWORD=RootDevExample2026 -e MYSQL_DATABASE=CampusTech_db -e MYSQL_USER=campus -e MYSQL_PASSWORD=CampusDev2026 -v campustech_mysql_data:/var/lib/mysql mysql:8.0
```

Verificar que el contenedor se encuentra en ejecución:

```bash
docker ps
```

Si el contenedor ya existe:

```bash
docker start campustech-mysql
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` dentro del directorio `backend`.

La siguiente configuración contiene valores de ejemplo. Los nombres de las variables deben coincidir con los definidos en el archivo `application.properties` del proyecto.

```env
DB_URL=jdbc:mysql://localhost:3306/CampusTech_db
DB_USER=campus
DB_PASSWORD=CampusDev2026

ADMIN_NAME=Administrador
ADMIN_EMAIL=admin@campustech.com
ADMIN_PASSWORD=AdminCampus2026!

JWT_SECRET_BASE64=REEMPLAZAR_POR_UN_SECRETO_BASE64
JWT_ISSUER=campustech
JWT_AUDIENCE=campustech
JWT_TTL_SECONDS=3600

CORS_ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
```

Para generar una clave JWT aleatoria mediante Python:

```bash
python -c "import secrets, base64; print(base64.b64encode(secrets.token_bytes(64)).decode())"
```

Reemplazar el valor de `JWT_SECRET_BASE64` con el resultado obtenido.

Por motivos de seguridad, el archivo `.env` no debe subirse al repositorio remoto.

### 5. Ejecutar el backend

Desde Git Bash, ingresar al directorio correspondiente:

```bash
cd backend
```

Cargar las variables de entorno:

```bash
set -a
source .env
set +a
```

Ejecutar la aplicación en Windows:

```bash
./gradlew.bat bootRun
```

En Linux:

```bash
./gradlew bootRun
```

La dirección predeterminada del backend es:

```text
http://localhost:8080
```

### 6. Ejecutar el frontend

Abrir el directorio `frontend` mediante Visual Studio Code y ejecutar el archivo `index.html` utilizando la extensión Live Server.

También es posible utilizar Python:

```bash
cd frontend
python -m http.server 5500
```

Acceder a la aplicación mediante el navegador:

```text
http://localhost:5500
```

## Credenciales de acceso

El sistema crea automáticamente un usuario administrador inicial a partir de las variables de entorno configuradas.

Con los valores de ejemplo anteriores y una base de datos nueva, las credenciales previstas son:

| Campo | Valor |
| --- | --- |
| Correo electrónico | admin@campustech.com |
| Contraseña | AdminCampus2026! |
| Rol | ADMIN |

Estas credenciales son exclusivamente para pruebas locales.

Desde el panel de administración es posible registrar nuevos usuarios y administradores.

## Documentación de la API

La API REST cuenta con documentación interactiva mediante Swagger UI.

Una vez iniciado el backend, se puede acceder desde:

[Swagger UI](http://localhost:8080/swagger-ui.html)

## Endpoints principales

### Autenticación y usuarios

| Método | Endpoint | Descripción | Rol |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | Iniciar sesión. | Público |
| POST | `/api/users` | Registrar un nuevo usuario. | ADMIN |

### Talleres

| Método | Endpoint | Descripción | Rol |
| --- | --- | --- | --- |
| GET | `/api/workshops` | Consultar y filtrar talleres. | ADMIN / USER |
| GET | `/api/workshops/{id}` | Consultar un taller. | ADMIN / USER |
| POST | `/api/workshops` | Crear un taller. | ADMIN |
| PUT | `/api/workshops/{id}` | Actualizar un taller. | ADMIN |
| PATCH | `/api/workshops/{id}/status` | Cambiar el estado de un taller. | ADMIN |

### Inscripciones

| Método | Endpoint | Descripción | Rol |
| --- | --- | --- | --- |
| POST | `/api/workshops/{workshopId}/enroll` | Inscribirse en un taller. | USER |
| DELETE | `/api/workshops/{workshopId}/enroll` | Cancelar una inscripción. | USER |
| GET | `/api/enrollments/my` | Consultar las inscripciones propias. | USER |
| GET | `/api/workshops/{workshopId}/enrollments` | Consultar los participantes inscritos. | ADMIN |

### Autenticación de peticiones

Las solicitudes a endpoints protegidos deben incluir el token JWT obtenido durante el inicio de sesión.

```http
Authorization: Bearer <token>
Content-Type: application/json
```

## Manejo de errores

La aplicación utiliza códigos de estado HTTP para representar el resultado de las operaciones.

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

## Pruebas del sistema

Para comprobar el funcionamiento de la aplicación, se recomienda realizar las siguientes pruebas:

- Iniciar sesión con el administrador inicial.
- Registrar un usuario con rol USER.
- Crear un taller.
- Editar la información de un taller.
- Cambiar el estado de un taller.
- Consultar y filtrar el catálogo.
- Iniciar sesión con el usuario registrado.
- Realizar una inscripción.
- Verificar la actualización de los cupos disponibles.
- Intentar realizar una inscripción duplicada.
- Cancelar una inscripción.
- Consultar los participantes de un taller.
- Intentar realizar operaciones sin los permisos correspondientes.
- Comprobar el manejo de errores y las validaciones.

Para ejecutar las pruebas automatizadas disponibles en el backend:

```bash
./gradlew.bat test
```

En Linux:

```bash
./gradlew test
```

## Control de versiones

El desarrollo del proyecto se realizó mediante Git y GitHub, utilizando ramas individuales para distribuir las responsabilidades entre los integrantes del equipo.

La rama `develop` contiene la integración del frontend y el backend desarrollados por los integrantes.

Cada desarrollador trabajó sobre su propia rama, permitiendo mantener un historial de cambios organizado y facilitar la integración de funcionalidades.

## Integrantes del equipo

| Integrante | Área de desarrollo | Responsabilidad |
| --- | --- | --- |
| Juan David Perez Anaya | Backend | Autenticación, seguridad JWT y gestión de usuarios. |
| Brayan Steven Riaño Fuentes | Frontend | Inicio de sesión, navegación por roles, gestión de usuarios y administración de talleres. |
| Cristian Ferney Solano Chaparro | Frontend | Catálogo, detalle de talleres, inscripciones y visualización de asistentes. |
| Luis Alejandro Abreo Carrillo | Backend | Gestión de talleres, inscripciones, validación de cupos y reglas de negocio. |

### Ramas de desarrollo

| Integrante | Rama |
| --- | --- |
| Juan David Perez Anaya | `feat/juandavid-auth` |
| Brayan Steven Riaño Fuentes | `brayan-frontend-admin` |
| Cristian Ferney Solano Chaparro | `feat/cristian-frontend-user` |
| Luis Alejandro Abreo Carrillo | `feat/luisabreo-workshops` |

## Uso de inteligencia artificial

Durante el desarrollo del proyecto se utilizaron herramientas de inteligencia artificial como apoyo para la comprensión de conceptos, resolución de errores, revisión de código, documentación y desarrollo de funcionalidades.

El registro de estas actividades se encuentra documentado en el archivo:

[AI_USAGE.md](AI_USAGE.md)

Este documento contiene los prompts utilizados, las herramientas empleadas, los archivos intervenidos y las validaciones técnicas realizadas por los integrantes.

## Institución

**Campuslands**

Proyecto académico de Desarrollo de Software.

Año 2026.

---

<p align="center">
    <strong>CampusTech</strong><br>
    Conectando el aprendizaje con la tecnología.
</p>