# agentic-qa-tester

![Playwright Tests](https://github.com/omprasad03/agentic-qa-tester/actions/workflows/playwright.yml/badge.svg)

AI agents tested a web app and wrote the tests. This repo adds the part that keeps a person in charge: a run report and a check that flags risky edits to agent-written tests.

The agents are Playwright's Planner and Generator, run from VS Code with GitHub Copilot. The target is the public TodoMVC demo app (https://demo.playwright.dev/todomvc).

## Why this exists

Agents can write and repair tests quickly. They can also write the wrong assertion, or change a test so that it passes without proving anything. This project tries to make each agent step easy to review:

- every test run produces a readable report
- every change to a test file gets a verdict, so a person knows where to look
- every mistake the agents made is logged in [NOTES.md](NOTES.md)

## What is in the repo

| Path | What it is |
|---|---|
| `specs/todomvc-plan.md` | Test plan written by the Planner agent after exploring the app |
| `tests/seed.spec.ts` | Seed test the agents use to set up the browser |
| `tests/todomvc/*.spec.ts` | Five tests written by the Generator agent: add, complete, edit, delete, filter |
| `scripts/report.mjs` | Turns Playwright's JSON results into a Markdown run report |
| `scripts/healer-check.mjs` | Classifies changes to test files as selector repair or needs human review |
| `reports/examples/` | Two example outputs of the healer check |
| `.github/agents/` | Playwright agent definitions (planner, generator, healer) |
| `.mcp.json` | MCP server config that gives the agents their Playwright tools |
| `.github/workflows/playwright.yml` | CI that runs the tests on every push |
| `NOTES.md` | Log of what the agents got wrong and how it was caught |

## Setup

You need Node.js (LTS), Git, and VS Code. The agent steps also need GitHub Copilot.

```bash
git clone https://github.com/omprasad03/agentic-qa-tester.git
cd agentic-qa-tester
npm install
npx playwright install
```

## Run the tests

```bash
npx playwright test tests/todomvc --project=chromium
```

## Create a run report

The Playwright config already writes JSON results to `reports/results.json`, so run the tests without a `--reporter` flag (a flag would override the config). Then build the report:

```bash
npx playwright test tests/todomvc --project=chromium
node scripts/report.mjs
```

The report is written to `reports/latest.md`. It lists every test with its file, browser, result and duration, and adds a Failures section when something failed.

## Check what an agent changed

After an agent edits any test, run:

```bash
node scripts/healer-check.mjs
```

It compares `tests/` against the last commit (or against another ref, for example `node scripts/healer-check.mjs main`) and writes `reports/healer-review.md`. Each changed file gets one of two verdicts:

- **SELECTOR REPAIR**: locators or waits changed, but every assertion and expected value is the same.
- **NEEDS HUMAN REVIEW**: an expected value or matcher changed, assertions were removed, or a risky pattern was added (`test.fixme`, `test.skip`, `force: true`, `.first()`, `.last()`, `.nth()`, a timeout).

The verdict always comes with the diff, so you can read what changed.

Two examples are in `reports/examples/`:

- `healer-selector-repair.md`: a deliberately broken locator (`todo-name`) was repaired to `todo-title`. Assertions were untouched.
- `healer-needs-review.md`: an expectation was restored from a deliberately wrong value to the correct one. The change was legitimate, but the check still flags it, because it can only tell that an expectation changed and cannot judge whether the change is right.

## Using the agents in VS Code

1. Open a new chat session and pick the agent in the agent picker (`playwright-test-planner` or `playwright-test-generator`). Check that its name is showing before you send anything. The general Ask agent cannot create files.
2. Make sure the `playwright-test` MCP server is running (Chat: Open Customizations, then MCP Servers).
3. Planner prompt: explore the app starting from `tests/seed.spec.ts` and save a plan to `specs/`.
4. Generator prompt: generate tests from a named section of the plan and save them under `tests/todomvc/`. Ask it to use the exact text it saw in the live browser in every assertion.
5. Run the tests yourself. In this project the agents did not run their own tests.

## What the agents got wrong

Full details are in [NOTES.md](NOTES.md). The short version:

- The Planner's first attempts to fill a form field failed before it used the page snapshot reference.
- The Planner only explored adding and editing a todo. The rest of its plan came from general knowledge of TodoMVC.
- The Generator checked "1 item left" in the live browser, then wrote `toHaveText('1')` in the test file. Both tests failed until I corrected them.
- The Generator said it could not run the specs it wrote. Running them was the only real check.
- The Healer agent did not get its test tools in my setup and changed nothing. A plain agent proposed the locator fix from a page snapshot instead, and I ran the tests myself.

## Limitations

- One demo app, five happy-path scenarios, run locally on Chromium.
- The tests call a public website, so they can fail when the site or the network is down.
- The healer check is a heuristic filter. It judges whole files, so one flagged change can hide a harmless one next to it, and it cannot tell whether a changed expectation is legitimate.
- The check was exercised on one real locator repair and one hand-made expectation change, not on a larger set of agent edits.

## Next steps

- Cover empty input, whitespace trimming, Escape while editing, clearing a todo's text, Clear completed, and persistence after a reload.
- Classify changes per hunk instead of per file.
- Run the suite on Firefox and WebKit locally.

## Built with

Playwright (TypeScript), Node.js, GitHub Actions, VS Code with GitHub Copilot, Playwright MCP.