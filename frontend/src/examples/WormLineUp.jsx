import { useLayoutEffect, useRef, useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'

// From top to bottom. The number of a worm is its rank by length, and the names are in the same
// alphabetical order.
const startOrder = [5, 6, 3, 4, 2, 1]
const bestMoves = 6
// How many places a worm moves. A move is available only if there is room for all of it.
const climb = 2
const slide = 3

// Two colors for each gummy worm, by number. Lengths are in the units of the drawing.
const worms = {
  1: { length: 100, color: 'Orange', colors: ['#E4572E', '#F3A712'] },
  2: { length: 140, color: 'Green', colors: ['#2E8B57', '#B5D33D'] },
  3: { length: 180, color: 'Purple', colors: ['#6A4C93', '#F15BB5'] },
  4: { length: 220, color: 'Blue', colors: ['#1D7A99', '#7BDFF2'] },
  5: { length: 260, color: 'Red', colors: ['#C1121F', '#FFB4A2'] },
  6: { length: 300, color: 'Yellow', colors: ['#FFD60A', '#FFF3A0'] },
}
const longest = worms[6].length
// Pet names that are easy to tell apart by ear, unlike single letters
const names = ['Alfie', 'Bella', 'Coco', 'Dizzy', 'Elvis', 'Fifi']
const nameOfWorm = (number) => names[number - 1]
const outline = '#3A2414'

const defaultCommand = 'Click '

// A wavy body from the tail on the left to the head on the right
const bodyPath = (length) => {
  const end = length - 24
  const waves = Math.round((end - 12) / 24)
  const step = (end - 12) / waves
  return Array.from({ length: waves }).reduce(
    (path, _wave, index) =>
      `${path} q ${step / 2} ${index % 2 === 0 ? -12 : 12} ${step} 0`,
    'M 12 22',
  )
}

// The drawing has its own white background, so it also stays visible in forced colors mode
const Worm = ({ number }) => {
  const { length, color, colors } = worms[number]
  const path = bodyPath(length)
  return (
    <Box
      component="svg"
      viewBox={`0 0 ${length} 44`}
      role="img"
      // Only the color: the visible name above the drawing says which worm this is, and the
      // names are in the order of the lengths
      aria-label={`${color} gummy worm`}
      // The same scale for every worm, so their lengths can be compared
      sx={{
        display: 'block',
        width: `${(length / longest) * 100}%`,
        height: 'auto',
        bgcolor: '#FFFFFF',
        borderRadius: 1,
      }}
    >
      <g fill="none" strokeLinecap="round">
        <path d={path} stroke={outline} strokeWidth="20" />
        <path d={path} stroke={colors[0]} strokeWidth="16" />
        <path d={path} stroke={colors[1]} strokeWidth="16" strokeDasharray="1 34" />
      </g>
      <circle cx={length - 21} cy="22" r="19" fill="#FFFFFF" stroke={outline} strokeWidth="3" />
      <text x={length - 21} y="30" textAnchor="middle" fontSize="23" fontWeight="700" fill={outline}>
        {nameOfWorm(number)[0]}
      </text>
    </Box>
  )
}

// Unavailable buttons stay focusable, so focus is not lost when a worm reaches the top or bottom
const moveButtonStyle = {
  whiteSpace: 'nowrap',
  '&[aria-disabled="true"], &[aria-disabled="true"]:hover': {
    color: 'text.disabled',
    borderColor: 'action.disabledBackground',
    bgcolor: 'transparent',
    cursor: 'default',
    '@media (forced-colors: active)': { color: 'GrayText', borderColor: 'GrayText' },
  },
}

// The number that the voice control puts on a button. It is outside the button, so that it
// does not change the button's name, and hidden from screen readers, which hear the numbers in
// the voice control's reply.
const tagStyle = {
  position: 'absolute',
  top: '-0.6rem',
  right: '-0.6rem',
  minWidth: '1.5rem',
  px: 0.5,
  borderRadius: 1,
  border: '1px solid transparent',
  bgcolor: 'primary.main',
  color: 'primary.contrastText',
  fontSize: '0.875rem',
  fontWeight: 700,
  textAlign: 'center',
  pointerEvents: 'none',
}

const MoveButton = ({ text, name, tag, available, onClick, sx }) => (
  <Box sx={[{ position: 'relative', display: 'flex' }, sx]}>
    <Button
      variant="outlined"
      size="small"
      aria-label={name}
      aria-disabled={!available}
      disableRipple={!available}
      onClick={onClick}
      sx={moveButtonStyle}
    >
      {text}
    </Button>
    {tag > 0 && (
      <Box component="span" aria-hidden="true" sx={tagStyle}>
        {tag}
      </Box>
    )}
  </Box>
)

const normalize = (text) => text.toLowerCase().replace(/[.,!?]/g, '').trim().replace(/\s+/g, ' ')

// Sets the status messages apart from the other text. In forced colors mode the background
// is dropped, and the border still does that.
const messageStyle = {
  display: 'block',
  px: 2,
  py: 1,
  border: 1,
  borderColor: 'primary.main',
  borderRadius: 1,
  bgcolor: 'primary.lavender',
}

const nameOf = (button) => button.getAttribute('aria-label') ?? button.textContent

// A simplified stand-in for voice control software. It looks for the words after "Click" in
// the buttons' accessible names. One match is pressed; several get numbers (tags, the names in
// the order of their numbers), and the next command can be a number.
const VoiceControl = ({ targets, tags, onTags, answer, onAnswer }) => {
  // null while the field has its default text
  const [command, setCommand] = useState(null)
  const value = command ?? defaultCommand

  const respond = (text) => onAnswer((previous) => ({ text, count: previous.count + 1 }))

  const press = (button) => {
    onTags([])
    button.click()
    respond('Button pressed.')
  }

  const say = (event) => {
    event.preventDefault()
    // Screen readers do not announce that the default is back in the field, so a user may type
    // "Click" again after it
    const spoken = value.trim().replace(/^(click\s+)+(?=click\b)/i, '')
    const wanted = normalize(spoken).replace(/^click( |$)/, '')
    const buttons = [...targets.current.querySelectorAll('button')]
    setCommand(null)

    if (tags.length > 0 && /^\d+$/.test(wanted)) {
      const name = tags[Number(wanted) - 1]
      if (!name) return respond(`There is no number ${wanted}.`)
      return press(buttons.find((button) => nameOf(button) === name))
    }

    // A whole name wins over names that only contain the words
    const exact = buttons.find((button) => normalize(nameOf(button)) === wanted)
    const matches = exact
      ? [exact]
      : buttons.filter(
          (button) => wanted && ` ${normalize(nameOf(button))} `.includes(` ${wanted} `),
        )
    const available = matches.filter((button) => button.getAttribute('aria-disabled') !== 'true')

    if (available.length === 1) return press(available[0])
    onTags(available.map(nameOf))
    if (matches.length === 0) return respond(`Nothing matches “${spoken}”.`)
    if (available.length === 0) {
      return respond('That button is not available.')
    }
    const list = available.map((button, index) => `${index + 1}: ${nameOf(button)}`).join('. ')
    respond(`${available.length} buttons match. Give command like "Click 1" to press a button. ${list}.`)
  }

  return (
    <Box component="form" onSubmit={say} sx={{ mt: 3 }}>
      <Typography component="h5" sx={{ fontWeight: 700, mb: 1 }}>
        Pretend voice control
      </Typography>
      <Typography sx={{ mb: 2 }}>
        No microphone needed: type what you would say, then press Enter or "Say command".
        This can only be used to control the game buttons.
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        <TextField
          label="Voice command"
          size="small"
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={(event) => setCommand(event.target.value)}
          sx={{ flex: '1 1 14rem', maxWidth: '22rem' }}
        />
        <Button type="submit" variant="contained">
          Say command
        </Button>
      </Box>
      <Typography aria-live="polite" aria-atomic="true" sx={{ mt: 1, minHeight: '1.5em' }}>
        {answer.text && (
          <Box component="span" key={answer.count} sx={messageStyle}>
            {answer.text}
          </Box>
        )}
      </Typography>
    </Box>
  )
}

const statusMessage = ({ order, moves, last }) => {
  const current = `Order from the top: ${order.map(nameOfWorm).join(', ')}.`
  if (moves === 0) return `${current}\nNo moves yet.`
  const latest = `${nameOfWorm(last.number)} moved ${last.direction}.`
  const sorted = order.every((number, index) => number === index + 1)
  const progress = sorted
    ? `All lined up in ${moves} moves! The best possible is ${bestMoves}.`
    : `Moves: ${moves}.`
  return `${latest} ${current}\n${progress}`
}

const start = { order: startOrder, moves: 0, last: null }

// A puzzle: line up six gummy worms from the shortest to the longest. A worm climbs two places
// at a time but slides down three. In the failing version the worm's name is in the middle of the
// visible text in each button's accessible name ("Move Alfie up").
const WormLineUp = ({ broken }) => {
  const [game, setGame] = useState(start)
  // The buttons that the voice control has numbered
  const [tags, setTags] = useState([])
  // The voice control's reply. The count makes a repeated reply a new element, so that it is
  // announced again.
  const [answer, setAnswer] = useState({ text: '', count: 0 })
  const listRef = useRef(null)
  const gameRef = useRef(null)
  const focusedRef = useRef(null)

  // Moving a row in the page can take focus away from its button
  useLayoutEffect(() => {
    const button = focusedRef.current
    focusedRef.current = null
    if (button && button !== document.activeElement) button.focus()
  }, [game])

  const fits = (target) => target >= 0 && target < game.order.length

  // The numbers and the reply are about the worms as they were before the change. A voice
  // command writes its own reply after pressing the button.
  const clearVoiceControl = () => {
    setTags([])
    setAnswer((previous) => ({ ...previous, text: '' }))
  }

  const move = (index, target, direction) => {
    if (!fits(target)) return
    const order = [...game.order]
    const [number] = order.splice(index, 1)
    order.splice(target, 0, number)
    // Only a button that has focus gets it back: the voice control keeps focus in its field
    focusedRef.current = listRef.current.contains(document.activeElement)
      ? document.activeElement
      : null
    clearVoiceControl()
    setGame({ order, moves: game.moves + 1, last: { number, direction } })
  }

  const startAgain = () => {
    clearVoiceControl()
    setGame(start)
  }

  const buttonName = (number, direction) =>
    broken
      ? `Move ${nameOfWorm(number)} ${direction}`
      : `Move ${direction} ${nameOfWorm(number)}`
  const tagOf = (name) => tags.indexOf(name) + 1

  return (
    <Box sx={{ maxWidth: '40rem' }}>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
        The gummy worm line-up
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Line up the worms from the shortest at the top to the longest at the bottom, which is also the
        alphabetical order from Alfie to Fifi. “Move up” moves a worm two places, and “Move
        down” moves it three places. A button is unavailable when there is not enough room for the
        whole move. The optimal solution takes {bestMoves} moves.
      </Typography>

      <Box ref={gameRef}>
        {/* Before the worms, so that screen reader users find the order before the buttons. The
            minimum height keeps the worms from moving down when the message gets longer. */}
        <Typography
          aria-live="polite"
          aria-atomic="true"
          // pre-line keeps the line break in the message
          sx={[
            messageStyle,
            { mb: 1, minHeight: { xs: '9em', sm: '6em' }, whiteSpace: 'pre-line' },
          ]}
        >
          {statusMessage(game)}
        </Typography>
        <Box
          component="ol"
          ref={listRef}
          aria-label="Worms from top to bottom"
          sx={{ listStyle: 'none', p: 0, m: 0 }}
        >
          {game.order.map((number, index) => (
            <Box
              component="li"
              key={number}
              sx={{
                display: 'grid',
                // On narrow screens the worm gets a row of its own, above its buttons
                gridTemplateColumns: { xs: 'auto auto', sm: 'auto minmax(0, 1fr) auto' },
                justifyContent: { xs: 'space-between', sm: 'stretch' },
                alignItems: 'center',
                columnGap: 4,
                rowGap: 1,
                py: 1,
                borderBottom: 1,
                borderColor: 'divider',
              }}
            >
              <MoveButton
                text="Move up"
                name={buttonName(number, 'up')}
                tag={tagOf(buttonName(number, 'up'))}
                available={fits(index - climb)}
                onClick={() => move(index, index - climb, 'up')}
                sx={{ order: { xs: 2, sm: 0 } }}
              />
              {/* The name is above the drawing on narrow screens and before it on wider ones */}
              <Box
                sx={{
                  gridColumn: { xs: '1 / -1', sm: 'auto' },
                  minWidth: 0,
                  display: { sm: 'flex' },
                  alignItems: 'center',
                  gap: 0.5,
                }}
              >
                {/* The same width for every name, so that the worms start at the same point and
                    their lengths are easy to compare */}
                <Typography sx={{ fontWeight: 700, width: { sm: '4em' }, flexShrink: 0 }}>
                  {nameOfWorm(number)}
                </Typography>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Worm number={number} />
                </Box>
              </Box>
              <MoveButton
                text="Move down"
                name={buttonName(number, 'down')}
                tag={tagOf(buttonName(number, 'down'))}
                available={fits(index + slide)}
                onClick={() => move(index, index + slide, 'down')}
                sx={{ order: { xs: 2, sm: 0 } }}
              />
            </Box>
          ))}
        </Box>

        <Button variant="outlined" onClick={startAgain} sx={{ mt: 2 }}>
          Start again
        </Button>
      </Box>

      <VoiceControl
        targets={gameRef}
        tags={tags}
        onTags={setTags}
        answer={answer}
        onAnswer={setAnswer}
      />
    </Box>
  )
}

export default WormLineUp
