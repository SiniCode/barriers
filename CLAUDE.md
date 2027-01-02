# Barriers

A website that demonstrates WCAG 2.2 failures (levels A and AA) on purpose. There is a home page
and one page per WCAG principle: Perceivable, Operable, Understandable and Robust. Each page shows
failures by success criterion, and each failure can be switched between a failing and a fixed version.

## The main rule

**Every failure is intentional, and everything else must meet WCAG 2.2 A and AA.**

- A failure must stay inside its own example box (the `data-failure` box in `FailureDemo`). It must
  not leak into the shell (navigation, page text, toggles, links) or stop users from using the rest
  of the page.
- The fixed version of an example must fully pass, and should show the idiomatic MUI way.
- When changing the shell, check keyboard use, focus visibility, screen reader output, zoom and
  reflow (320px width), text spacing, forced colors and reduced motion.
- Strictly, a page that contains a failure does not conform to WCAG. The home page says this openly.

## Safety rules for examples

- Never build real flashing content (2.3.1 Three Flashes). Describe it or use a static illustration.
- Audio (1.4.2) and moving content (2.2.2) start only after the user presses a button, and can be stopped.
- A keyboard trap (2.1.2) must be entered on purpose and must release the user (a timeout or a
  documented key).
- Reduced motion is applied site-wide in the theme. An example that must animate to show its
  failure has to decide deliberately whether to respect `prefers-reduced-motion`.

## Structure

Frontend: React + Vite + MUI + React Router, in `frontend/`. The Express backend in `backend/` is
not used by the frontend yet. It may be useful later for examples like server-side form errors
(3.3.1) or session timeouts (2.2.1).

```
frontend/src/
  failures/      One data file per principle: path, name, summary, intro, failures[]
    index.js     The list of principles; drives routes, navigation and the home page
  examples/      The MUI example components used by the failure data (one per file)
  components/
    Layout.jsx       Skip link, app bar with main navigation, <main>, focus on route change
                     (the <h1>, or the element named by the #hash, which needs tabIndex -1)
    Page.jsx         Sets document.title and renders the page's <h1> (id="page-title")
    FailureDemo.jsx  Renders one failure: heading, description, how to test, failing/fixed
                     toggle, example box, note, and an accordion with the criterion text and
                     the link to the W3C Understanding page
    ExampleFrame.jsx iframe for examples that need a document of their own
    SearchField.jsx  Search field with a clear button that works with the keyboard, shared by
                     examples
  pages/         Home, PrinciplePage (generic), NotFound
  theme.js       MUI theme: colors, focus ring, forced colors, reduced motion
  focusHighlight.js  sx styles for an element that focus is moved to (tabIndex -1): a fading
                 lavender background, kept while focused with reduced motion, and an
                 outline in forced colors
```

### Adding a failure

1. Create the example component in `src/examples/`. It takes a prop that switches between the
   failing and fixed version.
2. Add an entry to the `failures` array of the principle in `src/failures/`:

```jsx
{
  id: 'keyboard',                 // unique, used for the heading id
  sc: '2.1.1',
  title: 'Keyboard',
  level: 'A',
  criterion: '...',               // the success criterion text, quoted exactly from WCAG 2.2
  criterionList: [{ term, text }],// optional: the criterion's bulleted list (e.g. 1.1.1 exceptions);
                                  // term is optional (1.3.5's list items have none)
  criterionAfter: '...',          // optional: criterion text after the list (e.g. 1.4.10's exception)
  criterionLinks: [{ text, href }],// optional: links for sections the criterion refers to, shown
                                  // after the Understanding link (the quote stays plain text)
  description: '...',             // what is broken and why it is a barrier
  howToTest: '...',               // how the user can experience the failure
  understandingUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html',
  note: '...',                    // optional, e.g. other criteria the example also fails
  screenReaderModes: true,        // optional: for examples whose keys work differently in browse
                                  // mode, adds a sentence after howToTest linking to browse/focus
                                  // mode help on the home page
  Broken: () => <RollDieExample broken />,
  Fixed: () => <RollDieExample broken={false} />,
}
```

No layout code needs to change. Example components live in their own files (not in the failure
data files) so that Vite fast refresh works and oxlint gives no warnings.

### Examples built with MUI

Examples use MUI components, broken by props or styles (e.g. an `IconButton` without `aria-label`,
a `Box` with `onClick` styled like a `Button`, a `Chip` used as a toggle without `aria-pressed`).
MUI adds a lot of accessibility by default, so check the rendered HTML and the browser's
accessibility tree to confirm the failure is exactly what the description says. A failing example
must look the same as the fixed one in normal and forced-colors mode, unless looking different is
the point.

MUI `Dialog`, `Popover` and `Menu` render at the end of `<body>`, outside the example box. In the
failing version, give the portaled element its own `data-failure` attribute with the criterion
number (see `RainRetreat.jsx`).

### Whole-page criteria

Criteria that apply to a whole page or site (3.1.1 Language of Page, 2.4.2 Page Titled,
3.2.3, 3.2.4, 3.2.6) cannot fail inside
a box. Use `ExampleFrame` with a `srcDoc` document, which has its own `<html lang>` and `<title>`.
(1.3.4 Orientation, 1.4.10 Reflow and 2.4.1 Bypass Blocks are not among them: they apply to any
content, so a component can fail them in the box. 1.3.4 uses an orientation media query that
responds to the real viewport; 1.4.10 scrolls sideways in its own keyboard-focusable region, so
the page does not. 2.4.1 uses a shop filter panel, a block that would repeat on every page, and
the description asks the user to imagine the other pages. Its failing version has no skip link
and no headings after the panel, because a heading on the results would itself be a bypass.)
2.4.5 Multiple Ways is about a set of pages, but is shown in the box without a frame, because
it needs focusable content: the "pages" are views of one component (`DepartmentStore.jsx`),
focus moves to the heading on each change, and the note says they are not real pages.
`ExampleFrame`:

- has a required `title`, announced by screen readers
- is not a tab stop (`tabIndex={-1}`). Focus would land on the framed document and the title
  would not be announced, so it would be a silent tab stop.
- fits its content height (measured from the same-origin srcdoc document), so it never needs
  scrolling, which would otherwise require it to be focusable
- uses `box-sizing: content-box`, because the measured height is the content area only

If a frame ever contains focusable content, revisit `tabIndex` and add a visible focus indicator
for the frame. CSS `:focus` on the iframe element does not work for this in Chrome or Firefox.

## Design decisions (theme.js)

- **Primary color** is the favicon purple `#3F196B` (13.4:1 with white). Text on purple is white.
  `primary.light` `#6428A9` (8.7:1 with white) is used for hover: the text color of page links
  (`MuiLink` in the theme), and the background of navigation buttons and the
  site name link (white text, set in `Layout.jsx`), of the selected toggle and of the pressed (filled primary) chip. An unpressed (outlined
  primary) chip gets `lavenderHover` `#E2D6EF` on hover (purple text 9.7:1), because MUI's 4% tint is
  barely visible. MUI 9 has no combined classes like `MuiChip-filledPrimary`: join
  `.MuiChip-filled.MuiChip-colorPrimary` instead. Never use it as text on the purple app bar (1.55:1).
- **Criterion text:** an MUI `Accordion` after the example and note, collapsed by default, with
  the text in a `blockquote` and the Understanding link at the bottom. W3C notes are left out.
  The W3C document license requires a link to the original, the copyright notice and the status
  on every copy: they are in plain paragraphs after the quote, from `src/wcag.js`. Not in a
  `figure` + `figcaption`: screen readers would read the whole attribution as the figure's name
  before the quote and again after it. The full license is in THIRD_PARTY_LICENSES.md. External links use `components/ExternalLink.jsx`.
  `primary.lavender` `#F2EDF8` background (`primary.lavenderHover` on the summary on hover)
  and a 1px purple border; in forced colors the background is
  dropped and the border keeps the box visible. The summary's focus ring has a negative offset,
  because a 2px offset would land on the purple border.
- **Example box borders:** `failing.main` vermilion `#CB4B0B` (4.6:1 with white) and `fixed.main`
  teal `#0F8085` (4.7:1). Both pass 1.4.11 as borders and 1.4.3 as normal-size text. Warm
  orange-red against cool blue-green keeps the red/green meaning for people who see color and
  stays distinguishable with protanopia, deuteranopia and tritanopia (simulated CIELAB ΔE 57, 73
  and 108). Pure greens are too close to red for protanopes. Both colors are close to the 4.5:1
  limit, so don't make them lighter. With no color vision the borders look alike; the "Failing
  example" and "Fixed example" headings carry the difference. MUI's `error` and `success` colors
  are left unchanged.
- **Focus ring:** one shared style, 3px solid purple with a 2px offset, for MUI buttons
  (`.Mui-focusVisible`) and links (`a:focus-visible`, excluding links rendered as MUI buttons). The
  navigation buttons on the purple app bar override it to `currentColor` (white). Don't use
  `currentColor` elsewhere: contained buttons have white text, so the ring would be invisible.
  Buttons in a `ToggleButtonGroup` have the ring inside them (negative offset), white on the
  selected one, because an outer ring would disappear against a selected neighbor.
- **Labelled checkboxes, radios and switches** (`FormControlLabel`) get the focus ring around the
  control and its label together (`:has(.Mui-focusVisible)`), and the control's own ring is
  removed. Otherwise the 2px offset ring overlaps the label text.
- **Hover only on devices that hover:** wrap hover styles in `@media (hover: hover)`. On touch
  screens `:hover` sticks to the tapped element until the next tap elsewhere. MUI's Button and
  ToggleButton already do this, but its Chip does not, so the theme resets chip hover under
  `@media (hover: none)`. For a contained `Button` that can be disabled, set its colors with MUI's
  `--variant-containedBg` and `--variant-containedColor` variables instead of `bgcolor` and
  `color`: a plain `&:hover` `bgcolor` beats the disabled background but not the disabled text
  color, which leaves gray text on the hover color (see `ExerciseCards.jsx`).
- **No focus ripple:** `disableFocusRipple` is a default prop for every MUI component that has it.
  The click ripple is kept.
- **Toggle selected state** is purple with white text. MUI's default (about 1.2:1) fails
  1.4.11 Non-text Contrast. Unselected toggles get `text.secondary` text and the text field
  border color: MUI's `action.active` text is 4.48:1 on `grey.100` (fails 1.4.3), and its
  `divider` border about 1.3:1.
- **Text field borders** are `rgba(0,0,0,0.6)` (5.7:1, the same as MUI's `text.secondary`) instead
  of MUI's 0.23 (1.7:1), for 1.4.11. MUI resets the hover border to its pale default on touch
  screens with a more specific selector, so the theme replaces that reset too, without
  touching the focus, error and disabled borders.
- **Forced colors:** the selected toggle uses `Highlight`/`HighlightText`, contained buttons get a
  `ButtonText` border, and the app bar has a transparent bottom border. A media query adds no
  specificity: put a forced-colors rule inside the selector whose colors it replaces (e.g.
  inside `&[aria-disabled="true"]`), or that selector wins and the color is forced to the
  default system color.
- **Unavailable buttons** use `aria-disabled` instead of `disabled` when the button can be
  unavailable while it has focus, for example when pressing it empties what it acts on, or
  when focus is moved to it. A native `disabled` button drops focus to `<body>` and cannot be
  focused. With `aria-disabled` the button stays a tab stop, screen readers announce it as
  unavailable, and the click handler returns early. Style it under `&[aria-disabled="true"]`
  (MUI's `.Mui-disabled` styles need the `disabled` prop), with `disableRipple` while it is
  unavailable and `GrayText` text and border in forced colors (see `OctopusBook.jsx` and
  `GhostTest.jsx`). Unavailable controls are exempt from 1.4.3 and 1.4.11.
- **Reduced motion:** ripples hidden, transitions and animations made instant. Both parts are
  needed: `motion: { reducedMotion: 'system' }` makes MUI's own transitions skip their
  JavaScript timers (otherwise an opening Accordion stays clipped for 300ms), and the CSS rule
  in `MuiCssBaseline` covers ripples and everything that is not an MUI transition.
- **Tooltips** are opaque `#424242` (white text 10:1) with 0.875rem text, instead of MUI's
  92% transparent grey with 11px text, and get a transparent border for forced colors.
- **Status messages** (4.1.3) use `aria-live="polite"` and `aria-atomic="true"` on an ordinary
  paragraph, not `role="status"`. Orca reads a status role as "status bar" without its text in
  browse mode, so users moving through the page would miss the current message.
- **Long words wrap** (`overflow-wrap: break-word` on body) for 1.4.10 Reflow.
- **Plain objects in theme style overrides** where possible. Use constants (e.g. `purple`) instead
  of theme functions in `MuiCssBaseline`.

## Code style

- No semicolons at line ends.
- Arrow functions only (`const Foo = () => ...`), no `function` declarations.
- Check before finishing: `grep -rnE ';\s*$|\bfunction\b' frontend/src`

## Commands

In `frontend/`:

- `npm run dev` starts the dev server (proxies `/api` to the backend on port 3001)
- `npm run lint` runs oxlint
- `npm run build` makes a production build, including `dist/licenses.txt` with the licenses
  of all bundled npm packages (`build.license`). The footer links to it in production builds
  only. THIRD_PARTY_LICENSES.md lists only material copied into the repo (the favicon, whose
  MIT notice is also an XML comment inside the SVG, and the WCAG texts).

In `backend/`: `npm run dev`.

The user checks the UI in the browser themselves (Chrome and Firefox, keyboard and screen reader).
Don't try to open a browser; describe what to check instead.

## Status and next steps

- Done: the shell, and examples for 1.1.1, 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.4.1, 1.4.2, 1.4.3, 1.4.4, 1.4.5, 1.4.10, 1.4.11, 1.4.12, 1.4.13, 2.1.1, 2.1.2, 2.1.4, 2.2.1, 2.2.2, 2.3.1 (a static brightness graph and table, never real flashing),
  2.4.1, 2.4.2, 2.4.3, 2.4.4, 2.4.5, 2.4.6, 2.4.7, 2.4.11, 2.5.1, 2.5.2, 2.5.3, 2.5.4, 2.5.7, 3.1.1 and 4.1.2. (4.1.1 Parsing
  is obsolete and was removed in WCAG 2.2.)
- In progress: covering every A and AA criterion in WCAG order, one criterion at a time. 1.2
  (audio and video) is skipped for now, because it needs media files.
- Next: automated tests with Playwright and `@axe-core/playwright`. They should assert zero
  violations outside `[data-failure]` boxes, and that each failing example triggers the expected
  violation. Automated tools find only part of the issues, so manual testing is still needed.
- Later: more failures per principle, especially the criteria new in 2.2 (2.4.11, 2.5.7, 2.5.8,
  3.2.6, 3.3.7, 3.3.8). Maybe `prefers-contrast` and dark mode, but every example would then have
  to fail or pass in both modes.
