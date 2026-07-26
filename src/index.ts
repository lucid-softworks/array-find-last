export type FindLastPredicate<TValue> = (
  value: TValue,
  index: number,
  values: readonly TValue[],
) => boolean;

export function findLast<TValue, TMatch extends TValue>(
  values: readonly TValue[],
  predicate: (
    value: TValue,
    index: number,
    values: readonly TValue[],
  ) => value is TMatch,
): TMatch | undefined;
export function findLast<TValue>(
  values: readonly TValue[],
  predicate: FindLastPredicate<TValue>,
): TValue | undefined;
/** Searches from the end and returns the first matching value encountered. */
export function findLast<TValue>(
  values: readonly TValue[],
  predicate: FindLastPredicate<TValue>,
): TValue | undefined {
  for (let index = values.length - 1; index >= 0; index -= 1) {
    const value = values[index]!;
    if (predicate(value, index, values)) {
      return value;
    }
  }
  return undefined;
}
