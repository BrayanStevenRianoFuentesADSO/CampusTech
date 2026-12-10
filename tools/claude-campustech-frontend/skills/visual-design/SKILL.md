---
name: visual-design
description: Shape CampusTech frontend screens into a minimal, high-impact and distinctive visual system without adding dependencies.
disable-model-invocation: true
user-invocable: true
---

# CampusTech visual direction

Create a distinctive academic technology platform, not a stock admin dashboard. The design should feel clear, contemporary, inventive, and useful to students and workshop mentors.

## Visual system

- Build one coherent visual language around a dark ink foundation, warm paper surfaces, and one electric-lime accent. Use a cool cobalt sparingly for a second signal color.
- Suggested tokens: ink #111419, raised ink #1B2027, paper #F4F1E9, white #FFFFFF, muted text #59616B on paper, soft text #BEC4CC on ink, lime #D7FF58, cobalt #6378FF.
- Use lime only where it has strong contrast, such as ink backgrounds. Do not place lime text on paper. Verify every foreground/background pairing visually against WCAG AA; do not rely on color alone for statuses.
- Use a strong display scale, generous margins, precise alignment, and a restrained grid. Make one memorable layout choice per screen, such as a large workshop title, an offset date rail, or a compact seat-availability marker.
- Prefer a clear editorial workshop list or asymmetric feature layout over a repeated wall of identical cards. Use surfaces only to group content that belongs together.
- Use system fonts or installed fonts. Do not fetch external fonts or images and do not add icon or design packages.
- Keep workshop title, mentor, date, category, status, and available seats easy to scan. Keep primary action visually clear and secondary actions quieter.
- Use simple, consistent icons only when their meaning is clear. Avoid emoji as interface icons.

## Avoid

- Generic SaaS dashboard templates, arbitrary gradients, glass blur, excessive pills, and a card for every piece of information.
- Decorative lines or motion that compete with workshop details.
- Dense panels with tiny text, low contrast, or important state communicated only by hue.
- Unrequested imagery or fabricated student/mentor portraits.

## Responsive and accessible details

- Start with narrow-screen layout and expand at content-driven breakpoints.
- Keep navigation and actions reachable by keyboard and touch; include a visible focus style.
- Use semantic heading order, real buttons and links, and labels tied to controls.
- Keep long Spanish titles, names, and categories from clipping; permit wrapping and provide sensible empty states.
- Use the motion-accessibility skill when a requested screen needs transitions.

## Boundaries

Only create or edit files under frontend/, plus AI_USAGE.md if the project audit log needs an entry. Keep backend files, the plugin, project settings, and global Claude configuration untouched. This skill is manually invoked with /campustech-frontend:visual-design.
