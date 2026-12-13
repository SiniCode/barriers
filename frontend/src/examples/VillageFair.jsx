import { useEffect, useRef, useState } from 'react'
import { Box, List, ListItem, ListItemText, Paper, Stack, Typography } from '@mui/material'

const events = [
  { time: '10:00', name: 'Opening by the Mayor\'s Cat' },
  { time: '11:00', name: 'Competitive Pumpkin Weighing' },
  { time: '12:30', name: 'Grand Duck Race on the Mill Pond' },
  { time: '14:00', name: 'Brass Band Plays Mostly in Tune' },
  { time: '15:30', name: 'Tug of War: Bakers vs Firefighters' },
  { time: '17:00', name: 'Prize-Giving for the Largest Onion' },
]

const outline = '#5B4636'
const fleece = '#FFFDF7'

// Decorative, so hidden from screen readers. Sized in rem so that it grows with text resizing.
const GoatAndDuck = () => (
  <Box
    component="svg"
    viewBox="-22 0 152 100"
    aria-hidden="true"
    focusable="false"
    sx={{ display: 'block', width: '12rem', height: 'auto' }}
  >
    <path d="M-20 93 Q54 80 128 93 L128 97 L-20 97 Z" fill="#7CB342" />
    <path
      d="M-14 91 l2 -6 l2 6 M30 88 l2 -6 l2 6 M68 86 l2 -5 l2 5 M112 89 l2 -6 l2 6"
      stroke="#558B2F"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <g fill={fleece} stroke={outline} strokeWidth="2.5">
      <rect x="44" y="62" width="8" height="26" rx="3" />
      <rect x="56" y="64" width="8" height="24" rx="3" />
      <rect x="80" y="64" width="8" height="24" rx="3" />
      <rect x="90" y="62" width="8" height="26" rx="3" />
    </g>
    <g fill={outline}>
      <rect x="43" y="84" width="10" height="5" rx="2" />
      <rect x="55" y="84" width="10" height="5" rx="2" />
      <rect x="79" y="84" width="10" height="5" rx="2" />
      <rect x="89" y="84" width="10" height="5" rx="2" />
    </g>
    <path d="M98 48 q6 -6 5 -10" stroke={outline} strokeWidth="8" strokeLinecap="round" fill="none" />
    <path d="M98 48 q6 -6 5 -10" stroke={fleece} strokeWidth="3" strokeLinecap="round" fill="none" />
    <ellipse cx="70" cy="55" rx="32" ry="18" fill={fleece} stroke={outline} strokeWidth="2.5" />
    <path d="M34 40 Q40 52 46 62 L56 50 L56 39 Q48 39 42 33.5 Z" fill={fleece} />
    <path d="M33 44 Q36 52 40 58" stroke={outline} strokeWidth="2.5" fill="none" />
    <path d="M42 33.5 Q48 39 56 39" stroke={outline} strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M34 24 q4 -12 16 -10" stroke="#8D6E4F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    <path d="M28 24 q2 -12 12 -14" stroke="#8D6E4F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    <ellipse
      cx="45"
      cy="30"
      rx="9"
      ry="4"
      transform="rotate(25 45 30)"
      fill={fleece}
      stroke={outline}
      strokeWidth="2.5"
    />
    <ellipse cx="46" cy="30.5" rx="5" ry="1.8" transform="rotate(25 45 30)" fill="#F4B6B0" />
    <ellipse
      cx="30"
      cy="36"
      rx="14"
      ry="12"
      transform="rotate(-15 30 36)"
      fill={fleece}
      stroke={outline}
      strokeWidth="2.5"
    />
    <path
      d="M22 46 L25 57 L30 47"
      fill={fleece}
      stroke={outline}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="28" cy="33" r="2.8" fill="#2B2B2B" />
    <circle cx="29" cy="32" r="0.9" fill="#FFFFFF" />
    <circle cx="25" cy="38.5" r="2.6" fill="#F7A8A8" />
    <ellipse cx="18" cy="38" rx="1.4" ry="1" fill={outline} />
    <path d="M19 43 q3 2 6 0" stroke={outline} strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M49 58 l-5 14 l4 -2 l2 4 z M51 58 l5 14 l-4 -2 l-2 4 z" fill="#1F5FA8" />
    <circle
      cx="50"
      cy="54"
      r="8"
      fill="#2F6FB5"
      stroke="#1F5FA8"
      strokeWidth="1.5"
      strokeDasharray="2 1.5"
    />
    <circle cx="50" cy="54" r="3.5" fill="#FFD54F" />
    <path
      d="M-1 89 l-2 3 h5 M7 89 l-2 3 h5"
      stroke="#E65100"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M-14 71 Q-13 90 4 90 Q16 90 17 80 Q17 73 8 74 Q-4 77 -14 71 Z"
      fill="#FFD54F"
      stroke={outline}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path d="M-4 79 q6 7 13 1" stroke={outline} strokeWidth="2" strokeLinecap="round" fill="none" />
    <circle cx="12" cy="67" r="7" fill="#FFD54F" stroke={outline} strokeWidth="2.5" />
    <path
      d="M18 65 q6 0 8 3 q-3 3 -8 2 z"
      fill="#FF9800"
      stroke={outline}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="14" cy="65" r="1.8" fill="#2B2B2B" />
    <circle cx="14.6" cy="64.4" r="0.6" fill="#FFFFFF" />
    <circle cx="13" cy="70" r="1.6" fill="#F7A8A8" />
  </Box>
)

// True when the element's content is wider than the element, so it has to be scrolled
// sideways. Rechecked when the element or its content changes size (zoom, text resizing).
const useOverflowsSideways = (ref) => {
  const [overflows, setOverflows] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const check = () => setOverflows(element.scrollWidth > element.clientWidth)
    const observer = new ResizeObserver(check)
    observer.observe(element)
    if (element.firstElementChild) observer.observe(element.firstElementChild)
    return () => observer.disconnect()
  }, [ref])

  return overflows
}

const VillageFair = ({ fixedWidth }) => {
  const scrollerRef = useRef(null)
  const overflows = useOverflowsSideways(scrollerRef)
  // Stays focusable while it has focus, even if it stops overflowing (e.g. on zooming out).
  // Removing tabIndex from the focused element would drop focus to the start of the page.
  const [hasFocus, setHasFocus] = useState(false)
  const scrollable = overflows || hasFocus

  const columns = (
    <Stack
      direction={fixedWidth ? 'row' : { xs: 'column', md: 'row' }}
      sx={{ gap: 3 }}
    >
      <Box sx={fixedWidth ? { flex: '1 1 280px', minWidth: 200 } : { flex: { md: '1 1 280px' }, minWidth: 0 }}>
        <Typography variant="subtitle1" component="h5" sx={{ fontWeight: 700 }}>
          Saturday programme
        </Typography>
        <List dense>
          {events.map(({ time, name }) => (
            <ListItem key={time} disableGutters>
              <ListItemText
                primary={name}
                secondary={time}
                slotProps={{ primary: { noWrap: fixedWidth } }}
              />
            </ListItem>
          ))}
        </List>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          ...(fixedWidth ? { width: 420, flexShrink: 0 } : { flex: { md: '0 1 420px' }, minWidth: 0 }),
        }}
      >
        <Typography variant="subtitle1" component="h5" sx={{ fontWeight: 700, mb: 1 }}>
          Welcome to the fair
        </Typography>
        <Typography sx={{ mb: 1.5 }}>
          Welcome to the 87th Village Fair! This year the pumpkins are bigger, the duck race is
          longer and the brass band has promised to practise. Entry is free, but the cake stall
          is not.
        </Typography>
        <Typography sx={{ mb: 1.5 }}>
          Please keep dogs on a leash near the mill pond, and do not feed the prize-winning goat,
          whatever it tells you.
        </Typography>
        <Typography>Lost children and lost umbrellas can be collected from the tea tent.</Typography>
        <Box sx={{ mt: 'auto', mr: 6, pt: 2, alignSelf: 'flex-end' }}>
          <GoatAndDuck />
        </Box>
      </Box>
    </Stack>
  )

  return (
    <Paper variant="outlined" sx={{ p: 2, bgcolor: '#FFF4D6' }}>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 2 }}>
        Village Fair
      </Typography>
      {fixedWidth ? (
        // The row may be wider than the box. It scrolls here instead of making the whole page
        // scroll. When it overflows, the region is keyboard focusable and named, so that it can
        // be scrolled with the arrow keys (otherwise it would also fail 2.1.1 Keyboard).
        <Box
          ref={scrollerRef}
          role={scrollable ? 'region' : undefined}
          aria-label={scrollable ? 'Village Fair programme' : undefined}
          tabIndex={scrollable ? 0 : undefined}
          onFocus={(event) => setHasFocus(event.target === event.currentTarget)}
          onBlur={() => setHasFocus(false)}
          sx={{
            overflowX: 'auto',
            '&:focus-visible': {
              outline: (theme) => `3px solid ${theme.palette.primary.main}`,
              outlineOffset: '2px',
            },
          }}
        >
          {columns}
        </Box>
      ) : (
        columns
      )}
    </Paper>
  )
}

export default VillageFair
