# UI testing with Claude Code

A small task list app, tested by Claude Code driving Chrome. No Playwright, no selectors.

## Layout
- `app/`: the app (plain HTML, CSS, JavaScript)
- `tests/ui/`: one Markdown file per test case
- `.claude/skills/ui-test/`: the `/ui-test` runner
- `test-results/`: reports, created on each run

## Requirements
- Claude Code with the Claude in Chrome extension connected
- Python 3 (serves the app)

## Run
Start Claude Code in this folder with `claude --chrome`, then:

    /ui-test            # all tests
    /ui-test smoke      # by tag
    /ui-test TC003      # by id

## Add a test
Create `tests/ui/TC005-short-name.md`:

    ---
    id: TC005
    title: What is being checked
    tags: [smoke]
    ---

    ## Steps
    1. One user action per line.

    ## Expected
    - Something visible on the page, with exact text where it matters.

Each test starts with an empty task list, so include any setup in its steps.

## Limits
An AI runner is slower and costs more per run than scripted tests, and its
judgment can vary between runs. Precise expectations reduce that variation.
