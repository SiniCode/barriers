import { useId, useLayoutEffect, useRef, useState } from 'react'
import { Box, Button, IconButton, Typography } from '@mui/material'
import { visuallyHidden } from '@mui/utils'
import CelebrationIcon from '@mui/icons-material/Celebration'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'

// The size of one strip in the units of the drawing
const width = 200
const height = 80

const outline = '#3A2414'
const coat = '#F2B632'
const patch = '#8A4B12'

// The whole picture, 200 x 400. Each strip shows its own part of it. The description of a
// strip has the same clues as its drawing, above all what continues past its edges.
const Picture = () => (
  <>
    <rect width={width} height="400" fill="#E3F2FA" />
    <path d="M0 386h200v14H0z" fill="#9DBF7A" />

    {/* Tail */}
    <path d="M155 292q22 6 22 26" fill="none" stroke={outline} strokeWidth="4" />
    <ellipse cx="177" cy="318" rx="6" ry="9" fill={patch} />

    {/* Legs and skates */}
    {[60, 82, 108, 130].map((x) => (
      <g key={x}>
        <rect x={x} y="312" width="11" height="56" fill={coat} stroke={outline} strokeWidth="2" />
        {/* The two skates on the left are mirrored around the middle of their legs */}
        <g transform={x < width / 2 ? `matrix(-1 0 0 1 ${2 * x + 11} 0)` : undefined}>
          <path
            d={`M${x - 2} 358h15v10h8v10h-23z`}
            fill="#C62828"
            stroke={outline}
            strokeWidth="2"
          />
          <circle cx={x + 3} cy="383" r="4.5" fill={outline} />
          <circle cx={x + 16} cy="383" r="4.5" fill={outline} />
        </g>
      </g>
    ))}

    {/* Body and neck */}
    <ellipse cx="100" cy="302" rx="60" ry="30" fill={coat} stroke={outline} strokeWidth="2" />
    <path d="M83 140h34l4 142H79z" fill={coat} stroke={outline} strokeWidth="2" />
    <g fill={patch}>
      <circle cx="94" cy="166" r="8" />
      <circle cx="108" cy="190" r="9" />
      <circle cx="92" cy="212" r="9" />
      <circle cx="106" cy="262" r="8" />
      <circle cx="70" cy="298" r="11" />
      <circle cx="98" cy="314" r="9" />
      <circle cx="135" cy="296" r="12" />
    </g>

    {/* Bow tie, halfway across the line between two strips */}
    <g fill="#C62828" stroke={outline} strokeWidth="2" strokeLinejoin="round">
      <path d="M80 235h40v10H80z" />
      <path d="M100 240 68 222v36zM100 240l32-18v36z" />
      <rect x="92" y="231" width="16" height="18" rx="4" />
    </g>
    <g fill="#FFFFFF">
      <circle cx="75" cy="232" r="3" />
      <circle cx="82" cy="247" r="3" />
      <circle cx="125" cy="232" r="3" />
      <circle cx="118" cy="247" r="3" />
    </g>

    {/* Horns */}
    <path d="M68 74v28M132 74v28" stroke={outline} strokeWidth="6" />
    <circle cx="68" cy="70" r="7" fill={patch} />
    <circle cx="132" cy="70" r="7" fill={patch} />

    {/* Ears and head */}
    <g fill={coat} stroke={outline} strokeWidth="2">
      <ellipse cx="46" cy="108" rx="17" ry="8" transform="rotate(20 46 108)" />
      <ellipse cx="154" cy="108" rx="17" ry="8" transform="rotate(-20 154 108)" />
      <ellipse cx="100" cy="120" rx="46" ry="29" />
    </g>
    <ellipse cx="100" cy="136" rx="29" ry="15" fill="#F9DC9B" />
    <circle cx="82" cy="110" r="5" fill={outline} />
    <circle cx="118" cy="110" r="5" fill={outline} />
    <circle cx="90" cy="132" r="2.5" fill={outline} />
    <circle cx="110" cy="132" r="2.5" fill={outline} />
    <path d="M88 142q12 7 24 0" fill="none" stroke={outline} strokeWidth="2" />
    <path d="M112 143q18-12 34 0-16 14-34 0z" fill="#3E7D32" />

    {/* Party hat */}
    <path d="M100 16 124 92q-24 8-48 0z" fill="#6428A9" stroke={outline} strokeWidth="2" />
    <path d="M91 45l21 8M83 70l36 10" stroke="#FFD60A" strokeWidth="5" />
    <circle cx="100" cy="14" r="9" fill="#FFD60A" stroke={outline} strokeWidth="2" />
  </>
)

// The strips in their correct order, from the top
const strips = [
  {
    name: 'hat',
    description:
      'A pointed party hat with a pompom, going past the bottom edge, and beside it the round tips of two small horns.',
  },
  {
    name: 'face',
    description:
      'The brim of a hat and the bottoms of two horns, a face chewing a leaf, and a spotted neck going down past the bottom edge.',
  },
  {
    name: 'neck',
    description:
      'A spotted neck from the top edge to the bottom edge, with the top half of a dotted bow tie at the bottom.',
  },
  {
    name: 'tail',
    description:
      'The bottom half of a dotted bow tie, a short piece of spotted neck, and a round body with a short tail, going past the bottom edge.',
  },
  {
    name: 'skates',
    description:
      'The underside of a body at the top edge, and four legs, each ending in a roller skate.',
  },
]

const startOrder = [3, 0, 4, 2, 1]
const last = strips.length - 1
// blocked is the end, "top" or "bottom", that the last strip could not be moved past. The count
// goes up on every move or attempt and makes the message a new element. Orca still does not
// announce a message again if its text is the same. renewed has for each strip the number of
// times its row has been made anew.
const start = {
  order: startOrder,
  moved: null,
  blocked: null,
  count: 0,
  renewed: strips.map(() => 0),
}

const isSolved = (order) => order.every((strip, index) => strip === index)

const statusMessage = ({ order, moved, blocked }) => {
  if (moved === null) return 'The strips are mixed up.'
  const { name } = strips[moved]
  if (blocked) return `The ${name} strip is already at the ${blocked}.`
  return `The ${name} strip moved to position ${order.indexOf(moved) + 1} of ${strips.length}.`
}

const solvedMessage =
  'Solved! Make way: a giraffe in a bow tie is coming through on roller skates. Hopefully the party venue has high ceilings.'

// The box around the solved message. In forced colors mode the background is dropped, and the
// border still sets the message apart.
const partyStyle = {
  textAlign: 'center',
  mt: 2,
  p: 2,
  border: '4px double',
  borderColor: 'primary.main',
  borderRadius: 2,
  bgcolor: '#FFF1B8',
  fontWeight: 700,
}

// Where a dragged strip lands: one place for each row height that it has been dragged
const dropTarget = ({ from, startY, rowHeight }, pageY) =>
  Math.min(last, Math.max(0, from + Math.round((pageY - startY) / rowHeight)))

// How many rows a strip is drawn away from its own place during a drag
const dragOffset = (drag, index) => {
  if (index === drag.from) return drag.dy
  const to = dropTarget(drag, drag.startY + drag.dy)
  if (index > drag.from && index <= to) return -drag.rowHeight
  if (index < drag.from && index >= to) return drag.rowHeight
  return 0
}

// Unavailable buttons stay focusable, so focus is not lost when a strip reaches an end
const arrowStyle = {
  p: 0.5,
  color: 'primary.main',
  '&[aria-disabled="true"], &[aria-disabled="true"]:hover': {
    color: 'action.disabled',
    bgcolor: 'transparent',
    cursor: 'default',
    '@media (forced-colors: active)': { color: 'GrayText' },
  },
}

const MoveButton = ({ label, available, onClick, children }) => (
  <IconButton
    size="small"
    aria-label={label}
    aria-disabled={!available}
    disableRipple={!available}
    onClick={onClick}
    sx={arrowStyle}
  >
    {children}
  </IconButton>
)

// A picture puzzle: five strips of a drawing to be put in order. In both versions a strip can
// be dragged by its handle, or moved with the arrow keys while the handle has focus. The fixed
// version adds Move up and Move down buttons, which need only a single click or tap.
const GiraffePuzzle = ({ broken }) => {
  const [game, setGame] = useState(start)
  const [drag, setDrag] = useState(null)
  const listRef = useRef(null)
  const focusedRef = useRef(null)
  const pictureId = useId()
  const solved = isSolved(game.order)

  // Moving a row in the page can take focus away from its button
  useLayoutEffect(() => {
    const button = focusedRef.current
    focusedRef.current = null
    if (button && button !== document.activeElement) button.focus()
  }, [game])

  const move = (from, to) => {
    if (from === to) return
    const count = game.count + 1
    if (to < 0 || to > last) {
      const blocked = to < 0 ? 'top' : 'bottom'
      return setGame({ ...game, moved: game.order[from], blocked, count })
    }
    const order = [...game.order]
    const [strip] = order.splice(from, 1)
    order.splice(to, 0, strip)
    // When a strip moves down, React would move its row in the page, which drops focus, and
    // screen readers then read the handle again. The rows of the strips that it passes get a
    // new key instead: React makes them anew above the moved row and leaves that one in place,
    // as it does when a strip moves up.
    const renewed = [...game.renewed]
    order.slice(from, to).forEach((passed) => (renewed[passed] += 1))
    focusedRef.current = listRef.current.contains(document.activeElement)
      ? document.activeElement
      : null
    setGame({ order, moved: strip, blocked: null, count, renewed })
  }

  const handleKeyDown = (event, index) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'Escape') return setDrag(null)
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    if (!drag) move(index, index + (event.key === 'ArrowUp' ? -1 : 1))
  }

  const handlePointerDown = (event, index) => {
    if (!event.isPrimary || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const rowHeight = event.currentTarget.closest('li').offsetHeight
    setDrag({ from: index, startY: event.pageY, dy: 0, rowHeight })
  }

  const handlePointerMove = (event) => {
    if (!drag || !event.isPrimary) return
    // The strip stays within the picture
    const dy = Math.min(
      (last - drag.from) * drag.rowHeight,
      Math.max(-drag.from * drag.rowHeight, event.pageY - drag.startY),
    )
    setDrag({ ...drag, dy })
  }

  // The move happens only on release, so dragging a strip back to its place calls it off
  const handlePointerUp = (event) => {
    if (!drag || !event.isPrimary) return
    setDrag(null)
    move(drag.from, dropTarget(drag, event.pageY))
  }

  return (
    <Box>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Who's coming to the party?
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Put the strips in order to see the whole picture. Drag a strip by its handle, or move
        focus to the handle and press the Up or Down arrow key. With a screen reader, the arrow
        keys work best in sticky focus mode, which stays on as you move between the handles.
        {!broken && ' You can also use the up and down buttons next to each strip.'}
      </Typography>
      {/* For screen reader users to keep track of the strip's position */}
      <Typography aria-live="polite" aria-atomic="true" sx={visuallyHidden}>
        <Box component="span" key={game.count}>
          {statusMessage(game)}
        </Box>
      </Typography>

      <Box
        component="ol"
        ref={listRef}
        aria-label="Picture strips from top to bottom"
        sx={{ listStyle: 'none', p: 0, m: 0, maxWidth: 306, userSelect: 'none' }}
      >
        {game.order.map((number, index) => {
          const { name, description } = strips[number]
          const dragged = drag?.from === index
          return (
            <Box
              component="li"
              key={`${name}-${game.renewed[number]}`}
              // The same columns in both versions, so that the picture is the same size
              sx={{
                display: 'grid',
                gridTemplateColumns: '32px minmax(0, 1fr) 34px',
                alignItems: 'stretch',
              }}
              style={{
                position: 'relative',
                zIndex: dragged ? 1 : 0,
                transform: drag ? `translateY(${dragOffset(drag, index)}px)` : undefined,
                transition: drag && !dragged ? 'transform 150ms' : undefined,
              }}
            >
              <IconButton
                aria-label={`${name[0].toUpperCase()}${name.slice(1)} strip handle`}
                // The handle comes before its picture, and the arrow keys are used in focus
                // mode, so the handle also says what is on the strip
                aria-describedby={`${pictureId}-${name}`}
                onKeyDown={(event) => handleKeyDown(event, index)}
                onPointerDown={(event) => handlePointerDown(event, index)}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => setDrag(null)}
                sx={{
                  p: 0,
                  borderRadius: 1,
                  cursor: dragged ? 'grabbing' : 'grab',
                  // A finger on the handle drags the strip instead of scrolling the page
                  touchAction: 'none',
                  // Inside the handle, because the next row would be painted over the bottom
                  // of an outer ring
                  '&.Mui-focusVisible': { outlineOffset: '-3px' },
                }}
              >
                <DragIndicatorIcon />
              </IconButton>
              <Box
                component="svg"
                id={`${pictureId}-${name}`}
                viewBox={`0 ${number * height} ${width} ${height}`}
                role="img"
                aria-label={description}
                sx={{ display: 'block', width: '100%', height: 'auto', alignSelf: 'center' }}
              >
                <Picture />
                {/* A line between the strips until the picture is whole */}
                {!solved && (
                  <path d={`M0 ${(number + 1) * height}h${width}`} stroke={outline} strokeWidth="3" />
                )}
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {!broken && (
                  <>
                    <MoveButton
                      label={`Move up ${name} strip`}
                      available={index > 0}
                      onClick={() => move(index, index - 1)}
                    >
                      <KeyboardArrowUpIcon />
                    </MoveButton>
                    <MoveButton
                      label={`Move down ${name} strip`}
                      available={index < last}
                      onClick={() => move(index, index + 1)}
                    >
                      <KeyboardArrowDownIcon />
                    </MoveButton>
                  </>
                )}
              </Box>
            </Box>
          )
        })}
      </Box>

      {/* The region is always in the page, so that the message is announced when it appears */}
      <Box aria-live="polite" aria-atomic="true" sx={{ maxWidth: 306 }}>
        {solved && (
          <Box sx={partyStyle}>
            {/* Every other party popper is mirrored, so the row is symmetrical */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mb: 1 }}>
              {['scaleX(-1)', 'none', 'scaleX(-1)', 'none'].map((transform, index) => (
                <CelebrationIcon
                  key={index}
                  fontSize="large"
                  sx={{ color: 'primary.main', transform }}
                />
              ))}
            </Box>
            <Typography sx={{ fontWeight: 'inherit' }}>{solvedMessage}</Typography>
          </Box>
        )}
      </Box>

      <Button variant="outlined" onClick={() => setGame(start)} sx={{ mt: 2 }}>
        Start again
      </Button>
    </Box>
  )
}

export default GiraffePuzzle
