---
name: motion-accessibility
description: Add restrained, useful and accessible motion to CampusTech frontend interactions using CSS and vanilla JavaScript only.
disable-model-invocation: true
user-invocable: true
---

# Motion and accessibility

Motion should clarify a change of state, connect cause to effect, or help someone track focus. The page must remain fully understandable with motion removed.

## Motion rules

- Prefer opacity and transform. Avoid animating layout, large shadows, blur, or filters.
- Use about 120–180 ms for hover, focus, and button feedback; 180–260 ms for small panel or menu transitions; 240–380 ms for a larger surface entering or leaving.
- Use a calm ease-out for entrance and a slightly quicker ease-in for exit. Avoid springy bounce and long stagger sequences.
- Tie movement to a user action: opening details, changing a filter, submitting a form, confirming enrollment, or receiving feedback.
- Keep directional travel small, usually 4–12 px. Avoid scroll-jacking, auto-advancing carousels, looping decoration, and motion that delays a task.
- Use CSS transitions or keyframes; do not add animation libraries or dependencies.

## Accessibility

- Implement a prefers-reduced-motion: reduce media query that removes nonessential motion and preserves state changes, focus, and feedback.
- Never use animation as the only indication of loading, success, error, selection, or status.
- Do not move keyboard focus unexpectedly. For dialogs, keep focus inside while open, support Escape when appropriate, and return focus to the triggering control.
- Keep interactive targets and focus indicators visible during every transition.
- Ensure status and validation feedback is announced with an appropriate live region and does not rely on color alone.

Only edit files under frontend/ and the required AI_USAGE.md log. The package launcher disables terminal and browser commands; do not claim motion was runtime-verified. Invoke manually with /campustech-frontend:motion-accessibility.
