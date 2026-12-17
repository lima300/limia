import { type Issue, toJsx, type UiNode, type UiScreen, validate, type WireScreen } from "@limia/ai";
import type { Mode, Theme } from "@limia/tokens";
import { Alert, Badge, Button, type Command, CommandPalette, Heading, Spinner, Stack, Switch, TabItem, Tabs, Text, Textarea, VisuallyHidden } from "@limia/react";
import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GenerateEvent } from "../api/_lib/events.ts";
import { requestScreen } from "./api.ts";
import { type HistoryEntry, loadHistory, saveHistory } from "./history.ts";
import { Preview } from "./Preview.tsx";
import { SAMPLE } from "./sample.ts";
import { buildTheme, loadTheme, type SavedTheme, STARTERS, saveTheme } from "./theme.ts";
import { ThemeBuilder } from "./ThemeBuilder.tsx";
import { Wheel } from "./Wheel.tsx";

const EXAMPLES = [
  "A sign-up form for a yoga studio, with name, email, a class level and a consent checkbox",
  "Settings for notifications: email, push and a weekly summary, with a save button",
  "A pricing page with three plans and the middle one featured",
];

interface Current {
  entry: HistoryEntry;
  screen: UiScreen;
  warnings: Issue[];
  attempts?: number;
}

type Problem = { tone: "warning" | "danger"; title: string; message: string; errors?: Issue[] };

function open(entry: HistoryEntry): Current | null {
  const result = validate(entry.screen);
  return result.ok ? { entry, screen: result.screen, warnings: result.warnings } : null;
}

export function App() {
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);
  const [current, setCurrent] = useState<Current | null>(() => {
    const first = history[0];
    return first ? open(first) : null;
  });
  const [prompt, setPrompt] = useState("");
  const [refine, setRefine] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [mode, setMode] = useState<Mode>("light");
  const [themeSaved, setThemeSaved] = useState<SavedTheme>(loadTheme);
  const built = useMemo(() => buildTheme(themeSaved.draft), [themeSaved.draft]);
  // While a field is wrong, the preview keeps the last theme that built.
  const [lastTheme, setLastTheme] = useState<Theme | null>(null);
  if (built.ok && built.theme !== lastTheme) setLastTheme(built.theme);
  const theme = themeSaved.enabled ? lastTheme : null;
  const [selected, setSelected] = useState<string | null>(null);
  const controller = useRef<AbortController | null>(null);
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const [tab, setTab] = useState<string | number>("checks");
  const [palette, setPalette] = useState(false);
  // Typing "limia" in the palette turns the wheel one segment (docs/04, 4.6).
  const [turns, setTurns] = useState(0);

  useEffect(() => saveHistory(history), [history]);
  useEffect(() => saveTheme(themeSaved), [themeSaved]);

  const announce = (message: string) => {
    setStatus(message);
    setAnnouncement(message);
  };

  const cancel = useCallback(() => {
    controller.current?.abort();
  }, []);

  // Esc cancels a generation from anywhere on the page, except inside a
  // dialog such as the command palette, where it only closes the dialog.
  useEffect(() => {
    if (!busy) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !(event.target instanceof Element && event.target.closest("dialog"))) cancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, cancel]);

  async function submit(event?: FormEvent) {
    event?.preventDefault();
    const text = prompt.trim();
    if (!text || busy) return;
    const base: WireScreen | undefined = refine && current ? current.entry.screen : undefined;
    const abort = new AbortController();
    controller.current = abort;
    setBusy(true);
    setProblem(null);
    announce(base ? "Changing the screen" : "Starting");

    const onEvent = (e: GenerateEvent) => {
      if (e.type === "status") announce(e.message);
      else if (e.type === "result") {
        const entry: HistoryEntry = { id: crypto.randomUUID(), title: e.screen.title, prompt: text, screen: e.screen, at: Date.now() };
        const opened = open(entry);
        if (!opened) return;
        setCurrent({ ...opened, attempts: e.attempts });
        setHistory((list) => [entry, ...list]);
        setSelected(null);
        setPrompt("");
        const warnings = e.warnings.length;
        announce(`Screen ready${warnings ? `, ${warnings} ${warnings === 1 ? "warning" : "warnings"}` : ""}.`);
      } else if (e.type === "invalid") {
        setProblem({
          tone: "danger",
          title: "The model could not follow the design system",
          message: `After ${e.attempts} tries the screen still broke these rules. Try a simpler or more specific description.`,
          errors: e.errors,
        });
        announce("The screen could not be generated.");
      } else {
        setProblem({ tone: e.code === "budget" || e.code === "visitor-limit" ? "warning" : "danger", title: "No screen this time", message: e.message });
        announce(e.message);
      }
    };

    try {
      await requestScreen(base ? { prompt: text, base } : { prompt: text }, onEvent, abort.signal);
    } catch (error) {
      if (abort.signal.aborted) announce("Generation canceled.");
      else {
        setProblem({ tone: "danger", title: "No screen this time", message: "The playground could not be reached. Check your connection and try again." });
        announce("The playground could not be reached.");
        console.error(error);
      }
    } finally {
      controller.current = null;
      setBusy(false);
    }
  }

  const code = useMemo(() => (current ? toJsx(current.screen, componentName(current.screen.title)) : ""), [current]);

  const commands = useMemo<Command[]>(() => {
    const show = (key: string, label: string): Command => ({ id: `tab-${key}`, label, group: "Inspector", onSelect: () => setTab(key) });
    const startOver = () => {
      setCurrent(null);
      setSelected(null);
      promptRef.current?.focus();
    };
    const list: Command[] = [
      { id: "prompt", label: current && refine ? "Describe a change" : "Describe a screen", group: "Screen", keywords: ["prompt", "generate", "write"], onSelect: () => promptRef.current?.focus() },
      ...(busy ? [{ id: "cancel", label: "Cancel the generation", group: "Screen", shortcut: "esc", onSelect: cancel }] : []),
      ...(current ? [{ id: "new", label: "Start a new screen", group: "Screen", keywords: ["clear", "reset"], onSelect: startOver }] : []),
      { id: "sample", label: "Open the sample screen", group: "Screen", keywords: ["example", "demo"], onSelect: () => { setCurrent(open(SAMPLE)); setSelected(null); } },
      ...(current ? [{ id: "copy", label: "Copy the JSX", group: "Screen", keywords: ["code", "export", "react"], onSelect: () => void navigator.clipboard.writeText(code) }] : []),
      {
        id: "mode",
        label: mode === "dark" ? "Show the preview in light mode" : "Show the preview in dark mode",
        group: "Preview",
        keywords: ["theme", "dark", "light", "night"],
        onSelect: () => setMode(mode === "dark" ? "light" : "dark"),
      },
      {
        id: "custom",
        label: themeSaved.enabled ? "Use the LIMIA theme" : "Use the custom theme",
        group: "Preview",
        keywords: ["theme", "colors", "brand"],
        onSelect: () => setThemeSaved({ ...themeSaved, enabled: !themeSaved.enabled }),
      },
      ...Object.entries(STARTERS).map(([key, draft]) => ({
        id: `starter-${key}`,
        label: `Try the ${key[0]?.toUpperCase()}${key.slice(1)} theme`,
        group: "Preview",
        keywords: ["theme", "starter"],
        onSelect: () => {
          setThemeSaved({ enabled: true, draft: { ...draft, name: themeSaved.draft.name } });
          setTab("theme");
        },
      })),
      show("checks", "Show the checks"),
      show("tree", "Show the components"),
      show("code", "Show the code"),
      show("theme", "Edit the theme"),
      ...history.map((entry) => ({
        id: `history-${entry.id}`,
        label: entry.title,
        group: "History",
        keywords: [entry.prompt],
        onSelect: () => {
          setCurrent(open(entry));
          setSelected(null);
        },
      })),
      { id: "about", label: "Go to the LIMIA site", group: "Help", keywords: ["about", "docs", "home"], onSelect: () => window.location.assign("https://limia.otaviolima.dev/") },
    ];
    return list;
  }, [current, refine, busy, cancel, code, mode, themeSaved, history]);
  const node = useMemo(() => (current && selected ? find(current.screen.root, selected) : null), [current, selected]);

  return (
    <div className="playground">
      <header className="topbar">
        <Stack direction="row" gap={3} align="center">
          <Wheel turns={turns} />
          <span className="topbar__name">LIMIA</span>
          <Heading level={1} size="sm">
            Playground
          </Heading>
          <Badge tone="info" size="sm">
            Beta
          </Badge>
        </Stack>
        <Stack direction="row" gap={4} align="center">
          <Button variant="ghost" size="sm" aria-keyshortcuts="Meta+K Control+K" onClick={() => setPalette(true)}>
            Commands <kbd className="topbar__kbd">⌘K</kbd>
          </Button>
          <a className="topbar__link" href="https://limia.otaviolima.dev/">
            About LIMIA
          </a>
        </Stack>
      </header>
      <CommandPalette
        open={palette}
        onOpenChange={setPalette}
        commands={commands}
        placeholder="Search commands and history"
        onQueryChange={(query) => {
          if (query.trim().toLowerCase() === "limia") setTurns((n) => n + 1);
        }}
      />

      <nav className="history" aria-labelledby="history-title">
        <Heading level={2} size="sm" id="history-title">
          History
        </Heading>
        {history.length === 0 ? (
          <Text size="sm" tone="secondary">
            Screens you make appear here. They stay in this browser.
          </Text>
        ) : (
          <ul className="history__list">
            {history.map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  className="history__item"
                  aria-current={current?.entry.id === entry.id ? "true" : undefined}
                  onClick={() => {
                    setCurrent(open(entry));
                    setSelected(null);
                  }}
                >
                  <span className="history__title">{entry.title}</span>
                  <span className="history__prompt">{entry.prompt}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {current && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setCurrent(null);
              setSelected(null);
            }}
          >
            Start a new screen
          </Button>
        )}
      </nav>

      <main className="workspace" aria-label="Workspace">
        <section className="preview" aria-labelledby="preview-title">
          <div className="preview__bar">
            <Heading level={2} size="sm" id="preview-title">
              {current ? current.screen.title : "Preview"}
            </Heading>
            <Switch checked={mode === "dark"} onChange={(e) => setMode(e.currentTarget.checked ? "dark" : "light")}>
              Dark theme
            </Switch>
          </div>
          <div className="preview__body">
            <Preview screen={current?.screen ?? null} mode={mode} theme={theme} />
            {!current && !busy && (
              <div className="preview__empty">
                <Heading level={3} size="md">
                  Describe a screen to start
                </Heading>
                <Text tone="secondary">The model builds it with LIMIA components only, and every screen is checked before you see it.</Text>
                <Stack gap={2}>
                  {EXAMPLES.map((example) => (
                    <Button key={example} variant="secondary" size="sm" onClick={() => setPrompt(example)}>
                      {example}
                    </Button>
                  ))}
                </Stack>
                <Text size="sm" tone="secondary">
                  Or try a theme first: open the sample screen, then the Theme tab.
                </Text>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setCurrent(open(SAMPLE));
                    setSelected(null);
                  }}
                >
                  Open the sample screen
                </Button>
              </div>
            )}
          </div>
        </section>

        <form className="composer" onSubmit={submit} aria-busy={busy}>
          {problem && (
            <Alert tone={problem.tone} title={problem.title}>
              {problem.message}
              {problem.errors && (
                <ul className="problem__list">
                  {problem.errors.slice(0, 5).map((error, i) => (
                    <li key={`${error.rule}-${i}`}>{error.message}</li>
                  ))}
                </ul>
              )}
            </Alert>
          )}
          <Textarea
            ref={promptRef}
            label={current && refine ? "Describe the change" : "Describe the screen"}
            description="Press Ctrl+Enter or ⌘+Enter to generate. Esc cancels."
            rows={3}
            value={prompt}
            maxLength={2000}
            onChange={(e) => setPrompt(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) void submit();
            }}
          />
          <div className="composer__actions">
            {current && (
              <Switch checked={refine} onChange={(e) => setRefine(e.currentTarget.checked)} description="Off starts a new screen.">
                Change the current screen
              </Switch>
            )}
            <div className="composer__buttons">
              {busy && (
                <span className="composer__status">
                  <Spinner size="sm" decorative />
                  {status}
                </span>
              )}
              {busy ? (
                <Button variant="secondary" onClick={cancel}>
                  Cancel
                </Button>
              ) : (
                <Button type="submit" variant="accent" disabled={!prompt.trim()}>
                  Generate
                </Button>
              )}
            </div>
          </div>
          <VisuallyHidden role="status">{announcement}</VisuallyHidden>
        </form>
      </main>

      <aside className="inspector" aria-labelledby="inspector-title">
        <Heading level={2} size="sm" id="inspector-title">
          Inspector
        </Heading>
        <Tabs aria-label="Inspector" selectedKey={tab} onSelectionChange={setTab}>
          <TabItem key="checks" title="Checks">
            {current ? <Checks current={current} /> : <NoScreen />}
          </TabItem>
          <TabItem key="tree" title="Components">
            {current ? (
              <>
                <ul className="tree" aria-label="Components on the screen">
                  <TreeNode node={current.screen.root} selected={selected} onSelect={setSelected} />
                </ul>
                {node && <Props node={node} />}
              </>
            ) : (
              <NoScreen />
            )}
          </TabItem>
          <TabItem key="code" title="Code">
            {current ? <Code code={code} /> : <NoScreen />}
          </TabItem>
          <TabItem key="theme" title="Theme">
            <ThemeBuilder saved={themeSaved} built={built} theme={lastTheme} mode={mode} onChange={setThemeSaved} />
          </TabItem>
        </Tabs>
      </aside>
    </div>
  );
}

function NoScreen() {
  return (
    <Text size="sm" tone="secondary">
      This appears once there is a screen.
    </Text>
  );
}

function Checks({ current }: { current: Current }) {
  const count = current.warnings.length;
  return (
    <Stack gap={3}>
      <ul className="checks">
        <li>
          <Badge tone="success">Valid screen format</Badge>
        </li>
        <li>
          <Badge tone="success">Tokens only: no styles or colors outside the system</Badge>
        </li>
        <li>
          <Badge tone="success">Design system rules followed</Badge>
        </li>
        <li>
          {count === 0 ? <Badge tone="success">No accessibility warnings</Badge> : <Badge tone="warning">{`${count} ${count === 1 ? "warning" : "warnings"}`}</Badge>}
        </li>
      </ul>
      {count > 0 && (
        <ul className="warnings">
          {current.warnings.map((warning, i) => (
            <li key={`${warning.rule}-${i}`}>
              <Text size="sm">{warning.message}</Text>
            </li>
          ))}
        </ul>
      )}
      {current.attempts !== undefined && current.attempts > 1 && (
        <Text size="caption" tone="secondary">
          {`The first answer broke a rule; this is version ${current.attempts}.`}
        </Text>
      )}
    </Stack>
  );
}

function TreeNode({ node, selected, onSelect }: { node: UiNode; selected: string | null; onSelect: (id: string) => void }) {
  const children = [...node.children, ...Object.values(node.slots).flat()];
  return (
    <li>
      <button type="button" className="tree__item" aria-pressed={selected === node.id} onClick={() => onSelect(node.id)}>
        <span className="tree__component">{node.component}</span>
        <span className="tree__id">{node.text ?? node.id}</span>
      </button>
      {children.length > 0 && (
        <ul>
          {children.map((child) => (
            <TreeNode key={child.id} node={child} selected={selected} onSelect={onSelect} />
          ))}
        </ul>
      )}
    </li>
  );
}

function Props({ node }: { node: UiNode }) {
  const entries = Object.entries(node.props);
  return (
    <dl className="props" aria-label={`Props of ${node.id}`}>
      <dt>Component</dt>
      <dd>{node.component}</dd>
      {entries.map(([name, value]) => (
        <div key={name} className="props__row">
          <dt>{name}</dt>
          <dd>{String(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

function Code({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Stack gap={2}>
      <Button
        variant="secondary"
        size="sm"
        onClick={async () => {
          await navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
      >
        {copied ? "Copied" : "Copy the JSX"}
      </Button>
      <pre className="code" tabIndex={0} aria-label="JSX for this screen">
        <code>{code}</code>
      </pre>
    </Stack>
  );
}

function find(node: UiNode, id: string): UiNode | null {
  if (node.id === id) return node;
  for (const child of [...node.children, ...Object.values(node.slots).flat()]) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

function componentName(title: string): string {
  const name = title
    .normalize("NFD")
    .replace(/[^\p{L}\p{N} ]/gu, "")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join("");
  return /^[A-Z]/.test(name) ? name : "Screen";
}
