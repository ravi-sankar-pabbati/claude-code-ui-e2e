---
name: ui-test
description: Run the Markdown UI test cases in tests/ui/ against the local app using the Claude in Chrome browser tools, then write a pass/fail report. Use when asked to run UI tests or e2e tests.
argument-hint: "[test id or tag, e.g. TC002 or smoke]"
---

# Run UI tests

Filter: `$ARGUMENTS` (empty means run every test).

## Setup
1. Read `tests/ui/TC*.md`. Apply the filter to the `id` and `tags` frontmatter. If nothing matches, say so and stop.
2. If http://localhost:8765 is not responding, start it in the background:
   `python3 -m http.server 8765 --directory app`
3. Load the `mcp__claude-in-chrome__*` tools, call `tabs_context_mcp`, and create a new tab.
   If the browser is not connected, report that and stop. Do not substitute another testing method.

## Run each test, in id order
1. Navigate to `http://localhost:8765/?reset=1` so no state carries over.
2. Perform the steps as a user would: find elements by visible text or label, then click and type.
3. Check **every** line under "Expected", at the point in the flow it refers to.
   Confirm with a screenshot or the page text.
4. Check the console for errors (`read_console_messages`, `onlyErrors: true`).
5. Record the verdict:
   - **PASS**: every expectation was observed.
   - **FAIL**: an expectation was not met. Note expected vs. actual.
   - **BLOCKED**: the steps could not be performed. Note why.

A failing test does not stop the run.

## Rules
- Judge only what the page actually shows. Never infer a pass from the source code.
- Do not use `javascript_tool` to change page state or to perform a step.
- Do not edit the app or the test files during a run, even to fix an obvious bug.
- Test only `http://localhost:8765`.

## Report
Write `test-results/<YYYY-MM-DD_HHMMSS>.md` containing:
- Totals: passed, failed, blocked.
- A table: id, title, verdict, notes.
- For each failure: the step, expected, actual, and any console errors.

Then close the tab, stop the server if you started it, and reply with the totals,
the failures, and the report path.
