---
id: TC004
title: Delete a task and keep changes after reload
tags: [tasks, persistence]
---

## Steps
1. Add a task `Keep me`.
2. Add a task `Remove me`.
3. Click "Delete" next to "Remove me".
4. Reload the page (without `?reset=1`).

## Expected
- After step 3: only "Keep me" is listed.
- After step 4: "Keep me" is still listed, "Remove me" is not, and the counter reads "1 task left".
