import { useId, useRef, useState } from 'react'
import { Box, Button, ButtonBase, Typography } from '@mui/material'
import VisibilityIcon from '@mui/icons-material/Visibility'

const wool = '#D9B382'
const skin = '#F6E3CC'
const tuftWool = '#CFCAC4'
const line = '#6B4A2B'
const dark = '#2B1B0E'
const background = '#EAF4F4'

// Tufts are numbered in this order. x and y are their middle points in the 300 by 300
// drawing. Each one sticks out of the llama's outline, so it shows in a silhouette.
const tufts = [
  { x: 58, y: 48 }, // forehead
  { x: 116, y: 86 }, // back of the neck
  { x: 58, y: 118 }, // chin
  { x: 134, y: 126 }, // shoulders
  { x: 75, y: 158 }, // chest
  { x: 176, y: 138 }, // middle of the back
  { x: 90, y: 200 }, // lower chest
  { x: 220, y: 142 }, // rump
  { x: 258, y: 166 }, // tail
]
const tuftSize = 44

// bald is the message for when every tuft has been cut off
const customers = [
  {
    name: 'Bartholomew',
    style: 'the Poodle',
    keep: [1, 4, 5, 9],
    bald: 'Nothing left to snip. Bartholomew asked for the Poodle, not the Boiled Egg.',
  },
  {
    name: 'Dolores',
    style: 'the Mohawk',
    keep: [1, 2, 4, 6, 8],
    bald: 'All gone! Dolores is pretending this was her idea.',
  },
  {
    name: 'Nacho',
    style: 'the Winter Beard',
    keep: [3, 5, 7],
    bald: 'Bold choice. Nacho will be wearing a hat until it gets some hair back.',
  },
]

const listNumbers = (numbers) =>
  numbers.length === 1
    ? `${numbers[0]}`
    : `${numbers.slice(0, -1).join(', ')} and ${numbers.at(-1)}`

// The llama without its tufts, facing left. In a silhouette every part has the same color.
const Llama = ({ silhouette }) => {
  const fill = silhouette ? dark : wool
  const stroke = silhouette ? dark : line
  return (
    <g fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round">
      {/* Legs */}
      <path d="M118 205h20v80h-20zM146 215h20v70h-20zM200 215h20v70h-20zM228 205h20v80h-20z" />
      {/* Ears */}
      <path d="M70 66 80 22l13 42zM88 66l18-36 0 44z" />
      <ellipse cx="183" cy="188" rx="82" ry="48" />
      {/* Neck and head */}
      <path d="M62 82 98 68l40 100-30 40z" />
      <ellipse cx="74" cy="82" rx="36" ry="23" />
      {!silhouette && (
        <>
          <circle cx="70" cy="76" r="4" fill={dark} stroke="none" />
          <path d="M40 84q8 8 18 3" fill="none" />
        </>
      )}
    </g>
  )
}

// A fluffy tuft: overlapping circles around the middle point
const Fluff = ({ x, y, color, outline }) => {
  const puffs = [
    [0, -10],
    [10, -3],
    [6, 9],
    [-6, 9],
    [-10, -3],
  ]
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* The outline is drawn first, so only the edge of the whole tuft shows */}
      <g fill={color} stroke={outline} strokeWidth="5">
        {puffs.map(([cx, cy]) => (
          <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r="10" />
        ))}
      </g>
      <g fill={color}>
        {puffs.map(([cx, cy]) => (
          <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r="10" />
        ))}
        <circle r="10" />
      </g>
    </g>
  )
}

// The drawings have their own background, so they stay visible in forced colors mode, where
// the page background changes but the colors of a drawing do not.
const StyleCard = ({ customer }) => (
  <Box
    component="svg"
    viewBox="0 0 300 300"
    role="img"
    // Names the tufts to cut, while the hint names the ones to keep
    aria-label={`Silhouette of ${customer.style}: a llama with tufts ${listNumbers(
      tufts.map((_tuft, index) => index + 1).filter((number) => !customer.keep.includes(number)),
    )} cut off`}
    sx={{ display: 'block', width: '100%', height: 'auto', borderRadius: 1 }}
  >
    <rect width="300" height="300" fill="#FFFFFF" />
    <Llama silhouette />
    {customer.keep.map((number) => (
      <Fluff key={number} {...tufts[number - 1]} color={dark} outline={dark} />
    ))}
  </Box>
)

const Tuft = ({ number, snipped, onPress, onSnip }) => {
  const { x, y } = tufts[number - 1]

  // The failing version snips as soon as the pointer goes down
  const handlePointerDown = (event) => {
    // pointerType is empty when a screen reader, not a pointer, causes the event
    if (!event.pointerType || !event.isPrimary || event.button !== 0) return
    onSnip(number)
  }

  // A click without a pointer press (detail 0) comes from a keyboard or a screen reader.
  // The failing version handles those too, so that it does not also fail 2.1.1 Keyboard.
  const handleClick = (event) => {
    if (!onPress || event.detail === 0) onSnip(number)
  }

  return (
    <ButtonBase
      aria-label={`Snip tuft ${number}`}
      // Not disabled, so focus is not lost when the focused tuft is snipped
      aria-disabled={snipped}
      disableRipple={snipped}
      onPointerDown={onPress ? handlePointerDown : undefined}
      onClick={handleClick}
      sx={{
        position: 'absolute',
        left: `${((x - tuftSize / 2) / 300) * 100}%`,
        top: `${((y - tuftSize / 2) / 300) * 100}%`,
        width: `${(tuftSize / 300) * 100}%`,
        aspectRatio: '1',
        borderRadius: '50%',
        '&[aria-disabled="true"]': { cursor: 'default' },
      }}
    >
      <Box
        component="svg"
        viewBox={`${-tuftSize / 2} ${-tuftSize / 2} ${tuftSize} ${tuftSize}`}
        aria-hidden="true"
        // The outline reaches half a unit past the viewBox, which would otherwise be cut off
        sx={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        {snipped ? (
          <circle r="11" fill={skin} stroke={line} strokeWidth="1.5" strokeDasharray="3 3" />
        ) : (
          <Fluff x={0} y={0} color={tuftWool} outline={line} />
        )}
        <text y="5" textAnchor="middle" fontSize="15" fontWeight="700" fill={dark}>
          {number}
        </text>
      </Box>
    </ButtonBase>
  )
}

// "Hold to peek": the pointer going down shows the hint. In the fixed version releasing it
// hides the hint again (the Up Reversal condition of 2.5.2). In the failing version every
// press shows or hides it as soon as the pointer goes down, and releasing changes nothing.
// A keyboard or screen reader press shows and hides it in both.
const Hint = ({ text, stays }) => {
  const [shown, setShown] = useState(false)
  const holding = useRef(false)
  const hintId = useId()

  const handlePointerDown = (event) => {
    if (!event.pointerType || !event.isPrimary || event.button !== 0) return
    // The release arrives here even if the pointer has left the button by then
    event.currentTarget.setPointerCapture(event.pointerId)
    holding.current = true
    setShown((value) => (stays ? !value : true))
  }

  const handleRelease = () => {
    if (!holding.current) return
    holding.current = false
    if (!stays) setShown(false)
  }

  // Two grid items, for the message and button rows of the column
  return (
    <>
      <Typography>
        If you need help, you can use the hint.{' '}
        {stays
          ? 'Press once to show and again to hide.'
          : 'Press and hold to peek. With a keyboard, press once to show and again to hide.'}
      </Typography>
      <Box>
        <Button
          variant="outlined"
          startIcon={<VisibilityIcon />}
          aria-expanded={shown}
          aria-controls={hintId}
          onPointerDown={handlePointerDown}
          onPointerUp={handleRelease}
          onPointerCancel={handleRelease}
          onLostPointerCapture={handleRelease}
          onClick={(event) => {
            if (event.detail === 0) setShown((value) => !value)
          }}
          // A long press on a touch screen would otherwise open a menu or select the text
          onContextMenu={(event) => event.preventDefault()}
          sx={{ userSelect: 'none', WebkitTouchCallout: 'none' }}
        >
          Peek at hint
        </Button>
        {/* The hidden copy of the text holds room for it, so nothing below moves when the
            hint appears, even if the text wraps */}
        <Box sx={{ display: 'grid', mt: 1 }}>
          <Typography aria-hidden="true" sx={{ gridArea: '1 / 1', visibility: 'hidden' }}>
            {text}
          </Typography>
          <Typography id={hintId} aria-live="polite" sx={{ gridArea: '1 / 1' }}>
            {shown && text}
          </Typography>
        </Box>
      </Box>
    </>
  )
}

const statusMessage = (customer, snipped) => {
  const toSnip = tufts.length - customer.keep.length
  if (snipped.length === 0) {
    return `${customer.name} would like ${customer.style}. Snip ${toSnip} tufts.`
  }
  const isMistake = (number) => customer.keep.includes(number)
  const latest = snipped.at(-1)
  const earlier = snipped.slice(0, -1)
  const last = `Tuft ${latest} snipped.`
  const comeBack = 'The customer would like to come back after its hair has grown back.'

  if (snipped.length === tufts.length) return `${last} ${customer.bald}`
  // The first snips were all correct, so the match was perfect at that point
  if (earlier.length >= toSnip && !earlier.slice(0, toSnip).some(isMistake)) {
    return `${last} Oh no, an artist should know when to stop. The cut no longer matches ${customer.style}.`
  }
  if (earlier.some(isMistake)) {
    const style = customer.style.replace('the', 'The')
    return `${last} Are you creating your own style? ${style} is not possible anymore.`
  }
  if (isMistake(latest)) return `${last} Oops, you cut the wrong tuft! ${comeBack}`
  const left = toSnip - snipped.length
  if (left > 0) return `${last} ${left} to go.`
  return `${last} Perfect match! ${customer.name} is delighted. You can move on to the next llama.`
}

// The style card and the llama are columns of the same width, so the two drawings are the
// same size and easy to compare. Their four rows (heading, drawing, message and button)
// line up with each other through subgrid.
const column = {
  display: 'grid',
  gridRow: 'span 4',
  gridTemplateRows: 'subgrid',
  alignContent: 'start',
  maxWidth: 360,
  minWidth: 0,
  mb: 2,
}
const drawingFrame = { border: 1, borderColor: 'text.secondary', borderRadius: 1 }

// A llama hair salon: snip the numbered tufts until the llama matches the silhouette on the
// style card. Hair does not grow back, so a snip cannot be undone. In the failing version a
// tuft is snipped when the pointer goes down, so a press cannot be called off by sliding
// away, and the hint stays visible after the button is released.
const LlamaSalon = ({ onPress }) => {
  const [turn, setTurn] = useState(0)
  // In the order they were snipped
  const [snipped, setSnipped] = useState([])
  const customer = customers[turn % customers.length]

  const snip = (number) =>
    setSnipped((list) => (list.includes(number) ? list : [...list, number]))

  const nextCustomer = () => {
    setTurn((value) => value + 1)
    setSnipped([])
  }

  return (
    <>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
        The Llama Salon
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Snip the numbered tufts until your customer matches the silhouette on the style card.
        To snip a tuft, click it, touch it, or move to it with the keyboard and press Enter or Space.
        Be careful not to snip the wrong tuft!
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 14rem), 1fr))',
          columnGap: 3,
          rowGap: 1,
          maxWidth: 'calc(720px + 24px)',
        }}
      >
        {/* The style card comes first, so screen reader users hear the goal before the tufts */}
        <Box sx={column}>
          <Typography component="h5" sx={{ fontWeight: 700 }}>
            Style card: {customer.style}
          </Typography>
          <Box sx={drawingFrame}>
            <StyleCard customer={customer} />
          </Box>
          {/* The key hides the hint again for the next customer */}
          <Hint key={turn} stays={onPress} text={`Keep tufts ${listNumbers(customer.keep)}.`} />
        </Box>

        <Box sx={column}>
          <Typography component="h5" sx={{ fontWeight: 700 }}>
            Customer: {customer.name}
          </Typography>
          {/* The tufts are placed in percentages of the square inside the border */}
          <Box sx={drawingFrame}>
            <Box sx={{ position: 'relative', aspectRatio: '1' }}>
              <Box
              component="svg"
              viewBox="0 0 300 300"
              role="img"
              aria-label={`${customer.name} the llama in the barber's chair, with numbered tufts of wool`}
              sx={{ display: 'block', width: '100%', height: '100%', borderRadius: 1 }}
            >
              <rect width="300" height="300" fill={background} />
              <Llama />
            </Box>
            <Box role="group" aria-label="Tufts">
              {tufts.map((_tuft, index) => (
                <Tuft
                  key={index}
                  number={index + 1}
                  snipped={snipped.includes(index + 1)}
                  onPress={onPress}
                  onSnip={snip}
                />
              ))}
              </Box>
            </Box>
          </Box>

          {/* Room for a few lines, so the buttons below rarely move */}
          <Typography aria-live="polite" aria-atomic="true" sx={{ minHeight: '4.5em' }}>
            {statusMessage(customer, snipped)}
          </Typography>
          <Box>
            <Button variant="contained" onClick={nextCustomer}>
              Next llama
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  )
}

export default LlamaSalon
