# WORKFLOW: AI-assisted workflow drill

**Feature:** Settings form (name, email, notifications toggle) — built twice.

## Round 1 — vague prompt

Prompt: *"Build a settings form."* One sentence, no context, output accepted as-is.

Result (`round-1-vague`): a controlled form with `useState` per field, a submit
handler that just calls `console.log` and flips a `saved` flag. It typechecks
and it "works" in the sense that clicking Save doesn't crash — which is exactly
why this kind of output slips through review. Under the surface:

- **Correctness:** no validation at all. Empty name, malformed email, anything
  goes. There's no real persistence path, no loading state, no error path —
  because the prompt never asked for one, so the model had nothing to build
  toward.
- **Accessibility:** labels aren't linked to inputs (no `htmlFor`/`id`), so a
  screen reader announces "edit text" with no name. No error announcements,
  because there are no errors to announce.
- **Edge cases:** none handled. Whitespace-only name, invalid email format,
  double-submit — all silently accepted.
- **Review effort:** low line count, but everything above is stuff a reviewer
  has to catch by *reading and reasoning*, not by scanning — nothing fails
  loudly, it just quietly doesn't do the job.

## Round 2 — precise prompt

Prompt specified: file to work in, the library convention to follow
(`react-hook-form` + `zod`, matching project rules), explicit constraints
(required fields, email format, accessible error association), an example of
expected behavior (disabled/"Saving…" state during submit, live-region
confirmation on success/failure), and a verification step — write the
component, then write tests and run them.

Result (`round-2-precise`): validation lives in a typed `zod` schema shared
with the form (`settingsSchema.ts`), so the rules are declared once instead of
scattered across handlers. Every input has a linked `<label>`, `aria-invalid`,
and `aria-describedby` pointing at its error message; a `role="alert"` on
errors and an `aria-live="polite"` region on the outcome mean a screen reader
user actually hears what happened. Submit is disabled mid-flight. Four tests
(render, empty-submit validation, invalid-email validation, successful submit)
were written and run — all passing — before the branch was called done.

## Diff, end to end

`git diff round-1-vague round-2-precise` touches 5 files: `SettingsForm.tsx`
(+92/-lines rewritten), `SettingsForm.test.tsx` (new, 47 lines),
`settingsSchema.ts` (new, 17 lines), `src/test/setup.ts` (new, 1 line), and
`vite.config.ts` (+10 lines for the test runner config). The size difference
isn't the interesting part — it's *where* the lines went: round 2 spends real
code on the error and edge-case paths round 1 skipped entirely.

**The counterintuitive part:** round 2 took noticeably longer to prompt and
read through — the prompt itself took longer to write than round 1's build
did. But end-to-end, including review and fixing time, round 1 was not
actually faster: nothing in round 1 was reviewable at a glance, so "fast" just
meant the problems moved downstream into a review pass that had to reconstruct
what the vague prompt should have specified up front. Round 2's longer prompt
paid for itself in review time.

## Three rules learned → CLAUDE.md

See `CLAUDE.md` for the concrete, testable rules extracted from this diff.