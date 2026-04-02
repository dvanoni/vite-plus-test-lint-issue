import { test as vpTest } from "vite-plus/test";
import { test as vitestTest } from "vitest";

vpTest(
  "vite-plus/test does not have expected jest/expect-expect lint error",
  () => {},
);

vpTest.todo(
  "vite-plus/test does not have expected vitest/warn-todo lint error",
  () => {},
);

vitestTest("vitest does have expected jest/expect-expect lint error", () => {});

vitestTest.todo(
  "vitest does have expected vitest/warn-todo lint error",
  () => {},
);
