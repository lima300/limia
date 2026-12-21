import { LimiaProvider } from "@limia-ds/react";
import { createElement, Suspense, use } from "react";
import { Specimen, type SpecimenOptions, Stage } from "../../../../packages/react/src/storybook/Specimen";
import { type StoryLike, type StoryModule, storyLoaders, storyModules } from "../lib/story-modules";

interface StoryViewProps {
  file: string;
  exportName: string;
}

/**
 * Renders one story the way Storybook does: args from the file and the
 * story, its render function, and the same Specimen card the preview adds.
 *
 * In the browser the story file loads on demand. While it loads, React keeps
 * the server-rendered HTML on screen and hydrates once the file arrives.
 */
export function StoryView(props: StoryViewProps) {
  return (
    <Suspense fallback={null}>
      <Story {...props} />
    </Suspense>
  );
}

const loading = new Map<string, Promise<StoryModule>>();

function load(file: string): Promise<StoryModule> {
  let promise = loading.get(file);
  if (!promise) {
    const loader = storyLoaders[file];
    promise = loader ? loader() : Promise.reject(new Error(`No story file ${file}`));
    loading.set(file, promise);
  }
  return promise;
}

function Story({ file, exportName }: StoryViewProps) {
  const mod = storyModules[file] ?? use(load(file));
  const story = mod[exportName] as StoryLike | undefined;
  if (!story) return null;
  const meta = mod.default;
  const args = { ...meta.args, ...story.args };
  const element = story.render ? story.render(args, { args }) : createElement(meta.component, args);
  const specimen = mergeSpecimen(meta.parameters?.["specimen"], story.parameters?.["specimen"]);
  return (
    <LimiaProvider locale="en-US">
      <Stage view="docs">{specimen === false ? element : <Specimen {...specimen}>{element}</Specimen>}</Stage>
    </LimiaProvider>
  );
}

function mergeSpecimen(fromMeta: unknown, fromStory: unknown): SpecimenOptions | false {
  if (fromStory === false) return false;
  if (fromStory === undefined && fromMeta === false) return false;
  return { ...(fromMeta as SpecimenOptions | undefined), ...(fromStory as SpecimenOptions | undefined) };
}
