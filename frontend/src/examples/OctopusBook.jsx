import { useState } from 'react'
import { Box, Button, Typography, useMediaQuery } from '@mui/material'
import ScreenRotationIcon from '@mui/icons-material/ScreenRotation'

const pages = [
  { emoji: '🐙', title: 'Strange Facts About Octopuses', text: 'A very short book', cover: true },
  {
    emoji: '❤️❤️❤️',
    title: 'Three hearts',
    text: 'Two hearts pump blood through the gills, and the third pumps it around the rest of the body.',
  },
  {
    emoji: '💙',
    title: 'Blue blood',
    text: 'Their blood carries oxygen with copper instead of iron, which makes it blue.',
  },
  {
    emoji: '🧠',
    title: 'Brainy arms',
    text: 'About two thirds of their nerve cells are in their arms, not in their brain.',
  },
  {
    emoji: '👅',
    title: 'Tasting by touch',
    text: 'Their suckers can taste, so they taste everything they touch.',
  },
  {
    emoji: '🕳️',
    title: 'Squeezing through',
    text: 'Their only hard part is the beak, so they can squeeze through any gap bigger than it.',
  },
]

const paper = '#FBF6EA'
const edge = '#8A7350'
const portrait = '@media (orientation: portrait)'

// The fold in the middle of an open book: a soft shadow on the inner edge of each page
const spineShadow = (side) =>
  `linear-gradient(to ${side}, rgba(0, 0, 0, 0.14), rgba(0, 0, 0, 0) 1.5rem)`

const Page = ({ page, number, side, blankInPortrait }) => (
  <Box
    sx={{
      flex: '1 1 0',
      minWidth: 0,
      // aspect-ratio sets the height, but the page still grows if its text needs more
      // room (zoom, text spacing), because min-height stays auto.
      aspectRatio: '3 / 4',
      p: 3,
      pt: 12,
      ...(side === 'left' && { pr: 5 }),
      ...(side === 'right' && { pl: 5 }),
      display: 'flex',
      flexDirection: 'column',
      gap: 1.5,
      bgcolor: paper,
      backgroundImage: side ? spineShadow(side) : 'none',
      color: '#222222',
      fontFamily: 'Georgia, "Times New Roman", serif',
      textAlign: page.cover ? 'center' : 'left',
      // The failing version keeps the empty paper in portrait, behind the message.
      // visibility: hidden also hides the text from screen readers.
      ...(blankInPortrait && { [portrait]: { '& > *': { visibility: 'hidden' } } }),
    }}
  >
    <Typography
      variant={page.cover ? 'h5' : 'h6'}
      component="p"
      sx={{ fontFamily: 'inherit', fontWeight: 700 }}
    >
      {page.title}
    </Typography>
    <Typography sx={{ fontFamily: 'inherit', fontStyle: page.cover ? 'italic' : 'normal' }}>
      {page.text}
    </Typography>
    <Box
      aria-hidden="true"
      sx={{ fontSize: page.cover ? '4rem' : '2.5rem', lineHeight: 1.2, textAlign: 'center', mt: 1 }}
    >
      {page.emoji}
    </Box>
    <Typography variant="body2" sx={{ fontFamily: 'inherit', textAlign: 'center', mt: 'auto' }}>
      Page {number} of {pages.length}
    </Typography>
  </Box>
)

// Previous page and Next page stay focusable at the ends of the book: aria-disabled
// instead of disabled, so focus is not lost when the button you just pressed reaches the
// end. Screen readers announce them as unavailable, and pressing them does nothing (and
// shows no ripple, so that a press does not look like it did something).
// The forced-colors rule is inside the aria-disabled selector, because a media query adds no
// specificity: on its own it would lose to the selector's colors.
const turnButton = {
  '&[aria-disabled="true"], &[aria-disabled="true"]:hover': {
    color: 'text.disabled',
    borderColor: 'action.disabledBackground',
    bgcolor: 'transparent',
    cursor: 'default',
    '@media (forced-colors: active)': { color: 'GrayText', borderColor: 'GrayText' },
  },
}

// A small picture book. Both versions show an open book with two pages side by side in
// landscape when there is room, and one page at a time in portrait, like an e-reader, or in
// a narrow window (so the failing version fails only 1.3.4 and not 1.4.10 Reflow). The
// layout is the same in both versions, so the toggle changes only the failure: in portrait
// the failing version empties the page, hides the buttons and shows a "rotate your device"
// message on top of the book (WCAG failure technique F100), because the developer thought
// an open book needs a wide screen.
//
// The new pages are in a polite live region, so screen readers read them after a page
// turn. Nothing turns by itself.
const OctopusBook = ({ lockedToLandscape }) => {
  const isPortrait = useMediaQuery('(orientation: portrait)', { noSsr: true })
  const isNarrow = useMediaQuery('(max-width: 36rem)', { noSsr: true })
  const onePage = isNarrow || isPortrait
  const step = onePage ? 1 : 2
  const [page, setPage] = useState(0)
  // In the two-page view the left page is always an odd page number (an even index)
  const first = onePage ? page : page - (page % 2)
  const visible = pages.slice(first, first + step)
  const atStart = first === 0
  const atEnd = first + step >= pages.length
  const bookWidth = onePage ? 'min(100%, 20rem)' : 'min(100%, 40rem)'

  const turn = (direction) => {
    if (direction < 0 && !atStart) setPage(Math.max(0, first - step))
    if (direction > 0 && !atEnd) setPage(first + step)
  }

  return (
    <>
      <Typography sx={{ mb: 2 }}>
        Your screen is now in {isPortrait ? 'portrait' : 'landscape'} orientation
        {isPortrait ? ' (taller than it is wide)' : ' (wider than it is tall)'}.
      </Typography>

      <Box sx={{ display: 'grid', width: bookWidth, mx: 'auto' }}>
        <Box
          aria-live="polite"
          aria-atomic="true"
          sx={{
            gridArea: '1 / 1',
            display: 'flex',
            border: `2px solid ${edge}`,
            borderRadius: 1,
            overflow: 'hidden',
            boxShadow: 3,
          }}
        >
          {visible.map((item, offset) => (
            <Page
              key={first + offset}
              page={item}
              number={first + offset + 1}
              side={onePage ? null : offset === 0 ? 'left' : 'right'}
              blankInPortrait={lockedToLandscape}
            />
          ))}
        </Box>

        {lockedToLandscape && (
          <Box
            sx={{
              gridArea: '1 / 1',
              display: 'none',
              [portrait]: { display: 'flex' },
              flexDirection: 'column',
              alignItems: 'center',
              alignSelf: 'center',
              justifySelf: 'center',
              gap: 1,
              m: 2,
              p: 2,
              maxWidth: '16rem',
              textAlign: 'center',
              bgcolor: 'background.paper',
              border: 2,
              borderColor: 'primary.main',
              borderRadius: 2,
              boxShadow: 4,
            }}
          >
            {/* Decorative: MUI icons are aria-hidden without titleAccess */}
            <ScreenRotationIcon sx={{ fontSize: '3rem', color: 'primary.main' }} />
            <Typography>Rotate your device to landscape to read the book.</Typography>
          </Box>
        )}
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 1,
          width: bookWidth,
          mx: 'auto',
          mt: 2,
          ...(lockedToLandscape && { [portrait]: { display: 'none' } }),
        }}
      >
        <Button
          variant="outlined"
          aria-disabled={atStart}
          disableRipple={atStart}
          onClick={() => turn(-1)}
          sx={turnButton}
        >
          Previous page
        </Button>
        <Button
          variant="outlined"
          aria-disabled={atEnd}
          disableRipple={atEnd}
          onClick={() => turn(1)}
          sx={turnButton}
        >
          Next page
        </Button>
      </Box>
    </>
  )
}

export default OctopusBook
