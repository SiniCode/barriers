import { useRef, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'

const maxSprinkles = 100
const sprinklesPerPress = 10
const sprinkleColors = ['#E8457A', '#2F7DE1', '#F5C518', '#3BA55C', '#FFFFFF']

// A random spot inside the cookie, in percent of its width, kept away from the edge.
// The square root spreads the sprinkles evenly over the area instead of bunching them
// in the middle.
const randomSprinkle = (id) => {
  const angle = Math.random() * 2 * Math.PI
  const distance = Math.sqrt(Math.random()) * 38
  return {
    id,
    left: 50 + distance * Math.cos(angle),
    top: 50 + distance * Math.sin(angle),
    rotate: Math.floor(Math.random() * 180),
    color: sprinkleColors[Math.floor(Math.random() * sprinkleColors.length)],
  }
}

const statusText = (count, full) => {
  if (full) return `The cookie can't hold any more sprinkles. It has ${count}.`
  if (count === 0) return 'The cookie has no sprinkles.'
  if (count === 1) return 'The cookie has 1 sprinkle.'
  return `The cookie has ${count} sprinkles.`
}

const shapedButton = {
  width: '7rem',
  height: '7rem',
  flexShrink: 0,
}

// Both versions render the same layout, heading, buttons and status message. Only the
// instruction differs: the failing one points to the buttons by location ("on the right")
// and shape ("round", "square"), which screen reader and speech input users cannot use.
// The two columns wrap when the box is narrow (zoom, or a 320px wide window),
// so the buttons end up below the cookie and "on the right" is wrong for
// sighted users too.
const CookieDecorator = ({ sensory }) => {
  const [sprinkles, setSprinkles] = useState([])
  const [full, setFull] = useState(false)
  const nextId = useRef(0)

  const addSprinkles = () => {
    if (sprinkles.length >= maxSprinkles) {
      setFull(true)
      return
    }
    const added = Array.from({ length: sprinklesPerPress }, () => randomSprinkle(nextId.current++))
    setSprinkles([...sprinkles, ...added])
  }

  const newCookie = () => {
    setSprinkles([])
    setFull(false)
  }

  return (
    <>
      <Typography sx={{ mb: 2 }}>
        {sensory
          ? 'Use the buttons on the right: the round one adds sprinkles, the square one gives you a new cookie.'
          : 'Use the buttons under Decorate: Sprinkles adds sprinkles, New cookie gives you a plain cookie.'}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-start' }}>
        <Box sx={{ flex: '1 1 12rem' }}>
          {/* The cookie is decoration: the status message below carries the information. */}
          <Box
            aria-hidden="true"
            sx={{
              position: 'relative',
              width: '10rem',
              height: '10rem',
              borderRadius: '50%',
              bgcolor: '#C98B4E',
              border: '3px solid #7A4A1F',
              // Keep the cookie and its sprinkles visible when forced colors drop backgrounds.
              forcedColorAdjust: 'none',
            }}
          >
            {sprinkles.map(({ id, left, top, rotate, color }) => (
              <Box
                key={id}
                sx={{
                  position: 'absolute',
                  left: `${left}%`,
                  top: `${top}%`,
                  width: '0.7rem',
                  height: '0.22rem',
                  borderRadius: '0.11rem',
                  bgcolor: color,
                  transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
                }}
              />
            ))}
          </Box>
          {/* aria-live instead of role="status": Orca reads a status role as "status bar"
              without its text in browse mode. This is an ordinary paragraph that is also announced. */}
          <Typography aria-live="polite" aria-atomic="true" sx={{ mt: 1 }}>
            {statusText(sprinkles.length, full)}
          </Typography>
        </Box>
        <Box sx={{ flex: '1 1 12rem' }}>
          <Typography variant="subtitle1" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Decorate
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <Button variant="outlined" onClick={newCookie} sx={{ ...shapedButton, borderRadius: 0 }}>
              New cookie
            </Button>
            <Button
              variant="contained"
              onClick={addSprinkles}
              sx={{ ...shapedButton, borderRadius: '50%', '@media (hover: hover)': { '&:hover': { bgcolor: 'primary.light' } } }}
            >
              Sprinkles
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  )
}

export default CookieDecorator
