import { createTheme } from '@mui/material/styles'

const noFocusRipple = { defaultProps: { disableFocusRipple: true } }

const purple = '#3F196B'
const lightPurple = '#6428A9'
const lavender = '#F2EDF8'
const lavenderHover = '#E2D6EF'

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
          '&.Mui-selected, &.Mui-selected:hover': {
            backgroundColor: purple,
            color: '#ffffff',
          },
          '@media (hover: hover)': { '&.Mui-selected:hover': { backgroundColor: lightPurple } },
          [forcedColors]: {
            '&.Mui-selected, &.Mui-selected:hover': {
              forcedColorAdjust: 'none',
              backgroundColor: 'Highlight',
              color: 'HighlightText',
            },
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
