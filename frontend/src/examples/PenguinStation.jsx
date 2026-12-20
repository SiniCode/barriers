import { useEffect, useState } from 'react'
import { Box, Button, Fade, MobileStepper, Typography } from '@mui/material'
import AcUnitIcon from '@mui/icons-material/AcUnit'
import AirIcon from '@mui/icons-material/Air'
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'
import PauseIcon from '@mui/icons-material/Pause'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import WavesIcon from '@mui/icons-material/Waves'
import WbSunnyIcon from '@mui/icons-material/WbSunny'

const slideSeconds = 6
// Safety: the slide show stops by itself. Anything over 5 seconds still fails 2.2.2.
const maxSeconds = 100
// Milliseconds between the live region turning polite and the first slide change
const liveDelay = 150

const slides = [
  {
    Icon: AcUnitIcon,
    time: 'Morning',
    text: 'Light snow, −12 °C. Perfect for sliding to breakfast on your belly.',
  },
  {
    Icon: AirIcon,
    time: 'Noon',
    text: 'Blizzard, wind 25 m/s. Wear two scarves and take your turn in the middle of the huddle.',
  },
  {
    Icon: WbSunnyIcon,
    time: 'Afternoon',
    text: 'Sunny spells, −8 °C. Sunglasses recommended: the ice is very bright.',
  },
  {
    Icon: WavesIcon,
    time: 'Evening',
    text: 'Calm sea, −10 °C. Excellent fishing, and the krill are said to be in a good mood.',
  },
]

const SlideContent = ({ slide }) => (
  <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
    <slide.Icon fontSize="large" sx={{ color: 'primary.main', flexShrink: 0 }} />
    <Box>
      <Typography sx={{ fontWeight: 700 }}>{slide.time}</Typography>
      <Typography>{slide.text}</Typography>
    </Box>
  </Box>
)

// The forecast slide show, following the carousel pattern of the ARIA Authoring Practices
// Guide. The failing version has the same structure, Previous and Next, but no rotation
// control, it does not stop on keyboard focus or pause on hover, and a press of Previous or
// Next only restarts the slide timer. In both versions rotation stops after maxSeconds.
const Forecast = ({ noPause }) => {
  const [active, setActive] = useState(0)
  const [rotating, setRotating] = useState(true)
  const [hovered, setHovered] = useState(false)

  const showNext = () => setActive((index) => (index + 1) % slides.length)

  // In the fixed version Previous and Next pause the slide show, however they are pressed
  // (keyboard, mouse or a screen reader). The live region turns polite first and the slide
  // changes a moment later: a region that becomes live in the same update as its content
  // changes is often not announced.
  const step = (delta) => {
    const move = () => setActive((index) => (index + delta + slides.length) % slides.length)
    if (noPause || !rotating) {
      move()
      return
    }
    setRotating(false)
    setTimeout(move, liveDelay)
  }

  useEffect(() => {
    if (!rotating || hovered) return
    const timer = setTimeout(showNext, slideSeconds * 1000)
    return () => clearTimeout(timer)
  }, [rotating, hovered, active])

  useEffect(() => {
    if (!rotating) return
    const timer = setTimeout(() => setRotating(false), maxSeconds * 1000)
    return () => clearTimeout(timer)
  }, [rotating])

  // Keyboard focus entering the slide show stops rotation until the user starts it again.
  // Only keyboard focus: a mouse click on Stop focuses the button first, and stopping on that
  // focus would make the click start the slide show again.
  const handleFocus = (event) => {
    if (event.currentTarget.contains(event.relatedTarget)) return
    if (event.target.matches(':focus-visible')) setRotating(false)
  }

  // Only a mouse pauses: on touch screens the pointer would stay "over" the slide show after a
  // tap until the next tap somewhere else
  const pauseHandlers = noPause
    ? {}
    : {
        onFocus: handleFocus,
        onPointerEnter: (event) => event.pointerType === 'mouse' && setHovered(true),
        onPointerLeave: () => setHovered(false),
      }

  return (
    <Box
      component="section"
      aria-roledescription="carousel"
      aria-label="Weather forecast"
      {...pauseHandlers}
      sx={{ border: 1, borderColor: 'divider', borderRadius: 1, p: 2 }}
    >
      {/* First in the slide show, so that screen reader users reach it before the slides */}
      {!noPause && (
        <Button
          variant="outlined"
          size="small"
          startIcon={rotating ? <PauseIcon /> : <PlayArrowIcon />}
          onClick={() => setRotating(!rotating)}
          sx={{ mb: 2 }}
        >
          {rotating ? 'Pause forecast' : 'Play forecast'}
        </Button>
      )}

      <Box sx={{ display: 'grid' }}>
        {/* Invisible copies of every slide in the same grid cell keep the height of the
            tallest slide, so the text below does not jump when the slides change.
            visibility: hidden also hides them from screen readers. */}
        {slides.map((slide) => (
          <Box key={slide.time} sx={{ gridArea: '1 / 1', visibility: 'hidden' }}>
            <SlideContent slide={slide} />
          </Box>
        ))}
        {/* Only the current slide is in the page. New slides are announced only while the
            slide show is not rotating, for example after Next, as focus stays on the button. */}
        <Box aria-live={rotating ? 'off' : 'polite'} aria-atomic="true" sx={{ gridArea: '1 / 1' }}>
          <Fade key={active} in>
            <Box
              role="group"
              aria-roledescription="slide"
              aria-label={`${active + 1} of ${slides.length}`}
            >
              <SlideContent slide={slides[active]} />
            </Box>
          </Fade>
        </Box>
      </Box>

      {/* Previous and Next wrap around, so they are never disabled while they have focus */}
      <MobileStepper
        variant="text"
        steps={slides.length}
        activeStep={active}
        position="static"
        backButton={
          <Button size="small" startIcon={<KeyboardArrowLeftIcon />} onClick={() => step(-1)}>
            Previous
          </Button>
        }
        nextButton={
          <Button size="small" endIcon={<KeyboardArrowRightIcon />} onClick={() => step(1)}>
            Next
          </Button>
        }
        sx={{ bgcolor: 'transparent', px: 0, pb: 0, mt: 1, flexWrap: 'wrap', gap: 1 }}
      />
    </Box>
  )
}

// A made-up website, shown when the user presses the button, as if they had just arrived
// there. Reloading remounts the page, so the slide show starts again from the first slide.
const PenguinStation = ({ noPause }) => {
  const [loads, setLoads] = useState(0)

  return (
    <>
      <Typography sx={{ mb: 2 }}>
        Press Open the station page to see the website of a penguin weather station, as if you
        had just arrived there. In this example the forecast stops changing by itself after{' '}
        {maxSeconds} seconds.
      </Typography>
      <Button variant="contained" onClick={() => setLoads(loads + 1)}>
        {loads ? 'Reload the station page' : 'Open the station page'}
      </Button>

      {loads > 0 && (
        <Box
          key={loads}
          sx={{ mt: 2, p: 2, border: 1, borderColor: 'text.secondary', borderRadius: 1 }}
        >
          <Typography variant="h6" component="h4" sx={{ fontWeight: 700, mb: 2 }}>
            Penguin Weather Station
          </Typography>
          <Forecast noPause={noPause} />
          <Typography variant="subtitle1" component="h5" sx={{ fontWeight: 700, mt: 3, mb: 1 }}>
            Today at the station
          </Typography>
          <Typography>
            The wind gauge was found in the fish store again. Whoever borrowed it, please put it
            back on the roof before the blizzard at noon. The snow stake shows 12 centimetres less
            than yesterday. The snow has not melted: someone has been sitting on the stake. Lunch
            is herring, as always. The night shift reminds everyone that the barometer is not a
            mirror.
          </Typography>
        </Box>
      )}
    </>
  )
}

export default PenguinStation
