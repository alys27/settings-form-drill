# CLAUDE.md — project rules

Rules learned from the round-1 vs round-2 workflow drill (see `WORKFLOW.md`).
Each rule is testable: a reviewer (or CI) can check pass/fail, not just vibe.

1. **Forms use `react-hook-form` + `zod`, never bare `useState` per field.**
   Validation rules live in a single `zod` schema (see `settingsSchema.ts`),
   not scattered across `onChange` handlers. Fails review if a form component
   defines its own ad-hoc validation instead of importing a schema.

2. **Every form input has a linked `<label htmlFor>` and, when it has an
   error, `aria-invalid="true"` plus `aria-describedby` pointing at the error
   element's `id`.** Fails review if `screen.getByLabelText(...)` can't find
   the field in a test, since that's the same lookup a screen reader user's
   assistive tech effectively performs.

3. **Every form component ships with tests that are actually run before the
   branch is called done**, covering at minimum: empty-submit validation,
   at least one format-validation case, and the success path. "Write it, then
   write tests and run them" — a PR with 0 test files for a new form is
   incomplete, not just untested.