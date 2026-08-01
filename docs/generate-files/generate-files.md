---
name: generate-files
description: Generate the standard TypeScript coding challenge file set for challenge subdirectories.
---

# Generate Challenge Files

Use this skill when a user asks to create or normalize coding challenge files in a challenge directory.

## Required Files

Each challenge folder must contain exactly this generated file shape:

- `readme.md`
- `[name].ts`
- `[name]-run.ts`
- `[name]-test.ts`

`[name]` is the folder name in lowercase kebab-case, such as `two-sum` or `find-missing-number`.

## Naming Rules

- Keep filenames lowercase and kebab-case.
- Convert `[name]` to camelCase for the exported TypeScript function name.
- Import local TypeScript modules with the `.js` extension because this project uses `moduleResolution: "NodeNext"`.
- Do not create `README.md`, `index.ts`, `[name].test.ts`, or `[name].test.js` unless the user explicitly asks for those names.

## File Contents

### `readme.md`

Include:

- `# Challenge: [Title Case Name]`
- `## Instructions`
- `## Hints`
- `## Tests`
- A collapsible `<details>` block named `Solution & Explanation`
- A TypeScript solution snippet inside the details block
- A short explanation of the solution

### `[name].ts`

Create the working implementation file. Export a typed function stub:

```ts
export function camelCaseName(/* parameters */): ReturnType {
  throw new Error("Not implemented");
}
```

Use sensible parameters and return types for known challenges. Leave the body as a stub unless the user asks for the solution to be implemented.

### `[name]-run.ts`

Create a manual runner:

```ts
import { camelCaseName } from "./[name].js";

const result = camelCaseName(/* sample arguments */);

console.log(result);
```

### `[name]-test.ts`

Create a Jest starter file that imports from `@jest/globals` and imports the challenge function:

```ts
import { describe, expect, it } from "@jest/globals";
import { camelCaseName } from "./[name].js";

describe("camelCaseName", () => {
  it.todo("covers a standard input");
  it.todo("covers an edge case");
});
```

Prefer `it.todo(...)` placeholders for generated starter tests so the suite is ready for the user to extend without failing before the implementation exists.
