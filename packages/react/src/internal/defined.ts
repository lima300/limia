/**
 * Drops the keys whose value is undefined, so optional props can be passed on
 * to React Aria under exactOptionalPropertyTypes.
 */
export function defined<T extends object>(props: T): { [K in keyof T]?: Exclude<T[K], undefined> } {
  return Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined)) as { [K in keyof T]?: Exclude<T[K], undefined> };
}
