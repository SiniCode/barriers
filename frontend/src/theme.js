import { createTheme } from '@mui/material/styles'

const noFocusRipple = { defaultProps: { disableFocusRipple: true } }

const purple = '#3F196B'
const lightPurple = '#6428A9'
const lavender = '#F2EDF8'
const lavenderHover = '#E2D6EF'
// Border of outlined text inputs, 5.7:1 on white (the same as MUI's text.secondary).
// MUI's default rgba(0, 0, 0, 0.23) is 1.7:1 and fails 1.4.11 Non-text Contrast.
const inputBorder = 'rgba(0, 0, 0, 0.6)'
// MUI's text.secondary: 5.7:1 on white, 5.6:1 on grey.100
const secondaryText = 'rgba(0, 0, 0, 0.6)'

// Windows High Contrast and similar modes replace colors with system colors and drop
// background colors. Styles inside this media query keep states and boundaries visible.
const forcedColors = '@media (forced-colors: active)'

// The site's keyboard focus indicator (2.4.7 Focus Visible), shared by buttons and links.
// Components on a dark background (e.g. the app bar) override the color.
const focusRing = {
  outline: `3px solid ${purple}`,
  outlineOffset: '2px',
}

// Shared theme for the accessible shell.
// Intentional failures override these styles locally inside their own specimens.
const theme = createTheme({
  // MUI transitions (Collapse, Fade, Grow...) get zero duration and skip their JavaScript
  // timers when the user prefers reduced motion. The CSS rule in MuiCssBaseline only shortens
  // the CSS transition: without this, an opening Accordion keeps a fixed, clipped height for
  // 300ms before it changes to auto.
  motion: { reducedMotion: 'system' },
  palette: {
    // lavender is the background of the criterion text box in FailureDemo, lavenderHover
    // the background of its button on hover
    primary: { main: purple, light: lightPurple, lavender, lavenderHover },
    // Border colors of the example boxes in FailureDemo. Warm vermilion against cool teal,
    // so they stay distinct with protanopia, deuteranopia and tritanopia.
    failing: { main: '#CB4B0B' },
    fixed: { main: '#0F8085' },
  },
  components: {
    MuiButton: {
      ...noFocusRipple,
      styleOverrides: {
        root: { [forcedColors]: { '&.MuiButton-contained': { border: '1px solid ButtonText' } } },
      },
    },
    MuiButtonGroup: noFocusRipple,
    MuiFab: noFocusRipple,
    MuiIconButton: noFocusRipple,
    MuiTab: noFocusRipple,
    MuiToggleButton: {
      ...noFocusRipple,
      styleOverrides: {
        root: {
          // Unselected: MUI's action.active text is 4.48:1 on grey.100 (fails 1.4.3), and its
          // divider border about 1.3:1. The disabled and grouped-button border rules are more
          // specific and still win.
          color: secondaryText,
          borderColor: inputBorder,
          '&.Mui-selected, &.Mui-selected:hover': {
            backgroundColor: purple,
            color: '#ffffff',
          },
          '@media (hover: hover)': { '&.Mui-selected:hover': { backgroundColor: lightPurple } },
          // Buttons in a group touch each other, so a ring outside one would land on the next
          // and disappear against a selected neighbor. The ring is drawn inside instead, in
          // white on the purple of a selected button.
          '&.MuiToggleButtonGroup-grouped.Mui-focusVisible': { outlineOffset: '-5px' },
          '&.Mui-selected.Mui-focusVisible': { outlineColor: '#ffffff' },
          [forcedColors]: {
            '&.Mui-selected, &.Mui-selected:hover': {
              forcedColorAdjust: 'none',
              backgroundColor: 'Highlight',
              color: 'HighlightText',
            },
            '&.Mui-selected.Mui-focusVisible': { outlineColor: 'HighlightText' },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        // MUI's own chip hover has no touch guard, so on touch screens the hover is reset
        // to the normal background, as MUI does for buttons.
        root: {
          '@media (hover: hover)': {
            '&.MuiChip-filled.MuiChip-colorPrimary.MuiChip-clickable:hover': {
              backgroundColor: lightPurple,
            },
            '&.MuiChip-outlined.MuiChip-colorPrimary.MuiChip-clickable:hover': {
              backgroundColor: lavenderHover,
            },
          },
          '@media (hover: none)': {
            '&.MuiChip-filled.MuiChip-colorPrimary.MuiChip-clickable:hover': {
              backgroundColor: purple,
            },
            '&.MuiChip-outlined.MuiChip-colorPrimary.MuiChip-clickable:hover': {
              backgroundColor: 'transparent',
            },
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        // MUI resets the hover border to its pale default on touch screens. The reset is
        // replaced here, leaving the focus, error and disabled borders alone.
        root: {
          '@media (hover: none)': {
            '&:hover:not(.Mui-focused, .Mui-error, .Mui-disabled) .MuiOutlinedInput-notchedOutline':
              { borderColor: inputBorder },
          },
        },
        notchedOutline: { borderColor: inputBorder },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: { '@media (hover: hover)': { '&:hover': { color: lightPurple } } },
      },
    },
    // A checkbox, radio or switch with a label gets the focus ring around the control and
    // its label together, instead of a ring around the control that overlaps the label text.
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          paddingRight: '8px',
          borderRadius: '4px',
          '&:has(.Mui-focusVisible)': focusRing,
          '& .MuiButtonBase-root.Mui-focusVisible': { outline: 'none' },
        },
      },
    },
    MuiCheckbox: noFocusRipple,
    MuiRadio: noFocusRipple,
    MuiSwitch: noFocusRipple,
    // MUI's tooltip is slightly transparent (grey 700 at 92%), so text under it shows
    // through, and its 11px text is small for long content. This one is opaque grey 800
    // (white text 10:1) with body2-sized text. The transparent border shows in forced
    // colors, where the background is dropped.
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#424242',
          fontSize: '0.875rem',
          border: '1px solid transparent',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: { borderBottom: '1px solid transparent' },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        // Long words must not cause horizontal scrolling at 320px (1.4.10 Reflow)
        body: { overflowWrap: 'break-word' },
        'a:not(.MuiButtonBase-root):focus-visible': focusRing,
        // Users who ask for less motion get no ripples, transitions or animations.
        // An example that must animate to show its failure (e.g. 2.2.2 Pause, Stop, Hide)
        // has to decide deliberately whether to respect this.
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
          '.MuiTouchRipple-root': { display: 'none' },
        },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: { '&.Mui-focusVisible': focusRing },
      },
    },
  },
})

export default theme
