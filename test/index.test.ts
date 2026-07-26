import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { findLast } from "../src/index.js";

describe("findLast", () => {
  it("searches backwards and stops at the first match", () => {
    const values = [1, 2, 3, 4];
    const predicate = vi.fn<
      (value: number, index: number, input: readonly number[]) => boolean
    >((value) => value % 2 === 1);

    expect(findLast(values, predicate)).toBe(3);
    expect(predicate.mock.calls).toEqual([
      [4, 3, values],
      [3, 2, values],
    ]);
  });

  it("returns undefined when no value matches", () => {
    expect(findLast([], () => true)).toBeUndefined();
    expect(findLast([1, 2], () => false)).toBeUndefined();
  });

  it("supports type-guard predicates", () => {
    const value = findLast(
      [1, "two", 3] as const,
      (item): item is "two" => typeof item === "string",
    );

    expectTypeOf(value).toEqualTypeOf<"two" | undefined>();
    expect(value).toBe("two");
  });
});
