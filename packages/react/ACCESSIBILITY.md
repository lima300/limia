# Accessibility of @limia-ds/react

How each component behaves with a keyboard and a screen reader, what is tested automatically, and the manual test log.

## What runs on every change

| Check | Where | What it proves |
|---|---|---|
| Behavior tests in Chrome | `src/**/*.test.tsx` (Vitest browser mode) | Names, roles, states, keyboard and focus, with real browser events |
| axe on every story | `e2e/a11y.spec.ts` | Zero WCAG 2.2 A/AA and best-practice violations in 5 themes: LIMIA light and dark, ocean, graphite dark, contrast |
| No primitive colors | `e2e/theming.spec.ts` and stylelint | In the ocean and graphite dark themes, no element shows a LIMIA ramp color |
| Visual regression | `e2e/visual.spec.ts` | Every story in LIMIA light and in ocean |
| Reflow | `e2e/resilience.spec.ts` | No sideways scrolling at 320 CSS px (WCAG 1.4.10) |
| 30% longer text | `e2e/resilience.spec.ts` | Every text grows by 30%; nothing is clipped and nothing scrolls sideways |
| Token-only CSS | `pnpm lint` | Components use only tokens and semantic colors |

Automated checks find about a third of accessibility problems. They don't replace testing with screen readers and with people.

## Shared behavior

- **Focus:** every interactive element shows a 2px focus ring with a halo (lime in LIMIA, from `focus.halo` in custom themes). Fields put the ring on the whole box, so icons and buttons inside are part of it.
- **Motion:** durations come from tokens. With reduced motion they drop to 0 or 120ms; entrance offsets become 0; the skeleton stops pulsing; the spinner slows down but keeps turning, because it is the only sign of progress.
- **Windows high contrast (forced colors):** borders switch to system colors, so controls stay visible.
- **Language:** built-in text (for example "(optional)", "Close", "opens in a new tab") follows `<LimiaProvider locale>`. English and Brazilian Portuguese are included.

## Per component

### Button

- Native `<button>`, `type="button"` unless set.
- **Keyboard:** Tab to focus, Enter or Space to activate.
- **Screen reader:** name from the label. `loading` adds `aria-busy="true"` and `aria-disabled="true"`; the label stays, so the name doesn't change. `focusableWhenDisabled` keeps it in the Tab order with `aria-disabled`, so a tooltip or nearby text can explain why.

### ButtonLink

- Native `<a href>` with the Button look. It navigates, so screen readers announce a link, and it can be opened in a new tab.
- **Keyboard:** Tab to focus, Enter to follow. Space doesn't activate it, as with any link.
- Use it only for navigation; for an action on the current page, use Button.

### IconButton

- A Button with `aria-label` from the required `label` prop. The same text appears as a tooltip; it isn't added as a description, so it isn't read twice.
- On touch screens the hit area grows to 44 × 44px.

### Link

- Native `<a>`, always underlined in running text.
- `external` adds `target="_blank"`, `rel="noopener noreferrer"`, an icon and the hidden text "(opens in a new tab)".

### TextField, Textarea and Select

- The `<label>` is always visible and linked with `for`. A placeholder never replaces it.
- Help text and error are linked with `aria-describedby`, error first. With an error the control gets `aria-invalid="true"` and the error shows with an icon, not only in red.
- `optional` adds "(optional)" to the label, so it is part of the name.
- Password: a toggle button "Show password" with `aria-pressed`.
- Counter: shown visually; screen readers hear it only from 90% of the limit, through a polite live region.
- Select is the native `<select>`, with the platform's own picker and announcements.

### Checkbox, RadioGroup, Switch and Fieldset

- Native inputs with `appearance: none`, so behavior and announcements are the platform's.
- The whole label is clickable; rows are at least 24px tall.
- Checkbox supports the mixed state (`indeterminate`).
- RadioGroup is a `<fieldset>` named by its `<legend>`. Tab enters the group at the checked option; arrow keys move and select.
- Switch is a checkbox with `role="switch"`, announced as on or off.
- Group errors and help are linked to the fieldset.

### Tabs (React Aria)

- `tablist`, `tab` and `tabpanel` roles, linked with `aria-controls` and `aria-labelledby`.
- **Keyboard:** Tab enters at the selected tab; arrow keys move and select; Home and End go to the first and last; Tab again moves into the panel.
- The selected tab is marked by weight and by a bar, not by color alone.

### Combobox (React Aria)

- The field is a `combobox` named by its label, with `aria-expanded`, `aria-controls` on the `listbox` and `aria-activedescendant` on the active option, so focus stays in the field. Help and error are linked with `aria-describedby`; an error sets `aria-invalid`.
- **Keyboard:** typing filters and opens the list; ↓ and ↑ open it and move; Enter picks; Esc closes, and a second Esc clears the field. The chevron button is out of the tab order, since the field already opens the list.
- An option's second line is read as its description, not as part of its name. React Aria announces the number of options as the list changes.
- When nothing matches, the list stays open and says so.

### Menu (React Aria)

- The trigger has `aria-haspopup` and `aria-expanded`. The menu is named by the trigger.
- **Keyboard:** Enter, Space or ↓ open it on the first item, ↑ on the last; the arrows move and skip disabled items; typing jumps to the item that starts with those letters; Enter or Space runs the item; Esc closes. Focus returns to the trigger.
- Sections are `group`s named by their title. Selection menus use `menuitemradio` or `menuitemcheckbox` with `aria-checked`, and show a check mark.
- An item's second line and shortcut are read as its description, not as part of its name.

### Popover (React Aria)

- The trigger has `aria-expanded` and `aria-controls`. The popover is a `dialog` named by its title (or `aria-label`).
- Focus moves into it on open and returns to the trigger on close. Esc, a click outside or Tab past the end closes it; hidden dismiss buttons at both ends let screen reader users close it too.
- While it is open, the rest of the page is hidden from screen readers.

### Toast (React Aria)

- `<Toaster />` is a landmark `region` named "Notifications"; F6 moves focus to the toasts and back.
- Each toast is announced politely (`role="status"`), title first. It stays at least 6 seconds, and the timer pauses while the pointer or focus is on the toasts (WCAG 2.2.1).
- The tone has an icon, so it never depends on color. The close button is named "Close"; the action is a real button.
- A toast never holds the only way to do something: an action in it, such as Undo, also exists elsewhere.

### Tooltip (React Aria)

- Opens on hover after 500ms and at once on keyboard focus; Esc closes it.
- Stays open while the pointer moves onto it (WCAG 1.4.13).
- Linked to its trigger with `aria-describedby`, except when it repeats the trigger's name.

### Dialog

- Native `<dialog>` opened with `showModal()`: the rest of the page is inert, focus stays inside and Esc closes.
- Named by its title (`aria-labelledby`) and described by its description.
- Focus goes to the first focusable element, or to `initialFocusRef`. The close button is last in the DOM, so it is never focused first. Destructive dialogs use `role="alertdialog"` and focus Cancel.
- On close, focus returns to the element that opened it.

### CommandPalette

- A native `<dialog>` opened with `showModal()`, named "Commands" (or `label`). Esc and a click on the backdrop close it.
- The search field is a `combobox` with `aria-expanded="true"`, `aria-controls` on the `listbox` and `aria-activedescendant` on the active option, so focus never leaves the field while the arrows move through the results. Page Up and Page Down jump five.
- Groups are `role="group"` named by their heading. Disabled commands stay listed with `aria-disabled`, and the arrows skip them.
- The number of results is announced in a polite `status` region as the search changes. The key hints are hidden from screen readers, which announce the combobox's own keys.
- On close, focus returns to the element that opened it, and the command runs after that.
- ⌘K or Ctrl+K toggles it. The button that opens it carries `aria-keyshortcuts`.

### Alert

- `role="status"` by default, so it is announced politely when it appears. `urgent` uses `role="alert"`, only for errors that need attention now.
- The tone has an icon, so it never depends on color.

### Badge

- Plain text. Status tones (success, warning, danger, info) always carry an icon.

### Heading and Text

- Heading renders the real element for its level (`h1` to `h6`), so screen reader heading navigation follows the outline; the size never changes the level.
- Text is plain text with no role. Both tones pass WCAG AA on every surface in every theme.

### Card

- An `<article>` with a heading at the level you set. The interactive card has one link, in the title, and a pseudo-element makes the whole card clickable. There are no nested interactive elements; secondary actions sit above the link.

### EmptyState, Skeleton and Spinner

- EmptyState is a `<section>` with a heading.
- Skeleton is `aria-hidden`. Mark the loading region `aria-busy="true"` and announce the wait with a Spinner or other status text.
- Spinner is `role="status"` with hidden text ("Loading" unless a label is given). Inside Button it is decorative, because the button already says it is busy.

### Layout (Box, Stack, Grid, Container)

- No roles of their own. Use `as` to render the right element, such as `ul`, `nav` or `section`.

## Manual test log

To be recorded per component, with the browser and assistive technology versions. Nothing below has been tested manually yet.

| Component | VoiceOver + Safari (macOS) | VoiceOver (iOS) | NVDA + Firefox (Windows) | Keyboard only | 200% zoom |
|---|---|---|---|---|---|
| Button / ButtonLink / IconButton | Pending | Pending | Pending | Pending | Pending |
| Link | Pending | Pending | Pending | Pending | Pending |
| TextField / Textarea / Select | Pending | Pending | Pending | Pending | Pending |
| Checkbox / RadioGroup / Switch | Pending | Pending | Pending | Pending | Pending |
| Tabs | Pending | Pending | Pending | Pending | Pending |
| Tooltip | Pending | Pending | Pending | Pending | Pending |
| Dialog | Pending | Pending | Pending | Pending | Pending |
| Alert / Badge / Card | Pending | Pending | Pending | Pending | Pending |
| EmptyState / Skeleton / Spinner | Pending | Pending | Pending | Pending | Pending |

For each cell, record: date, versions, what was heard or done, and any problem (with a link to the issue).
