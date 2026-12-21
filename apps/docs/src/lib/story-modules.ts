// Every story file of @limia-ds/react, from source. The docs render these same
// stories, so the site and Storybook never drift apart.
import type { ComponentType, ReactNode } from "react";

export interface StoryLike {
  name?: string;
  args?: Record<string, unknown>;
  parameters?: Record<string, unknown>;
  render?: (args: Record<string, unknown>, context: { args: Record<string, unknown> }) => ReactNode;
}

export interface StoryModule {
  default: {
    title: string;
    component: ComponentType<Record<string, unknown>>;
    args?: Record<string, unknown>;
    parameters?: Record<string, unknown> & { docs?: { description?: { component?: string } } };
  };
  [exportName: string]: unknown;
}

/**
 * On the server, every story file at once, to render the pages. In the
 * browser this is empty: an interactive example loads only its own file
 * (see storyLoaders), so a page doesn't download every component.
 */
export const storyModules: Record<string, StoryModule> = import.meta.env.SSR
  ? import.meta.glob<StoryModule>("../../../../packages/react/src/components/*/*.stories.tsx", { eager: true })
  : {};

/** One chunk per story file, for the browser. */
export const storyLoaders = import.meta.glob<StoryModule>("../../../../packages/react/src/components/*/*.stories.tsx");
