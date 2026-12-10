---
name: api-jwt
description: Connect the CampusTech vanilla frontend to the documented Spring Boot REST endpoints and JWT role flow without changing the backend.
disable-model-invocation: true
user-invocable: true
---

# CampusTech API and JWT integration

Use this skill when a requested UI needs real API behavior. The project brief is the expected contract; source code is the evidence of what the backend currently implements.

## Confirm the contract first

- Read the relevant controller and DTO files as read-only before wiring a form or list.
- The repository may still be a backend scaffold. Do not report that an endpoint works merely because it appears in the brief.
- Do not change controllers, DTOs, Spring Security, CORS, entities, or database files. If the backend does not provide a required route or field, give the user the exact gap and the client-side consequence.
- The user-management creation route is described as POST /api/users or POST /api/auth/register. Confirm which one exists; never call both or guess.
- Confirm actual JSON property names and workshop status values from code. Preserve the document's values PROGRAMADO, EN_CURSO, FINALIZADO, and CANCELADO when that is the current API contract.

## Shared API client

- Keep the base URL in one frontend configuration value, not scattered through views.
- Route every request through one fetch helper that sets Content-Type: application/json for JSON calls and Authorization: Bearer <token> for authenticated calls.
- Preserve backend response messages. For 400 and 409, show the returned message in an accessible, text-only alert. Do not inject server text as HTML.
- Distinguish HTTP errors from network/CORS errors. A failed fetch does not mean the credentials are invalid.
- On 401, clear the stored session and return to sign-in. On 403, explain that the current account lacks permission without silently logging out.
- Do not log JWTs, passwords, or full login responses to the console.

## Sign-in and role handling

- Sign in with POST /api/auth/login using the confirmed request body.
- Follow the project brief's browser storage requirement for the returned JWT and user identity, unless the user changes that requirement. Keep the storage keys centralized and clear them on logout and 401.
- Prefer the role returned by the API response. Normalize ROLE_ADMIN and ADMIN only if the actual response uses those variants; do not decode arbitrary token claims to invent identity data.
- Render ADMIN and USER views as a convenience only. The backend must reject unauthorized calls; never present UI checks as security enforcement.
- Do not expose account registration to unauthenticated visitors. User creation belongs to an authenticated ADMIN view.

## Workflows from the brief

- Catalog/detail: GET /api/workshops and GET /api/workshops/{id}, with filters for status or category only as the backend supports them.
- Workshop management: POST /api/workshops, PUT /api/workshops/{id}, and PATCH /api/workshops/{id}/status for ADMIN.
- USER enrollments: POST /api/workshops/{workshopId}/enroll, GET /api/enrollments/my, and DELETE /api/workshops/{workshopId}/enroll. Disable enrollment when the workshop is not PROGRAMADO, is full, or the user is already enrolled.
- ADMIN attendance: GET /api/workshops/{workshopId}/enrollments.
- Use returned seat counts when available. Do not simulate atomic capacity updates in the browser.

## CORS and integration notes

If the backend's CORS settings do not include the actual local frontend origin, do not modify the backend. Tell the user which origin failed and document the backend change they will need. The brief names Live Server origins such as http://localhost:5500 and http://127.0.0.1:5500 as examples, not guaranteed active settings.

Only edit frontend/ files and the required AI_USAGE.md log. This skill is available only in sessions started with the project launcher and is manually invoked with /campustech-frontend:api-jwt.
