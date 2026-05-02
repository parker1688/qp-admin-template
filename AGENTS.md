# Admin Frontend Agent Notes

## Scope
This subtree is the admin Vue application. Favor minimal edits that stay inside the affected page, API binding, store, or route boundary.

## Build And Test
Prefer the narrowest relevant typecheck, lint, or page-scoped verification available after edits.

## Conventions
Keep API request and response field names aligned with backend contracts.

Preserve permission, route meta, and form behavior unless the task explicitly changes them.

Check loading states, empty states, and edit or submit flows when changing forms or tables.
