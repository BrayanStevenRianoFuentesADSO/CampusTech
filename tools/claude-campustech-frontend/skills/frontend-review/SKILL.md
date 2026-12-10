---
name: frontend-review
description: Perform a read-only review of CampusTech frontend changes against the project brief, accessibility, API behavior, and scope limits.
disable-model-invocation: true
user-invocable: true
---

# CampusTech frontend review

Review the requested frontend changes without editing files. Report only findings grounded in files you have read.

## Review checklist

- Scope: changed implementation files are under frontend/; backend, Gradle, project configuration, and this plugin are untouched. AI_USAGE.md records the assistance when code changed.
- Stack: HTML5, CSS3, vanilla ES modules, and fetch only; no framework, build system, library, package install, or generated bundle.
- Security: no public registration; ADMIN-only actions are presented by role and still rely on backend authorization; JWT/password values are not logged; server messages are inserted as text, not HTML.
- API: endpoint paths and field names are checked against available controller/DTO code; mismatches with the requirements are called out; loading, empty, validation, HTTP, and network/CORS states are distinguishable.
- Domain: USER enrollment is unavailable when workshop status is not PROGRAMADO, no seats remain, or the user is enrolled; cancellation is unavailable after the workshop starts; ADMIN can reach workshop, enrollment, and user-management actions.
- Accessibility: semantic HTML, labels, keyboard interaction, visible focus, contrast, status text that does not depend on color, and reduced-motion support.
- Design: visual hierarchy is clear, Spanish content wraps, mobile layout works in principle, and no generic dashboard decoration overwhelms the workshop information.
- Motion: state-driven, short, transform/opacity-focused, and reduced or removed by prefers-reduced-motion.

## Report format

List findings by severity with file and line where possible. If there are no code findings, say so and list the unverified points. This restricted session cannot run tests, build the app, execute a server, or preview the browser; state that plainly instead of implying those checks passed.

Do not edit project files during this review. Invoke manually with /campustech-frontend:frontend-review.
