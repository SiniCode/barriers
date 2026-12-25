import { keyframes } from '@mui/material/styles'

// For an element that a link or button moves focus to (tabIndex -1), such as a heading.
// A lavender background fades in and out, so sighted users see where they landed, even
// when the target was already on screen. Give the element some horizontal padding.
const softHighlight = keyframes`
  0%, 100% { background-color: transparent; }
  15%, 60% { background-color: #F2EDF8; }
`

export const focusHighlight = {
  // :focus, not :focus-visible: after a mouse click, focus moved by a script usually
  // does not count as visible, and mouse users need the highlight most.
  '&:focus': {
    outline: 'none',
    animation: `${softHighlight} 2.5s ease-in-out`,
  },
  // The theme makes animations instant with reduced motion, so the fade would not show.
  // Keep the background for as long as the element has focus instead.
  '@media (prefers-reduced-motion: reduce)': {
    '&:focus': { animation: 'none', bgcolor: 'primary.lavender' },
  },
  // Forced colors drop the background: show a system-colored outline while focused.
  '@media (forced-colors: active)': {
    '&:focus': { outline: '2px solid Highlight' },
  },
}
