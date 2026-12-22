# 7. Components and behavior

## 7.1 Prioritized inventory

**Status:** the P0 components are built in [`packages/react`](../packages/react) (Phase 3). Keyboard and screen reader behavior: [ACCESSIBILITY.md](../packages/react/ACCESSIBILITY.md). How their stories are written: [13. Storybook stories](13-storybook-stories.md).

**P0** = needed for the first application (portfolio) and for the AI layer. **P1** = product and education. **P2** = when there is real demand.

| Group | Component | Priority | Behavior base | Depends on |
|---|---|---|---|---|
| Layout | Stack, Grid, Box, Container | P0 | Own | Space tokens |
| Typography | Heading, Text | P0 | Own (`<h1>`–`<h6>`, `<p>`) | Type scale tokens |
| Actions | Button | P0 | Own (`<button>`) | Tokens, icons |
| | ButtonLink | P0 | Own (`<a>`) | Button styles |
| | Link | P0 | Own (`<a>`) | — |
| | IconButton | P0 | Own | Button, Tooltip |
| Forms | TextField, Textarea | P0 | Own + native `<label>` | Field (label, help, error) |
| | Checkbox, Radio, Switch | P0 | Styled native | Field |
| | Select | P0 | Styled native `<select>` | Field |
| | Combobox | P1 | React Aria | Popover, Listbox |
| Navigation | Tabs | P0 | React Aria | — |
| | Breadcrumbs | P1 | Own (`<nav>` + `<ol>`) | Link |
| | Menu | P1 | React Aria | Popover |
| | Side nav / header | P1 | Own | Link, Menu |
| | Command palette (⌘K) | P2 | Own: ARIA combobox pattern in a native `<dialog>`, React Aria `useFilter` | Dialog ✓ |
| Content | Card | P0 | Own | — |
| | List | P1 | Own | — |
| | Table (sorting) | P1 | React Aria | — |
| | Timeline, Quote | P1 | Own | — |
| | CodeBlock | P1 | Own | Mono typography |
| Indicators | Badge | P0 | Own | — |
| | Progress | P1 | `<progress>` / `role="progressbar"` | — |
| Overlays | Tooltip | P0 | React Aria | — |
| | Popover | P1 | Native `popover` or React Aria | — |
| | Dialog | P0 | Native `<dialog>` or React Aria | — |
| | Drawer | P1 | Dialog | Dialog |
| Feedback | Alert (inline) | P0 | Own (`role="status"`/`"alert"`) | Icons |
| | Toast | P1 | React Aria (Toast) | — |
| States | EmptyState | P0 | Own | Button |
| | Skeleton, Spinner | P0 | Own | Motion tokens |
| | ErrorState | P1 | Own | EmptyState |

**Why React Aria for the complex ones and native or own for the simple ones:** keyboard and screen reader behavior in Combobox, Menu, Tabs and Table has dozens of edge cases. Rewriting that does not show competence; choosing well what not to reinvent does. This decision becomes an ADR in Phase 3.

## 7.2 Essential specifications

### Button

- **Anatomy:** container · left icon (optional) · label · right icon (optional) · loading indicator.
- **Variants:**
  - `primary`: main action. **At most one per context** (the entrepreneur's focus: one clear decision).
  - `secondary`: `color.border.control` border, surface background.
  - `ghost`: no border; for toolbars.
  - `danger`: destructive actions, `danger-600` with white text (5.86:1).
  - `accent` (expressive layer only): polpa background, casca-950 text. For hero CTAs on dark backgrounds.
- **Sizes:** `sm` 32px, `md` 40px, `lg` 48px (see [5.4](05-foundations.md#54-density-and-component-dimensions)).
- **States:** rest · hover (background one step darker; lighter in the dark theme) · focus (focus ring) · pressed (`scale(0.98)`) · disabled · loading (spinner replaces the icon, label kept, `aria-busy="true"`, width does not change).
- **Responsive:** on screens narrower than 640px, main form CTAs take the full width.
- **Accessibility:** native `<button>`; explicit `type`; disabled with `aria-disabled` when it must stay focusable to explain why; label with a verb ("Salvar alterações" / "Save changes", not "OK").
- **ButtonLink:** the same look on a native `<a href>`, for calls to action that navigate (another page, a section, a file). A Button acts on the current page; a ButtonLink goes somewhere. It has the variants, sizes, icons and `fullWidth`, but no loading or disabled state: a link is either there or not.

### Heading and Text

- **Heading:** `level` (1 to 6) places it in the page outline; `size` sets how it looks (`sm`, `md`, `lg`, `xl`, and `display-md` to `display-xl` in Fraunces). By default the size follows the level: `xl` for 1, `lg` for 2, `md` for 3, `sm` below. Separating the two avoids the classic mistake of skipping a level to get a smaller heading.
- **Text:** `size` `lg` (long reading), `md` (default), `sm` (supporting text), `caption` (metadata, the 12px minimum); `tone` `primary` or `secondary`; `measure` limits lines to about 66 characters; renders `p`, `span` or `div`.
- **Rules:** Fraunces only in display sizes (32px and up) and at most once per screen; one `h1` per page; text sizes in `rem`, so they follow browser zoom.

### Link

- **Anatomy:** text · underline · external link icon (when it leaves the site).
- **Visual:** text color `casca-700` in light and `lime-300` in dark. 1px underline in the polpa color (`lime-600` / `lime-400`), offset 3px (`text-underline-offset`). On hover, the underline thickens to 2px. **The underline is the signature**: a stroke of polpa under the text.
- **Accessibility:** links in running text are always underlined (they do not rely on color); the text describes the destination; external links announce "opens in a new tab" when that is the case.

### IconButton

- Same sizes and variants as Button, square.
- `aria-label` required (the component's typing enforces it); Tooltip with the same text on focus or hover.
- Minimum clickable area of 24px; 44px on touch.

### TextField (and Field)

- **Anatomy:** label · required or optional indicator · field · icon or prefix (optional) · help text · error message · counter (optional).
- **Variants:** text, email, password (with show button), search, number.
- **Sizes:** `sm` 32px, `md` 40px, `lg` 48px.
- **States:** rest (`lioz-500` border) · hover (`lioz-600` border) · focus (focus ring + `casca-950` border) · filled · invalid (`danger-600` border + icon + message) · disabled · read-only.
- **Responsive:** label always above the field (avoids truncating long PT-BR text).
- **Accessibility:** `<label for>` always visible (a placeholder never replaces a label); help and error linked via `aria-describedby`; `aria-invalid="true"` on error; errors announced on submit, with focus on the first invalid field; correct `autocomplete` (WCAG 1.3.5); mark the optional fields instead of the required ones when most are required.
- **Fieldset:** groups related fields under a `<legend>`. Around text fields, selects or text areas it is a form section: the legend takes the `heading-sm` style, above the fields' own labels, and the fields are 16px apart. Around checkboxes or radios it is one question: the legend keeps the label style and the options stay close.

### Checkbox, Radio and Switch

- **Base:** native inputs with custom appearance (`appearance: none`), keeping native behavior.
- **Checkbox:** 20px, `radius-sm`; checked = casca-800 background (dark: polpa) with a check drawn in 140ms; indeterminate state.
- **Radio:** 20px circular; always in a group with `<fieldset>` and `<legend>`.
- **Switch:** 36 × 20px; `role="switch"`, `aria-checked`; the label describes what it turns on ("Notificações por e-mail" / "Email notifications"), not the state. For changes with immediate effect; in forms with a submit button, use Checkbox.
- **Accessibility:** the whole label is clickable; total area at least 24px tall.

### Select

- Styled native `<select>` in P0 (better experience on mobile and with screen readers). Long options or options with search use Combobox (P1).

### Combobox

- **Base:** React Aria's combobox (`useComboBox`) with its list in a non-modal popover, so focus stays in the field. `useFilter` matches, so accents and case don't matter ("sao" finds "São Paulo").
- **When:** one of many known options (more than about 15), where typing is faster than scrolling. For fewer options, Select; for free text with suggestions, `allowsCustomValue`.
- **Anatomy:** the field's label, help and error, like TextField · field · chevron that opens the whole list · list of options (optional second line, check on the selected one). Nothing matches: a line that repeats the search.
- **Behavior:** the list opens as you type or with the arrows; arrows move, Enter picks, Esc closes and then clears. Leaving the field with an unknown value restores the selected option's text.
- **Visual:** the list is at least as wide as the field; the active option has the polpa edge, like the command palette.

### Tabs

- **Anatomy:** tab list · tab (label, optional icon, optional counter) · indicator · panel.
- **Visual:** 2px indicator below the active tab, sliding over 220ms; casca-800 in light, polpa in dark.
- **Accessibility:** ARIA tabs pattern (React Aria): arrows move between tabs, Home and End go to the ends, automatic activation when content loads fast; `aria-controls` and `aria-labelledby` linking tab and panel.
- **Responsive:** tabs that do not fit scroll horizontally with a visual cue that there are more; they do not wrap onto two lines.

### Menu

- **Base:** React Aria's menu (`useMenuTrigger`, `useMenu`) in a popover.
- **When:** a short list of actions on what is in front of the person ("Edit", "Duplicate", "Delete"). To go somewhere, links; to find any action in the app, the command palette.
- **Anatomy:** trigger (a Button or IconButton) · items (optional icon, second line and shortcut) · sections with an optional title and a line between them.
- **Behavior:** Enter, Space or the arrows open it on the first (or, with ↑, the last) item; arrows move and skip disabled items; typing jumps to an item; Enter runs it, the menu closes and focus returns to the trigger. With `selectionMode` the items stay checked, for choices that apply at once, such as sorting.
- **Content:** labels start with a verb; destructive items take the `danger` tone, go in their own section at the end, and open a confirmation Dialog.

### Card

- **Anatomy:** media (optional) · eyebrow · title · description · metadata · actions.
- **Variants:** `static` (border only), `interactive` (the whole card is a link: title with `<a>` and a pseudo-element covering the card, without nesting interactive elements), `featured` (expressive layer, image with an arch mask).
- **States (interactive):** hover with `elevation-1` and underlined title; focus with a focus ring on the whole card.
- **Accessibility:** title as a heading at the correct page level; only one main link per card.

### Alert and Toast

- **Alert (inline):** icon + title + text + optional action. Variants `info`, `success`, `warning`, `danger` with a `*-50` background and `*-700` or `*-800` text. `role="status"` for information, `role="alert"` only for errors that need immediate attention.
- **Toast:** confirmation of actions ("Salvo" / "Saved"). Stays at least 6 seconds and pauses on hover and focus; never carries the only path to an important action; `aria-live="polite"` region; stacks at most 3.
  - **Base:** React Aria's toast region (`useToastRegion`, `useToast`) and one queue for the app: `<Toaster />` once near the root, `toast("Lesson saved")` from anywhere. More than three wait their turn.
  - **Anatomy:** tone icon · title · description (optional) · one action (optional, such as "Undo") · close button.
  - **Visual:** an inverse band, like the tooltip, in the bottom corner (full width on phones), newest nearest the corner; it rises in on the landing curve.

### Popover

- **Base:** React Aria's popover with a dialog inside (`useOverlayTrigger`, `usePopover`, `useDialog`).
- **When:** extra content next to the button that opens it, which may be interactive: details, a short form, a filter. A plain hint is a Tooltip; a list of actions is a Menu; anything that needs full attention is a Dialog.
- **Anatomy:** trigger · box with an optional title (its accessible name) · content.
- **Behavior:** opens on press; focus moves in; Esc, a click outside or Tab past the end closes it, and focus returns to the trigger. It flips to the other side when there's no room.
- **Visual:** `radius-lg`, `elevation-2`, a subtle border, 8px from the trigger; it settles in from the trigger's side on the landing curve.

### Dialog and Drawer

- **Base:** `<dialog>` with `showModal()` (native top layer, trapped focus, `Esc` closes) or React Aria.
- **Anatomy:** title · content · actions (primary on the right on desktop, stacked on mobile with the primary on top).
- **Visual:** `radius-xl`, `elevation-3`, overlay background `casca-950` at 50%.
- **Accessibility:** focus goes to the first useful element (or the title, in long dialogs); returns to the element that opened it on close; `aria-labelledby` on the title; a destructive dialog focuses the "Cancelar" ("Cancel") button.
- **Drawer:** same behavior, entering from the side (desktop) or from the bottom (mobile).

### Command palette

- **Base:** a modal `<dialog>` with the ARIA combobox pattern inside: focus stays in the search field, and the arrows move the active option with `aria-activedescendant`. It is its own component rather than React Aria's ComboBox, which expects a field with a popover; here the list is always open. React Aria's `useFilter` does the matching, so accents and case don't matter ("configuracoes" finds "Configurações").
- **Anatomy:** search field · results in named groups (each option has an optional icon and shortcut) · hints (↑↓, ↵, esc). Nothing matches: a line that repeats the search.
- **Opening:** ⌘K or Ctrl+K from anywhere toggles it. The page also needs a visible button with `aria-keyshortcuts`, because a shortcut nobody can see is not a way in.
- **Behavior:** a new search starts at the first result; arrows wrap and skip disabled commands; Enter or a click closes the palette, returns focus to where it was, and only then runs the command, so a command may move focus. The number of results is announced politely as the search changes.
- **Content:** labels start with a verb ("Open the settings"); keywords catch other words for the same thing. Every command also exists on screen: the palette is a shortcut, never the only way.
- **Visual:** `radius-xl`, `elevation-3`, near the top of the screen so the list grows downward; the active option has the polpa edge, like the selected item in the playground.
- **Secret:** typing "limia" turns the wheel one segment (see 7.3). The component only reports the search (`onQueryChange`); the app owns the wheel.

### Tooltip

- Short, complementary text; never contains essential information or interactive elements.
- Opens on hover after 500ms and on focus immediately; closes with `Esc`; can be reached with the pointer without disappearing (WCAG 1.4.13).

### EmptyState, loading and error

- **EmptyState:** "corte"-style illustration (optional) · inviting title · one sentence · one action. Hotel hospitality: say where the person is and what they can do.
- **Skeleton:** blocks in `lioz-100` (dark: `casca-800`) with an opacity pulse; respects reduced motion; appears only after a 300ms wait (avoids flicker).
- **Spinner:** for short actions in buttons; paired with status text for screen readers (`role="status"`).
- **ErrorState:** what happened, what the person can do, and a try-again button. Never shows a raw technical message.

## 7.3 Personality in daily use

The brand does not live only in the home page hero. In everyday components, it shows up like this:

| Detail | Where | Personality trait |
|---|---|---|
| Polpa underline on links | All linked text | Quiet energy, signature |
| Text selection in lima-200 | Any selected text | High spirits in an everyday gesture |
| Lime halo on the focus ring | Keyboard navigation | Accessibility with identity (people who use a keyboard also see the brand) |
| Check that draws itself in 140ms | Checkbox | Precision and immediate response (video games) |
| "Landing" curve on entrances | Menus, toasts, dialogs | The smoothness of aviation |
| Casca-green dark theme | The whole interface | Depth and warmth |
| Error text that teaches | Forms | Generosity, teaching |
| Empty states with an invitation | Lists, searches | Hospitality |
| Tabular numbers | Tables and metrics | Instrument precision |
| 8px corners that echo the symbol's rounded segments | Buttons and fields | Coherence with the identity |
| One expressive moment per screen | Title in Fraunces, a casca band or a lime highlight | Streetwear and old money with equal weight |
| Secret in the command palette | Typing "limia" rotates the wheel by one segment | Video game worlds: a reward for those who explore |
