import { useState } from 'react'
import { Box, Button, ButtonBase, FormControlLabel, Switch, Typography } from '@mui/material'

const flowers = [
  { name: 'Tulip', plural: 'tulips', picture: '🌷' },
  { name: 'Rose', plural: 'roses', picture: '🌹' },
  { name: 'Sunflower', plural: 'sunflowers', picture: '🌻' },
  { name: 'Cherry blossom', plural: 'cherry blossoms', picture: '🌸' },
  { name: 'Hibiscus', plural: 'hibiscuses', picture: '🌺' },
  { name: 'Daisy', plural: 'daisies', picture: '🌼' },
]

const fewPairs = 4
const green = '#2E5E3E'

// Fisher-Yates shuffle of two of each flower
const deal = (pairs) => {
  const chosen = flowers.slice(0, pairs)
  const cards = [...chosen, ...chosen]
  for (let i = cards.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }
  return cards
}

const newGame = (pairs) => ({
  cards: deal(pairs),
  // Positions of the cards that are face up but not matched, at most two
  picked: [],
  matched: [],
  tries: 0,
  message: `${pairs * 2} cards, all face down.`,
})

// Turns up the card at the given position. A pair that did not match stays face up until the
// next card is picked, so there is no time limit for looking at it.
const flip = (game, position) => {
  const { cards, picked, matched, tries } = game
  const flower = cards[position]
  if (picked.length !== 1) {
    const message = `Try to find a match for ${flower.name.toLowerCase()}.`
    return { ...game, picked: [position], message }
  }

  const other = cards[picked[0]]
  if (other.name !== flower.name) {
    return {
      ...game,
      picked: [picked[0], position],
      tries: tries + 1,
      message: `${flower.name} does not match with ${other.name.toLowerCase()}. Both turn back when you pick the next card.`,
    }
  }

  const nowMatched = [...matched, picked[0], position]
  const found = nowMatched.length / 2
  const pairs = cards.length / 2
  return {
    ...game,
    picked: [],
    matched: nowMatched,
    tries: tries + 1,
    message:
      found === pairs
        ? `You matched the ${flower.plural}! You found all ${pairs} pairs in ${tries + 1} tries.`
        : `You matched the ${flower.plural}! ${found} of ${pairs} pairs found.`,
  }
}

// The borders keep the cards visible in forced colors, where the backgrounds are dropped.
const cardStyle = {
  width: '100%',
  height: '100%',
  minHeight: '6.5rem',
  flexDirection: 'column',
  gap: 0.5,
  p: 0.5,
  border: `2px solid ${green}`,
  borderRadius: 2,
  fontFamily: 'inherit',
  fontSize: '0.875rem',
  textAlign: 'center',
}

const faceStyles = {
  down: {
    bgcolor: green,
    color: 'common.white',
    // Only for devices that can hover, so the color does not stick after a tap
    '@media (hover: hover)': { '&:hover': { bgcolor: '#3D7A52' } },
  },
  up: { bgcolor: 'common.white', color: 'text.primary' },
  matched: { bgcolor: '#E3F0E6', color: 'text.primary', borderStyle: 'dashed', cursor: 'default' },
}

// The mistake in the failing version: the focus ring of the theme is removed
const noOutline = { '&.Mui-focusVisible': { outline: 'none' } }

const Card = ({ number, flower, face, broken, onClick }) => {
  const state = {
    down: 'face down',
    up: flower.name,
    matched: `${flower.name}, matched`,
  }[face]

  return (
    <ButtonBase
      aria-label={`Card ${number}, ${state}`}
      aria-disabled={face === 'matched'}
      disableRipple={face === 'matched'}
      onClick={onClick}
      sx={[cardStyle, faceStyles[face], broken && noOutline]}
    >
      <Box component="span" aria-hidden="true" sx={{ fontSize: '2.25rem', lineHeight: 1.2 }}>
        {face === 'down' ? '✿' : flower.picture}
      </Box>
      {face !== 'down' && <span>{flower.name}</span>}
      {face === 'matched' && <span>✓ Matched</span>}
    </ButtonBase>
  )
}

const FlowerMemory = ({ broken }) => {
  const [pairs, setPairs] = useState(fewPairs)
  const [game, setGame] = useState(() => newGame(fewPairs))

  const start = (size) => {
    setPairs(size)
    setGame({ ...newGame(size), message: `New game: ${size * 2} cards, all face down.` })
  }

  const faceOf = (position) => {
    if (game.matched.includes(position)) return 'matched'
    return game.picked.includes(position) ? 'up' : 'down'
  }

  const handleCard = (position) => {
    if (game.matched.includes(position)) return
    // The first card of a try, pressed again: it cannot be its own pair
    if (game.picked.length === 1 && game.picked[0] === position) {
      const name = game.cards[position].name.toLowerCase()
      const message = `This card is already face up. Pick another card to match the ${name}.`
      setGame({ ...game, message })
      return
    }
    setGame(flip(game, position))
  }

  return (
    <Box sx={{ maxWidth: '30rem' }}>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, color: green, mb: 1 }}>
        Flower memory
      </Typography>
      <Typography sx={{ mb: 1 }}>Turn over two cards at a time and find the pairs.</Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mb: 1.5 }}>
        <Button variant="outlined" onClick={() => start(pairs)}>
          New game
        </Button>
        {/* The mistake in the failing version: MUI's default focus indicator, a ripple in the
            color of the thumb (white when off), is relied on instead of the theme's ring */}
        <FormControlLabel
          control={
            <Switch
              checked={pairs > fewPairs}
              onChange={(event) => start(event.target.checked ? flowers.length : fewPairs)}
              disableFocusRipple={!broken}
            />
          }
          label={`${flowers.length * 2} cards (starts a new game)`}
          // Without MUI's negative left margin, which would bring the focus ring against the button
          sx={[{ ml: 0 }, broken && { '&:has(.Mui-focusVisible)': { outline: 'none' } }]}
        />
      </Box>

      <Box
        component="ul"
        aria-label="Cards"
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(6.5rem, 100%), 1fr))',
          gap: 1,
          listStyle: 'none',
          m: 0,
          p: 0,
        }}
      >
        {game.cards.map((flower, position) => (
          // The position is the card's identity, so focus stays on it when the cards change
          <li key={position}>
            <Card
              number={position + 1}
              flower={flower}
              face={faceOf(position)}
              broken={broken}
              onClick={() => handleCard(position)}
            />
          </li>
        ))}
      </Box>

      {/* After the cards, so that they do not move when a message takes more lines */}
      <Typography aria-live="polite" aria-atomic="true" sx={{ mt: 1.5 }}>
        {game.message}
      </Typography>
    </Box>
  )
}

export default FlowerMemory
