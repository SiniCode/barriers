import { useState } from 'react'
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Typography,
} from '@mui/material'

const fillings = [
  { name: 'Cucumber', picture: '🥒' },
  { name: 'Cheese', picture: '🧀' },
  { name: 'Lettuce', picture: '🥬' },
  { name: 'Tomato', picture: '🍅' },
  { name: 'Peanut butter', picture: '🥜' },
  { name: 'Strawberry jam', picture: '🍓' },
  { name: 'Fried egg', picture: '🍳' },
  { name: 'Avocado', picture: '🥑' },
  { name: 'Bacon', picture: '🥓' },
  { name: 'Onion', picture: '🧅' },
  { name: 'Bell pepper', picture: '🫑' },
  { name: 'Mushroom', picture: '🍄‍🟫' },
  { name: 'Olive', picture: '🫒' },
  { name: 'Chili', picture: '🌶️' },
  { name: 'Banana', picture: '🍌' },
  { name: 'Pineapple', picture: '🍍' },
]

// At least two rows of fillings, so that a whole row fits behind a slice
const sliceHeight = '6rem'

const crust = '#8A5A1E'

// A square backing behind each slice, so that the fillings do not show outside its rounded
// corners
const backingStyle = {
  position: 'sticky',
  // Above the checkboxes, which are positioned elements too
  zIndex: 1,
  bgcolor: 'background.paper',
}

// The backgrounds are opaque, so the fillings cannot be seen through the bread. In forced
// colors they become the system background color, and the borders keep the slices visible.
const sliceStyle = {
  minHeight: sliceHeight,
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  columnGap: 2,
  px: 2,
  py: 1,
  bgcolor: '#F7E3B5',
  border: `4px solid ${crust}`,
  textAlign: 'center',
}

// Start over stays focusable when there is nothing to remove: aria-disabled instead of
// disabled, so focus is not lost when the button you just pressed empties the sandwich.
// The forced-colors rule is inside the aria-disabled selector, because a media query adds no
// specificity: on its own it would lose to the selector's colors.
const startOverStyle = {
  color: 'text.primary',
  borderColor: 'text.primary',
  '@media (hover: hover)': { '&:hover': { borderColor: 'text.primary', bgcolor: '#EFD08F' } },
  '&[aria-disabled="true"], &[aria-disabled="true"]:hover': {
    color: 'text.disabled',
    borderColor: 'action.disabledBackground',
    bgcolor: 'transparent',
    cursor: 'default',
    '@media (forced-colors: active)': { color: 'GrayText', borderColor: 'GrayText' },
  },
}

// The message for each number of fillings, from none to all of them. Short, so that each
// fits on one line also on narrow screens.
const messages = [
  'Just bread so far.',
  '1 filling. Simple.',
  '2 fillings. Nice.',
  '3 fillings. Tasty!',
  '4 fillings. Yummy!',
  '5 fillings. Hearty!',
  '6 fillings. Generous!',
  '7 fillings. Stacked!',
  '8 fillings. Big bite!',
  '9 fillings. So tall!',
  '10 fillings. Whoa!',
  '11 fillings. Wobbly!',
  '12 fillings. It leans!',
  '13 fillings. Careful!',
  '14 fillings. Danger!',
  '15 fillings. Oh no!',
  'All 16. Take cover!',
]

// A sandwich builder: a scrolling list of fillings between two slices of bread that stick to
// the top and bottom of the scrolling area. A browser scrolls to a focused element that is
// outside the scrolling area, but not to one that is inside it and merely behind a sticky
// element. Scroll padding, which only the fixed version has, tells the browser that the
// parts under the slices do not count as visible. The two versions look the same.
const SandwichBuilder = ({ obscured }) => {
  const [chosen, setChosen] = useState([])
  const empty = chosen.length === 0
  const classic =
    chosen.length === 2 && chosen.includes('Peanut butter') && chosen.includes('Strawberry jam')

  const toggle = (filling) => {
    setChosen((previous) =>
      previous.includes(filling)
        ? previous.filter((other) => other !== filling)
        : [...previous, filling],
    )
  }

  const startOver = () => {
    if (!empty) setChosen([])
  }

  return (
    // The scrolling area is a tab stop, so that keyboard users can also scroll it with the
    // arrow keys without moving through the fillings. The group role gives it a name.
    <Box
      tabIndex={0}
      role="group"
      aria-label="Sandwich"
      sx={[
        {
          maxWidth: '24rem',
          height: '24rem',
          overflowY: 'auto',
          // A lane for the scrollbar: an overlay scrollbar (e.g. Firefox on Linux) would
          // otherwise lie on top of the bread
          pr: 2,
          // Keeps the z-index of the slices inside this box
          isolation: 'isolate',
          '&:focus-visible': {
            outline: '3px solid',
            outlineColor: 'primary.main',
            outlineOffset: '2px',
          },
        },
        // The fix. The extra 0.5rem leaves room for the focus ring.
        !obscured && { scrollPaddingBlock: `calc(${sliceHeight} + 0.5rem)` },
      ]}
    >
      <Box sx={[backingStyle, { top: 0 }]}>
        <Box sx={[sliceStyle, { borderRadius: '3rem 3rem 0.5rem 0.5rem' }]}>
          <Typography variant="h6" component="h4" sx={{ fontWeight: 700 }}>
            Build a sandwich
          </Typography>
        </Box>
      </Box>

      <FormControl component="fieldset" sx={{ display: 'block', pl: { xs: 4, sm: 12 }, pr: 2, py: 1 }}>
        <FormLabel
          component="legend"
          sx={{ pt: 1.5, '&, &.Mui-focused': { color: 'text.primary' } }}
        >
          Fillings
        </FormLabel>
        <FormGroup>
          {fillings.map(({ name, picture }) => (
            <FormControlLabel
              key={name}
              control={<Checkbox checked={chosen.includes(name)} onChange={() => toggle(name)} />}
              // The emoji is decorative: the name says the same
              label={
                <>
                  {name}
                  <Box component="span" aria-hidden="true" sx={{ ml: 1 }}>
                    {picture}
                  </Box>
                </>
              }
              // Without MUI's negative left margin, which would cut off the focus ring
              sx={{ ml: 0 }}
            />
          ))}
        </FormGroup>
      </FormControl>

      <Box sx={[backingStyle, { bottom: 0 }]}>
        {/* The message is under the button, so that its changing length does not move it */}
        <Box
          sx={[
            sliceStyle,
            { flexDirection: 'column', rowGap: 1, borderRadius: '0.5rem 0.5rem 1.5rem 1.5rem' },
          ]}
        >
          <Button
            variant="outlined"
            aria-disabled={empty}
            disableRipple={empty}
            onClick={startOver}
            sx={startOverStyle}
          >
            Start over
          </Button>
          <Typography aria-live="polite" aria-atomic="true">
            {classic ? 'PBJ, classic!' : messages[chosen.length]}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default SandwichBuilder
