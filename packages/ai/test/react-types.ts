import { Switch } from "@limia-ds/react";

// This package uses NodeNext resolution, like many published libraries. If
// the @limia-ds/react types stop resolving there, Switch becomes any, the line
// below compiles, and the typecheck fails on the unused directive.
// @ts-expect-error: a number is not a component.
export const notAComponent: typeof Switch = 1;
