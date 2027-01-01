import { useEffect, useId, useRef, useState } from 'react'
import {
  Box,
  Button,
  FormControlLabel,
  Switch,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useMediaQuery,
} from '@mui/material'
import { visuallyHidden } from '@mui/utils'

// How far the device is turned from straight ahead, in degrees. The gap between the two keeps
// the view from flickering at a limit.
const sideAngle = 25
const aheadAngle = 10

// The forest is one drawing, 800 wide. Each view shows 400 of it, starting at x, so it
// overlaps the next view by half.
const views = {
  left: {
    x: 0,
    label: 'Look left',
    text: 'Looking left: A fox is curled up beside a big oak, and an owl peeks out of a hollow in its trunk. A bush and the rear of a hedgehog show at the right edge.',
  },
  level: {
    x: 200,
    label: 'Straight ahead',
    text: 'Straight ahead: A hedgehog is sniffing the ground in front of two bushes. Half of a big oak is visible on the left, and an antler peeps out at the right edge.',
  },
  right: {
    x: 400,
    label: 'Look right',
    text: 'Looking right: A deer is looking at you from behind a tall dark pine, with a smaller pine behind it. A hedgehog\'s head pokes in at the left edge, in front of a bush.',
  },
}

const outline = '#2B1B10'

const Fox = () => (
  <g stroke={outline} strokeWidth="2" strokeLinejoin="round">
    <ellipse cx="68" cy="226" rx="24" ry="10" fill="#E4672E" />
    <ellipse cx="50" cy="226" rx="7" ry="6" fill="#FFFFFF" />
    <ellipse cx="108" cy="218" rx="30" ry="19" fill="#E4672E" />
    <g transform="translate(-10 13) rotate(-25 95 194)">
      <path d="M 78 196 L 80 172 L 94 186 L 108 172 L 112 196 L 95 216 Z" fill="#E4672E" />
      <path d="M 84 203 L 95 216 L 106 203 Z" fill="#FFFFFF" />
      <path d="M 85 194 q 3 3 6 0 M 99 194 q 3 3 6 0" fill="none" strokeLinecap="round" />
      <circle cx="95" cy="214" r="2.5" fill={outline} />
    </g>
  </g>
)

const Owl = () => (
  <g stroke={outline} strokeWidth="2">
    <ellipse cx="185" cy="112" rx="25" ry="32" fill="#3B2415" />
    <ellipse cx="185" cy="118" rx="17" ry="22" fill="#B08D6A" />
    <circle cx="178" cy="108" r="8" fill="#FFFFFF" />
    <circle cx="192" cy="108" r="8" fill="#FFFFFF" />
    <circle cx="178" cy="108" r="3" fill={outline} />
    <circle cx="192" cy="108" r="3" fill={outline} />
    <path d="M 181 116 L 189 116 L 185 124 Z" fill="#F3A712" />
  </g>
)

const Deer = () => (
  <g stroke={outline} strokeWidth="2" strokeLinejoin="round">
    <path
      d="M 297 134 L 278 122 L 258 124 M 278 122 L 272 104 M 313 134 L 332 122 L 352 124 M 332 122 L 338 104"
      transform="translate(-18 -8)"
      fill="none"
      stroke="#6B4423"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path d="M 290 200 V 236 M 304 204 V 236 M 322 204 V 236 M 336 200 V 236" strokeWidth="6" />
    <ellipse cx="314" cy="194" rx="30" ry="18" fill="#C08552" />
    <path d="M 288 194 L 280 146 L 296 146 L 312 184 Z" fill="#C08552" />
    <g transform="translate(-18 -8)">
      <ellipse cx="292" cy="143" rx="7" ry="12" fill="#C08552" transform="rotate(-50 292 143)" />
      <ellipse cx="318" cy="143" rx="7" ry="12" fill="#C08552" transform="rotate(50 318 143)" />
      <ellipse cx="305" cy="152" rx="13" ry="18" fill="#C08552" />
      <circle cx="300" cy="148" r="2" fill={outline} />
      <circle cx="310" cy="148" r="2" fill={outline} />
      <ellipse cx="305" cy="165" rx="5" ry="3" fill={outline} />
    </g>
  </g>
)

const Hedgehog = () => (
  <g stroke={outline} strokeWidth="2" strokeLinejoin="round">
    <path
      d="M 202 236 L 198 224 L 206 224 L 204 212 L 214 216 L 216 204 L 225 213 L 232 204 L 236 216 L 246 214 L 240 236 Z"
      fill="#7A5A43"
    />
    <g transform="translate(0 -1)">
      <path d="M 232 218 Q 248 220 256 232 Q 244 238 232 236 Z" fill="#E8C9A0" />
      <circle cx="240" cy="227" r="2" fill={outline} />
      <circle cx="255" cy="232" r="2.5" fill={outline} />
    </g>
  </g>
)

// A bush grows from the middle of its bottom edge, and its outline stays as thin
const Bush = ({ x, size = 1 }) => (
  <path
    d="M 192 242 C 174 220 196 196 214 204 C 218 180 252 184 254 204 C 276 198 286 228 266 242 Z"
    transform={`translate(${x + 229} 242) scale(${size}) translate(-229 -242)`}
    fill="#3F7D3A"
    stroke={outline}
    strokeWidth={2 / size}
  />
)

// The whole forest, from left to right. The drawing covers its whole area, so it also stays
// visible in forced colors mode.
const Forest = () => (
  <>
    <rect width="800" height="260" fill="#CDEBF7" />
    <path
      d="M -20 200 Q 120 110 270 190 Q 400 125 540 190 Q 660 110 820 185 V 260 H -20 Z"
      fill="#8FBF8F"
    />
    <rect y="225" width="800" height="35" fill="#6A9A45" />

    {/* The big oak, with the owl and the fox on its left side */}
    <g transform="translate(80 0)" stroke={outline} strokeWidth="2">
      <path d="M 74 40 H 166 L 170 242 H 70 Z" fill="#8A5A33" />
      <path
        d="M 88 60 q 8 50 0 100 M 148 130 q -8 40 2 90 M 128 55 v 45"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 50 55 C 20 40 45 0 75 12 C 85 -15 150 -15 160 10 C 195 0 220 40 190 55 C 195 80 150 85 135 68 C 115 88 80 82 78 66 C 60 78 40 70 50 55 Z"
        fill="#4E8B3A"
      />
    </g>
    <g transform="translate(-9 0)">
      <Owl />
    </g>
    <g transform="translate(5 0)">
      <Fox />
    </g>

    <Bush x={110} />
    <Bush x={220} size={1.4} />
    <g transform="translate(173 10)">
      <Hedgehog />
    </g>

    <g transform="translate(336 0)">
      <Deer />
    </g>
    <g stroke={outline} strokeWidth="2" strokeLinejoin="round">
      <rect x="743" y="222" width="14" height="14" fill="#6B4423" />
      <path d="M 750 58 L 795 228 H 705 Z" fill="#2E7456" />
    </g>
    <g transform="translate(392 12)" stroke={outline} strokeWidth="2" strokeLinejoin="round">
      <rect x="297" y="225" width="16" height="16" fill="#6B4423" />
      <path d="M 305 30 L 365 232 H 245 Z" fill="#1F5C45" />
    </g>
  </>
)

const radians = (degrees) => (degrees * Math.PI) / 180

// The compass direction that the back of the device points to, in degrees, growing to the right.
// It is the same in portrait and landscape. When the device lies nearly flat, the back points
// down or up and has no clear direction, so the result is null.
const headingOf = ({ alpha, beta, gamma }) => {
  const [a, b, g] = [alpha, beta, gamma].map(radians)
  const east = -Math.cos(a) * Math.sin(g) - Math.sin(a) * Math.sin(b) * Math.cos(g)
  const north = -Math.sin(a) * Math.sin(g) + Math.cos(a) * Math.sin(b) * Math.cos(g)
  if (Math.hypot(east, north) < 0.5) return null
  return (Math.atan2(east, north) * 180) / Math.PI
}

// Some browsers, such as those on iOS, give motion events only after the user has allowed them
const needsPermission = () => typeof window.DeviceOrientationEvent?.requestPermission === 'function'

const refused =
  'Motion was not allowed. Your browser may be blocking motion sensors or remembering an earlier refusal. Check its settings for this site.'

// A forest that the user looks around, one part at a time. In the failing version turning the
// device is the only way to look around, and it cannot be turned off. The fixed version also has
// buttons for the views and a switch for the motion.
const ForestView = ({ broken }) => {
  const [view, setView] = useState('level')
  const [motionOn, setMotionOn] = useState(true)
  const [permission, setPermission] = useState('')
  // 'ask' or 'denied' when there is something to tell about the permission, otherwise null
  const [access, setAccess] = useState(null)
  const pictureRef = useRef(null)
  const descriptionId = useId()
  // The side the device was last turned to
  const sideRef = useRef('level')
  // The latest direction of the device, and the one that counts as straight ahead
  const headingRef = useRef(null)
  const aheadRef = useRef(null)
  const narrow = useMediaQuery((theme) => theme.breakpoints.down('sm'))
  const moving = broken || motionOn

  useEffect(() => {
    if (!moving) return undefined

    // Straight ahead is where the device points when the drawing is first seen
    sideRef.current = 'level'
    aheadRef.current = null
    // Turning does nothing while the drawing is out of sight
    let visible = false
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) aheadRef.current ??= headingRef.current
    })
    observer.observe(pictureRef.current)

    const look = (event) => {
      // A device without sensors may send one event with no angles
      if (event.alpha === null || event.beta === null || event.gamma === null) return
      const heading = headingOf(event)
      if (heading === null) return
      headingRef.current = heading
      if (!visible) return
      aheadRef.current ??= heading
      // From -180 to 180, negative to the left
      const turn = ((heading - aheadRef.current + 540) % 360) - 180
      let side = sideRef.current
      if (turn <= -sideAngle) side = 'left'
      else if (turn >= sideAngle) side = 'right'
      else if (Math.abs(turn) <= aheadAngle) side = 'level'
      // Only a new turn changes the view, so the buttons work while the device is still
      if (side === sideRef.current) return
      sideRef.current = side
      setView(side)
    }
    window.addEventListener('deviceorientation', look)

    return () => {
      observer.disconnect()
      window.removeEventListener('deviceorientation', look)
    }
  }, [moving])

  // The "Straight ahead" button also makes the current direction straight ahead
  const resetAhead = () => {
    sideRef.current = 'level'
    aheadRef.current = headingRef.current
  }

  // Without a button press the browser answers only if it does not need to ask the user.
  // Otherwise the request fails, and the button is needed.
  useEffect(() => {
    if (!needsPermission()) return undefined

    let removed = false
    window.DeviceOrientationEvent.requestPermission().then(
      (answer) => {
        if (removed || answer !== 'denied') return
        setPermission(refused)
        setAccess('denied')
      },
      () => {
        if (!removed) setAccess('ask')
      },
    )

    return () => {
      removed = true
    }
  }, [])

  const askPermission = async () => {
    const answer = await window.DeviceOrientationEvent.requestPermission()
    setPermission(
      answer === 'granted'
        ? 'Motion is allowed. To withdraw the permission, look for motion sensors in your browser’s settings for this site, or close the browser completely.'
        : refused,
    )
  }

  return (
    <Box sx={{ maxWidth: '32rem' }}>
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Who lives in the forest?
      </Typography>
      <Typography sx={{ mb: 2 }}>
        {broken
          ? 'Hold your phone upright and turn it to the left or right to look around in the forest.'
          : 'Look around in the forest with the buttons, or hold your phone upright and turn it to the left or right.'}
      </Typography>

      {access && (
        // In forced colors mode the background is dropped, and the border keeps the box visible
        <Box
          sx={{
            mb: 2,
            p: 2,
            border: 1,
            borderColor: 'primary.main',
            borderRadius: 1,
            bgcolor: 'primary.lavender',
          }}
        >
          {access === 'ask' && (
            <>
              <Typography sx={{ mb: 1.5 }}>
                Some devices and browsers ask for your permission before a web page can tell which
                way your device is turned. Press “Allow motion” and accept, if you are asked, to look
                around the forest by turning your device. This example uses the information only to
                choose which part of the forest to show.
              </Typography>
              <Button
                variant="outlined"
                onClick={askPermission}
                sx={{
                  bgcolor: 'background.paper',
                  // Only for devices that can hover, so the color does not stick after a tap
                  '@media (hover: hover)': { '&:hover': { bgcolor: 'primary.lavenderHover' } },
                }}
              >
                Allow motion
              </Button>
            </>
          )}
          <Typography
            aria-live="polite"
            aria-atomic="true"
            sx={{ mt: access === 'ask' && permission ? 1 : 0 }}
          >
            {permission}
          </Typography>
        </Box>
      )}

      {!broken && (
        <Box sx={{ mb: 1 }}>
          <FormControlLabel
            control={
              <Switch checked={motionOn} onChange={(event) => setMotionOn(event.target.checked)} />
            }
            label="Motion controls"
          />
        </Box>
      )}

      <Box
        component="svg"
        ref={pictureRef}
        viewBox={`${views[view].x} 0 400 260`}
        role="img"
        aria-label="Drawing of a forest"
        aria-describedby={descriptionId}
        sx={{ display: 'block', width: '100%', height: 'auto', borderRadius: 1 }}
      >
        <Forest />
      </Box>

      {!broken && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
          <ToggleButtonGroup
            value={view}
            exclusive
            onChange={(_event, side) => side && setView(side)}
            aria-label="View of the forest"
            orientation={narrow ? 'vertical' : 'horizontal'}
            size="small"
          >
            {Object.entries(views).map(([side, { label }]) => (
              <ToggleButton
                key={side}
                value={side}
                onClick={side === 'level' ? resetAhead : undefined}
              >
                {label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>
      )}

      {/* Only for screen readers, so that the text does not give away what there is to find. The
          live region announces a new view, which a changed description alone would not. */}
      <Typography id={descriptionId} aria-live="polite" aria-atomic="true" sx={visuallyHidden}>
        {views[view].text}
      </Typography>
    </Box>
  )
}

export default ForestView
