# Taller Preparatorio: Módulo de Recursos y Material de Apoyo por Taller

**Proyecto:** CampusTech Hub · **Rama:** `feat/taller-preparatorio` · **Fecha:** 10/12/2026

Este documento explica cómo se implementó cada punto del taller preparatorio: la entidad y su repositorio, los DTOs con `record`, la lógica de negocio con excepciones personalizadas, los endpoints REST protegidos por rol con JWT, la documentación en Swagger y el flujo de commits atómicos.

La misma información está en PDF: [taller-preparatorio-recursos.pdf](taller-preparatorio-recursos.pdf).

### ¿De qué trata el taller?

En CampusTech Hub los mentores y administradores necesitan publicar **material de apoyo** para cada taller: enlaces a repositorios de código, diapositivas o guías PDF. Los estudiantes los consultan antes o después de la sesión.

El módulo no guarda archivos, solo **enlaces** (título + URL) asociados a un taller. Un taller puede tener muchos recursos, y cada recurso pertenece a un solo taller.

El ejercicio recorre todas las capas de una API Spring Boot, en el mismo orden en que viaja una petición:

```text
Cliente (Swagger / frontend)
   │  JSON + token JWT
   ▼
SecurityConfig ──► ¿tiene el rol correcto? si no: 401 / 403
   ▼
Controller ──────► valida el JSON con @Valid; si falla: 400
   ▼
Service ─────────► aplica las reglas de negocio; si fallan: 404 / 409
   ▼
Repository ──────► guarda o consulta en MySQL
   ▼
Entity ──────────► la tabla workshop_resources
```

Cada sección de este documento corresponde a una de esas capas.

## 1. Archivos creados y modificados

Esta tabla es el mapa del cambio: qué archivo se tocó en cada capa. Sirve para revisar el trabajo o para repetirlo en el examen sin olvidar ninguna pieza.

Rutas relativas a `backend/src/main/java/com/Campusland/campusTech_hub/`.

| Capa | Archivo | Qué hace |
|---|---|---|
| Modelo | `entity/WorkshopResource.java` | Entidad JPA, tabla `workshop_resources`. |
| Repositorio | `repository/WorkshopResourceRepository.java` | `JpaRepository` + `findByWorkshopId`. |
| DTO | `dto/ResourceRequest.java` | Record de entrada con Bean Validation. |
| DTO | `dto/ResourceResponse.java` | Record de salida con `fromEntity()`. |
| Servicio | `service/WorkshopResourceService.java` | Reglas 404 / 409, inyección por constructor. |
| Controlador | `controller/WorkshopResourceController.java` | POST y GET con `@Operation`. |
| Seguridad | `config/SecurityConfig.java` (modificado) | POST solo ADMIN; GET ADMIN y USER. |
| Prueba | `backend/src/test/.../service/WorkshopResourceServiceTest.java` | 5 pruebas unitarias con Mockito. |

## 2. Modelo y persistencia (punto A)

**De qué trata:** definir cómo se guarda un recurso en la base de datos y cómo se consulta.

- La **entidad** es una clase Java que JPA/Hibernate convierte en una tabla. Cada atributo es una columna.
  - `id` con `GenerationType.IDENTITY`: MySQL genera el número automáticamente (autoincremento).
  - `nullable = false` y `length`: la base de datos no acepta valores vacíos ni textos más largos de lo permitido. Es la última barrera: aunque alguien se salte la validación de la API, la tabla rechaza el dato.
  - `@ManyToOne`: muchos recursos pertenecen a un taller. `@JoinColumn(name = "workshop_id")` crea la clave foránea que los une.
  - `FetchType.LAZY`: al leer un recurso no se trae el taller completo de la base de datos hasta que se necesita. Evita consultas de más.
- El **repositorio** es una interfaz: Spring Data escribe la implementación sola.
  - Al extender `JpaRepository` ya se tienen `save`, `findById`, `findAll`, `delete`, etc.
  - `findByWorkshopId` es una **consulta derivada**: Spring lee el nombre del método y genera el SQL (`WHERE workshop_id = ?`) sin escribirlo a mano.

Se usó el paquete `entity` del proyecto (el PDF del taller lo llama `model`) para respetar la estructura existente. Se siguió el mismo estilo de `Enrollment`: Lombok `@Getter`, constructor protegido para JPA y un constructor de negocio.

```java
@Entity
@Table(name = "workshop_resources")
public class WorkshopResource {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String title;

    @Column(name = "resource_url", nullable = false, length = 255)
    private String resourceUrl;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "workshop_id", nullable = false)
    private Workshop workshop;
}
```

```java
public interface WorkshopResourceRepository extends JpaRepository<WorkshopResource, Long> {
    List<WorkshopResource> findByWorkshopId(Long workshopId);
}
```

## 3. Contratos de entrada y salida (punto B)

**De qué trata:** separar lo que el cliente envía y recibe de la entidad interna. Esos objetos se llaman **DTOs** (Data Transfer Objects).

- **¿Por qué no devolver la entidad directamente?** La entidad tiene la relación con `Workshop`. Serializarla expondría datos internos del taller y podría provocar errores con la carga `LAZY`. El DTO devuelve solo lo necesario: el `workshopId`, no el taller entero.
- **`record` de Java:** una clase inmutable en una línea. Java genera el constructor, los getters (`title()`), `equals`, `hashCode` y `toString`. Es ideal para datos que solo viajan.
- **`ResourceRequest`** (entrada) lleva las reglas de **Bean Validation**:
  - `@NotBlank`: no acepta `null`, `""` ni solo espacios.
  - `@Size(max = …)`: los mismos límites de la tabla, para rechazar el dato antes de llegar a la base de datos con un mensaje claro.
- **`ResourceResponse`** (salida) tiene un método `fromEntity` que convierte la entidad en DTO. Así la conversión vive en un solo lugar.

```java
public record ResourceRequest(
        @NotBlank(message = "El título es obligatorio") @Size(max = 100) String title,
        @NotBlank(message = "La URL es obligatoria")    @Size(max = 255) String resourceUrl) {
}

public record ResourceResponse(Long id, String title, String resourceUrl, Long workshopId) {
    public static ResourceResponse fromEntity(WorkshopResource resource) { ... }
}
```

## 4. Lógica de negocio (punto C)

**De qué trata:** el servicio es donde viven las reglas del negocio. El controlador solo recibe y responde, y el repositorio solo guarda. Las decisiones ("¿se puede agregar este recurso?") se toman aquí.

- **Inyección por constructor:** las dependencias llegan como parámetros del constructor y se guardan en campos `final`. Es la forma recomendada:
  - deja claro qué necesita la clase;
  - impide que queden en `null`;
  - permite probarla creando el objeto a mano con *mocks*, como hace `WorkshopResourceServiceTest`, sin levantar Spring.
- **`@Transactional`:** todo el método se ejecuta como una sola operación en la base de datos. Si algo falla a mitad de camino, no queda nada a medias. En la consulta se usa `readOnly = true`, que le dice a Hibernate que no habrá cambios y lo hace más liviano.
- **Excepciones personalizadas:** en vez de devolver códigos HTTP desde el servicio, se lanza una excepción con significado de negocio:
  - `ResourceNotFoundException`: "eso no existe" (404).
  - `BusinessRuleException`: "existe, pero la regla no lo permite" (409).

  El `@RestControllerAdvice` las traduce a la respuesta HTTP. Así el servicio no sabe nada de HTTP.
- **La regla del taller cancelado:** no tiene sentido publicar material de un taller que no se va a dictar. Por eso se responde **409 Conflict**: la petición está bien formada, pero choca con el estado actual del taller.

`WorkshopResourceService` recibe `WorkshopResourceRepository` y `WorkshopRepository` solo por constructor (sin `@Autowired` en atributos).

| Método | Regla | Respuesta |
|---|---|---|
| `addResource` (`@Transactional`) | El taller no existe → `ResourceNotFoundException` | 404 Not Found |
| | El taller está `CANCELADO` → `BusinessRuleException` | 409 Conflict |
| | Caso válido: guarda y devuelve `ResourceResponse` | 201 Created |
| `getResourcesByWorkshop` (`readOnly`) | El taller no existe → `ResourceNotFoundException` | 404 Not Found |
| | `findByWorkshopId` mapeado a `List<ResourceResponse>` | 200 OK |

## 5. Controlador REST y seguridad (punto D)

**De qué trata:** exponer el servicio como endpoints HTTP, decidir quién puede usar cada uno y documentarlos para Swagger.

- **Ruta anidada** `/api/workshops/{workshopId}/resources`: indica que los recursos son "hijos" de un taller. El `{workshopId}` llega al método con `@PathVariable`.
- **`ResponseEntity`:** permite elegir el código de estado. El POST devuelve **201 Created** (se creó algo nuevo) y el GET **200 OK**.
- **`@Valid`:** activa las reglas de `ResourceRequest`. Si fallan, Spring lanza `MethodArgumentNotValidException` antes de entrar al método, y el manejador global responde **400**.
- **Seguridad por roles con JWT:** el cliente manda `Authorization: Bearer <token>`. El filtro JWT lee el token y obtiene el rol del usuario. Luego `SecurityConfig` compara ese rol con la regla de la ruta:
  - sin token o con token inválido → **401 Unauthorized** (no sabemos quién eres);
  - token válido pero rol insuficiente → **403 Forbidden** (sabemos quién eres, pero no puedes);
  - las reglas filtran por **método HTTP**. Por eso la misma ruta es solo ADMIN para escribir (POST) y ADMIN o USER para leer (GET).
- **`@Operation` / `@ApiResponses`:** son de springdoc-openapi. Generan la documentación que se ve en Swagger UI, con la descripción de cada endpoint y los códigos que puede responder.
- **`@RestControllerAdvice`:** un único lugar que atrapa las excepciones de todos los controladores y las convierte en un JSON de error uniforme (`timestamp`, `status`, `error`, `message`, `path`).

| Endpoint | Rol | Estado | `@Operation` summary |
|---|---|---|---|
| `POST /api/workshops/{workshopId}/resources` | ADMIN | 201 | Agregar material de apoyo a un taller |
| `GET /api/workshops/{workshopId}/resources` | ADMIN, USER | 200 | Listar materiales de un taller |

- El cuerpo del POST se valida con `@Valid`.
- En `SecurityConfig` se agregaron `requestMatchers(HttpMethod.POST, ...).hasRole("ADMIN")` y `requestMatchers(HttpMethod.GET, ...).hasAnyRole("ADMIN", "USER")`.
- No hizo falta tocar `ApiExceptionHandler`: ya capturaba `MethodArgumentNotValidException` (400), `ResourceNotFoundException` (404) y `BusinessRuleException` (409).

## 6. Verificación (autoevaluación)

**De qué trata:** comprobar que cada regla responde el código correcto. Cada caso de la tabla prueba una capa distinta:

- 400 prueba la validación del DTO;
- 404 y 409 prueban las reglas del servicio;
- 201 y 200 prueban el camino feliz;
- 403 y 401 prueban la seguridad.

Se levantó el backend contra MySQL local y se ejecutó el checklist del taller contra la API real, con un token JWT de ADMIN y otro de USER.

| Caso | Esperado | Obtenido |
|---|---|---|
| POST con `title` vacío (ADMIN) | 400 | 400 ✅ |
| POST a un `workshopId` inexistente | 404 | 404 ✅ |
| POST a un taller `CANCELADO` | 409 | 409 ✅ |
| POST a un taller `PROGRAMADO` | 201 | 201 ✅ |
| GET como USER | 200 | 200 ✅ |
| POST como USER | 403 | 403 ✅ |
| GET sin token (caso extra) | 401 | 401 ✅ |

Además:

- `WorkshopResourceServiceTest` (5 pruebas unitarias con Mockito, sin base de datos) pasa en verde:

  ```powershell
  cd backend
  .\gradlew.bat test --tests "*WorkshopResourceServiceTest"
  ```

- En `/v3/api-docs` aparecen los dos endpoints con su `summary`.

## 7. Flujo de Git

**De qué trata:** trabajar como en un equipo real.

- **Rama propia:** el trabajo no toca `main` hasta que se revise.
- **Commits atómicos:** cada commit hace una sola cosa (una capa). Si algo falla, se puede revisar o revertir una capa sin afectar las demás.
- **Conventional Commits:** el formato `tipo(alcance): descripción` dice de un vistazo qué cambió:
  - `feat` es una funcionalidad nueva;
  - `docs` es documentación;
  - lo que va entre paréntesis es la capa.

Rama propia `feat/taller-preparatorio`, creada desde `main`, con commits atómicos por capa:

```text
$ git log --oneline
docs: ampliar explicacion de cada punto del taller
docs: explicar taller preparatorio de recursos en markdown
docs: documentar taller preparatorio de recursos en PDF
feat(controller): exponer endpoints REST y documentacion swagger
feat(service): implementar logica y validaciones de recursos
feat(model): crear entidad WorkshopResource y repositorio
```

También se agregó `*.pdf binary` a `.gitattributes` para que Git no altere el PDF al convertir saltos de línea.

## 8. Cómo probarlo en Swagger

1. Encender MySQL y el backend (ver `guia-encender-proyecto.txt`, que también tiene la sección para Linux).
2. Abrir <http://localhost:8080/swagger-ui.html>.
3. Hacer `POST /api/auth/login` como ADMIN, copiar el token y pulsar **Authorize**.
4. Probar los endpoints de la sección **Recursos**.
5. Repetir con un usuario USER para comprobar el 403 en el POST.
