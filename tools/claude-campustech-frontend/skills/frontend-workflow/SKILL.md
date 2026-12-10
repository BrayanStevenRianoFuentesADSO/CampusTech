---
name: frontend-workflow
description: Plan and implement a requested CampusTech frontend feature using the repository requirements and its vanilla HTML, CSS, and JavaScript client.
disable-model-invocation: true
user-invocable: true
---

# CampusTech frontend workflow

Use this skill only for a concrete frontend task requested in this chat.

## Scope rules

- The only code directory you may create or edit is the project-root folder frontend/.
- AI_USAGE.md at the project root may be updated to record the assistance required by the project brief.
- Read backend files only to understand existing endpoint and DTO contracts. Treat src/**, Gradle files, project documentation, this plugin, and all other project paths as read-only.
- Never edit Java, Spring configuration, database files, build files, Git metadata, or files under tools/claude-campustech-frontend/.
- Never write outside the primary CampusTech project directory. Do not use /cd or /add-dir.
- The launcher intentionally starts Claude Code in restricted mode. Do not claim to have run terminal commands, a build, tests, a local server, or browser automation. Ask the user to run or inspect those separately if needed.
- Do not commit, push, change branches, or alter Git settings from this chat.

## Start each task

1. Inspect the current frontend/ tree. If it does not exist, create the static client there.
2. Read only the backend classes necessary to confirm routes, request/response DTO fields, status values, and role names. The repository currently starts as a Spring Boot skeleton; distinguish requirements in the attached brief from functionality actually present in code.
3. If an API detail is missing or conflicts with the brief, do not change the backend or invent a response shape. Explain the exact mismatch and use the brief as the provisional client contract only when the requested UI can remain honest about the integration status.
4. Make a short implementation outline in the chat, then implement only the requested frontend slice. Keep the page usable after each slice and preserve existing user changes.
5. Update AI_USAGE.md with the date, model/agent, a faithful prompt summary, touched files, and validations actually performed. Never claim a validation that did not run.
6. Finish with changed files, behavior added, and manual checks the user can perform. Be clear that this restricted session could not run them.

## Frontend contract

- Use HTML5, CSS3, and modern vanilla JavaScript. No frameworks, component libraries, bundlers, build tools, or added dependencies.
- Keep structure separated and readable: semantic HTML, one or more CSS files, and small ES modules under frontend/.
- Use fetch through one shared API client. Centralize the API base URL in frontend configuration, defaulting to the local Spring Boot origin only after confirming the port or documenting it as configurable.
- Handle loading, empty, success, validation, network, and server-error states. Render backend-provided message values safely as text.
- Support responsive layouts, keyboard use, visible focus, semantic labels, and screen-reader names.
- Never add a public user-registration flow. Account creation belongs to the authenticated ADMIN area.
- Do not introduce mock data into the real client unless the user requests a clearly labeled demo mode.

## Feature coverage from the brief

Implement only the requested subset, preserving the distinction between roles:

- USER: sign in, browse and filter workshops, see status and seat availability, enroll only in a scheduled workshop with space, review own enrollments, and cancel only before the workshop starts.
- ADMIN: create and edit workshops, update their status, inspect workshop enrollments, and create USER or ADMIN accounts from the protected administration area.
- Both roles: show the signed-in name and role and provide logout that clears the client session.

A client-side role check only controls presentation. Spring Security remains the authority for access control.
