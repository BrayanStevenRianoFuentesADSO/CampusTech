# Taller Preparatorio: Módulo de Recursos y Material de Apoyo por Taller

**Proyecto:** CampusTech Hub · **Rama:** `feat/taller-preparatorio` · **Fecha:** 10/12/2026

Este documento explica cómo se implementó cada punto del taller preparatorio: la entidad y su repositorio, los DTOs con `record`, la lógica de negocio con excepciones personalizadas, los endpoints REST protegidos por rol con JWT, la documentación en Swagger y el flujo de commits atómicos.

La misma información está en PDF: [taller-preparatorio-recursos.pdf](taller-preparatorio-recursos.pdf).

## 1. Archivos creados y modificados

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

`WorkshopResourceService` recibe `WorkshopResourceRepository` y `WorkshopRepository` solo por constructor (sin `@Autowired` en atributos).

| Método | Regla | Respuesta |
|---|---|---|
| `addResource` (`@Transactional`) | El taller no existe → `ResourceNotFoundException` | 404 Not Found |
| | El taller está `CANCELADO` → `BusinessRuleException` | 409 Conflict |
| | Caso válido: guarda y devuelve `ResourceResponse` | 201 Created |
| `getResourcesByWorkshop` (`readOnly`) | El taller no existe → `ResourceNotFoundException` | 404 Not Found |
| | `findByWorkshopId` mapeado a `List<ResourceResponse>` | 200 OK |

## 5. Controlador REST y seguridad (punto D)

| Endpoint | Rol | Estado | `@Operation` summary |
|---|---|---|---|
| `POST /api/workshops/{workshopId}/resources` | ADMIN | 201 | Agregar material de apoyo a un taller |
| `GET /api/workshops/{workshopId}/resources` | ADMIN, USER | 200 | Listar materiales de un taller |

- El cuerpo del POST se valida con `@Valid`.
- En `SecurityConfig` se agregaron `requestMatchers(HttpMethod.POST, ...).hasRole("ADMIN")` y `requestMatchers(HttpMethod.GET, ...).hasAnyRole("ADMIN", "USER")`.
- No hizo falta tocar `ApiExceptionHandler`: ya capturaba `MethodArgumentNotValidException` (400), `ResourceNotFoundException` (404) y `BusinessRuleException` (409).

## 6. Verificación (autoevaluación)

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

Rama propia `feat/taller-preparatorio`, creada desde `main`, con commits atómicos por capa:

```text
$ git log --oneline
docs: explicar taller preparatorio de recursos en markdown
docs: documentar taller preparatorio de recursos en PDF
feat(controller): exponer endpoints REST y documentacion swagger
feat(service): implementar logica y validaciones de recursos
feat(model): crear entidad WorkshopResource y repositorio
```

También se agregó `*.pdf binary` a `.gitattributes` para que Git no altere el PDF al convertir saltos de línea.

## 8. Cómo probarlo en Swagger

1. Encender MySQL y el backend (ver `guia-encender-proyecto.txt`).
2. Abrir <http://localhost:8080/swagger-ui.html>.
3. Hacer `POST /api/auth/login` como ADMIN, copiar el token y pulsar **Authorize**.
4. Probar los endpoints de la sección **Recursos**.
5. Repetir con un usuario USER para comprobar el 403 en el POST.
