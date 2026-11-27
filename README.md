# Claude Code + Playwright starter kit

**Real tools. Real tests. Real results.** A free kit from Run It Real.

One prompt, one spec, and a small invoice app with **two bugs written in on purpose**. Paste the prompt into an AI coding
agent and watch it write Playwright tests, hit the failures, fix the app (not the tests) and rerun until everything passes.

| File | What it is |
|---|---|
| `SPEC.md` | Six numbered business rules for the invoice app |
| `PROMPT.md` | The one prompt from the video |
| `app/` | The buggy demo app (synthetic data, runs from `file://`, no server) |
| `solution/` | The fixed app, for checking your result |
| `tests/invoice.spec.reference.ts` | The reference tests from the video |
| `playwright.config.ts` | Video on, slow motion for readable recordings, HTML report |

## Quick start
Requires Node.js 18+.

```bash
npm install
npx playwright install chromium
```

### 1. Check the kit works on your machine
```bash
npm run test:solution
```
This runs the reference tests against `solution/`. Expected: **6 passed**.

### 2. Let the agent do it
Open this folder in Claude Code (or another coding agent that can read files and run commands) and paste the contents of `PROMPT.md`.
It should write tests in `tests/`, see failures on the first run, fix `app/invoice.js`, and rerun until green.
Then open the report:
```bash
npm run report
```

Want to see the failures yourself first? Copy `tests/invoice.spec.reference.ts` to `tests/invoice.spec.ts` and run `npm test`:
on the buggy app, 4 of the 6 reference tests fail.

## Does it really work in one prompt?
Tested on 27 Nov 2026 with a clean, non-interactive Claude Code run: one paste of `PROMPT.md` against this buggy app found and
fixed both bugs (discount applied after VAT, case-sensitive discount codes), left `SPEC.md` unchanged, and wrote 15 tests
(6 rules + 9 edge cases) that all passed. Your run will differ in detail: agents are not deterministic.

## Use it on your own app
1. Replace `app/` with your page (or point `baseURL` in `playwright.config.ts` at your dev server).
2. Write your rules in `SPEC.md`: short, numbered, testable.
3. Keep the prompt. The line that matters most: *fix the app, never weaken a test*.
4. Review every diff before you keep it. The easiest way for an agent to turn red into green is to change the test.

## Notes
- The demo app and all data are synthetic.
- Not affiliated with or endorsed by Anthropic or Microsoft. "Claude Code" and "Playwright" are named to describe what the kit works with.
- AI agents make mistakes. You are responsible for the changes you accept.

## Licence
MIT. See `LICENSE`.
