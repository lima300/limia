import { Alert, Badge, Button, Heading, Radio, RadioGroup, Select, Stack, Switch, Text, TextField } from "@limia-ds/react";
import { type Mode, STEPS, type Theme } from "@limia-ds/tokens";
import { useState } from "react";
import { asHex, type Built, FONTS, type FontChoice, type SavedTheme, STARTERS, type ThemeDraft, themeJson } from "./theme.ts";

interface Props {
  saved: SavedTheme;
  built: Built;
  /** The theme the preview shows: the last one that built. */
  theme: Theme | null;
  mode: Mode;
  onChange: (saved: SavedTheme) => void;
}

const STARTER_LABELS: Record<keyof typeof STARTERS, string> = { ocean: "Ocean", graphite: "Graphite", forest: "Forest" };

/**
 * The createTheme seeds as a form. Every change rebuilds the theme, and the
 * preview and its contrast report follow at once (docs/08, 8.2).
 */
export function ThemeBuilder({ saved, built, theme, mode, onChange }: Props) {
  const { enabled, draft } = saved;
  const set = (patch: Partial<ThemeDraft>) => onChange({ enabled, draft: { ...draft, ...patch } });
  const errors = built.ok ? {} : built.errors;

  return (
    <Stack gap={5}>
      <Switch checked={enabled} onChange={(e) => onChange({ enabled: e.currentTarget.checked, draft })} description="Off shows the LIMIA theme.">
        Use a custom theme
      </Switch>

      {enabled && (
        <>
          <Stack gap={2}>
            <Text size="sm" tone="secondary" id="starters-label">
              Start from
            </Text>
            <div className="theme__starters" role="group" aria-labelledby="starters-label">
              {Object.entries(STARTERS).map(([key, starter]) => (
                <Button key={key} variant="secondary" size="sm" onClick={() => onChange({ enabled, draft: { ...starter, name: draft.name } })}>
                  {STARTER_LABELS[key as keyof typeof STARTERS]}
                </Button>
              ))}
            </div>
          </Stack>

          <TextField
            label="Name"
            description={`Becomes data-theme="${draft.name}" and "${draft.name}-dark".`}
            size="sm"
            value={draft.name}
            error={errors.name}
            spellCheck={false}
            onChange={(e) => set({ name: e.currentTarget.value })}
          />
          <ColorField label="Brand" description="Buttons, focus and selection." value={draft.brand} error={errors.brand} onChange={(brand) => set({ brand })} />
          <ColorField
            label="Accent"
            description="The expressive moment. Empty takes it from the brand."
            optional
            value={draft.accent}
            error={errors.accent}
            onChange={(accent) => set({ accent })}
          />
          {theme && <Ramps theme={theme} />}

          <RadioGroup label="Neutrals" orientation="horizontal" value={draft.neutral} onChange={(value) => set({ neutral: value as ThemeDraft["neutral"] })}>
            <Radio value="warm">Warm</Radio>
            <Radio value="cool">Cool</Radio>
            <Radio value="pure">Pure</Radio>
          </RadioGroup>
          <RadioGroup label="Corners" orientation="horizontal" value={draft.radius} onChange={(value) => set({ radius: value as ThemeDraft["radius"] })}>
            <Radio value="sharp">Sharp</Radio>
            <Radio value="default">Default</Radio>
            <Radio value="round">Round</Radio>
          </RadioGroup>
          <RadioGroup
            label="Density"
            description="Changes spacing in controls. No control gets smaller than 24px."
            orientation="horizontal"
            value={draft.density}
            onChange={(value) => set({ density: value as ThemeDraft["density"] })}
          >
            <Radio value="compact">Compact</Radio>
            <Radio value="default">Default</Radio>
            <Radio value="comfortable">Comfortable</Radio>
          </RadioGroup>
          <FontSelect label="Display font" value={draft.display} onChange={(display) => set({ display })} />
          <FontSelect label="Text font" value={draft.sans} onChange={(sans) => set({ sans })} />

          {!built.ok && built.message && (
            <Alert tone="danger" title="This theme could not be built">
              {built.message}
            </Alert>
          )}
          {theme && <Contrast theme={theme} mode={mode} stale={!built.ok} />}
          {theme && built.ok && <Export draft={draft} theme={theme} />}
        </>
      )}
    </Stack>
  );
}

function ColorField({
  label,
  description,
  optional,
  value,
  error,
  onChange,
}: {
  label: string;
  description: string;
  optional?: boolean;
  value: string;
  error: string | undefined;
  onChange: (value: string) => void;
}) {
  const hex = asHex(value);
  return (
    <div className="theme__color">
      <TextField
        label={label}
        description={description}
        optional={optional}
        size="sm"
        value={value}
        error={error}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => onChange(e.currentTarget.value)}
      />
      <input
        type="color"
        className="theme__picker"
        aria-label={`Pick the ${label.toLowerCase()} color`}
        value={hex ?? "#000000"}
        onChange={(e) => onChange(e.currentTarget.value.toUpperCase())}
      />
    </div>
  );
}

function FontSelect({ label, value, onChange }: { label: string; value: FontChoice; onChange: (value: FontChoice) => void }) {
  return (
    <Select label={label} size="sm" value={value} onChange={(e) => onChange(e.currentTarget.value as FontChoice)}>
      {Object.entries(FONTS).map(([key, font]) => (
        <option key={key} value={key}>
          {font.label}
        </option>
      ))}
    </Select>
  );
}

/** The brand and accent scales the seeds produced, 50 to 950. */
function Ramps({ theme }: { theme: Theme }) {
  return (
    <div className="theme__ramps">
      {(["brand", "accent"] as const).map((key) => {
        const ramp = theme.ramps[key];
        if (!ramp) return null;
        return (
          <div key={key} className="theme__ramp" role="img" aria-label={`${key === "brand" ? "Brand" : "Accent"} scale, from ${ramp[50].hex} to ${ramp[950].hex}`}>
            {STEPS.map((step) => (
              <span key={step} style={{ background: ramp[step].hex }} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function Contrast({ theme, mode, stale }: { theme: Theme; mode: Mode; stale: boolean }) {
  const total = theme.report.length;
  const passing = theme.report.filter((r) => r.pass).length;
  const rows = theme.report.filter((r) => r.mode === mode);
  return (
    <section className="theme__section" aria-labelledby="contrast-title">
      <Heading level={3} size="sm" id="contrast-title">
        Contrast
      </Heading>
      {stale && (
        <Text size="sm" tone="secondary">
          Showing the last theme that built. Fix the fields above to update it.
        </Text>
      )}
      <Badge tone={passing === total ? "success" : "danger"}>{`${passing} of ${total} pairs pass, light and dark`}</Badge>
      {theme.adjustments.length > 0 ? (
        <Stack gap={1}>
          <Text size="sm">{`createTheme changed ${theme.adjustments.length} ${theme.adjustments.length === 1 ? "color" : "colors"} so every pair passes:`}</Text>
          <ul className="theme__adjustments">
            {theme.adjustments.map((a) => (
              <li key={`${a.mode}-${a.role}`}>
                <Text size="caption">
                  <span className="theme__role">{a.role}</span>
                  {` (${a.mode}): ${a.from} → ${a.to}. ${a.reason}.`}
                </Text>
              </li>
            ))}
          </ul>
        </Stack>
      ) : (
        <Text size="sm" tone="secondary">
          No adjustments: the seeds pass every pair as they are.
        </Text>
      )}
      <table className="theme__report">
        <caption>{`${mode === "light" ? "Light" : "Dark"} mode, as in the preview`}</caption>
        <thead>
          <tr>
            <th scope="col">Pair</th>
            <th scope="col">Ratio</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">
                {/* Text pairs show letters; non-text pairs (3:1) a mark, as they are borders and icons. */}
                <span className="theme__chip" aria-hidden="true" style={{ background: r.bgHex, color: r.fgHex }}>
                  {r.kind === "text" ? "Aa" : <span className="theme__mark" style={{ background: r.fgHex }} />}
                </span>
                {r.label}
              </th>
              <td>
                {`${r.ratio.toFixed(2)}:1`}
                <span className="theme__min">{` min ${r.min}`}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Export({ draft, theme }: { draft: ThemeDraft; theme: Theme }) {
  const [copied, setCopied] = useState<"css" | "json" | null>(null);
  const copy = async (kind: "css" | "json") => {
    await navigator.clipboard.writeText(kind === "css" ? theme.toCSS() : themeJson(draft, theme));
    setCopied(kind);
    setTimeout(() => setCopied(null), 2000);
  };
  return (
    <section className="theme__section" aria-labelledby="export-title">
      <Heading level={3} size="sm" id="export-title">
        Export
      </Heading>
      <Text size="sm" tone="secondary">
        {`The CSS works after @limia-ds/tokens/css. Put data-theme="${theme.name}" or "${theme.name}-dark" on any element. The JSON has the seeds for createTheme and every variable.`}
      </Text>
      <div className="theme__starters">
        <Button variant="secondary" size="sm" onClick={() => void copy("css")}>
          {copied === "css" ? "Copied" : "Copy the CSS"}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => void copy("json")}>
          {copied === "json" ? "Copied" : "Copy the JSON"}
        </Button>
      </div>
    </section>
  );
}
