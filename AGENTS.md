# AGENTS.md

## Project Overview
This is a simple TypeScript project dedicated to writing, running, and testing algorithms. There are no heavy frameworks; code is structured into standalone subfolders per challenge, compiled via the TypeScript compiler (`tsc`), and tested using Jest.

## Directory Structure & Conventions
Each algorithmic challenge lives in its own dedicated subfolder. For example `basic-algorithms/two-sum/two-sum.ts`.

When creating or working within a challenge subfolder, expect and maintain these four standardized files:
1. `readme.md` — The challenge description, hints, tests overview, and a collapsible `<details>` block containing the solution code and explanation.
2. `[name].ts` — The main working file. It exports a function named after the challenge (parameters must be implemented by you/the user).
3. `[name]-run.ts` — A runner script that imports the function from `[name].ts`, invokes it with expected parameters, and logs the output for manual testing via `npx tsx` or compilation.
4. `[name]-test.ts` — Jest unit test suite covering standard and edge cases. *(Note: Must be renamed to `[name].test.js` or configured to run with Jest/ts-jest).*

## Build & Test Instructions

### Running a Script Manually
To execute a runner file directly without a full manual build step, use `tsx`:
```bash
npx tsx src/[challenge-name]/[challenge-name]-run.ts

