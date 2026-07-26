# @lucid-softworks/array-find-last

Find the last value matching a predicate, including type-guard narrowing.

```ts
import { findLast } from "@lucid-softworks/array-find-last";

const events = [
  { kind: "info", message: "Started" },
  { kind: "error", message: "Timed out" },
];
findLast(events, (event) => event.kind === "error");
```
