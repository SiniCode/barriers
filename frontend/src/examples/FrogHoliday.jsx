import { useId, useRef, useState } from 'react'
import { Box, Button, Fade, Typography } from '@mui/material'
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'

// How far the pointer has to travel sideways to count as a swipe, in CSS pixels
const swipeDistance = 40

// The frog, drawn around its own middle point so that each scene can place it
const Frog = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="-30" cy="28" rx="20" ry="9" fill="#3E7D32" />
    <ellipse cx="30" cy="28" rx="20" ry="9" fill="#3E7D32" />
    <ellipse cx="0" cy="8" rx="34" ry="28" fill="#5BAA46" />
    <ellipse cx="0" cy="18" rx="20" ry="15" fill="#D7EDB5" />
    <circle cx="-18" cy="-18" r="13" fill="#5BAA46" />
    <circle cx="18" cy="-18" r="13" fill="#5BAA46" />
    <circle cx="-18" cy="-19" r="8" fill="#FFFFFF" />
    <circle cx="18" cy="-19" r="8" fill="#FFFFFF" />
    <circle cx="-17" cy="-18" r="4" fill="#1F1F1F" />
    <circle cx="17" cy="-18" r="4" fill="#1F1F1F" />
    <path d="M-16 0q16 12 32 0" fill="none" stroke="#1F1F1F" strokeWidth="2.5" />
  </g>
)

const BeachScene = () => (
  <>
    <rect width="320" height="220" fill="#BFE3F5" />
    <rect y="95" width="320" height="50" fill="#2F7FB8" />
    <rect y="140" width="320" height="80" fill="#EBCF8E" />
    <circle cx="50" cy="40" r="22" fill="#F7C531" />
    <path d="M215 70v120" stroke="#6B4A2B" strokeWidth="5" />
    <path d="M145 80q70-75 140 0z" fill="#C62828" />
    <path d="M192 80q3-30 23-37 20 7 23 37z" fill="#FFFFFF" />
    <Frog x={150} y={150} />
    {/* Sunglasses on top of the frog's eyes */}
    <g fill="#1F1F1F">
      <rect x="121" y="123" width="22" height="16" rx="6" />
      <rect x="157" y="123" width="22" height="16" rx="6" />
      <rect x="141" y="126" width="18" height="4" />
    </g>
  </>
)

const SkiScene = () => (
  <>
    <rect width="320" height="220" fill="#CFE4F7" />
    <path d="M0 150 90 40l90 110z" fill="#6F7F99" />
    <path d="M110 150 215 25l105 125z" fill="#566681" />
    <path d="M68 67 90 40l22 27-22-8z" fill="#FFFFFF" />
    <path d="M190 55l25-30 25 30-25-9z" fill="#FFFFFF" />
    <path d="M0 140q160 20 320 60v20H0z" fill="#FFFFFF" />
    <path d="M0 140h320v60Q160 160 0 140z" fill="#F1F6FB" />
    <Frog x={160} y={147} />
    {/* Scarf, from one side of the frog to the other, with one end hanging down */}
    <path d="M126 155q34 18 68 0l1 12q-35 20-70 0z" fill="#C62828" />
    <path d="M173 170l8 26h11l-6-29z" fill="#C62828" />
    <g stroke="#3F196B" strokeWidth="6" strokeLinecap="round">
      <path d="M95 182l75 8" />
      <path d="M150 182l75 8" />
    </g>
  </>
)

const CampingScene = () => (
  <>
    <rect width="320" height="220" fill="#1F2A52" />
    <rect y="155" width="320" height="65" fill="#2F4A36" />
    <path d="M262 24a26 26 0 1 0 26 38 22 22 0 0 1-26-38z" fill="#F5E9A8" />
    <g fill="#FFFFFF">
      <circle cx="30" cy="30" r="2.5" />
      <circle cx="90" cy="55" r="2" />
      <circle cx="150" cy="22" r="2.5" />
      <circle cx="205" cy="60" r="2" />
      <circle cx="60" cy="90" r="1.5" />
    </g>
    <path d="M20 180 85 85l65 95z" fill="#E8731A" />
    <path d="M62 180l23-60 23 60z" fill="#5A2E0C" />
    <Frog x={190} y={160} />
    <path d="M248 190l40-10M248 180l40 10" stroke="#8A5A32" strokeWidth="7" />
    <path d="M254 180q-6-18 8-28 0 10 7 12 2-9 8-13 10 17-2 29z" fill="#F28C28" />
    <path d="M262 180q-2-9 6-15 9 8 3 15z" fill="#F7D547" />
  </>
)

const Hat = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-26-34l10-19h32l10 19z" fill="#E3B84E" />
    <path d="M-40-33h80" stroke="#B8892B" strokeWidth="6" strokeLinecap="round" />
  </g>
)

const RowingScene = () => (
  <>
    <rect width="320" height="220" fill="#D9EEF7" />
    <path d="M0 110q80-35 160-5t160-10v30H0z" fill="#4C7A45" />
    <rect y="120" width="320" height="100" fill="#4A93B8" />
    <Frog x={160} y={125} />
    <Hat x={160} y={125} />
    {/* The boat seen from the front, so that the frog faces the same way as the boat */}
    <path d="M80 150h160q-10 45-80 52-70-7-80-52z" fill="#8A5A32" />
    <path d="M80 150h160" stroke="#5A3A1E" strokeWidth="6" strokeLinecap="round" />
    <path d="M160 156v45" stroke="#5A3A1E" strokeWidth="3" />
    <g stroke="#5A3A1E" strokeWidth="5" strokeLinecap="round">
      <path d="M130 145 35 170" />
      <path d="M190 145l95 25" />
    </g>
    <g fill="#5A3A1E">
      <ellipse cx="33" cy="171" rx="17" ry="7" transform="rotate(-15 33 171)" />
      <ellipse cx="287" cy="171" rx="17" ry="7" transform="rotate(15 287 171)" />
    </g>
    <path d="M252 193h26M264 207h32M22 195h30M40 209h26" stroke="#FFFFFF" strokeWidth="2.5" />
  </>
)

const SightseeingScene = () => (
  <>
    <rect width="320" height="220" fill="#CDEAF7" />
    <rect y="175" width="320" height="45" fill="#D8D2C4" />
    {/* Signpost. The words on it are also in the alt text. */}
    <path d="M232 20h8v175h-8z" fill="#6B4A2B" />
    <g fill="#FFF3D6" stroke="#6B4A2B" strokeWidth="3">
      <path d="M176 32h116l16 16-16 16H176z" />
      <path d="M296 76H180l-16 16 16 16h116z" />
      <path d="M176 120h116l16 16-16 16H176z" />
    </g>
    <g fill="#3A2410" fontSize="17" fontWeight="700" textAnchor="middle">
      <text x="236" y="54">Eiffel Tower</text>
      <text x="236" y="98">Pyramids</text>
      <text x="236" y="142">Big Ben</text>
    </g>
    <Frog x={90} y={160} />
    {/* Camera on a strap that goes around the frog's neck */}
    <path d="M57 161q9 16 23 19M123 161q-9 16-23 19" fill="none" stroke="#1F1F1F" strokeWidth="3" />
    <path d="M76 176h28v19H76zM82 171h10v5H82z" fill="#1F1F1F" />
    <circle cx="90" cy="185" r="6" fill="#8FB8D0" stroke="#FFFFFF" strokeWidth="2" />
  </>
)

const photos = [
  {
    Scene: BeachScene,
    caption: 'Beach day',
    alt: 'A green frog in black sunglasses sits on a sandy beach next to a red and white umbrella, with the blue sea behind.',
  },
  {
    Scene: SkiScene,
    caption: 'First time on skis',
    alt: 'A frog in a red scarf sits wearing purple skis on a snowy slope, with two mountain peaks behind.',
  },
  {
    Scene: CampingScene,
    caption: 'Camping under the stars',
    alt: 'A frog sits at night between an orange tent and a small campfire, under a crescent moon and stars.',
  },
  {
    Scene: RowingScene,
    caption: 'Out rowing',
    alt: 'A frog in a straw hat sits in a wooden rowing boat with two oars on a calm lake.',
  },
  {
    Scene: SightseeingScene,
    caption: 'Sightseeing',
    alt: 'A frog with a camera hanging around its neck sits next to a signpost with arrows to the Eiffel Tower, the Pyramids and Big Ben.',
  },
]

// Beside the photo the buttons are narrow and as high as the photo, with the arrow under the
// text. Above and below it they are as wide as the photo, with the arrow next to the text.
const sideButton = {
  flexShrink: 0,
  width: { sm: '6rem' },
  // Less padding at the sides, so that "Previous" still fits
  px: { sm: 1 },
  '& .MuiButton-startIcon, & .MuiButton-endIcon': { mx: { sm: 0 } },
}
// The start icon comes before the text in the code, so the column is reversed
const previousButton = { ...sideButton, flexDirection: { sm: 'column-reverse' } }
const nextButton = { ...sideButton, flexDirection: { sm: 'column' } }

// A photo carousel. The failing version can be operated with a swipe or with the arrow keys,
// but has nothing to click or tap. The fixed version adds Previous photo and Next photo
// buttons.
const FrogHoliday = ({ swipeOnly }) => {
  const [active, setActive] = useState(0)
  const swipeStart = useRef(null)
  const instructionsId = useId()
  const { Scene, caption, alt } = photos[active]

  const step = (delta) => setActive((index) => (index + delta + photos.length) % photos.length)

  const handleKeyDown = (event) => {
    // Alt+Left is Back in the browser
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  const handlePointerDown = (event) => {
    if (!event.isPrimary || event.button !== 0) return
    // The pointer up event arrives even if the pointer has left the photo by then
    event.currentTarget.setPointerCapture(event.pointerId)
    swipeStart.current = { x: event.clientX, y: event.clientY }
  }

  const handlePointerUp = (event) => {
    if (!event.isPrimary || !swipeStart.current) return
    const x = event.clientX - swipeStart.current.x
    const y = event.clientY - swipeStart.current.y
    swipeStart.current = null
    if (Math.abs(x) < swipeDistance || Math.abs(x) < Math.abs(y)) return
    // Swiping left pulls the next photo in from the right
    step(x < 0 ? 1 : -1)
  }

  return (
    <Box component="section" aria-roledescription="carousel" aria-label="Frog holiday photos">
      <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Un-frog-gettable Memories
      </Typography>
      <Typography id={instructionsId} sx={{ mb: 1 }}>
        Swipe the photo left or right, or move focus to it and press the Left or Right arrow key.
        {!swipeOnly && ' You can also use the Previous photo and Next photo buttons.'}
      </Typography>

      {/* The buttons are on both sides of the photo, or above and below it on narrower
          screens. Their order is the same in the code, so each is right next to the photo
          for screen reader users too. */}
      <Box sx={{ maxWidth: swipeOnly ? 420 : { xs: 420, sm: 'calc(420px + 12rem + 16px)' } }}>
        <Box
          sx={{
            display: 'flex',
            // In a row the buttons stretch to the height of the photo
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 1,
          }}
        >
          {!swipeOnly && (
            <Button
              variant="outlined"
              startIcon={<KeyboardArrowLeftIcon />}
              onClick={() => step(-1)}
              sx={previousButton}
            >
              Previous photo
            </Button>
          )}

          <Box
            role="group"
            aria-label="Photo viewer"
            aria-describedby={instructionsId}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
            sx={{
              // Takes the room the buttons leave, and may shrink below the drawing's own size
              flex: { sm: 1 },
              minWidth: 0,
              border: 1,
              borderColor: 'text.secondary',
              borderRadius: 1,
              overflow: 'hidden',
              cursor: 'grab',
              userSelect: 'none',
              // Vertical scrolling and pinch zoom stay with the browser
              touchAction: 'pan-y pinch-zoom',
              '&:focus-visible': {
                outline: '3px solid',
                outlineColor: 'primary.main',
                outlineOffset: '2px',
              },
            }}
          >
            <Fade key={active} in>
              <Box
                component="svg"
                viewBox="0 0 320 220"
                role="img"
                aria-label={alt}
                sx={{ display: 'block', width: '100%', height: 'auto' }}
              >
                <Scene />
              </Box>
            </Fade>
          </Box>

          {!swipeOnly && (
            <Button
              variant="outlined"
              endIcon={<KeyboardArrowRightIcon />}
              onClick={() => step(1)}
              sx={nextButton}
            >
              Next photo
            </Button>
          )}
        </Box>

        <Typography aria-live="polite" aria-atomic="true" sx={{ mt: 1, textAlign: 'center' }}>
          Photo {active + 1} of {photos.length}: {caption}
        </Typography>
      </Box>
    </Box>
  )
}

export default FrogHoliday
