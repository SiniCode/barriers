import { useId, useState } from 'react'
import {
  Box,
  Button,
  ClickAwayListener,
  Grow,
  Paper,
  Popover,
  Popper,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'

const ink = '#2B2B2B'

// The descriptions are all that users who do not see the drawing get, so they tell what it
// shows.
const hats = [
  {
    id: 'none',
    label: 'No hat',
    description:
      'The snowman is wearing no hat and feels a bit chilly. Please, choose a hat for it.',
  },
  {
    id: 'top',
    label: 'Top hat',
    description:
      'The snowman is wearing a tall black top hat with a red band, and looks like a real gentleman.',
  },
  {
    id: 'bobble',
    label: 'Bobble hat',
    description:
      'The snowman is wearing a purple bobble hat, clearly knitted by someone who loves the snowman very much.',
  },
  {
    id: 'party',
    label: 'Party hat',
    description:
      'The snowman is wearing a pointy golden party hat with red, green and blue dots. Nobody invited the snowman, but it is not leaving before the cake.',
  },
  {
    id: 'kettle',
    label: 'Kettle',
    description:
      'The snowman is wearing a shiny steel kettle, black handle up and spout sticking out to one side, and insists this is the latest fashion. Please do not put the kettle on.',
  },
]

const scarves = [
  {
    id: 'red',
    label: 'Red',
    color: '#B3361B',
    description: "The scarf around the snowman's neck is red, which is the color of courage.",
  },
  {
    id: 'green',
    label: 'Green',
    color: '#4A6B1F',
    description: "The scarf around the snowman's neck is green, which is the color of hope.",
  },
  {
    id: 'blue',
    label: 'Blue',
    color: '#2C6E9B',
    description: "The scarf around the snowman's neck is blue, which is the color of serenity.",
  },
]

// The top of the snowman's head is at y = 30
const hatDrawings = {
  none: null,
  top: (
    <g fill={ink}>
      <rect x="62" y="6" width="36" height="28" />
      <rect x="50" y="32" width="60" height="7" rx="3" />
      <rect x="62" y="25" width="36" height="6" fill="#B3361B" />
    </g>
  ),
  bobble: (
    <g stroke={ink} strokeWidth="2">
      <path d="M 56 40 Q 58 14 80 14 Q 102 14 104 40 Z" fill="#7A4A9E" />
      <rect x="54" y="35" width="52" height="9" rx="4" fill="#E9D9F5" />
      <circle cx="80" cy="12" r="8" fill="#E9D9F5" />
    </g>
  ),
  party: (
    <g stroke={ink} strokeWidth="2" strokeLinejoin="round">
      <polygon points="80,2 62,36 98,36" fill="#C9962B" />
      <circle cx="80" cy="16" r="3" fill="#2C6E9B" />
      <circle cx="74" cy="28" r="3" fill="#B3361B" />
      <circle cx="87" cy="29" r="3" fill="#4A6B1F" />
    </g>
  ),
  kettle: (
    <g stroke={ink} strokeWidth="2" strokeLinejoin="round">
      {/* Handle, spout, body and lid */}
      <path d="M 64 22 C 62 2 98 2 96 22" fill="none" strokeWidth="6" strokeLinecap="round" />
      <path d="M 60 34 L 40 17 L 46 11 L 65 23 Z" fill="#B8C0C8" />
      <path d="M 56 40 Q 56 17 80 17 Q 104 17 104 40 Z" fill="#B8C0C8" />
      <ellipse cx="80" cy="18" rx="12" ry="3" fill="#B8C0C8" />
      <circle cx="80" cy="13" r="3" fill={ink} />
    </g>
  ),
}

// Decorative: the paragraphs above and below say the same in words. The background keeps
// the picture's colors and stays visible in forced colors mode.
const Snowman = ({ hat, scarfColor }) => (
  <Box
    component="svg"
    viewBox="0 0 160 200"
    aria-hidden="true"
    sx={{ display: 'block', width: 'min(100%, 12rem)', height: 'auto', forcedColorAdjust: 'none' }}
  >
    <rect x="1" y="1" width="158" height="198" rx="8" fill="#CFE3F5" stroke={ink} strokeWidth="2" />
    <ellipse cx="80" cy="186" rx="70" ry="9" fill="#FFFFFF" />
    <g fill="#FFFFFF" stroke={ink} strokeWidth="2">
      <circle cx="80" cy="146" r="40" />
      <circle cx="80" cy="96" r="28" />
      <circle cx="80" cy="52" r="22" />
    </g>
    <g fill={ink}>
      <circle cx="72" cy="47" r="3" />
      <circle cx="88" cy="47" r="3" />
      <circle cx="80" cy="96" r="3" />
      <circle cx="80" cy="108" r="3" />
    </g>
    <polygon points="78,52 100,57 78,60" fill="#E07B1F" stroke={ink} strokeWidth="1.5" />
    <g fill={scarfColor} stroke={ink} strokeWidth="2">
      <rect x="57" y="68" width="46" height="11" rx="5" />
      <rect x="88" y="75" width="11" height="30" rx="4" />
    </g>
    {hatDrawings[hat]}
  </Box>
)

// The content of the picker, the same in both versions. Choosing a hat closes the picker.
// Pressing the selected hat again gives null, which keeps the hat. focusSelected moves focus
// to the selected hat when the picker opens.
const HatOptions = ({ titleId, hat, onChoose, focusSelected }) => (
  <Box sx={{ p: 2 }}>
    <Typography id={titleId} sx={{ fontWeight: 700, mb: 1 }}>
      Hats
    </Typography>
    <ToggleButtonGroup
      value={hat}
      exclusive
      orientation="vertical"
      size="small"
      aria-labelledby={titleId}
      onChange={(_event, value) => onChoose(value ?? hat)}
      sx={{ minWidth: '10rem' }}
    >
      {hats.map(({ id, label }) => (
        <ToggleButton key={id} value={id} autoFocus={focusSelected && id === hat}>
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  </Box>
)

// Dresses a snowman. The hat picker opens from a button. In the failing version it is a
// Popper, which renders at the end of body and leaves focus where it was, so the hats come
// after everything else on the page in the focus order. The fixed version uses a Popover,
// which moves focus to the selected hat, closes with Escape and returns focus to the button.
// The Popper is portaled, so the failing version marks it with data-failure. Its role is
// set to dialog, because a Popper is a tooltip by default.
const SnowmanDresser = ({ broken }) => {
  const [hat, setHat] = useState('none')
  const [scarf, setScarf] = useState('red')
  const [open, setOpen] = useState(false)
  const [button, setButton] = useState(null)
  const pickerId = useId()
  const titleId = useId()
  const scarfId = useId()

  const { description: hatDescription } = hats.find((item) => item.id === hat)
  const { description: scarfDescription, color: scarfColor } = scarves.find(
    (item) => item.id === scarf,
  )

  const close = () => setOpen(false)
  const choose = (value) => {
    setHat(value)
    close()
  }
  // A press on the button is left to its own onClick, which closes the picker
  const handleClickAway = (event) => {
    if (!button.contains(event.target)) close()
  }

  const options = <HatOptions titleId={titleId} hat={hat} onChoose={choose} focusSelected={!broken} />

  return (
    <Box>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Dress the snowman
      </Typography>
      <Typography sx={{ mb: 2 }}>
        A snowman made of three snowballs stands in the snow. It has coal eyes, two coal buttons
        and an impressively long carrot nose. It has no mouth, so nobody knows what it thinks of
        your taste.
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-start' }}>
        <Snowman hat={hat} scarfColor={scarfColor} />
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
          <Box>
            <Typography id={scarfId} variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
              Scarf color
            </Typography>
            <ToggleButtonGroup
              value={scarf}
              exclusive
              size="small"
              aria-labelledby={scarfId}
              onChange={(_event, value) => {
                if (value) setScarf(value)
              }}
            >
              {scarves.map(({ id, label }) => (
                <ToggleButton key={id} value={id}>
                  {label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Box>
          {/* Last of the controls, so the open picker does not cover another one */}
          <Button
            ref={setButton}
            variant="contained"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? pickerId : undefined}
            onClick={() => setOpen((previous) => !previous)}
          >
            Choose a hat
          </Button>
        </Box>
      </Box>
      {/* Two live regions, so that only the description that changed is announced */}
      <Typography aria-live="polite" aria-atomic="true" sx={{ mt: 2 }}>
        {hatDescription}
      </Typography>
      <Typography aria-live="polite" aria-atomic="true">
        {scarfDescription}
      </Typography>

      {broken ? (
        <Popper
          id={pickerId}
          open={open}
          anchorEl={button}
          placement="bottom-start"
          // Without flip it stays below the button, and never covers the controls above it
          modifiers={[{ name: 'flip', enabled: false }]}
          transition
          role="dialog"
          aria-labelledby={titleId}
          data-failure="2.4.3"
          sx={{ zIndex: 'modal' }}
        >
          {({ TransitionProps }) => (
            <ClickAwayListener onClickAway={handleClickAway}>
              <Grow {...TransitionProps} style={{ transformOrigin: 'left top' }}>
                <Paper elevation={8}>{options}</Paper>
              </Grow>
            </ClickAwayListener>
          )}
        </Popper>
      ) : (
        <Popover
          open={open}
          anchorEl={button}
          onClose={close}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          slotProps={{ paper: { id: pickerId, role: 'dialog', 'aria-labelledby': titleId } }}
        >
          {options}
        </Popover>
      )}
    </Box>
  )
}

export default SnowmanDresser
