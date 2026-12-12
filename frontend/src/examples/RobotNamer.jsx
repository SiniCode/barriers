import { useRef, useState } from 'react'
import { Link as RouterLink } from 'react-router'
import { Box, Button, Link, TextField, Typography } from '@mui/material'
import { keyframes } from '@mui/material/styles'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined'

const rulesId = 'robot-naming-rules'

// When the link moves focus to the rules heading, a lavender background fades in and out,
// so sighted users see where they landed even when the rules were already on screen.
const softHighlight = keyframes`
  0%, 100% { background-color: transparent; }
  15%, 60% { background-color: #F2EDF8; }
`

const rulesHeadingFocus = {
  // :focus, not :focus-visible: after a mouse click, focus moved by a script usually
  // does not count as visible, and mouse users need the highlight most.
  '&:focus': {
    outline: 'none',
    animation: `${softHighlight} 2.5s ease-in-out`,
  },
  // The theme makes animations instant with reduced motion, so the fade would not show.
  // Keep the background for as long as the heading has focus instead.
  '@media (prefers-reduced-motion: reduce)': {
    '&:focus': { animation: 'none', bgcolor: 'primary.lavender' },
  },
  // Forced colors drop the background: show a system-colored outline while focused.
  '@media (forced-colors: active)': {
    '&:focus': { outline: '2px solid Highlight' },
  },
}

const steel = '#A9CBDD'
const outline = '#24404F'
const coral = '#F0715A'
const blush = '#F4A6B8'

// The first rule the name breaks, as an error message, or '' if the name is fine.
const nameError = (name) => {
  if (!name) return 'Enter a name for your robot.'
  if (!/^\p{L}+$/u.test(name)) return 'Use letters only, without numbers, spaces or symbols.'
  const length = [...name].length
  if (length < 3 || length > 12) return 'Use 3 to 12 letters.'
  if (!/^\p{Lu}/u.test(name)) return 'Start the name with a capital letter.'
  return ''
}

// Not decorative: the picture shows who says the message under it, so screen reader
// users get the same context as a short text alternative. The shapes inside have no
// roles or names, so role="img" makes the whole drawing one image.
const Robot = () => (
  <Box
    component="svg"
    viewBox="0 0 120 140"
    role="img"
    aria-label="Your robot, waving"
    focusable="false"
    sx={{ display: 'block', width: '9rem', height: 'auto', forcedColorAdjust: 'none' }}
  >
    <g stroke={outline} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {/* Antenna */}
      <line x1="60" y1="22" x2="60" y2="10" />
      <circle cx="60" cy="8" r="5" fill={coral} />
      {/* Arms: the right one waves */}
      <line x1="30" y1="90" x2="16" y2="108" strokeWidth="6" />
      <line x1="90" y1="90" x2="105" y2="74" strokeWidth="6" />
      <circle cx="15" cy="110" r="5" fill={steel} />
      <circle cx="106" cy="72" r="5" fill={steel} />
      {/* Legs */}
      <rect x="40" y="122" width="12" height="13" rx="3" fill={steel} />
      <rect x="68" y="122" width="12" height="13" rx="3" fill={steel} />
      {/* Body with a heart */}
      <rect x="52" y="70" width="16" height="10" fill={steel} />
      <rect x="30" y="78" width="60" height="46" rx="10" fill={steel} />
      <path d="M60 110 L50 100 A5 5 0 0 1 60 94 A5 5 0 0 1 70 100 Z" fill={coral} strokeWidth="2" />
      {/* Ears and head */}
      <rect x="17" y="38" width="10" height="18" rx="3" fill={steel} />
      <rect x="93" y="38" width="10" height="18" rx="3" fill={steel} />
      <rect x="25" y="22" width="70" height="50" rx="14" fill={steel} />
      {/* Eyes */}
      <circle cx="46" cy="44" r="8" fill="#FFFFFF" />
      <circle cx="74" cy="44" r="8" fill="#FFFFFF" />
      <circle cx="47" cy="45" r="4" fill={outline} stroke="none" />
      <circle cx="75" cy="45" r="4" fill={outline} stroke="none" />
      <circle cx="48.5" cy="43.5" r="1.3" fill="#FFFFFF" stroke="none" />
      <circle cx="76.5" cy="43.5" r="1.3" fill="#FFFFFF" stroke="none" />
      {/* Cheeks and smile */}
      <ellipse cx="36" cy="58" rx="5" ry="3" fill={blush} stroke="none" />
      <ellipse cx="84" cy="58" rx="5" ry="3" fill={blush} stroke="none" />
      <path d="M51 57 Q60 66 69 57" fill="none" />
    </g>
  </Box>
)

// Both versions validate the name the same way, move focus back to the field when the
// name breaks a rule, and set aria-invalid on it (MUI does that for the error prop).
// The failing version shows the error only by turning the field red, and its link to the
// rules is only a different color from the text around it (underline="none").
// The fixed version keeps the default underline and shows the error as text with an icon.
const RobotNamer = ({ colorOnly }) => {
  const [value, setValue] = useState('')
  const [robotName, setRobotName] = useState('')
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const name = value.trim()
    const message = nameError(name)
    setError(message)
    if (message) {
      inputRef.current?.focus()
    } else {
      setRobotName(name)
    }
  }

  const errorText = error && !colorOnly && (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'flex-start', gap: 0.5 }}>
      <ErrorOutlineIcon fontSize="small" />
      {error}
    </Box>
  )

  return (
    <>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'flex-start', ml: 2 }}>
        <Box sx={{ flex: '0 1 12rem' }}>
          <Robot />
          {/* aria-live instead of role="status": Orca reads a status role as "status bar"
              without its text in browse mode. This is an ordinary paragraph that is also announced. */}
          <Typography aria-live="polite" aria-atomic="true" sx={{ mt: 1, fontWeight: 700 }}>
            {robotName ? `Hi! My name is ${robotName}.` : 'Hi! I don\'t have a name yet.'}
          </Typography>
        </Box>

        <Box component="form" noValidate onSubmit={handleSubmit} sx={{ flex: '1 1 16rem' }}>
          <Typography sx={{ mb: 2 }}>
            Give your robot a name. The{' '}
            {/* Layout moves focus to the target of a #hash link. The click handler also
                focuses it when the hash is already in the address, so the link always works. */}
            <Link
              component={RouterLink}
              to={`#${rulesId}`}
              underline={colorOnly ? 'none' : 'always'}
              onClick={() => document.getElementById(rulesId)?.focus()}
            >
              naming rules
            </Link>{' '}
            must be met.
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start' }}>
            <TextField
              label="Robot name"
              value={value}
              onChange={(event) => {
                setValue(event.target.value)
                setError('')
              }}
              error={Boolean(error)}
              helperText={errorText || undefined}
              inputRef={inputRef}
              autoComplete="off"
              fullWidth
              sx={{ maxWidth: '20rem' }}
            />
            <Button type="submit" variant="contained">
              Name it
            </Button>
          </Box>
        </Box>
      </Box>

      <Typography
        id={rulesId}
        tabIndex={-1}
        variant="subtitle1"
        component="h4"
        sx={{
          fontWeight: 700,
          mt: 3,
          mb: 1,
          px: 1,
          mx: 1,
          borderRadius: 1,
          ...rulesHeadingFocus,
        }}
      >
        Naming rules
      </Typography>
      <Box component="ul" sx={{ m: 0, pl: 6 }}>
        <li>3 to 12 letters</li>
        <li>Letters only: no numbers, spaces or symbols</li>
        <li>Starts with a capital letter</li>
      </Box>
    </>
  )
}

export default RobotNamer
